#include "localized_file_dialog.h"
#include "localization.h"
// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#include <QGroupBox>
#include <QDateTime>
#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <memory>
#include <QFileInfo>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QLabel>
#include <QCheckBox>
#include <QDesktopServices>
#include <QFileDialog>
#include <QGridLayout>
#include <QNetworkAccessManager>
#include <QNetworkReply>
#include <QPushButton>
#include <QRegularExpression>
#include <QSettings>
#include <QStandardPaths>
#include <QTimer>
#include <QUrl>
#include <QVBoxLayout>
#include <QVersionNumber>
#include <functional>
#ifdef Q_OS_WIN
#include "update_install.h"
#include "update_trust.h"
#include "release_signing_key.h"
#include <QCryptographicHash>
#include <QFile>
#include <QMessageBox>
#include <QProcess>
#endif
#ifndef SOUNDCURRENT_COMMIT
#define SOUNDCURRENT_COMMIT ""
#endif
namespace soundcurrent {
// " (abc1234)" to follow a displayed version, or empty when the commit is unknown.
// Display only: update comparisons use the bare version.
inline QString commitSuffix(const QString &commit=QStringLiteral(SOUNDCURRENT_COMMIT)) {
    return commit.isEmpty()?QString():" ("+commit+")";
}
// Conservative remote-check baseline for Cache-Control/NTLM/HTTP2 advisories.
// Older distro versions may carry backports, but must be qualified separately;
// their version number alone is not evidence of a patched parser.
inline bool updateNetworkRuntimeQualified(const QString &version) {
    const auto v=QVersionNumber::fromString(version);
    return v.segmentCount()>=3 && (v>=QVersionNumber(6,11,3) ||
        (v.majorVersion()==6 && v.minorVersion()==8 && v.microVersion()>=10));
}
inline QVersionNumber updateVersion(const QString &tag) {
    const auto match=QRegularExpression("(?:^|[-v])(\\d{1,6}\\.\\d{1,6}\\.\\d{1,6})(?:$|[-+])").match(tag);
    return match.hasMatch()?QVersionNumber::fromString(match.captured(1)):QVersionNumber();
}
inline bool newerUpdate(const QString &candidate,const QString &current) {
    const auto a=updateVersion(candidate),b=updateVersion(current);return !a.isNull()&&!b.isNull()&&QVersionNumber::compare(a,b)>0;
}
#ifndef Q_OS_WIN
// The os-release text of this system, or empty when it cannot be read.
inline QString hostOsRelease() {
    for(const auto *path:{"/etc/os-release","/usr/lib/os-release"}) {
        QFile file(path);
        if(file.open(QIODevice::ReadOnly))return QString::fromUtf8(file.read(65536));
    }
    return {};
}
// Pattern for the x64 package this distribution installs, capturing the version;
// empty when no package is published for it. Follows scripts/install-linux.run.
// RHEL-like systems also list fedora in ID_LIKE, so they are matched first.
inline QString linuxPackagePattern(const QString &repo,const QString &osRelease) {
    QStringList ids;int major=0;
    for(const auto &line:osRelease.split('\n')) {
        const auto key=line.section('=',0,0).trimmed();
        const auto value=line.section('=',1).trimmed().remove('"').remove('\'');
        if(key=="ID"||key=="ID_LIKE")ids+=value.split(' ',Qt::SkipEmptyParts);
        else if(key=="VERSION_ID")major=value.section('.',0,0).toInt();
    }
    const QString deb="^"+repo+"_(\\d+\\.\\d+\\.\\d+)_amd64\\.deb$";
    const auto rpm=[&repo](const char *dist){return "^"+repo+"-(\\d+\\.\\d+\\.\\d+)-1\\."+dist+"\\.x86_64\\.rpm$";};
    if(ids.contains("debian")||ids.contains("ubuntu"))return deb;
    if(ids.contains("rhel")||ids.contains("centos")||ids.contains("rocky")||ids.contains("almalinux"))return major>=10?rpm("el10"):QString();
    if(ids.contains("fedora"))return major>=44?rpm("fc44"):QString();
    return deb;
}
#endif
inline QPair<QString,QString> downloadedUpdate(const QString &repo,const QString &current,const QString &folder,bool nativeRoute=false,[[maybe_unused]] const QString &osRelease={}) {
    QString newest=current,file;
#ifdef Q_OS_WIN
    const QString prefix="SoundCurrent-"+(repo=="soundcurrent-eq"?QString("EQ"):QString("Studio"))+"-";
    const QString suffix=nativeRoute?"-windows-x64-native-setup.exe":"-windows-x64-setup.exe";
    const QRegularExpression pattern("^"+prefix+"(\\d+\\.\\d+\\.\\d+)"+QRegularExpression::escape(suffix)+"$");
    const QStringList glob{prefix+"*"+suffix};
#else
    const auto expression=linuxPackagePattern(repo,osRelease.isEmpty()?hostOsRelease():osRelease);
    if(expression.isEmpty())return {newest,file};
    const QRegularExpression pattern(expression);
    const QStringList glob{repo+"*"};
#endif
    for(const auto &entry:QDir(folder).entryInfoList(glob,QDir::Files|QDir::Readable)) {
        const auto match=pattern.match(entry.fileName());
        if(match.hasMatch()&&newerUpdate(match.captured(1),newest)){newest=match.captured(1);file=entry.fileName();}
    }
    return {newest,file};
}
inline QString publishedUpdate(const QJsonArray &releases,const QString &repo,const QString &current,bool previews) {
    QString newest=current;
    for(const auto &value:releases) {
        const auto o=value.toObject();const QUrl url(o.value("html_url").toString());
        if(o.value("draft").toBool() || (o.value("prerelease").toBool()&&!previews) || url.scheme()!="https" || url.host()!="github.com" || !url.path().startsWith("/rhamenator/"+repo+"/releases/"))continue;
        const auto tag=o.value("tag_name").toString();if(newerUpdate(tag,newest))newest=updateVersion(tag).toString();
    }
    return newest;
}
class UpdatePanel : public QGroupBox {
public:
    UpdatePanel(QString repo,QString title,QString version,bool active,QWidget *parent=nullptr)
        :QGroupBox(SC_TR("Application updates"),parent),repo_(std::move(repo)),title_(std::move(title)),version_(std::move(version)),network_(this) {
        auto *layout=new QVBoxLayout(this);layout->addWidget(new QLabel(SC_TR("Installed version: %1").arg(version_+commitSuffix())));
        auto *help=new QLabel(SC_TR("Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen."));help->setWordWrap(true);layout->addWidget(help);
        auto reminderText=SC_TR("Remind me when updates are available or a restart is needed");
        const int middle=reminderText.size()/2;
        int split=reminderText.indexOf(' ',middle);
        if(split<0)split=reminderText.lastIndexOf(' ',middle);
        if(split>0)reminderText[split]='\n';
        enabled_=new QCheckBox(reminderText);enabled_->setAccessibleName(SC_TR("Remind me when updates are available or a restart is needed"));enabled_->setChecked(QSettings().value("updates/reminders",true).toBool());layout->addWidget(enabled_);
        preview_=new QCheckBox(SC_TR("Include preview releases"));preview_->setChecked(QSettings().value("updates/previews",true).toBool());layout->addWidget(preview_);
        status_=new QLabel(SC_TR("Checks published releases and downloaded installers. No update is installed automatically."));status_->setWordWrap(true);status_->setTextFormat(Qt::PlainText);layout->addWidget(status_);
        auto *row=new QGridLayout;auto *check=new QPushButton(SC_TR("Check for updates"));auto *download=new QPushButton(SC_TR("Open release downloads"));auto *folder=new QPushButton(SC_TR("Open update folder"));row->addWidget(check,0,0);row->addWidget(download,0,1);
#ifdef Q_OS_WIN
        // In-app installs always use one update folder, so there is no folder to choose,
        // and the manual instructions and release-page button give way to Install update.
        row->addWidget(folder,1,0,1,2);help_=help;download_=download;download->setObjectName("openReleaseDownloads");
#else
        auto *choose=new QPushButton(SC_TR("Choose update folder…"));row->addWidget(folder,1,0);row->addWidget(choose,1,1);
#endif
#ifdef Q_OS_WIN
        install_=new QPushButton(SC_TR("Install update"));install_->setObjectName("installUpdate");
        install_->setToolTip(SC_TR("Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing."));
        install_->hide();row->addWidget(install_,2,0,1,2);
        connect(install_,&QPushButton::clicked,this,[this]{installUpdate();});
#endif
        layout->addLayout(row);
        const auto downloads=QStandardPaths::writableLocation(QStandardPaths::DownloadLocation);
        const auto suggested=downloads+"/SoundCurrent-Updates";
#ifdef Q_OS_WIN
        // A folder chosen in an earlier version is kept. Otherwise installs go to
        // Downloads\SoundCurrent-Updates, and installers saved by hand are also found in Downloads.
        const auto saved=QSettings().value("updates/folder");folder_=saved.isValid()?saved.toString():suggested;if(!saved.isValid())downloads_=downloads;
#else
        folder_=QSettings().value("updates/folder",QFileInfo::exists(suggested)?suggested:downloads).toString();
#endif
        connect(check,&QPushButton::clicked,this,[this]{checkUpdates(true);});
        connect(download,&QPushButton::clicked,this,[this]{openDownloads();});
        connect(folder,&QPushButton::clicked,this,[this]{
#ifdef Q_OS_WIN
            QDir().mkpath(folder_);
#endif
            QDesktopServices::openUrl(QUrl::fromLocalFile(folder_));});
#ifndef Q_OS_WIN
        connect(choose,&QPushButton::clicked,this,[this]{auto path=soundcurrent::i18n::FileDialogs::getExistingDirectory(this,SC_TR("Update download folder"),folder_);if(path.isEmpty())return;folder_=path;QSettings().setValue("updates/folder",path);checkLocal();});
#endif
        connect(enabled_,&QCheckBox::toggled,this,[](bool on){QSettings().setValue("updates/reminders",on);});
        connect(preview_,&QCheckBox::toggled,this,[this](bool on){QSettings().setValue("updates/previews",on);
#ifdef Q_OS_WIN
            // Drop an offer the new preference may exclude, then look again.
            if(!downloading_){++offerGeneration_;installable_={};install_->hide();refreshAvailability();checkUpdates(false);}
#endif
        });
        const QFileInfo binary(QCoreApplication::applicationFilePath());size_=binary.size();modified_=binary.lastModified();
#ifdef Q_OS_WIN
        nativeRoute_=QFileInfo::exists(binary.dir().filePath("soundcurrent-driver-manager.exe")) && QDir(binary.dir().filePath("audio-driver")).exists();
#endif
        if(active){connect(&timer_,&QTimer::timeout,this,[this]{tick();});timer_.start(30000);QTimer::singleShot(1500,this,[this]{checkUpdates(false);tick();});}
    }
    std::function<void(const QString &)> onReminder;
    std::function<void(bool)> onAvailabilityChanged;
    void openDownloads() { QDesktopServices::openUrl(QUrl("https://github.com/rhamenator/"+repo_+"/releases")); }
    void checkDownloadedUpdates() { checkLocal(); }
    std::function<QNetworkReply *(const QNetworkRequest &)> requestSender;
    bool updateAvailable() const { return newerUpdate(localVersion_, version_) || newerUpdate(publishedVersion_, version_); }
    void refreshAvailability() {
#ifdef Q_OS_WIN
        if(download_){const bool ready=installReady();download_->setVisible(!ready);help_->setVisible(!ready);}
#endif
        if (onAvailabilityChanged) onAvailabilityChanged(updateAvailable());
    }
    // True when a verified update can be installed from inside the app.
    bool installReady() const {
#ifdef Q_OS_WIN
        return installable_.valid() && !install_->isHidden();
#else
        return false;
#endif
    }
    // The app's own Update button: install a verified update here, otherwise
    // open the release page.
    void updateNow() {
#ifdef Q_OS_WIN
        if(downloading_)return;
        if(installReady()){installUpdate();return;}
#endif
        openDownloads();
    }
    QString updateNowToolTip() const {
#ifdef Q_OS_WIN
        if(installReady())return install_->toolTip();
#endif
        return SC_TR("Open release downloads");
    }
#ifdef Q_OS_WIN
    // The pinned release key; tests substitute their own. The hooks default to
    // asking, starting the installer and quitting the app.
    QByteArray releaseKey=updates::decodePublicKey(updates::releaseSigningKey);
    std::function<bool(const QString &version)> confirmInstall;
    std::function<bool(const QString &installer)> startInstaller;
    std::function<void()> quitApp;
#endif

private:
    void remind(const QString &message){status_->setText(message);if(enabled_->isChecked() && message!=lastReminder_){lastReminder_=message;if(onReminder)onReminder(message);}}
    void checkLocal(){
        auto candidate=downloadedUpdate(repo_,version_,folder_,nativeRoute_);
#ifdef Q_OS_WIN
        // Installers downloaded by hand usually land in Downloads itself.
        if(!downloads_.isEmpty() && QDir(downloads_)!=QDir(folder_)){const auto loose=downloadedUpdate(repo_,version_,downloads_,nativeRoute_);if(!loose.second.isEmpty() && newerUpdate(loose.first,candidate.first))candidate=loose;}
#endif
        const auto newest=candidate.first,file=candidate.second;
        localVersion_ = file.isEmpty() ? version_ : newest; refreshAvailability();
        if(!file.isEmpty())remind(SC_TR("Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.").arg(newest,file));
    }
    void tick(){
        const QFileInfo binary(QCoreApplication::applicationFilePath());
        if(binary.size()!=size_ || binary.lastModified()!=modified_){remind(SC_TR("An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running."));return;}
        if(!enabled_->isChecked())return;
        checkLocal();
        const auto last=QSettings().value("updates/lastCheck").toDateTime();
        if(!last.isValid() || last.secsTo(QDateTime::currentDateTimeUtc())>=86400)checkUpdates(false);
    }
    void checkUpdates(bool manual){
        if(busy_)return;
        checkLocal();
        // Injected test replies never touch a network parser.
        if(!requestSender && !updateNetworkRuntimeQualified(QString::fromLatin1(qVersion()))){
            if(manual)status_->setText(SC_TR("Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally."));
            return;
        }
        busy_=true;
        if(manual)status_->setText(SC_TR("Checking for published updates…"));
        QSettings().setValue("updates/lastCheck",QDateTime::currentDateTimeUtc());
        QNetworkRequest request(QUrl("https://api.github.com/repos/rhamenator/"+repo_+"/releases?per_page=20"));
        request.setRawHeader("User-Agent","SoundCurrent-update-check");request.setRawHeader("Accept","application/vnd.github+json");request.setTransferTimeout(10000);
        // Small JSON checks need no HTTP/2; avoid the affected Qt HTTP/2 path
        // on distribution runtimes pending their CVE-2026-95620 backport.
        request.setAttribute(QNetworkRequest::Http2AllowedAttribute,false);
        auto *reply=requestSender?requestSender(request):network_.get(request);auto bytes=std::make_shared<QByteArray>();
        connect(reply,&QNetworkReply::readyRead,this,[reply,bytes]{if(reply->bytesAvailable()+bytes->size()>1024*1024){reply->abort();return;}bytes->append(reply->readAll());});
        connect(reply,&QNetworkReply::finished,this,[this,reply,bytes,manual]{
            busy_=false;bytes->append(reply->readAll());
            if(reply->error()!=QNetworkReply::NoError || bytes->size()>1024*1024){
                if(manual)status_->setText(SC_TR("Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally."));
                reply->deleteLater();return;}
            QJsonParseError error;const auto document=QJsonDocument::fromJson(*bytes,&error);
            if(error.error!=QJsonParseError::NoError || !document.isArray()){if(manual)status_->setText(SC_TR("The update response was invalid. No installer was opened."));reply->deleteLater();return;}
            const auto newest=publishedUpdate(document.array(),repo_,version_,preview_->isChecked());
            publishedVersion_ = newest; refreshAvailability();
#ifdef Q_OS_WIN
            if(downloading_){reply->deleteLater();return;}
            const auto generation=++offerGeneration_;installable_={};install_->hide();refreshAvailability();
            const auto candidate=updates::installerAsset(document.array(),repo_,version_,preview_->isChecked(),nativeRoute_);
            if(!releaseKey.isEmpty() && candidate.valid() && candidate.version==newest){
                // Offer Install update only once the release's signed checksums verify.
                verifyRelease(candidate,[this,generation,candidate,newest](const QString &problem,const QByteArray &){
                    if(generation!=offerGeneration_ || downloading_)return;
                    if(problem.isEmpty()){installable_=candidate;install_->show();refreshAvailability();
                        remind(SC_TR("Published update %1 is available. Use Install update to download, verify and install it.").arg(newest));}
                    else remind(SC_TR("Published update %1 is available. Open release downloads, then install over this version and reopen.").arg(newest));});
                reply->deleteLater();return;}
#endif
            if(newerUpdate(newest,version_))remind(SC_TR("Published update %1 is available. Open release downloads, then install over this version and reopen.").arg(newest));
            else if(manual){status_->setText(SC_TR("No newer published release found. Downloaded installers are also checked."));checkLocal();}
            reply->deleteLater();});
    }
#ifdef Q_OS_WIN
    QNetworkReply *fetch(const QUrl &url){
        QNetworkRequest request(url);
        request.setRawHeader("User-Agent","SoundCurrent-update-install");request.setTransferTimeout(60000);
        request.setAttribute(QNetworkRequest::Http2AllowedAttribute,false);
        // Follow GitHub's redirect to its asset storage only; anything else is refused.
        request.setAttribute(QNetworkRequest::RedirectPolicyAttribute,QNetworkRequest::UserVerifiedRedirectPolicy);
        auto *reply=requestSender?requestSender(request):network_.get(request);
        connect(reply,&QNetworkReply::redirected,reply,[reply](const QUrl &next){if(updates::trustedRedirect(next))emit reply->redirectAllowed();else reply->abort();});
        return reply;
    }
    void installFailed(const QString &message){downloading_=false;install_->setEnabled(true);status_->setText(message);}
    // Fetches SHA256SUMS.sig and SHA256SUMS and checks them against the release key.
    // done() gets an empty problem and the verified checksums, or the problem to show.
    void verifyRelease(const updates::InstallerAsset &asset,std::function<void(const QString &,const QByteArray &)> done){
        auto *signatureReply=fetch(asset.signatureUrl);auto signatureText=std::make_shared<QByteArray>();
        connect(signatureReply,&QNetworkReply::readyRead,this,[signatureReply,signatureText]{if(signatureReply->bytesAvailable()+signatureText->size()>1024){signatureReply->abort();return;}signatureText->append(signatureReply->readAll());});
        connect(signatureReply,&QNetworkReply::finished,this,[this,signatureReply,signatureText,asset,done]{
            signatureReply->deleteLater();signatureText->append(signatureReply->readAll());
            const auto signature=updates::decodeSignature(*signatureText);
            if(signatureReply->error()!=QNetworkReply::NoError || signature.isEmpty()){
                done(SC_TR("The update's release signature is missing or invalid. Nothing was installed."),{});return;}
            auto *sumsReply=fetch(asset.sumsUrl);auto sums=std::make_shared<QByteArray>();
            connect(sumsReply,&QNetworkReply::readyRead,this,[sumsReply,sums]{if(sumsReply->bytesAvailable()+sums->size()>65536){sumsReply->abort();return;}sums->append(sumsReply->readAll());});
            connect(sumsReply,&QNetworkReply::finished,this,[this,sumsReply,sums,asset,signature,done]{
                sumsReply->deleteLater();sums->append(sumsReply->readAll());
                if(sumsReply->error()!=QNetworkReply::NoError || sums->size()>65536 || !updates::releaseSignatureValid(releaseKey,*sums,signature)){
                    done(SC_TR("The update's release signature is missing or invalid. Nothing was installed."),{});return;}
                if(updates::checksumFor(*sums,asset.name).isEmpty()){
                    done(SC_TR("The update could not be verified because its published checksum is missing. Nothing was installed."),{});return;}
                done({},*sums);});
        });
    }
    void installUpdate(){
        if(downloading_ || !installable_.valid())return;
        const auto asset=installable_;
        downloading_=true;install_->setEnabled(false);
        status_->setText(SC_TR("Downloading update %1…").arg(asset.version));
        // Verify again: the release may have changed since the offer was made.
        verifyRelease(asset,[this,asset](const QString &problem,const QByteArray &sums){
            if(!problem.isEmpty()){installFailed(problem);return;}
            downloadVerified(asset,sums);});
    }
    void downloadVerified(const updates::InstallerAsset &asset,const QByteArray &verifiedSums){
        auto sums=std::make_shared<QByteArray>(verifiedSums);
        QDir().mkpath(folder_);
        const auto target=QDir(folder_).filePath(asset.name),partial=target+".part";
        auto file=std::make_shared<QFile>(partial);
        if(!file->open(QIODevice::WriteOnly|QIODevice::Truncate)){installFailed(SC_TR("The update could not be saved in the update folder. Nothing was installed."));return;}
        auto hash=std::make_shared<QCryptographicHash>(QCryptographicHash::Sha256);auto written=std::make_shared<qint64>(0);
        auto *reply=fetch(asset.url);
        connect(reply,&QNetworkReply::readyRead,this,[reply,file,hash,written,asset]{
            const auto chunk=reply->readAll();*written+=chunk.size();
            if(*written>asset.size || file->write(chunk)!=chunk.size()){reply->abort();return;}
            hash->addData(chunk);});
        connect(reply,&QNetworkReply::downloadProgress,this,[this,asset](qint64 got,qint64){
            status_->setText(SC_TR("Downloading update %1… %2%").arg(asset.version).arg(asset.size>0?int(qBound(qint64(0),got*100/asset.size,qint64(100))):0));});
        connect(reply,&QNetworkReply::finished,this,[this,reply,file,hash,written,asset,sums,target,partial]{
            reply->deleteLater();
            const auto tail=reply->readAll();*written+=tail.size();
            if(*written<=asset.size && file->write(tail)==tail.size())hash->addData(tail);
            file->close();
            if(reply->error()!=QNetworkReply::NoError){QFile::remove(partial);installFailed(SC_TR("The update download did not finish. Nothing was installed."));return;}
            const auto verdict=updates::verifyInstaller(asset,*written,hash->result().toHex(),*sums);
            if(verdict!=updates::Verdict::Genuine){QFile::remove(partial);
                installFailed(SC_TR("The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed."));return;}
            if(updates::authenticode(partial)==updates::Signature::Invalid){QFile::remove(partial);
                installFailed(SC_TR("The downloaded installer has an invalid digital signature and was deleted. Nothing was installed."));return;}
            QFile::remove(target);
            if(!QFile::rename(partial,target)){QFile::remove(partial);installFailed(SC_TR("The update could not be saved in the update folder. Nothing was installed."));return;}
            downloading_=false;install_->setEnabled(true);checkLocal();
            status_->setText(SC_TR("Update %1 is downloaded and verified: %2.").arg(asset.version,asset.name));
            const bool yes=confirmInstall?confirmInstall(asset.version):
                QMessageBox::question(this,SC_TR("Install update"),
                    SC_TR("Update %1 is signed with the SoundCurrent release key and matches its published checksums.\n\n%2 will quit and the installer will open. Install now?").arg(asset.version,title_),
                    QMessageBox::Yes|QMessageBox::No,QMessageBox::Yes)==QMessageBox::Yes;
            if(!yes)return;
            // Hold the file so nothing can replace it between this last check and the launch.
            const updates::LockedFile locked(target);
            if(!locked.isOpen() || updates::verifyInstaller(asset,locked.size(),locked.sha256Hex(),*sums)!=updates::Verdict::Genuine){
                status_->setText(SC_TR("The downloaded installer changed after it was verified. Nothing was installed."));return;}
            const bool started=startInstaller?startInstaller(target):QProcess::startDetached(target,{},folder_);
            if(!started){status_->setText(SC_TR("The installer could not be started. Open the update folder and run it after you quit."));return;}
            if(quitApp)quitApp();else QCoreApplication::quit();
        });
    }
    updates::InstallerAsset installable_;QPushButton *install_=nullptr;bool downloading_=false;quint64 offerGeneration_=0;QLabel *help_=nullptr;QPushButton *download_=nullptr;QString downloads_;
#endif
    QString repo_,title_,version_,folder_,lastReminder_,localVersion_,publishedVersion_;QNetworkAccessManager network_;QTimer timer_;QLabel *status_;QCheckBox *enabled_,*preview_;qint64 size_=0;QDateTime modified_;bool busy_=false,nativeRoute_=false;
};
}
