// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Verification rules for installing a published Windows update from inside the
// app. Every check must pass before an installer is run:
//  * the release is a published (non-draft) release of rhamenator/<repo>;
//  * the release's SHA256SUMS carries a valid signature from the maintainer's
//    offline release key (SHA256SUMS.sig), pinned in release_signing_key.h;
//  * the installer asset has the exact expected file name and is downloaded
//    from that release's own github.com download URL (redirects may only go to
//    GitHub's release-asset hosts, over HTTPS);
//  * the downloaded size equals the size GitHub reports for the asset;
//  * its SHA-256 equals the release's SHA256SUMS entry and, when GitHub
//    reports one, the asset digest computed by GitHub at upload;
//  * on Windows, an Authenticode signature, if present, must be valid.
#include <QByteArray>
#include <QJsonArray>
#include <QJsonObject>
#include <QRegularExpression>
#include <QString>
#include <QUrl>
#include <QVersionNumber>

namespace soundcurrent::updates {

struct InstallerAsset {
    QString version, tag, name;
    QUrl url, sumsUrl, signatureUrl;
    qint64 size = 0;
    QByteArray digest; // lower-case hex from GitHub's "sha256:" digest; may be empty
    bool valid() const { return !name.isEmpty() && url.isValid() && sumsUrl.isValid() && signatureUrl.isValid() && size > 0; }
};

inline QString installerName(const QString &repo, const QString &version, bool nativeRoute) {
    const QString product = repo == "soundcurrent-eq" ? QStringLiteral("EQ") : QStringLiteral("Studio");
    return "SoundCurrent-" + product + "-" + version +
           (nativeRoute ? "-windows-x64-native-setup.exe" : "-windows-x64-setup.exe");
}

inline bool releaseDownloadUrl(const QUrl &url, const QString &repo, const QString &tag, const QString &name) {
    return url.scheme() == "https" && url.host() == "github.com" && url.port(443) == 443 &&
           url.userInfo().isEmpty() && !url.hasQuery() && !url.hasFragment() &&
           url.path(QUrl::FullyDecoded) == "/rhamenator/" + repo + "/releases/download/" + tag + "/" + name;
}

// GitHub serves release downloads by redirecting to its asset storage.
inline bool trustedRedirect(const QUrl &url) {
    if (url.scheme() != "https" || !url.userInfo().isEmpty()) return false;
    const auto host = url.host().toLower();
    return host == "github.com" || host == "objects.githubusercontent.com" ||
           host == "release-assets.githubusercontent.com";
}

inline QByteArray hexDigest(const QString &value) {
    static const QRegularExpression hex("^[0-9a-f]{64}$");
    const auto lower = value.trimmed().toLower();
    return hex.match(lower).hasMatch() ? lower.toLatin1() : QByteArray();
}

// Finds the newest eligible release (same rules as the update check) and the
// installer asset this installation should use.
inline InstallerAsset installerAsset(const QJsonArray &releases, const QString &repo, const QString &current,
                                     bool previews, bool nativeRoute) {
    static const QRegularExpression versionPattern("(?:^|[-v])(\\d{1,6}\\.\\d{1,6}\\.\\d{1,6})(?:$|[-+])");
    InstallerAsset best;
    QVersionNumber newest = QVersionNumber::fromString(versionPattern.match(current).captured(1));
    if (newest.isNull()) return {};
    for (const auto &value : releases) {
        const auto release = value.toObject();
        const QUrl page(release.value("html_url").toString());
        if (release.value("draft").toBool() || (release.value("prerelease").toBool() && !previews) ||
            page.scheme() != "https" || page.host() != "github.com" ||
            !page.path().startsWith("/rhamenator/" + repo + "/releases/"))
            continue;
        const auto tag = release.value("tag_name").toString();
        const auto match = versionPattern.match(tag);
        if (!match.hasMatch()) continue;
        const auto version = QVersionNumber::fromString(match.captured(1));
        if (QVersionNumber::compare(version, newest) <= 0) continue;
        InstallerAsset found;
        found.version = version.toString();
        found.tag = tag;
        found.name = installerName(repo, found.version, nativeRoute);
        for (const auto &assetValue : release.value("assets").toArray()) {
            const auto asset = assetValue.toObject();
            const auto name = asset.value("name").toString();
            const QUrl url(asset.value("browser_download_url").toString());
            if (!releaseDownloadUrl(url, repo, tag, name)) continue;
            if (asset.contains("state") && asset.value("state").toString() != "uploaded") continue;
            if (name == found.name) {
                found.url = url;
                found.size = asset.value("size").toInteger();
                const auto digest = asset.value("digest").toString();
                if (digest.startsWith("sha256:")) found.digest = hexDigest(digest.mid(7));
            } else if (name == "SHA256SUMS") {
                found.sumsUrl = url;
            } else if (name == "SHA256SUMS.sig") {
                found.signatureUrl = url;
            }
        }
        // A newer release without a usable installer is not offered, but it
        // still moves the bar so an older installer is never offered over it.
        newest = version;
        best = found.valid() ? found : InstallerAsset{};
    }
    return best;
}

// Reads "<hex>  <name>" or "<hex> *<name>" lines. All entries for the name
// must agree; a conflicting entry makes the file untrustworthy.
inline QByteArray checksumFor(const QByteArray &sums, const QString &name) {
    QByteArray found;
    for (auto line : sums.split('\n')) {
        line = line.trimmed();
        const int space = line.indexOf(' ');
        if (space != 64) continue;
        auto file = QString::fromUtf8(line.mid(space).trimmed());
        if (file.startsWith('*')) file.remove(0, 1);
        if (file != name) continue;
        const auto hex = hexDigest(QString::fromLatin1(line.left(64)));
        if (hex.isEmpty() || (!found.isEmpty() && found != hex)) return {};
        found = hex;
    }
    return found;
}

enum class Verdict { Genuine, WrongSize, ChecksumMissing, ChecksumMismatch, DigestMismatch };

inline Verdict verifyInstaller(const InstallerAsset &asset, qint64 size, const QByteArray &sha256Hex,
                               const QByteArray &sums) {
    if (size != asset.size) return Verdict::WrongSize;
    const auto expected = checksumFor(sums, asset.name);
    if (expected.isEmpty()) return Verdict::ChecksumMissing;
    if (expected != sha256Hex) return Verdict::ChecksumMismatch;
    if (!asset.digest.isEmpty() && asset.digest != sha256Hex) return Verdict::DigestMismatch;
    return Verdict::Genuine;
}

// SHA256SUMS.sig holds the base64 of the raw 64-byte r||s signature.
inline QByteArray decodeSignature(const QByteArray &text) {
    const auto decoded = QByteArray::fromBase64(text.trimmed(), QByteArray::AbortOnBase64DecodingErrors);
    return decoded.size() == 64 ? decoded : QByteArray();
}

// The pinned public key, or empty when none is configured.
inline QByteArray decodePublicKey(const char *base64) {
    const auto decoded = QByteArray::fromBase64(QByteArray(base64), QByteArray::AbortOnBase64DecodingErrors);
    return decoded.size() == 64 ? decoded : QByteArray();
}

} // namespace soundcurrent::updates
