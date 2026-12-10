#include "detent_slider.h"
#include "microphone_access.h"
// SPDX-License-Identifier: GPL-3.0-only
#include "analysis_panel.h"
#ifndef Q_OS_WIN
#include "analysis_capture.h"
#endif
#include "update_panel.h"
#include <QApplication>
#include <QWheelEvent>
#include <QMouseEvent>
#include <QCheckBox>
#include <QComboBox>
#include <QDoubleSpinBox>
#include <QPushButton>
#include <QTemporaryDir>
#include <QFile>
#include <QThread>
#include <QNetworkReply>
#include <QDialog>
#include <QTabWidget>
#include <QLabel>
#include <QProcess>
#include <QSettings>
#include <QJsonDocument>
#include <QElapsedTimer>
#include <cmath>
#include <cstring>
#include <numbers>
#include <random>
#include <iostream>
#include <stdexcept>
using namespace soundcurrent::analysis;
static void check(bool okay,const char *message){if(!okay)throw std::runtime_error(message);}
static void events(int ms=0){QElapsedTimer timer;timer.start();do{QApplication::processEvents();if(ms)QThread::msleep(2);}while(timer.elapsed()<ms);}
// Waits for something that depends on a timer, so a slow machine is not a failure.
template<class Done> static bool eventsUntil(Done done,int limit=15000){QElapsedTimer timer;timer.start();while(!done()&&timer.elapsed()<limit)events(20);return done();}
static QByteArray tone(double hz,double level=.5,bool opposite=false,int frames=16384){QByteArray pcm(frames*4,0);for(int i=0;i<frames;++i){const auto sample=std::int16_t(std::lround(32767*level*std::sin(2*std::numbers::pi*hz*i/48000.)));for(int c=0;c<2;++c){const auto raw=std::uint16_t(opposite && c==1?-sample:sample);pcm[4*i+2*c]=char(raw&255);pcm[4*i+2*c+1]=char(raw>>8);}}return pcm;}
static QByteArray noise(bool shaped=false){std::mt19937 random(42);std::uniform_real_distribution<double> value(-.2,.2);QByteArray pcm(16384*4,0);double low=0;for(int i=0;i<16384;++i){double x=value(random);low=.97*low+.03*x;if(shaped)x=.5*x+3*low;auto raw=std::uint16_t(std::int16_t(x*32767));for(int c=0;c<2;++c){pcm[4*i+2*c]=char(raw&255);pcm[4*i+2*c+1]=char(raw>>8);}}return pcm;}
class Reply : public QNetworkReply {
public:
 Reply(const QNetworkRequest &request,QByteArray payload,QObject *parent):QNetworkReply(parent),payload_(std::move(payload)){setRequest(request);setUrl(request.url());open(QIODevice::ReadOnly);setAttribute(QNetworkRequest::HttpStatusCodeAttribute,200);QTimer::singleShot(0,this,[this]{emit readyRead();setFinished(true);emit finished();});}
 void abort() override {setError(OperationCanceledError,"test abort");setFinished(true);emit finished();}
 qint64 bytesAvailable() const override {return payload_.size()-offset_+QNetworkReply::bytesAvailable();}
protected:
 qint64 readData(char *out,qint64 max) override {auto n=std::min(max,qint64(payload_.size()-offset_));if(n<=0)return -1;std::memcpy(out,payload_.constData()+offset_,std::size_t(n));offset_+=n;return n;}
private:QByteArray payload_;qint64 offset_=0;
};
int main(int argc,char **argv){soundcurrent::microphone::permit(true);QApplication app(argc,argv);QTemporaryDir temporary;app.setOrganizationName("SoundCurrentAnalysisTests");app.setApplicationName("isolated");QSettings::setDefaultFormat(QSettings::IniFormat);QSettings::setPath(QSettings::IniFormat,QSettings::UserScope,temporary.path());soundcurrent::i18n::Runtime language;language.initialize(!app.arguments().contains("--language"),{},qEnvironmentVariable("SOUNDCURRENT_TEST_FORMAT_LOCALE"));if(qEnvironmentVariableIsSet("SOUNDCURRENT_TEST_UI_SCALE")){auto font=app.font();font.setPointSizeF(font.pointSizeF()*qEnvironmentVariable("SOUNDCURRENT_TEST_UI_SCALE").toDouble());app.setFont(font);}try{

#ifndef Q_OS_WIN
 {
  soundcurrent::microphone::permit(false);Capture blocked;bool denied=false;
  blocked.onError=[&](const QString&){denied=true;};blocked.start("synthetic-only");
  check(denied && !blocked.running(),"Disabled microphone capture started");
  const auto oldPath=qgetenv("PATH");QTemporaryDir fixture;
  QFile shim(fixture.filePath("parec"));check(shim.open(QIODevice::WriteOnly),"Capture shim unavailable");
  shim.write("#!/bin/sh\nexec /usr/bin/sleep 60\n");shim.close();shim.setPermissions(QFile::ReadOwner|QFile::WriteOwner|QFile::ExeOwner);
  qputenv("PATH",fixture.path().toUtf8()+":"+oldPath);
  soundcurrent::microphone::permit(true);Capture revocable;revocable.start("synthetic-only");events(30);
  check(revocable.running(),"Synthetic capture did not start");soundcurrent::microphone::permit(false);events(100);
  check(!revocable.running(),"Revocation left microphone capture running");qputenv("PATH",oldPath);
  soundcurrent::microphone::permit(true);
 }
#endif
#ifndef Q_OS_WIN
 if(app.arguments().contains("--live-loopback")){
     auto command=[](const QString &program,const QStringList &args){QProcess p;p.start(program,args);check(p.waitForStarted(3000) && p.waitForFinished(5000) && p.exitCode()==0,"loopback fixture command failed");return QString::fromUtf8(p.readAllStandardOutput()).trimmed();};
     const auto before=command("pactl",{"get-default-sink"});const auto sink="sc_scope_fixture_"+QString::number(QCoreApplication::applicationPid());
     const auto module=command("pactl",{"load-module","module-null-sink","sink_name="+sink,"rate=48000","channels=2"});
     Capture capture;QProcess player;bool received=false;Engine monitor;
     try {
         capture.onPcm=[&](const QByteArray &bytes){if(monitor.push(bytes,View::Spectrum) && monitor.db[80]>-7 && monitor.db[80]<-5)received=true;};
         capture.start(sink,true);events(100);player.start("pacat",{"--playback","--raw","--device="+sink,"--format=s16le","--rate=48000","--channels=2"});check(player.waitForStarted(2000),"loopback writer failed");player.write(tone(937.5,.5,false,48000));player.closeWriteChannel();
         QElapsedTimer wait;wait.start();while(!received && wait.elapsed()<3500)events(10);
         capture.stop();check(!capture.running(),"capture did not stop");player.kill();player.waitForFinished(500);command("pactl",{"unload-module",module});
         check(received,"passive output monitor did not deliver the known tone");check(command("pactl",{"get-default-sink"})==before,"analysis changed default audio output");
     }catch(...){capture.stop();player.kill();player.waitForFinished(500);command("pactl",{"unload-module",module});throw;}
     std::cout<<"PASS: live silent PulseAudio/PipeWire loopback captured 937.5 Hz at expected level; capture stopped, fixture removed, default output unchanged\n";return 0;
 }
#endif
 Settings settings;check(settings.valid(),"default settings invalid");check(Settings::parse(settings.json()).has_value(),"settings round-trip failed");
 for(const auto &key:{"view","rate","fft","palette","scale","layout","channel","amplitude","instrument"}){auto bad=settings.json();bad[key]=-1;check(!Settings::parse(bad),"invalid enum/rate accepted");bad=settings.json();bad[key]=1.5;check(!Settings::parse(bad),"fractional integer accepted");}
 auto tooLong=settings;tooLong.rate=16000;tooLong.fft=8192;tooLong.high=0;check(!tooLong.valid(),"unstable >250 ms FFT window accepted");settings.high=0;check(settings.valid() && settings.upper()==24000,"automatic bandwidth");
 auto legacy=Settings::parsePreset("sample_rate=48000\nfft=4096\npalette=amber\nscale=octave\nmax_freq=Auto\nlayout=stereo\ndisplay=room\namplitude=linear\nmono_channel=left\nhistory=30\nscroll=2.0\nsensitivity=90\ngrid=1\npeak_hold=1\naverage=1\nmusic_mode=1\n");
 check(legacy && legacy->view==5 && legacy->palette==4 && legacy->scale==2 && legacy->channel==1 && legacy->high==0 && legacy->music && legacy->peaks,"C++ spectrogram preset compatibility");
 check(!Settings::parsePreset("sample_rate=48000\nfft=4096\nsensitivity=oops\n"),"malformed legacy number accepted");
 check(!Settings::parsePreset("sample_rate=48000\nfft=4096\nfft=8192\n"),"duplicate preset keys accepted");
 Engine engine;const auto signal=tone(937.5);check(engine.push(signal,View::Spectrum),"tone analysis rejected");const auto peak=std::max_element(engine.db.begin(),engine.db.end())-engine.db.begin();check(peak==80 && std::abs(engine.db[peak]+6.0206)<.05,"Hann/coherent-gain spectrum normalization or frequency incorrect");
 check(engine.push(tone(937.5,.5,true),View::Spectrum) && std::abs(engine.db[80]+6.0206)<.05,"opposite stereo polarity cancelled the spectrum");check(engine.correlation<-.99,"negative correlation not detected");
 const auto fftCalls=engine.fftCalls;check(engine.push(signal,View::Waveform) && engine.push(signal,View::Vectorscope),"time-domain views rejected audio");check(engine.fftCalls==fftCalls,"waveform/vectorscope ran unnecessary FFTs");
 check(!engine.push(signal.left(7),View::Spectrum),"partial stereo PCM accepted");
 check(displayNumber(.00055,3,QLocale::c())=="0.00055","small levels lost readable precision");
 check(formatFrequency(500,QLocale::c())=="500 Hz" && formatFrequency(999,QLocale::c())=="999 Hz" &&
       formatFrequency(1000,QLocale::c())=="1 kHz" && formatFrequency(12500,QLocale::c())=="12.5 kHz","human frequency unit thresholds");
 check(formatFrequency(1500,QLocale("de_DE"))=="1,5 kHz" && formatFrequency(.125,QLocale::c())=="0.125 Hz","localized frequency decimals");
 for(const auto &locale:{QLocale::c(),QLocale("ar_EG"),QLocale("fr_FR")})for(double hz:{.001,20.,999.,1000.,20000.,96000.}){
     const auto text=formatFrequency(hz,locale);check(!text.contains("e+",Qt::CaseInsensitive) && !text.contains("e-",Qt::CaseInsensitive),"scientific notation returned to frequency labels");}
 Settings axis;axis.scale=0;axis.low=0;axis.high=20000;
 const auto linearTicks=frequencyAxisTicks(axis,600,70);check(linearTicks.size()>=3,"linear axis has too few labels");
 const double delta=linearTicks[1]-linearTicks[0];for(std::size_t i=2;i<linearTicks.size();++i)check(std::abs((linearTicks[i]-linearTicks[i-1])-delta)<1e-8,"linear labels use nonlinear intervals");
 axis.low=20;axis.scale=2;const auto octaveTicks=frequencyAxisTicks(axis,900,28);
 check(octaveTicks.size()>=5,"octave labels missing");for(std::size_t i=1;i<octaveTicks.size();++i)check(std::abs(octaveTicks[i]/octaveTicks[i-1]-2)<1e-9,"octave labels are not octave steps");
 axis.scale=1;const auto logTicks=frequencyAxisTicks(axis,900,28);check(logTicks.front()==20 && logTicks.back()==20000,"log axis bounds changed");
 check(std::find(logTicks.begin(),logTicks.end(),1000.)!=logTicks.end(),"log scale lost readable decade labels");
 Settings rasterSettings;rasterSettings.low=0;rasterSettings.high=24000;rasterSettings.scale=0;
 std::vector<double> bins(2049,-120.);bins[853]=-3.;
 const auto compressed=spectrogramColumn(bins,rasterSettings,200);
 check(*std::max_element(compressed.begin(),compressed.end())>-4.,"narrow high-frequency peak lost when compressing FFT bins");
 rasterSettings.high=1000;rasterSettings.scale=1;rasterSettings.low=20;
 for(int i=0;i<int(bins.size());++i)bins[i]=-.25*i;
 const auto detailed=spectrogramColumn(bins,rasterSettings,1200);
 bool interpolated=false;for(double db:detailed)if(std::abs(db*4-std::round(db*4))>1e-6)interpolated=true;
 check(interpolated && detailed.size()==1200,"enlarged spectrogram still uses nearest FFT bins");
 Settings down;down.rate=16000;down.high=0;down.fft=2048;engine.configure(down);check(engine.push(tone(12000),View::Spectrum),"resampling failed");check(*std::max_element(engine.db.begin(),engine.db.end())<-45,"downsampling aliases above Nyquist");
 for(int rate:{16000,22050,24000,32000,44100,48000,88200,96000}){auto s=Settings{};s.rate=rate;s.high=0;s.fft=2048;engine.configure(s);check(engine.push(tone(1000),View::Spectrum),"analysis rate failed");auto i=std::max_element(engine.db.begin(),engine.db.end())-engine.db.begin();check(std::abs(engine.frequencyAt(i)-1000)<double(rate)/s.fft,"resampled tone frequency incorrect");}
 Settings tuner;engine.configure(tuner);check(engine.push(tone(440),View::Tuner),"tuner rejected audio");check(engine.pitch.midi==69 && std::abs(engine.pitch.cents)<8,"tuner A4 inaccurate");tuner.instrument=1;engine.configure(tuner);engine.push(tone(110),View::Tuner);check(engine.pitch.midi==45 && std::abs(engine.pitch.cents)<8,"instrument tuning not applied");
 {auto chordTone=[&](std::initializer_list<double> hz){QByteArray pcm(16384*4,0);auto *out=reinterpret_cast<std::int16_t *>(pcm.data());for(int i=0;i<16384;++i){double v=0;for(double f:hz)v+=std::sin(2*std::numbers::pi*f*i/48000.);const auto s=std::int16_t(std::lround(32767*.15*v));out[2*i]=s;out[2*i+1]=s;}return pcm;};
  auto chords_heap=std::make_unique<Engine>();Engine &chords=*chords_heap;Settings cs;chords.configure(cs);
  const auto cMajor=chordTone({261.63,329.63,392.});for(int n=0;n<60;++n)chords.push(cMajor,View::Tuner);check(chords.chord.root==0 && chords.chord.quality==0,"C major chord not detected");
  chords.chord={};const auto aMinor=chordTone({220.,261.63,329.63});for(int n=0;n<80;++n)chords.push(aMinor,View::Tuner);check(chords.chord.root==9 && chords.chord.quality==1,"A minor chord not detected");
  const auto single=tone(440);for(int n=0;n<80;++n)chords.push(single,View::Tuner);check(chords.chord.root<0,"single note reported as a chord");
  {auto music_heap=std::make_unique<Engine>();Engine &music=*music_heap;Settings ms;music.configure(ms);const auto cmaj=chordTone({261.63,329.63,392.});for(int n=0;n<60;++n)music.push(cmaj,View::Tuner);
   check(music.tunerState==TunerState::Chord,"chord state not reported");
   QByteArray noiseBytes(16384*4,0);auto *np=reinterpret_cast<std::int16_t *>(noiseBytes.data());unsigned seed=12345;for(int i=0;i<16384;++i){seed=seed*1664525u+1013904223u;const auto s=std::int16_t(int(seed>>16)%6000-3000);np[2*i]=s;np[2*i+1]=s;}
   music.frameSeconds=.05;music.push(noiseBytes,View::Tuner);check(music.tunerState==TunerState::Chord,"chord not held briefly after it disappears");
   for(int n=0;n<80;++n)music.push(noiseBytes,View::Tuner);check(music.tunerState==TunerState::Unclear && music.chord.root<0,"noise not reported as no clear pitch");
   QByteArray silence(16384*4,0);for(int n=0;n<20;++n)music.push(silence,View::Tuner);check(music.tunerState==TunerState::Silent,"silence not reported");}
  {auto focus_heap=std::make_unique<Engine>();Engine &focus=*focus_heap;Settings fs;fs.instrument=2;focus.configure(fs);   // bass guitar: ignore non-bass instruments in the mix
   QByteArray mix(16384*4,0);auto *mp=reinterpret_cast<std::int16_t *>(mix.data());for(int i=0;i<16384;++i){const double v=.3*std::sin(2*std::numbers::pi*55.*i/48000.)+.1*std::sin(2*std::numbers::pi*1000.*i/48000.)+.1*std::sin(2*std::numbers::pi*1317.*i/48000.);const auto q=std::int16_t(std::lround(32767*v));mp[2*i]=q;mp[2*i+1]=q;}
   for(int n=0;n<30;++n)focus.push(mix,View::Tuner);check(focus.pitch.midi==33 && std::abs(focus.pitch.cents)<15,"bass focus did not find the bass note in a mix");check(focus.chord.root<0,"bass focus reported a chord");}
  {auto lowBass_heap=std::make_unique<Engine>();Engine &lowBass=*lowBass_heap;Settings lb;lowBass.configure(lb);QByteArray lowNote(16384*4,0);auto *lp=reinterpret_cast<std::int16_t *>(lowNote.data());   // E1 (41.2 Hz) with harmonics
   for(int i=0;i<16384;++i){double v=0;for(int k=1;k<=6;++k)v+=std::sin(2*std::numbers::pi*41.2*k*i/48000.)*(k==1?1.:.8/k);const auto q=std::int16_t(std::lround(32767*.2*v));lp[2*i]=q;lp[2*i+1]=q;}
   for(int n=0;n<20;++n)lowBass.push(lowNote,View::Tuner);bool lowHas=false;for(const auto &n:lowBass.noteHistory.back().notes)if(n.midi==28)lowHas=true;
   check(lowHas,"low E1 bass note was not found on the note display");check(lowBass.pitch.midi==28 && std::abs(lowBass.pitch.cents)<35,"low E1 bass note not identified accurately");}
  {auto fretted_heap=std::make_unique<Engine>();Engine &fretted=*fretted_heap;Settings fr;fr.instrument=2;fretted.configure(fr);QByteArray note(16384*4,0);auto *fp=reinterpret_cast<std::int16_t *>(note.data());for(int i=0;i<16384;++i){const auto q=std::int16_t(std::lround(32767*.4*std::sin(2*std::numbers::pi*92.5*i/48000.)));fp[2*i]=q;fp[2*i+1]=q;}
   for(int n=0;n<20;++n)fretted.push(note,View::Tuner);check(fretted.pitch.midi==42 && std::abs(fretted.pitch.cents)<15,"fretted bass note was snapped to an open string");}
  {auto has=[](const NoteFrame &f,int midi){for(const auto &n:f.notes)if(n.midi==midi)return true;return false;};
   auto roll_heap=std::make_unique<Engine>();Engine &roll=*roll_heap;Settings rs;roll.configure(rs);const auto cmaj2=chordTone({261.63,329.63,392.});for(int n=0;n<10;++n)roll.push(cmaj2,View::Tuner);
   check(roll.pitch.midi==60 || roll.pitch.midi==64 || roll.pitch.midi==67,"loudest note of a chord was not one of its notes");
   check(!roll.noteHistory.empty() && has(roll.noteHistory.back(),60) && has(roll.noteHistory.back(),64) && has(roll.noteHistory.back(),67),"note display missed the C major notes");
   auto harmonics_heap=std::make_unique<Engine>();Engine &harmonics=*harmonics_heap;harmonics.configure(rs);const auto rich=chordTone({220.,440.,660.,880.});
   QByteArray weighted(16384*4,0);auto *wp=reinterpret_cast<std::int16_t *>(weighted.data());for(int i=0;i<16384;++i){double v=0;for(int k=1;k<=4;++k)v+=std::sin(2*std::numbers::pi*220.*k*i/48000.)/k;const auto q=std::int16_t(std::lround(32767*.25*v));wp[2*i]=q;wp[2*i+1]=q;}(void)rich;
   for(int n=0;n<10;++n)harmonics.push(weighted,View::Tuner);
   check(has(harmonics.noteHistory.back(),57) && !has(harmonics.noteHistory.back(),69) && !has(harmonics.noteHistory.back(),76),"harmonics shown as separate notes");
   check(roll.noteHistory.size()<=1300,"note history not bounded");
   {auto blip_heap=std::make_unique<Engine>();Engine &blip=*blip_heap;blip.configure(rs);for(int n=0;n<10;++n)blip.push(cmaj2,View::Tuner);const auto flash=chordTone({880.});blip.push(flash,View::Tuner);
    check(!has(blip.noteHistory.back(),81),"a one-frame blip was shown as a note");for(int n=0;n<4;++n)blip.push(flash,View::Tuner);check(has(blip.noteHistory.back(),81),"a sustained note was not shown");}
   {auto arp_heap=std::make_unique<Engine>();Engine &arp=*arp_heap;arp.configure(rs);const int notes[]={261,329,392,329};   // C major arpeggio, one note every 0.2 s
    for(int round=0;round<3;++round)for(int f:notes){const auto one=chordTone({double(f)});for(int n=0;n<4;++n)arp.push(one,View::Tuner);}
    check(arp.chord.root==0 && arp.chord.quality==0,"arpeggiated C major was not recognized");}
   {auto stereo_heap=std::make_unique<Engine>();Engine &stereo=*stereo_heap;Settings ss;stereo.configure(ss);   // 220 Hz in both channels (lead), a louder 330 Hz only in the left channel (backing)
    QByteArray two(16384*4,0);auto *tp=reinterpret_cast<std::int16_t *>(two.data());for(int i=0;i<16384;++i){const double centre=.25*std::sin(2*std::numbers::pi*220.*i/48000.),left=.35*std::sin(2*std::numbers::pi*330.*i/48000.);tp[2*i]=std::int16_t(std::lround(32767*(centre+left)));tp[2*i+1]=std::int16_t(std::lround(32767*centre));}
    for(int n=0;n<12;++n)stereo.push(two,View::Tuner);
    const auto &last=stereo.noteHistory.back();bool leftBacking=false,centreLead=false;for(const auto &n:last.notes){if(n.midi==64 && n.side<0)leftBacking=true;if(n.midi==57 && n.side==0)centreLead=true;}
    check(leftBacking && centreLead,"left-only note was not marked as backing, or the centre note was not marked as lead");
    check(stereo.pitch.midi==57,"main note was not the centre note");}
   {auto guitar_heap=std::make_unique<Engine>();Engine &guitar=*guitar_heap;Settings gs;gs.instrument=1;guitar.configure(gs);const auto gc=chordTone({261.63,329.63,392.});for(int n=0;n<40;++n)guitar.push(gc,View::Tuner);check(guitar.chord.root==0 && guitar.chord.quality==0,"guitar chord not detected with Guitar selected");}
   {auto mix=[](std::initializer_list<std::pair<double,double>> parts){QByteArray b(16384*4,0);auto *o=reinterpret_cast<std::int16_t *>(b.data());for(int i=0;i<16384;++i){double v=0;for(const auto &pr:parts)v+=pr.second*std::sin(2*std::numbers::pi*pr.first*i/48000.);const auto q=std::int16_t(std::lround(32767*v));o[2*i]=q;o[2*i+1]=q;}return b;};
    auto suffixIs=[](const Chord &c,const char *name){return std::strcmp(chordQualitySuffix(c.quality),name)==0;};
    auto run=[&](const QByteArray &audio,int frames=40){auto e=std::make_unique<Engine>();Settings st;e->configure(st);for(int n=0;n<frames;++n)e->push(audio,View::Tuner);return e;};
    {auto e=run(mix({{130.81,.15},{196.,.15},{246.94,.15},{293.66,.15},{329.63,.15}}));check(e->chord.root==0 && suffixIs(e->chord,"maj9"),"Cmaj9 was not named");}
    {auto e=run(mix({{130.81,.15},{220.,.15},{293.66,.15},{329.63,.15},{392.,.15}}));check(e->chord.root==0 && suffixIs(e->chord,"6/9"),"C6/9 was not named");}
    {auto e=run(mix({{246.94,.15},{293.66,.15},{349.23,.15},{415.30,.15}}));check(suffixIs(e->chord,"dim7"),"diminished seventh was not named");}
    {auto e=run(mix({{130.81,.04},{261.63,.012},{392.,.2},{329.63,.2},{493.88,.2}}));check(e->chord.root==0 && suffixIs(e->chord,"maj7"),"quiet bass C did not turn Em into Cmaj7");}
    {auto e=run(mix({{98.,.1},{196.,.03},{294.,.02},{349.23,.2},{440.,.2},{523.25,.2}}));check(e->chord.root==5 && e->chord.bass==7,"F over G bass was not recognized");}
    {auto loud_heap=std::make_unique<Engine>();Engine &loud=*loud_heap;Settings st;loud.configure(st);auto quiet_heap=std::make_unique<Engine>();Engine &quiet=*quiet_heap;quiet.configure(st);quiet.noteRangeDb=30;const auto audio=mix({{261.63,.2},{329.63,.2},{392.,.2},{493.88,.01}});
     for(int n=0;n<12;++n){loud.push(audio,View::Tuner);quiet.push(audio,View::Tuner);}
     check(!has(loud.noteHistory.back(),71) && has(quiet.noteHistory.back(),71),"Show quiet notes did not reveal the weak note");}}
   roll.resetAverage();check(roll.noteHistory.empty() && !roll.held && roll.chord.root<0 && roll.tunerState==TunerState::Silent,"reset did not clear the note display and held reading");}}
 Settings cumulative;engine.configure(cumulative);engine.resetAverage();engine.push(signal,View::Microphone);engine.push(tone(937.5,.25),View::Microphone);const double expected=10*std::log10((.25+.0625)/2);check(std::abs(engine.averaged[80]-expected)<.05,"cumulative power average incorrect");
 // The toolbar selection supersedes the last settings application, including legacy split preferences.
 {Panel first;Settings selected;selected.view=int(View::Spectrum);check(first.applySettings(selected),"persisted settings rejected");
  first.findChild<QComboBox *>("analysisView")->setCurrentIndex(int(View::Waveform));
  Panel reopened;check(reopened.view()==View::Waveform,"toolbar view lost on restart after applying settings");
  check(Settings::parse(QJsonDocument::fromJson(QSettings().value("analysis/settings").toByteArray()).object())->view==int(View::Waveform),"serialized and toolbar view preferences disagree");}
 {Settings legacyView;legacyView.view=int(View::Spectrum);QSettings().setValue("analysis/settings",QJsonDocument(legacyView.json()).toJson());QSettings().setValue("analysis/view",int(View::Tuner));
  Panel migrated;check(migrated.view()==View::Tuner,"newer legacy toolbar view was ignored");}
 {QSettings().setValue("analysis/nowPlaying",true);Panel restored;auto *saved=restored.findChild<QCheckBox *>("analysisShowNowPlaying");check(saved && saved->isChecked(),"saved Show now playing preference not restored in its checkbox");QSettings().setValue("analysis/nowPlaying",false);}
 QSettings().remove("analysis");
 // Real narrow-tone captures at coarse FFT resolution must not fabricate broadband coverage.
 {Panel narrow;narrow.resize(800,600);narrow.microphoneSources=[] {return QVector<QPair<QString,QString>>{{"ref","Reference"},{"mic","Microphone"}};};
  narrow.show();events();Settings coarse;coarse.fft=512;coarse.view=int(View::Microphone);check(narrow.applySettings(coarse),"coarse FFT setting rejected");
  auto *mic=narrow.findChild<QComboBox *>("analysisSource");mic->setCurrentIndex(1);
  for(int i=0;i<25;++i){events(45);narrow.pushPcm(tone(93.75));}check(narrow.captureReference(),"narrow reference capture failed");mic->setCurrentIndex(2);
  for(int i=0;i<25;++i){events(45);narrow.pushPcm(tone(93.75));}check(!narrow.microphoneProfile(),"single tone fabricated a broadband microphone profile");narrow.hide();}
 QSettings().remove("analysis");
 Panel panel;panel.resize(800,600);int activity=0;bool active=false;panel.onActivity=[&](const QString &,bool on){++activity;active=on;};bool connected=true;panel.microphoneSources=[&connected] {return connected?QVector<QPair<QString,QString>>{{"reference","Reference mic"},{"target","Target mic"}}:QVector<QPair<QString,QString>>{};};
 const auto inactive=panel.engine().fftCalls;panel.pushPcm(signal);check(panel.engine().fftCalls==inactive && !active,"hidden canvas analyzed audio");panel.show();events();check(active,"visible canvas not activated");panel.setView(View::Spectrum);panel.pushPcm(signal);eventsUntil([&]{return panel.engine().fftCalls>inactive;},2000);check(panel.engine().fftCalls>inactive,"visible spectrum did not analyze");
 panel.setView(View::Waterfall);panel.resize(1100,850);events();panel.grab();
 const auto largeRaster=panel.historyPixelSize();check(largeRaster.height()>256 && largeRaster.width()>600,"spectrogram remains a fixed low-resolution bitmap");
 check(largeRaster.width()<=2048 && largeRaster.height()<=2048,"spectrogram history allocation exceeds its bound");
 panel.resize(800,600);events();panel.grab();check(panel.historyPixelSize().height()<largeRaster.height(),"spectrogram ignores display resize");
 panel.setView(View::Spectrum);
 const auto visibleCalls=panel.engine().fftCalls;panel.hide();events();panel.pushPcm(signal);check(!active && panel.engine().fftCalls==visibleCalls,"hidden tab retained analysis");panel.show();events();panel.setView(View::Waveform);events(45);const auto timeCalls=panel.engine().fftCalls;panel.pushPcm(signal);check(panel.engine().fftCalls==timeCalls && !panel.engine().left.empty(),"waveform activation/FFT gate");
 auto *source=panel.findChild<QComboBox *>("analysisSource");check(source && source->count()==3,"microphone source list missing");source->setCurrentIndex(1);panel.setView(View::Microphone);
 for(int i=0;i<25;++i){events(45);panel.pushPcm(noise());}check(panel.captureReference(),"reference capture failed");source->setCurrentIndex(2);for(int i=0;i<25;++i){events(45);panel.pushPcm(noise(true));}
 auto profile=panel.microphoneProfile();check(profile && profile->kind=="microphone" && profile->response.size()>=6 && !profile->filters.isEmpty(),"relative microphone profile not proposed");
 int previousProfileBin=-1;
 for(const auto &point:profile->response){const int bin=int(std::lround(point.frequency*panel.engine().settings.fft/panel.engine().settings.rate));
     check(bin>previousProfileBin && std::abs(point.frequency-panel.engine().frequencyAt(bin))<1e-9,"profile invents or duplicates FFT frequency samples");previousProfileBin=bin;
     check(std::abs(point.db-panel.engine().relativeDb()[bin])<1e-10,"saved microphone curve differs from the scope curve");}
 check(profile->response.front().db-profile->response.back().db>6,"reference comparison lost target frequency shaping");auto parsed=soundcurrent::equipment::parse(QJsonDocument(soundcurrent::equipment::serialize(*profile)).toJson());check(parsed.response.size()==profile->response.size(),"proposed profile does not round-trip through profile editor format");
 soundcurrent::microphone::permit(false);panel.refreshSources();
 check(!panel.active() && !panel.captureReference() && !panel.microphoneProfile(),"Microphone privacy left analysis/profile actions active");
 check(!(source->model()->flags(source->model()->index(source->currentIndex(),0)) & Qt::ItemIsEnabled),"Denied microphone remains selectable");
 source->setCurrentIndex(0);check(panel.active(),"Microphone opt-out disabled playback monitoring");
 soundcurrent::microphone::permit(true);panel.refreshSources();source->setCurrentIndex(source->findData("target"));
 check(panel.active(),"Permitted microphone could not be reselected");
 connected=false;panel.refreshSources();check(!panel.active(),"disconnected microphone remained active");const auto disconnectedCalls=panel.engine().fftCalls;panel.pushPcm(signal);check(panel.engine().fftCalls==disconnectedCalls,"disconnected capture still analyzed");connected=true;panel.refreshSources();check(panel.active(),"reconnected microphone did not reactivate");
 panel.captureError("synthetic capture failure");check(!panel.active(),"capture failure did not stop activity");panel.hide();panel.show();events();check(panel.active(),"tab reopen did not permit capture retry");
 for(View view:{View::Waterfall,View::Spectrum,View::Waveform,View::Tuner,View::Vectorscope,View::Average,View::Microphone}){panel.setView(view);events(45);if(view==View::Microphone){for(int n=0;n<25;++n){events(45);panel.pushPcm(noise(true));}}else if(view==View::Waterfall){for(int n=0;n<35;++n){events(45);panel.pushPcm(tone(600.+n*120));}}else panel.pushPcm(signal);events();auto image=panel.grab().toImage();check(!image.isNull(),"analysis view failed to render");const auto directory=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");if(!directory.isEmpty()){QDir().mkpath(directory);check(image.save(directory+"/analysis-"+QString::number(int(view))+".png"),"could not save visual QA");}}
 if(const auto directory=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");!directory.isEmpty()){
     const auto before=panel.engine().settings;
     for(int scale=0;scale<3;++scale){auto axisSettings=before;axisSettings.view=0;axisSettings.scale=scale;check(panel.applySettings(axisSettings),"axis visual settings rejected");events(45);panel.pushPcm(signal);events();
         check(panel.grab().save(directory+"/analysis-axis-"+QString::number(scale)+".png"),"axis visual render failed");}
     panel.applySettings(before);
 }
// Settings live on the tab and apply as they change; invalid combinations are reported and keep the running analysis.
 {auto *low=dynamic_cast<soundcurrent::ui::DetentSlider *>(panel.findChild<QWidget *>("analysisLow"));auto *high=dynamic_cast<soundcurrent::ui::DetentSlider *>(panel.findChild<QWidget *>("analysisHigh"));auto *feedback=panel.findChild<QLabel *>("analysisFeedback");check(low && high && feedback,"settings controls missing");
  panel.toggleSettings();check(panel.settingsVisible(),"settings panel did not open");
  const auto old=panel.engine().settings.json();low->choose(10000);high->choose(1000);eventsUntil([&]{return !feedback->text().isEmpty();},5000);check(panel.engine().settings.json()==old && !feedback->text().isEmpty(),"invalid settings changed analyzer or failed silently");
  low->choose(100);high->choose(16000);eventsUntil([&]{return panel.engine().settings.low==100 && panel.engine().settings.high==16000 && feedback->text().isEmpty();},5000);check(panel.engine().settings.low==100 && panel.engine().settings.high==16000 && feedback->text().isEmpty(),"settings did not apply live");
  auto *scale=panel.findChild<QComboBox *>("analysisScale");scale->setCurrentIndex(2);eventsUntil([&]{return panel.engine().settings.scale==2;},5000);check(panel.engine().settings.scale==2,"quick control did not apply live");
  {auto *quickInstrument=panel.findChild<QComboBox *>("analysisInstrumentQuick");check(quickInstrument,"quick instrument control missing");panel.setView(View::Tuner);events(100);check(!quickInstrument->isHidden(),"quick instrument hidden in the Tuner view");quickInstrument->setCurrentIndex(2);eventsUntil([&]{return panel.engine().settings.instrument==2;},5000);check(panel.engine().settings.instrument==2,"quick instrument did not apply live");
  {auto *nowPlayingCheck=panel.findChild<QCheckBox *>("analysisShowNowPlaying");auto *nowPlayingLabel=panel.findChild<QLabel *>("analysisNowPlaying");check(nowPlayingCheck && nowPlayingLabel,"now playing controls missing");
   {auto *chordsCheck=panel.findChild<QCheckBox *>("analysisShowChords");check(chordsCheck && chordsCheck->isChecked(),"show chords control missing or off by default");chordsCheck->setChecked(false);events(50);chordsCheck->setChecked(true);events(50);}
   check(!nowPlayingCheck->isChecked() && nowPlayingLabel->isHidden(),"now playing must be off by default");
   nowPlayingCheck->setChecked(true);events(100);check(nowPlayingLabel->isHidden()==nowPlayingLabel->text().isEmpty(),"now playing label visibility does not match its text");
   nowPlayingCheck->setChecked(false);events(100);check(nowPlayingLabel->isHidden() && nowPlayingLabel->text().isEmpty(),"now playing not cleared when turned off");}check(panel.findChild<QComboBox *>("analysisInstrument")->currentIndex()==2,"settings instrument not synchronized");panel.setView(View::Spectrum);events(100);check(quickInstrument->isHidden(),"quick instrument shown outside the Tuner view");quickInstrument->setCurrentIndex(0);events(400);}
  auto restored=panel.engine().settings;restored.low=20;restored.high=20000;restored.scale=1;panel.applySettings(restored);check(low->value()==20 && scale->currentIndex()==1,"controls did not follow applied settings");
  const auto directory=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");if(!directory.isEmpty())panel.grab().save(directory+"/analysis-settings.png");
  {panel.setView(View::Spectrum);auto reset=panel.engine().settings;reset.low=20;reset.high=20000;reset.scale=1;panel.applySettings(reset);events(60);
   auto *target=panel.findChild<QWidget *>("analysisCanvas");check(target,"no display widget");
   if(target){const QPointF where(target->width()/2.,target->height()/2.);
    QWheelEvent zoom(where,target->mapToGlobal(where),QPoint(),QPoint(0,120),Qt::NoButton,Qt::NoModifier,Qt::NoScrollPhase,false);QApplication::sendEvent(target,&zoom);
    {const auto d=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");if(!d.isEmpty())panel.grab().save(d+"/analysis-zoomed-before.png");}
    const auto zoomed=panel.engine().settings;{const auto d=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");if(!d.isEmpty())panel.grab().save(d+"/analysis-zoomed.png");}check(zoomed.low>20 && zoomed.high<20000 && zoomed.valid(),"wheel did not zoom the frequency axis");
    QMouseEvent press(QEvent::MouseButtonPress,where,target->mapToGlobal(where),Qt::LeftButton,Qt::LeftButton,Qt::NoModifier);QApplication::sendEvent(target,&press);
    const QPointF moved=where-QPointF(120,0);QMouseEvent drag(QEvent::MouseMove,moved,target->mapToGlobal(moved),Qt::NoButton,Qt::LeftButton,Qt::NoModifier);QApplication::sendEvent(target,&drag);
    QMouseEvent release(QEvent::MouseButtonRelease,moved,target->mapToGlobal(moved),Qt::LeftButton,Qt::NoButton,Qt::NoModifier);QApplication::sendEvent(target,&release);
    check(panel.engine().settings.low>zoomed.low,"dragging left did not pan toward higher frequencies");
    QMouseEvent twice(QEvent::MouseButtonDblClick,where,target->mapToGlobal(where),Qt::LeftButton,Qt::LeftButton,Qt::NoModifier);QApplication::sendEvent(target,&twice);
    check(panel.engine().settings.low==20 && panel.engine().settings.high==20000,"double click did not reset the zoom");
    // Ctrl+wheel zooms the level axis (the dB range) and leaves the frequency range alone.
    {const auto before=panel.engine().settings;QWheelEvent level(where,target->mapToGlobal(where),QPoint(),QPoint(0,120),Qt::NoButton,Qt::ControlModifier,Qt::NoScrollPhase,false);QApplication::sendEvent(target,&level);
     eventsUntil([&]{return panel.engine().settings.sensitivity!=before.sensitivity;},2000);
     check(panel.engine().settings.sensitivity==std::clamp(before.sensitivity-6,24.,180.) && panel.engine().settings.low==before.low && panel.engine().settings.high==before.high,"Ctrl+wheel did not zoom the level axis");}}}
  {auto fast=panel.engine().settings;fast.view=0;fast.history=5;fast.speed=4;fast.scale=1;fast.low=20;fast.high=20000;check(panel.applySettings(fast),"fast history settings rejected");panel.setView(View::Waterfall);
   for(int n=0;n<70;++n){panel.pushPcm(signal);events(45);}
   auto *target=panel.findChild<QWidget *>("analysisCanvas");auto *freeze=panel.findChild<QCheckBox *>("analysisFreeze");
   if(target && freeze){const QPointF where(target->width()/2.,target->height()/2.);
    QWheelEvent back(where,target->mapToGlobal(where),QPoint(),QPoint(0,120),Qt::NoButton,Qt::ShiftModifier,Qt::NoScrollPhase,false);QApplication::sendEvent(target,&back);
    check(target->property("scrollBack").toInt()>0 && freeze->isChecked(),"scrolling back did not freeze and move in time");
    const auto shifted=panel.grab();{const auto d=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");if(!d.isEmpty())shifted.save(d+"/analysis-scrollback.png");}check(!shifted.isNull(),"scrolled-back display did not render");
    QMouseEvent twice(QEvent::MouseButtonDblClick,where,target->mapToGlobal(where),Qt::LeftButton,Qt::LeftButton,Qt::NoModifier);QApplication::sendEvent(target,&twice);
    check(target->property("scrollBack").toInt()==0 && !freeze->isChecked(),"double click did not return to live");}
   panel.setView(View::Waveform);for(int n=0;n<70;++n){panel.pushPcm(signal);events(45);}
   if(target && freeze){const QPointF where(target->width()/2.,target->height()/2.);
    QWheelEvent back(where,target->mapToGlobal(where),QPoint(),QPoint(0,120),Qt::NoButton,Qt::ShiftModifier,Qt::NoScrollPhase,false);QApplication::sendEvent(target,&back);
    check(target->property("scrollBack").toInt()>0,"waveform did not scroll back");
    check(!panel.grab().isNull(),"scrolled-back waveform did not render");freeze->setChecked(false);check(target->property("scrollBack").toInt()==0,"unfreezing did not return to live");}
   panel.setView(View::Tuner);{QByteArray chord(16384*4,0);auto *out=reinterpret_cast<std::int16_t *>(chord.data());for(int i=0;i<16384;++i){double v=0;for(double f:{261.63,329.63,392.})v+=std::sin(2*std::numbers::pi*f*i/48000.);const auto q=std::int16_t(std::lround(32767*.15*v));out[2*i]=q;out[2*i+1]=q;}
    for(int n=0;n<80;++n){panel.pushPcm(chord);events(30);}const auto d=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");if(!d.isEmpty())panel.grab().save(d+"/analysis-tuner-chord.png");}
   panel.setView(View::Spectrum);}
  {QTemporaryDir shots;const auto image=shots.filePath("display.png");check(panel.saveImage(image) && QImage(image).width()>10,"display image was not saved");}
  panel.toggleSettings();check(!panel.settingsVisible(),"settings panel did not close");}
 {QTabWidget tabs;auto *scope=new Panel;tabs.addTab(new QWidget,"Other");tabs.addTab(scope,"Analysis");tabs.resize(800,600);tabs.show();events();scope->pushPcm(signal);check(scope->engine().fftCalls==0,"unselected tab ran FFT");tabs.setCurrentIndex(1);events();scope->pushPcm(signal);eventsUntil([&]{return scope->engine().fftCalls>0;},2000);check(scope->engine().fftCalls>0,"selected tab did not run FFT");const auto calls=scope->engine().fftCalls;tabs.setCurrentIndex(0);events(50);scope->pushPcm(signal);check(scope->engine().fftCalls==calls,"tab switch did not deactivate FFT");}
 panel.hide();
 QSettings().setValue("updates/reminders",false);QSettings().setValue("updates/lastCheck",QDateTime::currentDateTimeUtc());
 soundcurrent::UpdatePanel updates("soundcurrent-eq","EQ","1.2.1",true);int requests=0;bool available=false;updates.onAvailabilityChanged=[&](bool on){available=on;};updates.requestSender=[&](const QNetworkRequest &request){check(request.attribute(QNetworkRequest::Http2AllowedAttribute).isValid() && !request.attribute(QNetworkRequest::Http2AllowedAttribute).toBool(),"update check must explicitly disable HTTP/2");++requests;return new Reply(request,"[{\"tag_name\":\"v1.2.2\",\"html_url\":\"https://github.com/rhamenator/soundcurrent-eq/releases/tag/v1.2.2\"}]",&updates);};
 eventsUntil([&]{return requests>0 && available;});check(requests==1 && available && updates.updateAvailable(),"startup update check was blocked by daily cache or reminder preference");
 QTemporaryDir download;QSettings().setValue("updates/folder",download.path());
 soundcurrent::UpdatePanel local("soundcurrent-eq","EQ","1.2.1",false);bool localAvailable=false;local.onAvailabilityChanged=[&](bool on){localAvailable=on;};
#ifdef Q_OS_WIN
 const auto installer=download.filePath("SoundCurrent-EQ-1.2.2-windows-x64-setup.exe");
#else
 // Name the package this system looks for; RPM builds run this test too.
 const auto wanted=soundcurrent::linuxPackagePattern("soundcurrent-eq",soundcurrent::hostOsRelease());
 const auto installer=download.filePath(wanted.contains("fc44")?"soundcurrent-eq-1.2.2-1.fc44.x86_64.rpm":
     wanted.contains("el10")?"soundcurrent-eq-1.2.2-1.el10.x86_64.rpm":"soundcurrent-eq_1.2.2_amd64.deb");
#endif
 QFile package(installer);check(package.open(QIODevice::WriteOnly),"local update fixture");package.write("fixture only");package.close();local.checkDownloadedUpdates();check(localAvailable,"downloaded update did not reveal shortcut");QFile::remove(installer);local.checkDownloadedUpdates();check(!localAvailable,"stale downloaded update kept shortcut visible");
#ifdef Q_OS_WIN
 {
  // In-app install: Install update is offered only once the release's signed
  // checksums verify, and a failed check never starts an installer or quits.
  // The key and signatures are throwaway test values.
  const QByteArray testKey=QByteArray::fromBase64("ibiek5IDsvJwsO89HQqZyprEYnbRLqvsUu25/ucwzFVXA8kR059fN3ZBar1eAol1kuO+qz2ign5E9dFJiJmIpA==");
  const QByteArray goodSignature("QlYMzABn2P02phVXH85fgzzyIGH+caYBTCEux3oHvbG2NwesNqc95hXMbC97CGeByXuHj2FUBksLMh0I4uuM0A==\n");
  const QByteArray otherKeySignature("W0QgZrFnULdehmHF7V+LuGgLMpIx9RJ+3Vh8In7WaP5OOFh4ZG/LgrisIua1abZVpky3CPaFBIdoUaMXQ7rkXQ==\n");
  const QByteArray genuine("SoundCurrent signed test installer\n"),tampered("SoundCurrent forged test installer\n");
  const QByteArray digest("aebbf2204b5ce2b42ed5056212975d3341997155bbcacf09875c3d746f46cfb9");
  const QByteArray sums=digest+"  SoundCurrent-EQ-1.2.2-windows-x64-setup.exe\n";
  const QByteArray base("https://github.com/rhamenator/soundcurrent-eq/releases/download/v1.2.2/");
  auto releases=[&](bool preview){return "[{\"tag_name\":\"v1.2.2\",\"prerelease\":"+QByteArray(preview?"true":"false")+
      ",\"html_url\":\"https://github.com/rhamenator/soundcurrent-eq/releases/tag/v1.2.2\",\"assets\":["
      "{\"name\":\"SoundCurrent-EQ-1.2.2-windows-x64-setup.exe\",\"size\":35,\"digest\":\"sha256:"+digest+"\",\"browser_download_url\":\""+base+"SoundCurrent-EQ-1.2.2-windows-x64-setup.exe\"},"
      "{\"name\":\"SHA256SUMS\",\"browser_download_url\":\""+base+"SHA256SUMS\"},"
      "{\"name\":\"SHA256SUMS.sig\",\"browser_download_url\":\""+base+"SHA256SUMS.sig\"}]}]";};
  struct Outcome{bool offered=false,started=false,quit=false,lockedAtLaunch=false,kept=false,hiddenAfterPreviewOff=false,topButtonInstalls=false,releasePageHidden=false,folderChooser=false;};
  auto attempt=[&](const QByteArray &signature,const QByteArray &installerBytes,bool preview,bool click,bool turnPreviewsOff=false,bool viaTopButton=false){
   QTemporaryDir folder;QSettings().setValue("updates/folder",folder.path());QSettings().setValue("updates/previews",true);
   soundcurrent::UpdatePanel panel("soundcurrent-eq","EQ","1.2.1",true);panel.releaseKey=testKey;Outcome out;
   bool asked=false;
   panel.requestSender=[&](const QNetworkRequest &request){const auto url=request.url().toString();
    if(url.startsWith("https://api.github.com/"))asked=true;
    const QByteArray payload=url.startsWith("https://api.github.com/")?releases(preview):url.endsWith(".sig")?signature:url.endsWith("/SHA256SUMS")?sums:installerBytes;
    return static_cast<QNetworkReply *>(new Reply(request,payload,&panel));};
   panel.confirmInstall=[](const QString &){return true;};
   panel.startInstaller=[&](const QString &path){out.started=true;QFile probe(path);out.lockedAtLaunch=!probe.open(QIODevice::WriteOnly|QIODevice::Append);return true;};
   panel.quitApp=[&]{out.quit=true;};
   // The check starts on a timer; then let the signature and checksum replies finish.
   check(eventsUntil([&]{return asked;}),"startup update check did not run");events(500);
   auto *install=panel.findChild<QPushButton *>("installUpdate");check(install,"install button missing");
   out.offered=!install->isHidden();
   if(turnPreviewsOff){panel.findChildren<QCheckBox *>().at(1)->setChecked(false);events(300);out.hiddenAfterPreviewOff=install->isHidden();}
   out.topButtonInstalls=panel.installReady() && panel.updateNowToolTip()==install->toolTip();
   auto *releasePage=panel.findChild<QPushButton *>("openReleaseDownloads");check(releasePage,"release page button missing");out.releasePageHidden=releasePage->isHidden();
   out.folderChooser=panel.findChildren<QPushButton *>().size()!=4; // Check, release page, update folder, Install update
   if(click&&out.offered){if(viaTopButton)panel.updateNow();else install->click();events(1000);}
   out.kept=QFile::exists(QDir(folder.path()).filePath("SoundCurrent-EQ-1.2.2-windows-x64-setup.exe"));
   QSettings().setValue("updates/previews",true);
   return out;};
  const auto good=attempt(goodSignature,genuine,false,true,false,true);
  check(good.offered && good.started && good.quit && good.kept,"signed, matching update was not installed");
  check(good.lockedAtLaunch,"installer could be rewritten while it was being launched");
  check(good.topButtonInstalls,"the app's Update button did not offer the verified install");
  check(good.releasePageHidden && !good.folderChooser,"redundant update controls stayed visible beside Install update");
  const auto otherKey=attempt(otherKeySignature,genuine,false,false);
  check(!otherKey.offered && !otherKey.topButtonInstalls,"update signed by another key was offered");
  check(!otherKey.releasePageHidden,"release downloads were hidden without a verified install");
  check(!attempt("",genuine,false,false).offered,"update without a signature was offered");
  check(!attempt("bm90IGEgc2lnbmF0dXJl\n",genuine,false,false).offered,"update with a malformed signature was offered");
  const auto forged=attempt(goodSignature,tampered,false,true);
  check(forged.offered && !forged.started && !forged.quit && !forged.kept,"installer not matching the signed checksums was run or kept");
  const auto preview=attempt(goodSignature,genuine,true,false,true);
  check(preview.offered && preview.hiddenAfterPreviewOff,"preview update stayed on offer after previews were turned off");
 }
#endif
 std::cout<<"PASS: bounded FFT/resampling, stereo polarity, tuner/instruments, cumulative reference profiles, seven views, hidden-tab shutdown, staged settings, and startup update availability\n";return 0;
 }catch(const std::exception &error){std::cerr<<error.what()<<'\n';return 1;}}
