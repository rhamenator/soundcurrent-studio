// SPDX-License-Identifier: GPL-3.0-only
#include "update_panel.h"
#ifdef Q_OS_WIN
#include "update_trust.h"
#endif
#include <QApplication>
#include <QTemporaryDir>
#include <QFile>
#include <iostream>
#include <stdexcept>
void require(bool ok,const char *why){if(!ok)throw std::runtime_error(why);}
int main(int argc,char **argv){QApplication app(argc,argv);try{
 using namespace soundcurrent;
 require(!updateNetworkRuntimeQualified("6.10.2") && !updateNetworkRuntimeQualified("6.11.2") && !updateNetworkRuntimeQualified("6.8.9") && !updateNetworkRuntimeQualified("invalid"),"unqualified network runtime accepted");
 require(updateNetworkRuntimeQualified("6.8.10") && updateNetworkRuntimeQualified("6.11.3") && updateNetworkRuntimeQualified("6.12.0"),"patched network runtime rejected");
 require(newerUpdate("parity-preview-0.7.5","0.7.4")&&newerUpdate("v1.0.0","0.9.9"),"version ordering");
 require(!newerUpdate("0.7.3","0.7.4")&&!newerUpdate("invalid","0.7.4")&&!newerUpdate("999999999.1.0","0.7.4"),"invalid/downgrade version");
 require(commitSuffix("abc1234")==" (abc1234)"&&commitSuffix("").isEmpty(),"commit display suffix");
 QTemporaryDir folder;require(folder.isValid(),"temp folder");
#ifdef Q_OS_WIN
 const QString prefix="SoundCurrent-EQ-",suffix="-windows-x64-setup.exe";
#else
 const QString prefix="soundcurrent-eq_",suffix="_amd64.deb";
#endif
 for(const QString version:{QString("0.7.3"),QString("0.7.6"),QString("0.7.5")}){QFile f(folder.filePath(prefix+version+suffix));require(f.open(QIODevice::WriteOnly),"test file");f.write("fixture");}
 // Name the distribution so the result does not depend on the build machine.
 const QString debian="ID=ubuntu\nID_LIKE=debian\nVERSION_ID=\"26.04\"\n";
 require(downloadedUpdate("soundcurrent-eq","0.7.4",folder.path(),false,debian).first=="0.7.6","newest local update selection");
#ifdef Q_OS_WIN
 QFile native(folder.filePath("SoundCurrent-EQ-0.7.8-windows-x64-native-setup.exe"));require(native.open(QIODevice::WriteOnly),"native test file");native.write("fixture");native.close();
 require(downloadedUpdate("soundcurrent-eq","0.7.4",folder.path(),true).first=="0.7.8","native update selection");
 require(downloadedUpdate("soundcurrent-eq","0.7.4",folder.path()).first=="0.7.6","cable route accepted native installer");
#endif
 require(downloadedUpdate("soundcurrent-studio","0.8.3",folder.path(),false,debian).second.isEmpty(),"other app installer suggested");
#ifndef Q_OS_WIN
 {const QString fedora="ID=fedora\nVERSION_ID=44\n",rocky="ID=\"rocky\"\nID_LIKE=\"rhel centos fedora\"\nVERSION_ID=\"10.1\"\n";
  QTemporaryDir packages;require(packages.isValid(),"package folder");
  for(const QString name:{"soundcurrent-eq_0.8.0_amd64.deb","soundcurrent-eq-0.8.1-1.fc44.x86_64.rpm","soundcurrent-eq-0.8.2-1.el10.x86_64.rpm",
                          "soundcurrent-eq-0.9.0-1.fc44.aarch64.rpm","soundcurrent-eq-0.9.1-1.el10.x86_64.rpm.sha256","soundcurrent-studio-0.9.2-1.fc44.x86_64.rpm"}){
   QFile f(packages.filePath(name));require(f.open(QIODevice::WriteOnly),"package file");f.write("fixture");}
  const auto found=[&](const QString &system){return downloadedUpdate("soundcurrent-eq","0.7.4",packages.path(),false,system);};
  require(found(debian).second=="soundcurrent-eq_0.8.0_amd64.deb","Debian package selection");
  require(found(fedora).second=="soundcurrent-eq-0.8.1-1.fc44.x86_64.rpm","Fedora package selection");
  require(found("ID=fedora\nVERSION_ID=45\n").first=="0.8.1","newer Fedora package selection");
  require(found(rocky).second=="soundcurrent-eq-0.8.2-1.el10.x86_64.rpm","Enterprise Linux package selection");
  require(found("ID=rhel\nID_LIKE=\"fedora\"\nVERSION_ID=\"10.0\"\n").first=="0.8.2","RHEL package selection");
  require(found("ID=fedora\nVERSION_ID=43\n").second.isEmpty(),"unsupported Fedora offered a package");
  require(found("ID=\"almalinux\"\nID_LIKE=\"rhel centos fedora\"\nVERSION_ID=\"9.6\"\n").second.isEmpty(),"unsupported Enterprise Linux offered a package");}
#endif
 auto release=[](const QString &tag,const QString &url,bool preview=false,bool draft=false){return QJsonObject{{"tag_name",tag},{"html_url",url},{"prerelease",preview},{"draft",draft}};};
 QJsonArray releases{release("0.7.5","https://github.com/rhamenator/soundcurrent-eq/releases/tag/0.7.5"),release("0.7.8","https://example.org/",false),release("0.7.9","https://github.com/rhamenator/soundcurrent-studio/releases/tag/0.7.9"),release("preview-0.7.7","https://github.com/rhamenator/soundcurrent-eq/releases/tag/preview-0.7.7",true),release("0.7.10","https://github.com/rhamenator/soundcurrent-eq/releases/tag/0.7.10",false,true)};
 require(publishedUpdate(releases,"soundcurrent-eq","0.7.4",false)=="0.7.5","stable/draft/source filtering");
 require(publishedUpdate(releases,"soundcurrent-eq","0.7.4",true)=="0.7.7","preview selection");
#ifdef Q_OS_WIN
 {using namespace soundcurrent::updates;
  const QByteArray good(64,'a'),other(64,'b');
  auto asset=[](const QString &repo,const QString &tag,const QString &name,qint64 size,const QString &digest=QString()){
   QJsonObject o{{"name",name},{"size",size},{"state","uploaded"},{"browser_download_url","https://github.com/rhamenator/"+repo+"/releases/download/"+tag+"/"+name}};if(!digest.isEmpty())o["digest"]=digest;return o;};
  auto published=[&](const QString &repo,const QString &tag,const QString &version,const QJsonArray &assets,bool preview=false){
   return QJsonObject{{"tag_name",tag},{"html_url","https://github.com/rhamenator/"+repo+"/releases/tag/"+tag},{"prerelease",preview},{"draft",false},{"assets",assets}};};
  const QString name="SoundCurrent-EQ-0.7.6-windows-x64-setup.exe";
  QJsonArray list{published("soundcurrent-eq","v0.7.6","0.7.6",{asset("soundcurrent-eq","v0.7.6",name,1000,"sha256:"+QString(good)),asset("soundcurrent-eq","v0.7.6","SHA256SUMS",200),asset("soundcurrent-eq","v0.7.6","SHA256SUMS.sig",89)}),
                  published("soundcurrent-eq","v0.7.5","0.7.5",{asset("soundcurrent-eq","v0.7.5","SoundCurrent-EQ-0.7.5-windows-x64-setup.exe",900),asset("soundcurrent-eq","v0.7.5","SHA256SUMS",200),asset("soundcurrent-eq","v0.7.5","SHA256SUMS.sig",89)})};
  auto found=installerAsset(list,"soundcurrent-eq","0.7.4",false,false);
  require(found.valid() && found.version=="0.7.6" && found.name==name && found.size==1000 && found.digest==good,"published installer selection");
  require(!installerAsset(list,"soundcurrent-eq","0.7.4",false,true).valid(),"cable installer offered to native route");
  require(!installerAsset(list,"soundcurrent-studio","0.7.4",false,false).valid(),"other app installer offered");
  require(!installerAsset(list,"soundcurrent-eq","0.7.6",false,false).valid(),"current version offered");
  QJsonArray foreign{published("soundcurrent-eq","v0.7.6","0.7.6",{QJsonObject{{"name",name},{"size",1000},{"browser_download_url","https://example.org/"+name}},asset("soundcurrent-eq","v0.7.6","SHA256SUMS",200),asset("soundcurrent-eq","v0.7.6","SHA256SUMS.sig",89)})};
  require(!installerAsset(foreign,"soundcurrent-eq","0.7.4",false,false).valid(),"foreign download host accepted");
  QJsonArray noSums{published("soundcurrent-eq","v0.7.6","0.7.6",{asset("soundcurrent-eq","v0.7.6",name,1000),asset("soundcurrent-eq","v0.7.6","SHA256SUMS.sig",89)})};
  QJsonArray unsignedRelease{published("soundcurrent-eq","v0.7.6","0.7.6",{asset("soundcurrent-eq","v0.7.6",name,1000),asset("soundcurrent-eq","v0.7.6","SHA256SUMS",200)})};
  require(!installerAsset(unsignedRelease,"soundcurrent-eq","0.7.4",false,false).valid(),"release without signature offered");
  require(!installerAsset(noSums,"soundcurrent-eq","0.7.4",false,false).valid(),"release without checksums offered");
  QJsonArray newerBroken=list;newerBroken.append(published("soundcurrent-eq","v0.7.7","0.7.7",{}));
  require(!installerAsset(newerBroken,"soundcurrent-eq","0.7.4",false,false).valid(),"older installer offered over newer release");
  const QByteArray sums=good+"  "+name.toUtf8()+"\n"+other+"  other.exe\n";
  require(checksumFor(sums,name)==good && checksumFor(good+" *"+name.toUtf8(),name)==good,"checksum parsing");
  require(checksumFor(sums+other+"  "+name.toUtf8()+"\n",name).isEmpty(),"conflicting checksum accepted");
  require(verifyInstaller(found,1000,good,sums)==Verdict::Genuine,"genuine installer rejected");
  require(verifyInstaller(found,999,good,sums)==Verdict::WrongSize,"wrong size accepted");
  require(verifyInstaller(found,1000,other,sums)==Verdict::ChecksumMismatch,"tampered installer accepted");
  require(verifyInstaller(found,1000,good,other+"  other.exe\n")==Verdict::ChecksumMissing,"missing checksum accepted");
  auto badDigest=found;badDigest.digest=other;require(verifyInstaller(badDigest,1000,good,sums)==Verdict::DigestMismatch,"GitHub digest mismatch accepted");
  require(trustedRedirect(QUrl("https://release-assets.githubusercontent.com/x"))&&trustedRedirect(QUrl("https://objects.githubusercontent.com/x")),"GitHub asset redirect refused");
  require(!trustedRedirect(QUrl("http://objects.githubusercontent.com/x"))&&!trustedRedirect(QUrl("https://example.org/x"))&&!trustedRedirect(QUrl("https://evilgithubusercontent.com/x")),"untrusted redirect accepted");
  // Throwaway test key, not the release key: generated once for this test only.
  const auto testKey=decodePublicKey("nwgyX4nbND//k3G0M2RW7gJdrfY3VheEObScR/HymUl9BQu7OmRTvdJjoxV8V6PitlvfSFGs7yXYraNKn0/E3Q==");
  const auto testSignature=decodeSignature("dYJwaPnbkdsk0tHKy1Z9ohBKL6NpSP+4UDfJqsZyGCWIHGIVCqgUyja9kFsztajZIIwrD7MUIGiokNVTXuw4yg==\n");
  const QByteArray signedSums=good+"  "+name.toUtf8()+"\n";
  require(testKey.size()==64 && testSignature.size()==64,"key/signature decoding");
  require(releaseSignatureValid(testKey,signedSums,testSignature),"valid release signature rejected");
  require(!releaseSignatureValid(testKey,signedSums+"x",testSignature),"signature accepted for altered SHA256SUMS");
  auto flipped=testSignature;flipped[10]=char(flipped[10]^1);require(!releaseSignatureValid(testKey,signedSums,flipped),"altered signature accepted");
  auto otherKey=testKey;otherKey[5]=char(otherKey[5]^1);require(!releaseSignatureValid(otherKey,signedSums,testSignature),"signature accepted for another key");
  require(!releaseSignatureValid(QByteArray(),signedSums,testSignature) && decodePublicKey("").isEmpty() && decodeSignature("not base64!").isEmpty(),"missing key or signature accepted");
  require(authenticode(QCoreApplication::applicationFilePath())!=Signature::Invalid,"unsigned test binary reported invalid");
  QFile fake(folder.filePath("fake.exe"));require(fake.open(QIODevice::WriteOnly),"fake file");fake.write("MZ not really");fake.close();
  require(authenticode(fake.fileName())==Signature::Unsigned,"unsigned file not reported unsigned");}
#endif
 std::cout<<"PASS: update version ordering, local package selection, app isolation, published preview/draft/source policy, installer checksum and release-signature verification; no network or installation performed\n";return 0;
}catch(const std::exception &e){std::cerr<<e.what()<<'\n';return 1;}}
