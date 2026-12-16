// SPDX-License-Identifier: GPL-3.0-only
// Qt adapters included inside main.cpp's anonymous namespace after the shared
// device and filter types. WASAPI and Windows COM stay in windows_audio/io.cpp.
std::vector<soundcurrent::AudioEndpoint> cableEndpoints(bool capture) {
    auto all = soundcurrent::windowsAudioEndpoints(capture);
    std::erase_if(all, [](const auto &d) { return !d.virtualCable; });
    return all;
}
QString soundCurrentOutput() {
    for (const auto &d : soundcurrent::windowsAudioEndpoints(false))
        if (d.soundCurrent) return QString::fromStdWString(d.id);
    return {};
}
// Any other render endpoint (typically a third-party virtual audio device)
// that the user chose to capture with WASAPI render loopback. Empty means
// Automatic: SoundCurrent Audio, then VB-CABLE.
constexpr auto kLoopbackSourceKey = "loopbackSourceId";
// Opt-in: also offer real outputs, for a spare one with nothing connected.
constexpr auto kOutputAsSourceKey = "allowOutputAsPlaybackSource";
// VB-CABLE's primary pair, which Automatic uses when SoundCurrent Audio is absent.
bool automaticCable(const soundcurrent::AudioEndpoint &d) {
    return QString::fromStdWString(d.name).startsWith("CABLE Input (", Qt::CaseInsensitive);
}
std::vector<soundcurrent::AudioEndpoint> loopbackSourceCandidates() {
    auto all = soundcurrent::windowsAudioEndpoints(false);
    const bool outputs = QSettings().value(kOutputAsSourceKey, false).toBool();
    // Virtual audio drivers, unless real outputs were allowed: capturing the speakers in use would
    // leave the processed audio nowhere to play. SoundCurrent's own endpoints and the
    // VB-CABLE that Automatic uses are built-in routes rather than choices;
    // other virtual devices, including further VB-Audio cables, can be chosen.
    std::erase_if(all, [outputs](const auto &d) {
        return d.soundCurrent || d.soundCurrentMicFeed || d.soundCurrentMicCapture || automaticCable(d) ||
               (!d.softwareDevice && !outputs) || d.channels < 2;
    });
    return all;
}
// What the Automatic playback source resolves to on this PC.
enum class AutomaticRoute { None, SoundCurrent, Cable };
bool vbCableInstalled() {
    for (const auto &d : cableEndpoints(false))
        if (QString::fromStdWString(d.name).startsWith("CABLE Input (", Qt::CaseInsensitive))
            return true;
    return false;
}
AutomaticRoute automaticRoute() {
    if (!soundCurrentOutput().isEmpty()) return AutomaticRoute::SoundCurrent;
    return vbCableInstalled() ? AutomaticRoute::Cable : AutomaticRoute::None;
}
// The saved source while it is still present. Without one, and with no built-in route, an
// installed virtual-audio driver is used rather than asking for one to be chosen: the one
// Windows is already playing into if there is one. Real outputs are never picked this way.
QString fallbackLoopbackSource;
QString customLoopbackSource() {
    const auto candidates = loopbackSourceCandidates();
    const auto id = QSettings().value(kLoopbackSourceKey).toString().toStdWString();
    for (const auto &d : candidates)
        if (d.id == id) { fallbackLoopbackSource.clear(); return QString::fromStdWString(d.id); }
    QStringList drivers;
    if (automaticRoute() == AutomaticRoute::None)
        for (const auto &d : candidates)
            if (d.softwareDevice) drivers.append(QString::fromStdWString(d.id));
    // Keep the same pick while it is present, so it does not move when the default does.
    if (!drivers.contains(fallbackLoopbackSource)) {
        fallbackLoopbackSource = drivers.value(0);
        // Asking for the default throws on a PC with no output, so ask only to break a tie.
        if (drivers.size() > 1) {
            try {
                const auto current = QString::fromStdWString(soundcurrent::windowsDefaultOutputId());
                if (drivers.contains(current)) fallbackLoopbackSource = current;
            } catch (const std::exception &) {}
        }
    }
    return fallbackLoopbackSource;
}
// The name of the source picked that way; empty when the user chose one or a built-in route applies.
QString fallbackLoopbackSourceName() {
    if (customLoopbackSource().isEmpty() || fallbackLoopbackSource.isEmpty()) return {};
    for (const auto &d : loopbackSourceCandidates())
        if (QString::fromStdWString(d.id) == fallbackLoopbackSource) return QString::fromStdWString(d.name);
    return {};
}
QString standardCable(bool capture) {
    if (!capture) {
        auto source = customLoopbackSource();
        if (source.isEmpty()) source = soundCurrentOutput();
        if (!source.isEmpty()) return source;
    }
    for (const auto &d : cableEndpoints(capture)) {
        const auto name = QString::fromStdWString(d.name);
        if (name.startsWith(capture ? "CABLE Output (" : "CABLE Input (", Qt::CaseInsensitive))
            return QString::fromStdWString(d.id);
    }
    throw std::runtime_error(SC_TR("SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.").toStdString());
}
QString defaultSink() {
    const auto id = QString::fromStdWString(soundcurrent::windowsDefaultOutputId());
    try { if (id == standardCable(false)) return kSink; } catch (...) {}
    return id;
}
// Includes endpoints the output list leaves out, such as another virtual cable.
bool softwareOutput(const QString &id) {
    for (const auto &d : soundcurrent::windowsAudioEndpoints(false))
        if (QString::fromStdWString(d.id) == id) return d.softwareDevice;
    return false;
}
QString defaultSource() { return QString::fromStdWString(soundcurrent::windowsDefaultInputId()); }
// The endpoint playback captures right now: the chosen source while present,
// else SoundCurrent Audio, else VB-CABLE's recording side. Empty with none.
QString playbackCapture() {
    const auto custom = customLoopbackSource();
    if (!custom.isEmpty()) return custom;
    const auto own = soundCurrentOutput();
    if (!own.isEmpty()) return own;
    try { return standardCable(true); } catch (...) { return {}; }
}
QList<Device> devices() {
    QList<Device> result;
    const auto current = soundcurrent::windowsDefaultOutputId();
    // The chosen loopback source carries the unprocessed mix; it is never a destination.
    const auto source = customLoopbackSource().toStdWString();
    for (const auto &d : soundcurrent::windowsAudioEndpoints(false)) {
        if (d.virtualCable || d.channels < 2 || (!source.empty() && d.id == source)) continue;
        result.append({QString::fromStdWString(d.id), QString::fromStdWString(d.name), -1,
                       d.id == current ? 100 : 0, d.softwareDevice});
    }
    return result;
}
QList<InputDevice> inputDevices() {
    QList<InputDevice> result;
    const auto current = soundcurrent::windowsDefaultInputId();
    for (const auto &d : soundcurrent::windowsAudioEndpoints(true)) {
        if (d.virtualCable || d.channels < 1 || d.channels > 2) continue;
        InputDevice input;
        input.name = QString::fromStdWString(d.id);
        input.description = QString::fromStdWString(d.name);
        input.channels = static_cast<int>(d.channels);
        input.priority = d.id == current ? 100 : 0;
        result.append(input);
    }
    return result;
}
std::vector<soundcurrent::EqBand> nativeBands(const Bands &bands) {
    std::vector<soundcurrent::EqBand> result;
    result.reserve(bands.size());
    for (const auto &b : bands) result.push_back({b.frequency, b.gain, b.q, b.type});
    return result;
}
using ManagedWindowsRoute = soundcurrent::ManagedWindowsRoute;

soundcurrent::WindowsBridge *playbackMeterSource = nullptr;
class AudioEngine {
public:
    bool active() const { return bridge_.running() && route_ && route_->healthy(); }
    bool routeHealthy() const { return route_ && route_->healthy(); }
    // The endpoint the running bridge captures; empty when stopped.
    QString source() const { return source_; }
    QString target() const { return target_.name; }
    bool smart() const { return false; }
    bool legacyVolumeManaged() const { return false; }
    void setStudio(const soundcurrent::studio::Session &s) {
        if(s.offline)return;
        if(active()&&s.engine.channels.size()!=session_.engine.channels.size()) {
            unsigned capacity=0;
            for(const auto &device:soundcurrent::windowsAudioEndpoints(false))if(device.id==target_.name.toStdWString())capacity=device.channels;
            if(s.engine.channels.size()>capacity)
                throw std::runtime_error(SC_TR("This Studio layout has more channels than the output device. Use offline editing or select a compatible device.").toStdString());
            const auto device=target_;const auto bands=bands_;const auto gain=gain_;const auto balance=balance_;
            soundcurrent::replaceLiveSession(session_,s,[]{},[this]{stop();},[&]{start(device,bands,gain,balance);});
            return;
        }
        auto filters=nativeBands(bands_);
        if(!bridge_.setStudio(s.effective(filters,gain_,balance_),s.routing))throw std::runtime_error(SC_TR("Invalid Studio settings").toStdString());
        session_=s;
    }
    std::vector<float> levels() { return bridge_.channelLevels(); }
    void start(const Device &device, const Bands &bands, double gain = 0, int balance = 0) {
        stop();
        const auto available = devices();
        if (std::none_of(available.begin(), available.end(), [&](const Device &d) { return d.name == device.name; }))
            throw std::runtime_error(SC_TR("Selected speakers are disconnected").toStdString());
        // An explicitly chosen loopback source wins; Automatic prefers
        // SoundCurrent Audio, then falls back to VB-CABLE.
        const auto custom = customLoopbackSource();
        const auto source = custom.isEmpty() ? soundCurrentOutput() : custom;
        const bool loopback = !source.isEmpty();
        const auto render = loopback ? source : standardCable(false);
        const auto capture = loopback ? source : standardCable(true);
        // SoundCurrent's own route keeps the plain FIFO; third-party devices
        // (VB-CABLE or a chosen loopback source) get fill-level control.
        const bool fillControl = !loopback || !custom.isEmpty();
        for(const auto &d:soundcurrent::windowsAudioEndpoints(false))if(d.id==device.name.toStdWString()&&session_.engine.channels.size()>d.channels)
            throw std::runtime_error(SC_TR("This Studio layout has more channels than the output device. Use offline editing or select a compatible device.").toStdString());
        update(bands, gain, balance);
        try {
            route_ = std::make_unique<ManagedWindowsRoute>(false, render.toStdWString(),
                                                                       device.name.toStdWString(), true, [this] { bridge_.stop(); });
            if (!bridge_.start(capture.toStdWString(), device.name.toStdWString(), false, loopback, soundcurrent::buffering::requestedMs(), fillControl))
                throw std::runtime_error(bridge_.error().empty() ? SC_TR("Audio bridge did not start").toStdString() : bridge_.error());
            target_ = device;
            source_ = capture;
            playbackMeterSource = &bridge_;
        } catch (...) { stop(); throw; }
    }
    void update(const Bands &bands, double gain = 0, int balance = 0) {
        auto filters = nativeBands(bands);
        if (!bridge_.setStudio(session_.effective(filters,gain,balance),session_.routing))
            throw std::runtime_error(SC_TR("Invalid equalizer settings").toStdString());
        bands_ = bands;
        gain_=gain;balance_=balance;
    }
    void updateGain(double gain, int balance) { update(bands_, gain, balance); }
    void stop() {
        if (playbackMeterSource == &bridge_) playbackMeterSource = nullptr;
        bridge_.stop();
        route_.reset();
        target_ = {};
        source_.clear();
    }
    ~AudioEngine() { stop(); }
private:
    soundcurrent::WindowsBridge bridge_;
    std::unique_ptr<ManagedWindowsRoute> route_;
    Device target_;
    QString source_;
    Bands bands_;
    soundcurrent::studio::Session session_;
    double gain_=0;
    int balance_=0;
};

struct MicCable { QString render, capture, description; };
QList<MicCable> microphoneCables() {
    QList<MicCable> result;
    const auto renders = cableEndpoints(false), captures = cableEndpoints(true);
    // The managed driver supplies a dedicated mic route alongside playback.
    // Prefer it before any legacy cable pairs persisted from older releases.
    for (const auto &render : renders) {
        if (!render.soundCurrentMicFeed) continue;
        for (const auto &capture : captures) {
            if (!capture.soundCurrentMicCapture) continue;
            result.append({QString::fromStdWString(render.id), QString::fromStdWString(capture.id),
                           QStringLiteral("SoundCurrent Microphone")});
            break;
        }
    }
    QString primary;
    try { primary = standardCable(false); } catch (...) {}
    for (const auto &render : renders) {
        const auto id = QString::fromStdWString(render.id);
        if (id == primary || render.soundCurrentMicFeed || render.soundCurrentMicCapture) continue;
        auto expected = QString::fromStdWString(render.name);
        expected.replace("Input", "Output", Qt::CaseInsensitive);
        for (const auto &capture : captures)
            if (expected.compare(QString::fromStdWString(capture.name), Qt::CaseInsensitive) == 0) {
                result.append({id, QString::fromStdWString(capture.id), QString::fromStdWString(render.name)});
                break;
            }
    }
    return result;
}
class MicrophoneEngine {
public:
    bool active() const { return bridge_.running() && route_ && route_->healthy(); }
    QString target() const { return target_.name; }
    void setCable(const QString &id) { if (requested_ != id) { stop(); requested_ = id; } }
    // The cable this route uses, and the one start() would choose now. They
    // differ once playback takes over the cable, which moves this route off it.
    QString cable() const { return cable_; }
    QString resolvedCable() const {
        const auto cables = microphoneCables();
        if (requested_.isEmpty()) return cables.isEmpty() ? QString() : cables.first().render;
        for (const auto &c : cables) if (c.render == requested_) return c.render;
        return {};
    }
    void start(const InputDevice &device, const MicTuning &adjustments, double gain) {
        stop();
        soundcurrent::microphone::requireAccess();
        const auto cables = microphoneCables();
        MicCable selected;
        if (requested_.isEmpty() && !cables.isEmpty()) selected = cables.first();
        else for (const auto &cable : cables) if (cable.render == requested_) selected = cable;
        if (selected.render.isEmpty())
            throw std::runtime_error(SC_TR("Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.").toStdString());
        update(adjustments, gain);
        // Legacy VB-CABLE microphone pairs get fill-level control; the
        // SoundCurrent Microphone route keeps the plain FIFO.
        const bool fillControl = selected.description != QStringLiteral("SoundCurrent Microphone");
        if (!bridge_.start(device.name.toStdWString(), selected.render.toStdWString(), true, false, soundcurrent::buffering::requestedMs(), fillControl))
            throw std::runtime_error(bridge_.error().empty() ? SC_TR("Microphone audio bridge did not start").toStdString() : bridge_.error());
        try {
            route_ = std::make_unique<ManagedWindowsRoute>(true, selected.capture.toStdWString(),
                                                                       device.name.toStdWString(), false, [this] { bridge_.stop(); });
            target_ = device;
            cable_ = selected.render;
        } catch (...) { stop(); throw; }
    }
    void update(const MicTuning &adjustments, double gain) {
        using T = soundcurrent::FilterType;
        Bands bands{{80, 0, 0.707, T::HighPass}};
        constexpr std::array<T, 4> types{T::LowShelf, T::Peaking, T::Peaking, T::HighShelf};
        for (int i = 0; i < 4; ++i)
            bands.append({double(kMicFrequencies[i]), (adjustments.correction.isEmpty() ? kNaturalMic[i] : 0.0) + adjustments[i], 0.8, types[i]});
        bands.append(adjustments.correction);
        if (!bridge_.setProfile(nativeBands(bands), gain, 0, true, false))
            throw std::runtime_error(SC_TR("Invalid microphone tuning").toStdString());
    }
    void stop() { bridge_.stop(); route_.reset(); target_ = {}; cable_.clear(); }
    ~MicrophoneEngine() { stop(); }
private:
    soundcurrent::WindowsBridge bridge_;
    std::unique_ptr<ManagedWindowsRoute> route_;
    InputDevice target_;
    QString cable_;
    QString requested_;
};
