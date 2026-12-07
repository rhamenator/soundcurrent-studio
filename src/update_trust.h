// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Windows only: trust checks for downloaded updates. Implemented in
// update_trust.cpp so <windows.h> stays out of headers.
#include <QByteArray>
#include <QString>

namespace soundcurrent::updates {

// Authenticode state of a downloaded installer. Releases are not Authenticode
// signed today, so "unsigned" is accepted; a signature that is present must
// verify, or the installer is rejected.
enum class Signature { Unsigned, Valid, Invalid };
Signature authenticode(const QString &path);

// Release signature: ECDSA P-256 over SHA-256 of the release's SHA256SUMS
// file, made offline with the maintainer's release key
// (scripts/release-signing). publicKey is the raw 64-byte X||Y point and
// signature the raw 64-byte r||s value (IEEE P1363).
bool releaseSignatureValid(const QByteArray &publicKey, const QByteArray &message, const QByteArray &signature);

// Keeps a file open for reading while denying other writers, renames and
// deletion (also of its folder), so a verified installer can't be swapped
// between its last check and the moment it starts. Reading and running it
// stay allowed.
class LockedFile {
public:
    explicit LockedFile(const QString &path);
    ~LockedFile();
    LockedFile(const LockedFile &) = delete;
    LockedFile &operator=(const LockedFile &) = delete;
    bool isOpen() const;
    qint64 size() const;          // -1 when not open
    QByteArray sha256Hex() const; // lower-case hex; empty when not open or unreadable
private:
    void *handle_;
};

} // namespace soundcurrent::updates
