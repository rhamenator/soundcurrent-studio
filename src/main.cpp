#include "responsive_ui.h"
#include "label_fit_check.h"
#include "linux_child_lifetime.h"
#ifdef Q_OS_WIN
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#endif
#include "microphone_access.h"
#include "button_help.h"
#include "analysis_panel.h"
#include "analysis_capture.h"
#include "settings_dialogs.h"
#include "localized_file_dialog.h"
#include "localization.h"
#include "worker_message_buffer.h"
#include "audio_error_text.h"
#include "audio_setup_arguments.h"
// SPDX-License-Identifier: GPL-3.0-only
#include "accelerating_spinbox.h"
// Copyright (C) 2026 rhamenator

#include "dsp.h"
#include "live_reconfiguration.h"
#include "readable_peak.h"
#include "system_volume_control.h"
#include <QFontDatabase>
#include "update_panel.h"
#include "undo_redo.h"
#include "automatic_output.h"
#include "support_link.h"
#include "startup_controls.h"
#include "audio_buffering_panel.h"
#include "equipment_display_text.h"
#include "equipment_profiles.h"
#include "processing_guard.h"
#include "studio_panel.h"
#include <QTableWidget>
#include "studio_name_text.h"
#ifndef _WIN32
#include "linux_audio.h"
#endif
#ifdef _WIN32
#include "windows_audio.h"
#include "windows_managed_route.h"
#endif
#include "theme.h"
#include "appearance_controls.h"
#include "theme_self_test.h"
#include <QApplication>
#include <QAction>
#include <QDebug>
#include <QDesktopServices>
#include <QUrl>
#include <QAbstractSpinBox>
#include <QCheckBox>
#include <QCloseEvent>
#include <QComboBox>
#include <QCoreApplication>
#include <QDataStream>
#include <QDir>
#include <QDoubleSpinBox>
#include <QElapsedTimer>
#include <QPointer>
#include <QHash>
#include <QMutex>
#include <QFile>
#include <QFileDialog>
#include <QCryptographicHash>
#include <QFileInfo>
#include <QFont>
#include <QGroupBox>
#include <QHBoxLayout>
#include <QInputDialog>
#include <QIcon>
#include <QImage>
#include <QJsonArray>
#include <QJsonDocument>
#include <QJsonObject>
#include <QLabel>
#include <QLineEdit>
#include <QListView>
#include <QLocalServer>
#include <QLocalSocket>
#include <QLockFile>
#include <QMainWindow>
#include <QMessageBox>
#include <QMenu>
#include <QMouseEvent>
#include <QPainter>
#include <QPainterPath>
#include <QEventLoop>
#include <QProcess>
#include <QProcessEnvironment>
#include <QPushButton>
#include <QRegularExpression>
#include <QScrollArea>
#include <QScrollBar>
#include <QFocusEvent>
#include <QShortcut>
#include <QSaveFile>
#include <QScreen>
#include <QSettings>
#include <QShowEvent>
#include <QSignalBlocker>
#include <QSlider>
#include <QSpinBox>
#include <QStandardPaths>
#include <QSystemTrayIcon>
#include <QTabWidget>
#include <QToolBar>
#include <QToolButton>
#include <QTemporaryDir>
#include <QThread>
#include <QTextStream>
#include <QTimer>
#include <QToolTip>
#include <QVBoxLayout>
#include <QVector>
#include <QWheelEvent>

#include <algorithm>
#include <array>
#include <cmath>
#include <memory>
#include <complex>
#include <cerrno>
#include <cstdint>
#include <cstdio>
#include <functional>
#include <limits>
#include <numbers>
#include <random>
#include <optional>
#include <stdexcept>
#include <csignal>
#include <future>
#include <cstring>
#ifndef Q_OS_WIN
#include <sys/prctl.h>
#include <unistd.h>
#endif

namespace {

constexpr auto kSink = "soundcurrent_studio";
constexpr auto kOutput = "soundcurrent_studio_output";
constexpr auto kMicSource = "soundcurrent_studio_mic";
constexpr auto kPinnedOutputKey = "pinnedOutput";
constexpr auto kMicInput = "soundcurrent_studio_mic_input";
constexpr int kMinBands = 5;
constexpr int kDefaultBands = 15;
constexpr int kMaxBands = 31;
constexpr int kProcessingBands = int(soundcurrent::kMaxProcessingBands);
constexpr std::array<int, 31> kIsoFrequencies = {
    20, 25, 31, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630,
    800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000,
    12500, 16000, 20000
};
constexpr std::array<int, 9> kLegacyFrequencies = {32, 64, 125, 250, 500, 1000, 2000, 4000, 8000};

struct Band {
    double frequency = 1000.0;
    double gain = 0.0;
    double q = 1.0;
    soundcurrent::FilterType type = soundcurrent::FilterType::Peaking;
};
using Bands = QVector<Band>;

struct SpeakerProfile {
    QString id, name, attribution;
    QString brand, equipmentType = "Unclassified";
    QStringList links;
    Bands filters;
};
const QVector<SpeakerProfile> &speakerProfiles() {
    static const QVector<SpeakerProfile> profiles = [] {
        QFile file(":/speakers/profiles.json");
        if (!file.open(QIODevice::ReadOnly)) throw std::runtime_error(SC_TR("Speaker profile resource is missing").toStdString());
        const auto root = QJsonDocument::fromJson(file.readAll()).object();
        if (root.value("schema").toInt() != 1) throw std::runtime_error(SC_TR("Unsupported speaker profile schema").toStdString());
        QVector<SpeakerProfile> result;
        QStringList ids;
        for (const auto &value : root.value("profiles").toArray()) {
            const auto item = value.toObject();
            SpeakerProfile profile;
            profile.id = item.value("id").toString();
            profile.name = item.value("name").toString();
            if (profile.id == "Sony SS-CS5") continue; // Canonical measured entry comes from the equipment library.
            if (profile.id.isEmpty() || ids.contains(profile.id)) throw std::runtime_error(SC_TR("Invalid speaker identity").toStdString());
            ids.append(profile.id);
            profile.attribution = item.value("measurement").toString() + " · " + item.value("measurementDate").toString();
            profile.links.append(item.value("sourceUrl").toString());
            for (const auto &link : item.value("measurementUrls").toArray()) profile.links.append(link.toString());
            for (const auto &filter : item.value("filters").toArray()) {
                const auto f = filter.toObject();
                const auto type = f.value("type").toString();
                using T = soundcurrent::FilterType;
                if (type != "PK" && type != "LS" && type != "HS") throw std::runtime_error(SC_TR("Invalid speaker filter type").toStdString());
                Band band{f.value("frequency").toDouble(-1), f.value("gain").toDouble(999), f.value("q").toDouble(-1),
                          type == "LS" ? T::LowShelf : type == "HS" ? T::HighShelf : T::Peaking};
                if (!std::isfinite(band.frequency) || !std::isfinite(band.gain) || !std::isfinite(band.q) ||
                    band.frequency < 20 || band.frequency > 20000 || std::abs(band.gain) > 6 ||
                    band.q < 0.1 || band.q > 6 || (band.frequency < 80 && band.gain > 0))
                    throw std::runtime_error(SC_TR("Speaker filter is outside conservative bounds").toStdString());
                profile.filters.append(band);
            }
            if (profile.filters.isEmpty() || profile.filters.size() > 16)
                throw std::runtime_error(SC_TR("Invalid speaker correction filter count").toStdString());
            result.append(profile);
        }
        for(const auto &p:soundcurrent::equipment::bundledProfiles()) {
            if(p.kind!="speaker")continue;
            const QString fullName=p.brand+" "+p.model;
            bool existing=false;
            for(auto &legacy:result)if(legacy.id.compare(fullName,Qt::CaseInsensitive)==0) {legacy.brand=p.brand;legacy.equipmentType=p.equipmentType;existing=true;break;}
            if(existing)continue;
            SpeakerProfile entry;entry.id=p.id;entry.name=fullName;entry.brand=p.brand;entry.equipmentType=p.equipmentType;
            entry.attribution=p.conditions+"\n"+p.provenance;entry.links={p.source};
            for(const auto &b:p.filters)entry.filters.append({b.frequency,b.gainDb,b.q,b.type});
            result.append(entry);
        }
        for(auto &p:result)if(p.brand.isEmpty())p.brand=p.id.section(' ',0,0);
        std::sort(result.begin(),result.end(),[](const auto &a,const auto &b){return a.name.compare(b.name,Qt::CaseInsensitive)<0;});
        return result;
    }();
    return profiles;
}

double interpolate(const Bands &source, double frequency, bool forQ = false) {
    if (source.isEmpty()) return forQ ? 1.0 : 0.0;
    if (frequency <= source.first().frequency) return forQ ? source.first().q : source.first().gain;
    if (frequency >= source.last().frequency) return forQ ? source.last().q : source.last().gain;
    for (qsizetype i = 1; i < source.size(); ++i) {
        if (frequency <= source[i].frequency) {
            const auto &left = source[i - 1];
            const auto &right = source[i];
            const auto fraction = std::log(frequency / left.frequency) / std::log(right.frequency / left.frequency);
            return (forQ ? left.q : left.gain) * (1 - fraction) + (forQ ? right.q : right.gain) * fraction;
        }
    }
    return 0.0;
}

Bands defaultBands(int count) {
    Bands result;
    result.reserve(count);
    if (count == kDefaultBands) {
        constexpr std::array<int, 15> standard = {25, 40, 63, 100, 160, 250, 400, 630,
                                                   1000, 1600, 2500, 4000, 6300, 10000, 16000};
        for (const auto frequency : standard) result.append({double(frequency), 0.0, 1.0});
        return result;
    }
    for (int i = 0; i < count; ++i) {
        const auto index = std::lround(double(i) * (kIsoFrequencies.size() - 1) / (count - 1));
        result.append({double(kIsoFrequencies[index]), 0.0, 1.0});
    }
    return result;
}

Bands remapBands(const Bands &old, int count) {
    auto result = defaultBands(count);
    for (auto &band : result) {
        band.gain = std::clamp(interpolate(old, band.frequency), -12.0, 12.0);
        band.q = std::clamp(interpolate(old, band.frequency, true), 0.3, 10.0);
    }
    return result;
}

struct Device {
    QString name;
    QString description;
    int index = -1;
    int priority = 0;
    bool software = false; // Windows virtual audio device; Automatic avoids it.
};

struct InputDevice : Device { int channels = 1; };

#ifndef Q_OS_WIN
QString commandUncached(const QString &program, const QStringList &arguments, int timeout);
// Read-only pactl queries are cached for a few hundred milliseconds. One refresh cycle used to run ~8 of them back to back on the UI thread (three `list sources`, two `get-default-sink`, ...) and stalled painting for 60-160 ms, which showed up as hitching in the spectrogram and waveform. Any state-changing pactl command, and every pactl subscribe event, invalidates the cache.
QMutex &commandCacheMutex() { static QMutex mutex; return mutex; }
QHash<QString, QPair<qint64, QString>> &commandCache() { static QHash<QString, QPair<qint64, QString>> cache; return cache; }
void invalidateCommandCache() { QMutexLocker lock(&commandCacheMutex()); commandCache().clear(); }
bool cacheableQuery(const QString &program, const QStringList &arguments) {
    return program == "pactl" && !arguments.isEmpty() &&
        (arguments.first() == "get-default-sink" || arguments.first() == "get-default-source" || arguments.contains("list"));
}

QString command(const QString &program, const QStringList &arguments, int timeout = 5000) {
    constexpr qint64 kCacheMs = 400;
    const bool cacheable = cacheableQuery(program, arguments);
    const QString key = program + '\x1f' + arguments.join('\x1f');
    if (cacheable) {
        QMutexLocker lock(&commandCacheMutex());
        const auto hit = commandCache().constFind(key);
        if (hit != commandCache().constEnd() && QDateTime::currentMSecsSinceEpoch() - hit->first < kCacheMs) return hit->second;
    } else if (program == "pactl") {
        invalidateCommandCache();
    }
    const auto output = commandUncached(program, arguments, timeout);
    if (cacheable) {
        QMutexLocker lock(&commandCacheMutex());
        commandCache().insert(key, {QDateTime::currentMSecsSinceEpoch(), output});
    }
    return output;
}

QString commandUncached(const QString &program, const QStringList &arguments, int timeout) {
    QProcess process;
    process.start(program, arguments);
    if (!process.waitForStarted(timeout) || !process.waitForFinished(timeout) ||
        process.exitStatus() != QProcess::NormalExit || process.exitCode() != 0) {
        const auto error = QString::fromUtf8(process.readAllStandardError()).trimmed();
        throw std::runtime_error((error.isEmpty() ? SC_TR("Could not run %1").arg(program) : error).toStdString());
    }
    return QString::fromUtf8(process.readAllStandardOutput());
}

QJsonArray pactlList(const QString &kind) {
    const auto document = QJsonDocument::fromJson(command("pactl", {"--format=json", "list", kind}).toUtf8());
    if (!document.isArray()) throw std::runtime_error(SC_TR("Invalid response from pactl").toStdString());
    return document.array();
}

QString defaultSink() { return command("pactl", {"get-default-sink"}).trimmed(); }
QString defaultSource() { return command("pactl", {"get-default-source"}).trimmed(); }

struct SinkState {
    QStringList volumes;
    bool muted = false;
};

SinkState sinkState(const QString &name) {
    for (const auto &item : pactlList("sinks")) {
        const auto sink = item.toObject();
        if (sink.value("name").toString() != name) continue;
        const auto channels = sink.value("channel_map").toString().split(',', Qt::SkipEmptyParts);
        const auto volume = sink.value("volume").toObject();
        SinkState state;
        for (const auto &channel : channels) {
            const int raw = volume.value(channel).toObject().value("value").toInt(-1);
            if (raw < 0) throw std::runtime_error(SC_TR("Could not read output volume").toStdString());
            state.volumes << QString::number(raw);
        }
        if (state.volumes.isEmpty()) throw std::runtime_error(SC_TR("Output has no volume channels").toStdString());
        state.muted = sink.value("mute").toBool();
        return state;
    }
    throw std::runtime_error(SC_TR("Output device is no longer available").toStdString());
}

void setSinkState(const QString &name, const SinkState &state) {
    command("pactl", QStringList{"set-sink-volume", name} + state.volumes);
    command("pactl", {"set-sink-mute", name, state.muted ? "1" : "0"});
}

int guardOutputVolume(const QString &target, const QString &rawVolumes, const QString &rawMute) {
    if (target.isEmpty() || target == kSink || (rawMute != "0" && rawMute != "1")) return 2;
    SinkState original;
    original.muted = rawMute == "1";
    for (const auto &value : rawVolumes.split(',', Qt::SkipEmptyParts)) {
        bool valid = false;
        const int raw = value.toInt(&valid);
        if (!valid || raw < 0 || raw > 131072) return 2;
        original.volumes << value;
    }
    if (original.volumes.isEmpty() || original.volumes.size() > 8) return 2;
    char message = 0;
    while (true) {
        const auto received = ::read(STDIN_FILENO, &message, 1);
        if (received == 1 && message == 'Q') return 0;
        if (received == 0) break;
        if (received < 0 && errno != EINTR) return 1;
    }
    try { setSinkState(target, original); }
    catch (const std::exception &) { return 1; }
    return 0;
}

QList<Device> devices() {
    QList<Device> result;
    for (const auto &item : pactlList("sinks")) {
        const auto sink = item.toObject();
        const auto properties = sink.value("properties").toObject();
        const auto name = sink.value("name").toString();
        if (name == kSink || properties.value("node.virtual").toVariant().toString() == "true") continue;
        Device device;
        device.name = name;
        device.description = sink.value("description").toString(name);
        device.index = sink.value("index").toInt(-1);
        device.priority = properties.value("priority.session").toVariant().toString().toInt();
        result.append(device);
    }
    return result;
}

bool inputPortAvailable(const QJsonObject &source) {
    const auto active = source.value("active_port").toString();
    const auto ports = source.value("ports").toArray();
    for (const auto &value : ports) {
        const auto port = value.toObject();
        if (port.value("name").toString() == active)
            return port.value("availability").toString() != "not available";
    }
    // USB adapters often cannot detect whether a microphone is plugged into them.
    return ports.isEmpty() || std::any_of(ports.begin(), ports.end(), [](const auto &value) {
        return value.toObject().value("availability").toString() != "not available";
    });
}

QList<InputDevice> inputDevices() {
    QList<InputDevice> result;
    for (const auto &item : pactlList("sources")) {
        const auto source = item.toObject();
        const auto name = source.value("name").toString();
        if (name == kMicSource || name.endsWith(".monitor")) continue;
        if (!inputPortAvailable(source)) continue;
        const auto channels = source.value("channel_map").toString().split(',', Qt::SkipEmptyParts).size();
        if (channels < 1 || channels > 2) continue;
        const auto properties = source.value("properties").toObject();
        if (properties.value("node.virtual").toVariant().toString() == "true") continue;
        InputDevice device;
        device.name = name;
        device.description = source.value("description").toString(name);
        device.index = source.value("index").toInt(-1);
        device.priority = properties.value("priority.session").toVariant().toString().toInt();
        device.channels = channels;
        result.append(device);
    }
    return result;
}

void moveCaptureStreams(int fromIndex, const QString &toName) {
    for (const auto &item : pactlList("source-outputs")) {
        const auto stream = item.toObject();
        if (stream.value("source").toInt(-1) != fromIndex ||
            stream.value("properties").toObject().value("node.name").toString() == kMicInput) continue;
        try { command("pactl", {"move-source-output", QString::number(stream.value("index").toInt()), toName}); }
        catch (const std::exception &) {}
    }
}

void moveStreams(int fromIndex, const QString &toName) {
    for (const auto &item : pactlList("sink-inputs")) {
        const auto stream = item.toObject();
        if (stream.value("sink").toInt(-1) != fromIndex ||
            stream.value("properties").toObject().value("node.name").toString() == kOutput) continue;
        try {
            command("pactl", {"move-sink-input", QString::number(stream.value("index").toInt()), toName});
        } catch (const std::exception &) {
            // An application may close its stream while devices are being switched.
        }
    }
}

#else
QList<Device> devices();
QList<InputDevice> inputDevices();
QString defaultSink();
QString defaultSource();
#endif

double responseDb(const Bands &bands, double frequency) {
    double total = 0;
    for (const auto &b : bands)
        total += soundcurrent::filterResponseDb({b.frequency, b.gain, b.q, b.type}, 48000, frequency);
    return total;
}

double headroom(const Bands &bands) {
    double peak = 0.0;
    for (int i = 0; i <= 512; ++i) {
        const auto frequency = 20.0 * std::pow(1000.0, double(i) / 512.0);
        peak = std::max(peak, responseDb(bands, frequency));
    }
    return peak > 0.01 ? -(peak + 1.0) : 0.0;
}

std::array<double, 2> balanceFactors(int balancePercent) {
    const double balance = std::clamp(balancePercent, -100, 100) / 100.0;
    return {std::min(1.0, 1.0 - balance), std::min(1.0, 1.0 + balance)};
}

QString quote(const QString &value) {
    const auto encoded = QJsonDocument(QJsonArray{value}).toJson(QJsonDocument::Compact);
    return QString::fromUtf8(encoded.mid(1, encoded.size() - 2));
}

QString filterConfig(const QString &target, const Bands &bands, double outputGainDb = 0.0,
                     int balancePercent = 0, bool smartFilter = false) {
    QStringList nodes;
    QStringList links;
    const auto factors = balanceFactors(balancePercent);
    const auto preamp = QString::number(std::pow(10.0, headroom(bands) / 20.0), 'f', 8);
    const double postGain = std::pow(10.0, outputGainDb / 20.0);
    constexpr std::array<const char *, 2> channels = {"left", "right"};
    for (size_t channelIndex = 0; channelIndex < channels.size(); ++channelIndex) {
        const QString channel = channels[channelIndex];
        nodes << QString("{ type = builtin name = %1_preamp label = linear control = { \"Mult\" = %2 \"Add\" = 0.0 } }")
                     .arg(channel, preamp);
        links << QString("{ output = \"%1_preamp:Out\" input = \"%1_band_1:In\" }").arg(channel);
        for (int i = 0; i < kProcessingBands; ++i) {
            const auto band = i < bands.size() ? bands[i] : Band{};
            if (i < kMaxBands) {
            nodes << QString("{ type = builtin name = %1_band_%2 label = bq_peaking control = { \"Freq\" = %3 \"Q\" = %4 \"Gain\" = %5 } }")
                         .arg(channel).arg(i + 1).arg(band.frequency, 0, 'f', 1)
                         .arg(band.q, 0, 'f', 2).arg(band.gain, 0, 'f', 2);
            } else {
                const auto c = soundcurrent::filterCoefficients({band.frequency, band.gain, band.q, band.type}, 48000);
                nodes << QString("{ type = builtin name = %1_band_%2 label = bq_raw config = { coefficients = [ { rate = 48000 b0 = 1 b1 = 0 b2 = 0 a0 = 1 a1 = 0 a2 = 0 } ] } control = { \"b0\" = %3 \"b1\" = %4 \"b2\" = %5 \"a0\" = 1 \"a1\" = %6 \"a2\" = %7 } }")
                    .arg(channel).arg(i + 1).arg(c.b0, 0, 'g', 16).arg(c.b1, 0, 'g', 16)
                    .arg(c.b2, 0, 'g', 16).arg(c.a1, 0, 'g', 16).arg(c.a2, 0, 'g', 16);
            }
            if (i > 0)
                links << QString("{ output = \"%1_band_%2:Out\" input = \"%1_band_%3:In\" }")
                             .arg(channel).arg(i).arg(i + 1);
        }
        nodes << QString("{ type = builtin name = %1_output_gain label = linear control = { \"Mult\" = %2 \"Add\" = 0.0 } }")
                     .arg(channel, QString::number(postGain * factors[channelIndex], 'f', 8));
        links << QString("{ output = \"%1_band_%2:Out\" input = \"%1_output_gain:In\" }")
                     .arg(channel).arg(kProcessingBands);
    }
    const auto smartProperties = smartFilter
        ? QString("filter.smart = true filter.smart.target = { node.name = %1 }").arg(quote(target))
        : QString();
    return QString(R"(
context.spa-libs = {
  audio.convert.* = audioconvert/libspa-audioconvert
  support.* = support/libspa-support
}
context.modules = [
  { name = libpipewire-module-protocol-native }
  { name = libpipewire-module-client-node }
  { name = libpipewire-module-adapter }
  { name = libpipewire-module-filter-chain
    args = {
      node.description = "SoundCurrent Studio"
      media.name = "SoundCurrent Studio"
      audio.rate = 48000
      audio.channels = 2
      audio.position = [ FL FR ]
      filter.graph = {
        nodes = [ %1 ]
        links = [ %2 ]
        inputs = [ "left_preamp:In" "right_preamp:In" ]
        outputs = [ "left_output_gain:Out" "right_output_gain:Out" ]
      }
      capture.props = { %BUFFER_HINT% node.name = "%3" media.class = Audio/Sink %6 }
      playback.props = { %BUFFER_HINT%
        node.name = "%4"
        target.object = %5
        node.passive = true
        state.restore-props = false
        state.default-volume = 1.0
      }
    }
  }
]
)").arg(nodes.join('\n'), links.join('\n'), kSink, kOutput, quote(target), smartProperties).replace("%BUFFER_HINT%", soundcurrent::buffering::filterHint());
}

struct MicTuning : std::array<double, 4> {
    MicTuning(double a=0, double b=0, double c=0, double d=0) : std::array<double,4>{a,b,c,d} {}
    Bands correction;
};
constexpr std::array<double, 4> kNaturalMic = {-1.5, -1.0, 1.5, -1.0};
constexpr std::array<int, 4> kMicFrequencies = {180, 350, 2800, 10000};
constexpr std::array<const char *, 4> kMicLabels = {"bq_lowshelf", "bq_peaking", "bq_peaking", "bq_highshelf"};

QString micControls(const MicTuning &adjustments, double gainDb, int channels) {
    QStringList controls;
    for (int channel = 0; channel < channels; ++channel) {
        const QString prefix = channel ? "right" : "left";
        for (int band = 0; band < 4; ++band)
            controls << QString("\"%1_mic_%2:Gain\" %3").arg(prefix).arg(band + 1)
                            .arg((adjustments.correction.isEmpty() ? kNaturalMic[band] : 0.0) + adjustments[band], 0, 'f', 2);
        for (int i = 0; i < 32; ++i) {
            const auto band = i < adjustments.correction.size() ? adjustments.correction[i] : Band{};
            const auto c = soundcurrent::filterCoefficients({band.frequency, band.gain, band.q, band.type}, 48000);
            const auto name = prefix + QString("_profile_%1:").arg(i);
            controls << quote(name + "b0") << QString::number(c.b0, 'g', 16)
                     << quote(name + "b1") << QString::number(c.b1, 'g', 16)
                     << quote(name + "b2") << QString::number(c.b2, 'g', 16)
                     << quote(name + "a0") << "1"
                     << quote(name + "a1") << QString::number(c.a1, 'g', 16)
                     << quote(name + "a2") << QString::number(c.a2, 'g', 16);
        }
        controls << QString("\"%1_mic_gain:Mult\" %2").arg(prefix)
                        .arg(std::pow(10.0, gainDb / 20.0), 0, 'f', 8);
    }
    return "{ params = [ " + controls.join(' ') + " ] }";
}

QString micConfig(const QString &target, int channels, const MicTuning &adjustments,
                  double gainDb, bool smart) {
    QStringList nodes, links, inputs, outputs;
    for (int channel = 0; channel < channels; ++channel) {
        const QString prefix = channel ? "right" : "left";
        nodes << QString("{ type = builtin name = %1_mic_highpass label = bq_highpass control = { \"Freq\" = 80 \"Q\" = 0.707 } }")
                     .arg(prefix);
        inputs << QString("\"%1_mic_highpass:In\"").arg(prefix);
        for (int band = 0; band < 4; ++band) {
            nodes << QString("{ type = builtin name = %1_mic_%2 label = %3 control = { \"Freq\" = %4 \"Q\" = 0.8 \"Gain\" = %5 } }")
                         .arg(prefix).arg(band + 1).arg(kMicLabels[band]).arg(kMicFrequencies[band])
                         .arg((adjustments.correction.isEmpty() ? kNaturalMic[band] : 0.0) + adjustments[band], 0, 'f', 2);
            links << QString("{ output = \"%1_mic_%2:Out\" input = \"%1_mic_%3:In\" }")
                         .arg(prefix).arg(band == 0 ? "highpass" : QString::number(band)).arg(band + 1);
        }
        nodes << QString("{ type = builtin name = %1_mic_gain label = linear control = { \"Mult\" = %2 \"Add\" = 0.0 } }")
                     .arg(prefix).arg(std::pow(10.0, gainDb / 20.0), 0, 'f', 8);
        QString previous = prefix + "_mic_4";
        for (int i = 0; i < 32; ++i) {
            const auto band = i < adjustments.correction.size() ? adjustments.correction[i] : Band{};
            const auto c = soundcurrent::filterCoefficients({band.frequency, band.gain, band.q, band.type}, 48000);
            const auto name = prefix + QString("_profile_%1").arg(i);
            nodes << QString("{ type = builtin name = %1 label = bq_raw control = { b0 = %2 b1 = %3 b2 = %4 a0 = 1 a1 = %5 a2 = %6 } }")
                .arg(name).arg(c.b0,0,'g',16).arg(c.b1,0,'g',16).arg(c.b2,0,'g',16).arg(c.a1,0,'g',16).arg(c.a2,0,'g',16);
            links << QString("{ output = \"%1:Out\" input = \"%2:In\" }").arg(previous,name);
            previous = name;
        }
        links << QString("{ output = \"%1:Out\" input = \"%2_mic_gain:In\" }").arg(previous,prefix);
        outputs << QString("\"%1_mic_gain:Out\"").arg(prefix);
    }
    const auto positions = channels == 1 ? "[ MONO ]" : "[ FL FR ]";
    const auto smartProperties = smart
        ? QString("filter.smart = true filter.smart.target = { node.name = %1 }").arg(quote(target))
        : QString();
    return QString(R"(
context.spa-libs = {
  audio.convert.* = audioconvert/libspa-audioconvert
  support.* = support/libspa-support
}
context.modules = [
  { name = libpipewire-module-protocol-native }
  { name = libpipewire-module-client-node }
  { name = libpipewire-module-adapter }
  { name = libpipewire-module-filter-chain
    args = {
      audio.rate = 48000
      node.description = "SoundCurrent Natural Microphone"
      media.name = "SoundCurrent Natural Microphone"
      audio.channels = %1
      audio.position = %2
      filter.graph = {
        nodes = [ %3 ]
        links = [ %4 ]
        inputs = [ %5 ]
        outputs = [ %6 ]
      }
      capture.props = { %BUFFER_HINT%
        node.name = "%7"
        audio.channels = %1
        audio.position = %2
        target.object = %9
        node.passive = true
      }
      playback.props = { %BUFFER_HINT%
        node.name = "%8"
        media.class = Audio/Source
        audio.channels = %1
        audio.position = %2
        state.restore-props = false
        state.default-volume = 1.0
        %10
      }
    }
  }
]
)").arg(QString::number(channels), positions, nodes.join('\n'), links.join('\n'),
           inputs.join(' '), outputs.join(' '), kMicInput, kMicSource, quote(target), smartProperties).replace("%BUFFER_HINT%", soundcurrent::buffering::filterHint());
}

#ifndef Q_OS_WIN
bool smartFiltersAvailable() {
    if (qEnvironmentVariableIsSet("SOUNDCURRENT_FORCE_LEGACY_FILTER")) return false;
    try {
        const auto version = command("wireplumber", {"--version"}, 2000);
        const auto match = QRegularExpression(R"(libwireplumber\s+(\d+)\.(\d+))").match(version);
        if (!match.hasMatch()) return false;
        const int major = match.captured(1).toInt();
        const int minor = match.captured(2).toInt();
        return major > 0 || minor >= 5;
    } catch (const std::exception &) { return false; }
}

int nodeId(const QString &name) {
    const auto document = QJsonDocument::fromJson(command("pw-dump", {}, 8000).toUtf8());
    for (const auto &item : document.array()) {
        const auto node = item.toObject();
        if (node.value("info").toObject().value("props").toObject().value("node.name").toString() == name)
            return node.value("id").toInt(-1);
    }
    return -1;
}

#endif

QString filterControls(const Bands &bands, double outputGainDb = 0.0, int balancePercent = 0) {
    QStringList controls;
    const auto factors = balanceFactors(balancePercent);
    const auto preamp = QString::number(std::pow(10.0, headroom(bands) / 20.0), 'f', 8);
    const double postGain = std::pow(10.0, outputGainDb / 20.0);
    constexpr std::array<const char *, 2> channels = {"left", "right"};
    for (size_t channelIndex = 0; channelIndex < channels.size(); ++channelIndex) {
        const QString channel = channels[channelIndex];
        controls << quote(channel + "_preamp:Mult") << preamp;
        for (int i = 0; i < kProcessingBands; ++i) {
            const auto band = i < bands.size() ? bands[i] : Band{};
            const auto name = channel + QString("_band_%1:").arg(i + 1);
            if (i < kMaxBands) {
            controls << quote(name + "Freq") << QString::number(band.frequency, 'f', 1)
                     << quote(name + "Q") << QString::number(band.q, 'f', 2)
                     << quote(name + "Gain") << QString::number(band.gain, 'f', 2);
            } else {
                const auto c = soundcurrent::filterCoefficients({band.frequency, band.gain, band.q, band.type}, 48000);
                controls << quote(name + "b0") << QString::number(c.b0, 'g', 16)
                         << quote(name + "b1") << QString::number(c.b1, 'g', 16)
                         << quote(name + "b2") << QString::number(c.b2, 'g', 16)
                         << quote(name + "a0") << "1"
                         << quote(name + "a1") << QString::number(c.a1, 'g', 16)
                         << quote(name + "a2") << QString::number(c.a2, 'g', 16);
            }
        }
        controls << quote(channel + "_output_gain:Mult")
                 << QString::number(postGain * factors[channelIndex], 'f', 8);
    }
    return "{ params = [ " + controls.join(' ') + " ] }";
}

QString gainControls(double outputGainDb, int balancePercent) {
    const auto factors = balanceFactors(balancePercent);
    const double postGain = std::pow(10.0, outputGainDb / 20.0);
    return QString("{ params = [ \"left_output_gain:Mult\" %1 \"right_output_gain:Mult\" %2 ] }")
        .arg(QString::number(postGain * factors[0], 'f', 8),
             QString::number(postGain * factors[1], 'f', 8));
}

// The Studio setup itself cannot play, as opposed to the audio route failing. Only this
// sends the Studio page to offline editing.
struct SetupRejected : std::runtime_error {
    explicit SetupRejected(const QString &message) : std::runtime_error(message.toStdString()) {}
};

#ifndef Q_OS_WIN
// A --preview session never starts processing or changes audio routing; enforced here, where playback and microphone processing begin.
inline bool previewSession() { return QCoreApplication::arguments().contains("--preview"); }

class AudioEngine {
public:
    bool active() const { return bridge_.running(); }
    QString target() const { return target_.name; }
    bool smart() const { return smart_; }
    bool legacyVolumeManaged() const { return legacyVolumeManaged_; }
    void setStudio(const soundcurrent::studio::Session &s) {
        if(s.offline)return;
        if(active()&&s.engine.channels.size()!=session_.engine.channels.size()) {
            int capacity=0;
            for(const auto &value:pactlList("sinks"))if(value.toObject().value("name").toString()==target_.name)
                capacity=value.toObject().value("channel_map").toString().split(',',Qt::SkipEmptyParts).size();
            if(s.engine.channels.size()>std::size_t(std::min(64,capacity)))
                throw SetupRejected(SC_TR("This Studio layout has more channels than the output device. Use offline editing or select a compatible device."));
            const auto device=target_;const auto bands=bands_;const auto gain=gain_;const auto balance=balance_;
            soundcurrent::replaceLiveSession(session_,s,[]{},[this]{stop();},[&]{start(device,bands,gain,balance);});
            return;
        }
        if(active()){std::vector<soundcurrent::EqBand> filters;for(const auto &b:bands_)filters.push_back({b.frequency,b.gain,b.q,b.type});bridge_.update(s.effective(filters,gain_,balance_),s.routing);}
        session_=s;
    }
    std::vector<float> levels() const { return bridge_.levels(); }

    void start(const Device &device, const Bands &bands, double outputGainDb = 0.0,
               int balancePercent = 0) {
        if (previewSession()) throw std::runtime_error("Processing is switched off in a preview session; no audio routing is changed.");
        stop();
        const auto previousDefault = defaultSink();
        bool found = false;
        for (const auto &available : devices()) if (available.name == device.name) found = true;
        if (!found) throw std::runtime_error(SC_TR("Selected output device is no longer available").toStdString());
        if (nodeId("soundcurrent_eq") >= 0)
            throw std::runtime_error(SC_TR("SoundCurrent EQ is already processing playback. Quit it before enabling SoundCurrent Studio.").toStdString());
        if (nodeId(kSink) >= 0) throw std::runtime_error(SC_TR("Another SoundCurrent Studio sink is already running").toStdString());
        int deviceChannels=2;
        for(const auto &value:pactlList("sinks"))if(value.toObject().value("name").toString()==device.name)
            deviceChannels=value.toObject().value("channel_map").toString().split(',',Qt::SkipEmptyParts).size();
        if(int(session_.engine.channels.size())>deviceChannels)throw SetupRejected(SC_TR("This Studio layout has more channels than the output device. Use offline editing or select a compatible device."));
        std::vector<soundcurrent::EqBand> filters;for(const auto &b:bands)filters.push_back({b.frequency,b.gain,b.q,b.type});
        bands_=bands;gain_=outputGainDb;balance_=balancePercent;
        bridge_.start(device.name.toStdString(),kSink,kOutput,session_.effective(filters,outputGainDb,balancePercent),session_.routing,soundcurrent::buffering::requestedMs());
        const bool smart = false;
        QElapsedTimer clock;
        clock.start();
        while (clock.elapsed() < 3000) {
            if (!bridge_.running()) throw std::runtime_error(bridge_.error());
            try { if (nodeId(kSink) >= 0) break; } catch (const std::exception &) {}
            QThread::msleep(100);
        }
        const int id = nodeId(kSink);
        if (id < 0) {
            const auto details = soundcurrent::i18n::audioErrorText(QString::fromStdString(bridge_.error()));
            stop();
            throw std::runtime_error(SC_TR("Timed out waiting for the equalizer sink: %1").arg(details).toStdString());
        }
        try {
            if (smart) {
                command("pactl", {"set-sink-volume", kSink, "100%"});
                command("pactl", {"set-sink-mute", kSink, "0"});
                if (previousDefault != device.name) {
                    command("pactl", {"set-default-sink", device.name});
                    for (const auto &available : devices())
                        if (available.name == previousDefault)
                            moveStreams(available.index, device.name);
                }
            } else {
                originalState_ = sinkState(device.name);
                guardian_.setProgram(QCoreApplication::applicationFilePath());
                guardian_.setArguments({"--volume-guardian", device.name,
                                        originalState_.volumes.join(','), originalState_.muted ? "1" : "0"});
                guardian_.start();
                if (!guardian_.waitForStarted(2000))
                    throw std::runtime_error(SC_TR("Could not start output volume safety guard").toStdString());
                target_ = device;
                legacyVolumeManaged_ = true;
                setSinkState(kSink, originalState_);
                command("pactl", {"set-sink-volume", device.name, "100%"});
                command("pactl", {"set-sink-mute", device.name, "0"});
                command("pactl", {"set-default-sink", kSink});
                moveStreams(device.index, kSink);
            }
            sinkId_ = id;
            smart_ = smart;
            target_ = device;
        } catch (const std::exception &) {
            stop();
            throw;
        }
    }

    void update(const Bands &bands, double outputGainDb = 0.0, int balancePercent = 0) {
        if (!active()) return;
        std::vector<soundcurrent::EqBand> filters;for(const auto &b:bands)filters.push_back({b.frequency,b.gain,b.q,b.type});
        bridge_.update(session_.effective(filters,outputGainDb,balancePercent),session_.routing);
        bands_=bands;gain_=outputGainDb;balance_=balancePercent;
    }

    void updateGain(double outputGainDb, int balancePercent) {
        update(bands_,outputGainDb,balancePercent);
    }

    void stop() {
        bool volumeRestored = !legacyVolumeManaged_;
        if (legacyVolumeManaged_ && !target_.name.isEmpty()) {
            try {
                const auto current = nodeId(kSink) >= 0 ? sinkState(kSink) : originalState_;
                setSinkState(target_.name, current);
                volumeRestored = true;
            } catch (const std::exception &) {
                try {
                    setSinkState(target_.name, originalState_);
                    volumeRestored = true;
                } catch (const std::exception &) {}
            }
        }
        if (!target_.name.isEmpty()) {
            try {
                auto restore = target_.name;
                const auto available = devices();
                bool targetFound = false;
                for (const auto &device : available) if (device.name == restore) targetFound = true;
                if (!targetFound && !available.isEmpty()) {
                    restore = std::max_element(available.begin(), available.end(), [](const Device &a, const Device &b) {
                        return a.priority < b.priority;
                    })->name;
                }
                if (targetFound || !available.isEmpty()) {
                    if (defaultSink() == kSink) command("pactl", {"set-default-sink", restore});
                }
                for (const auto &item : pactlList("sinks")) {
                    const auto sink = item.toObject();
                    if (sink.value("name").toString() == kSink && (targetFound || !available.isEmpty()))
                        moveStreams(sink.value("index").toInt(-1), restore);
                }
            } catch (const std::exception &) {
                // A removed target cannot be restored; PipeWire selects the remaining default.
            }
        }
        bridge_.stop();
        if (guardian_.state() != QProcess::NotRunning) {
            if (volumeRestored) guardian_.write("Q", 1);
            guardian_.closeWriteChannel();
            if (!guardian_.waitForFinished(2000)) guardian_.kill();
        }
        target_ = {};
        sinkId_ = -1;
        smart_ = false;
        legacyVolumeManaged_ = false;
        originalState_ = {};
    }

    ~AudioEngine() { stop(); }

private:
    soundcurrent::studio::LinuxBridge bridge_;
    soundcurrent::studio::Session session_;
    Bands bands_;
    double gain_=0;
    int balance_=0;
    QProcess guardian_;
    Device target_;
    SinkState originalState_;
    int sinkId_ = -1;
    bool smart_ = false;
    bool legacyVolumeManaged_ = false;
};

class MicrophoneEngine {
public:
    bool active() const { return process_.state() != QProcess::NotRunning; }
    QString target() const { return target_.name; }

    void start(const InputDevice &device, const MicTuning &adjustments, double gainDb) {
        if (previewSession()) throw std::runtime_error("Processing is switched off in a preview session; no audio routing is changed.");
        stop();
        soundcurrent::microphone::requireAccess();
        if (device.name.isEmpty() || device.channels < 1 || device.channels > 2)
            throw std::runtime_error(SC_TR("Unsupported microphone channel layout").toStdString());
        if (nodeId(kMicSource) >= 0) throw std::runtime_error(SC_TR("Another SoundCurrent microphone filter is running").toStdString());
        if (!directory_.isValid()) throw std::runtime_error(SC_TR("Could not create microphone configuration folder").toStdString());
        originalDefault_ = defaultSource();
        const bool smart = smartFiltersAvailable();
        QFile config(directory_.filePath("microphone.conf"));
        if (!config.open(QIODevice::WriteOnly | QIODevice::Truncate))
            throw std::runtime_error(SC_TR("Could not write microphone configuration").toStdString());
        config.write(micConfig(device.name, device.channels, adjustments, gainDb, smart).toUtf8());
        config.close();
        process_.setProgram("pipewire");
        process_.setArguments({"-c", config.fileName()});
        process_.setProcessChannelMode(QProcess::MergedChannels);
        process_.setChildProcessModifier(soundcurrent::terminateWithParent());
        process_.start();
        if (!process_.waitForStarted(2000)) throw std::runtime_error(SC_TR("Could not start microphone filter").toStdString());
        QElapsedTimer clock;
        clock.start();
        while (clock.elapsed() < 3000) {
            if (process_.state() == QProcess::NotRunning)
                throw std::runtime_error(QString::fromUtf8(process_.readAll()).trimmed().toStdString());
            try { if (nodeId(kMicSource) >= 0) break; } catch (const std::exception &) {}
            QThread::msleep(100);
        }
        const int id = nodeId(kMicSource);
        if (id < 0) { stop(); throw std::runtime_error(SC_TR("Microphone filter did not appear").toStdString()); }
        try {
            command("pactl", {"set-source-volume", kMicSource, "100%"});
            command("pactl", {"set-source-mute", kMicSource, "0"});
            target_ = device;
            smart_ = smart;
            sourceId_ = id;
            if (!smart) {
                command("pactl", {"set-default-source", kMicSource});
                if (originalDefault_ == device.name) moveCaptureStreams(device.index, kMicSource);
            } else if (originalDefault_ != device.name) {
                command("pactl", {"set-default-source", device.name});
                for (const auto &available : inputDevices())
                    if (available.name == originalDefault_)
                        moveCaptureStreams(available.index, device.name);
            }
        } catch (const std::exception &) { stop(); throw; }
    }

    void update(const MicTuning &adjustments, double gainDb) {
        if (!active()) return;
        if (sourceId_ < 0) throw std::runtime_error(SC_TR("Microphone filter disappeared").toStdString());
        command("pw-cli", {"set-param", QString::number(sourceId_), "Props",
                           micControls(adjustments, gainDb, target_.channels)});
    }

    void stop() {
        if (!target_.name.isEmpty()) {
            try {
                if (!smart_ && defaultSource() == kMicSource) {
                    auto restore = target_.name;
                    for (const auto &device : inputDevices())
                        if (device.name == originalDefault_) restore = device.name;
                    command("pactl", {"set-default-source", restore});
                    for (const auto &source : pactlList("sources")) {
                        const auto object = source.toObject();
                        if (object.value("name").toString() == kMicSource)
                            moveCaptureStreams(object.value("index").toInt(-1), restore);
                    }
                } else if (smart_ && defaultSource() == target_.name && originalDefault_ != target_.name) {
                    for (const auto &device : inputDevices())
                        if (device.name == originalDefault_) {
                            command("pactl", {"set-default-source", originalDefault_});
                            moveCaptureStreams(target_.index, originalDefault_);
                        }
                }
            } catch (const std::exception &) {}
        }
        if (active()) {
            process_.terminate();
            if (!process_.waitForFinished(2000)) {
                process_.kill();
                process_.waitForFinished(2000);
            }
        }
        target_ = {};
        smart_ = false;
        sourceId_ = -1;
        originalDefault_.clear();
    }

    ~MicrophoneEngine() { stop(); }

private:
    QTemporaryDir directory_{QDir::tempPath() + "/soundcurrent-mic-XXXXXX"};
    QProcess process_;
    InputDevice target_;
    QString originalDefault_;
    int sourceId_ = -1;
    bool smart_ = false;
};

#else
#include "windows_platform.inc"
#endif

constexpr int kCalibrationRate = 96000;
constexpr std::array<int, 12> kCalibrationFrequencies = {
    20, 40, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000, 20000
};
constexpr double kSweepFirstFrequency = 20.0;
constexpr double kSweepLastFrequency = 25000.0;
constexpr double kSweepHoldSeconds = 0.5;
constexpr double kSweepDurationSeconds = 10.0;

double toneAmplitude(const QByteArray &pcm, int frequency) {
    constexpr int sampleRate = kCalibrationRate;
    constexpr int window = kCalibrationRate / 4;
    const int samples = int(pcm.size() / 2);
    double maximum = 0.0;
    const double coefficient = 2.0 * std::cos(2.0 * std::numbers::pi * frequency / sampleRate);
    for (int start = 0; start + window <= samples; start += window / 2) {
        double previous = 0.0, beforePrevious = 0.0;
        for (int i = 0; i < window; ++i) {
            const int offset = 2 * (start + i);
            const auto low = static_cast<unsigned char>(pcm[offset]);
            const auto high = static_cast<unsigned char>(pcm[offset + 1]);
            const auto sample = static_cast<int16_t>(uint16_t(low | (high << 8)));
            const double current = sample + coefficient * previous - beforePrevious;
            beforePrevious = previous;
            previous = current;
        }
        const double power = previous * previous + beforePrevious * beforePrevious -
                             coefficient * previous * beforePrevious;
        maximum = std::max(maximum, 2.0 * std::sqrt(std::max(0.0, power)) / window);
    }
    return maximum;
}

void writeCalibrationTone(const QString &path, int frequency, int levelDb) {
    constexpr int rate = kCalibrationRate;
    constexpr int frames = rate;
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
        throw std::runtime_error(SC_TR("Could not create test tone").toStdString());
    QDataStream out(&file);
    out.setByteOrder(QDataStream::LittleEndian);
    out.writeRawData("RIFF", 4);
    out << quint32(36 + frames * 4);
    out.writeRawData("WAVEfmt ", 8);
    out << quint32(16) << quint16(1) << quint16(2) << quint32(rate)
        << quint32(rate * 4) << quint16(4) << quint16(16);
    out.writeRawData("data", 4);
    out << quint32(frames * 4);
    const double amplitude = 32767.0 * std::pow(10.0, levelDb / 20.0);
    for (int i = 0; i < frames; ++i) {
        const double envelope = std::min({1.0, i / 2400.0, (frames - i - 1) / 2400.0});
        const auto value = qint16(std::lround(amplitude * envelope *
                              std::sin(2.0 * std::numbers::pi * frequency * i / rate)));
        out << value << value;
    }
    if (out.status() != QDataStream::Ok) throw std::runtime_error(SC_TR("Could not write test tone").toStdString());
}

QVector<int16_t> writeCalibrationSweep(const QString &path, int levelDb) {
    constexpr int rate = kCalibrationRate;
    constexpr int frames = int(rate * (kSweepHoldSeconds + kSweepDurationSeconds));
    const double logarithm = std::log(kSweepLastFrequency / kSweepFirstFrequency);
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
        throw std::runtime_error(SC_TR("Could not create quiet frequency sweep").toStdString());
    QDataStream out(&file);
    out.setByteOrder(QDataStream::LittleEndian);
    out.writeRawData("RIFF", 4);
    out << quint32(36 + frames * 4);
    out.writeRawData("WAVEfmt ", 8);
    out << quint32(16) << quint16(1) << quint16(2) << quint32(rate)
        << quint32(rate * 4) << quint16(4) << quint16(16);
    out.writeRawData("data", 4);
    out << quint32(frames * 4);
    const double amplitude = 32767.0 * std::pow(10.0, levelDb / 20.0);
    QVector<int16_t> reference;
    reference.reserve(frames);
    for (int i = 0; i < frames; ++i) {
        const double time = double(i) / rate;
        const double sweepTime = std::max(0.0, time - kSweepHoldSeconds);
        const double phase = 2.0 * std::numbers::pi * kSweepFirstFrequency *
                             (time < kSweepHoldSeconds ? time :
                              kSweepHoldSeconds + kSweepDurationSeconds / logarithm *
                              (std::exp(sweepTime * logarithm / kSweepDurationSeconds) - 1.0));
        const double envelope = std::min({1.0, i / double(rate / 10),
                                         (frames - i - 1) / double(rate / 10)});
        const auto value = int16_t(std::lround(amplitude * envelope * std::sin(phase)));
        reference.append(value);
        out << qint16(value) << qint16(value);
    }
    if (out.status() != QDataStream::Ok) throw std::runtime_error(SC_TR("Could not write frequency sweep").toStdString());
    return reference;
}

QVector<int16_t> pcmSamples(const QByteArray &pcm) {
    QVector<int16_t> samples;
    samples.reserve(pcm.size() / 2);
    for (int i = 0; i + 1 < pcm.size(); i += 2) {
        const auto low = static_cast<unsigned char>(pcm[i]);
        const auto high = static_cast<unsigned char>(pcm[i + 1]);
        samples.append(static_cast<int16_t>(uint16_t(low | (high << 8))));
    }
    return samples;
}

void checkCalibrationClipping(const QByteArray &pcm) {
    const auto samples = pcmSamples(pcm);
    const auto clipped = std::count_if(samples.begin(), samples.end(), [](int16_t value) {
        return std::abs(int(value)) >= 32760;
    });
    if (!samples.isEmpty() && double(clipped) / samples.size() >= 0.001)
        throw std::runtime_error(SC_TR("Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.").toStdString());
}

double sweepFrequencyAmplitude(const QVector<int16_t> &samples, int frequency,
                               int firstAllowed = 0, int lastAllowed = std::numeric_limits<int>::max()) {
    const int window = std::clamp(kCalibrationRate * 10 / frequency,
                                  kCalibrationRate / 100, kCalibrationRate * 8 / 100);
    const double coefficient = 2.0 * std::cos(2.0 * std::numbers::pi * frequency / kCalibrationRate);
    double maximum = 0.0;
    for (int start = std::max(0, firstAllowed);
         start + window <= samples.size() && start <= lastAllowed; start += window / 2) {
        double previous = 0.0, beforePrevious = 0.0;
        for (int i = 0; i < window; ++i) {
            const double current = samples[start + i] + coefficient * previous - beforePrevious;
            beforePrevious = previous;
            previous = current;
        }
        const double power = previous * previous + beforePrevious * beforePrevious -
                             coefficient * previous * beforePrevious;
        maximum = std::max(maximum, 2.0 * std::sqrt(std::max(0.0, power)) / window);
    }
    return maximum;
}

QJsonArray analyzeSweep(const QByteArray &pcm, const QByteArray &noise,
                        const QVector<int16_t> &reference) {
    const auto recorded = pcmSamples(pcm);
    const auto backgroundSamples = pcmSamples(noise);
    QJsonArray levels;
    for (const int frequency : kCalibrationFrequencies) {
        const double expectedSeconds = kSweepHoldSeconds +
            kSweepDurationSeconds * std::log(frequency / kSweepFirstFrequency) /
            std::log(kSweepLastFrequency / kSweepFirstFrequency);
        const int first = frequency == 20 ? int(0.12 * kCalibrationRate)
                                          : int((expectedSeconds - 0.15) * kCalibrationRate);
        const int last = frequency == 20 ? int(0.35 * kCalibrationRate)
                                         : int((expectedSeconds + 0.8) * kCalibrationRate);
        const double heard = sweepFrequencyAmplitude(recorded, frequency, first, last);
        const double background = sweepFrequencyAmplitude(backgroundSamples, frequency);
        const double expected = sweepFrequencyAmplitude(reference, frequency, first, last);
        if (qEnvironmentVariableIsSet("SOUNDCURRENT_CALIBRATION_DEBUG"))
            QTextStream(stderr) << frequency << " Hz: signal " << heard
                                << ", background " << background << Qt::endl;
        if (heard >= std::max(1.0, background * 3.2) && expected > 0.0)
            levels.append(std::sqrt(std::max(0.0, heard * heard - background * background)) / expected);
        else levels.append(QJsonValue::Null);
    }
    return levels;
}

// Broadband calibration noise. Pink noise (equal energy per octave) is the default because white noise puts most of its
// energy into the treble, which is much harder on tweeters at the same loudness; white is played 6 dB lower still. Brown noise
// (-6 dB/octave) is mostly bass, which is hard on small woofers, so it is also played 6 dB lower.
constexpr double kNoiseSeconds = 12.0;
constexpr double kNoiseCrestFactor = 3.5;
enum class NoiseColor { White, Pink, Brown };
QVector<int16_t> writeCalibrationNoise(const QString &path, int levelDb, NoiseColor color) {
    const bool pink = color == NoiseColor::Pink;
    constexpr int rate = kCalibrationRate;
    constexpr int frames = int(rate * kNoiseSeconds);
    std::mt19937 generator(0x5C0DE);
    std::normal_distribution<double> gauss(0.0, 1.0);
    std::vector<double> signal(frames);
    double brown = 0;
    double b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    double sumSquares = 0.0;
    for (int i = 0; i < frames; ++i) {
        const double white = gauss(generator);
        double value = white;
        if (pink) { // Paul Kellet's economy pink filter; the exact slope is not needed, the analysis divides by the played signal.
            b0 = 0.99886 * b0 + white * 0.0555179; b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.96900 * b2 + white * 0.1538520; b3 = 0.86650 * b3 + white * 0.3104856;
            b4 = 0.55000 * b4 + white * 0.5329522; b5 = -0.7616 * b5 - white * 0.0168980;
            value = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362; b6 = white * 0.115926;
        }
        if (color == NoiseColor::Brown) { brown = 0.9998 * brown + white * 0.02; value = brown; } // leaky integrator: -6 dB/octave above ~3 Hz
        signal[i] = value;
        if (i >= rate) sumSquares += value * value; // skip the filter start-up
    }
    const double sigma = std::sqrt(sumSquares / std::max(1, frames - rate));
    const double peak = 32767.0 * std::pow(10.0, (levelDb - (pink ? 0 : 6)) / 20.0);
    const double scale = peak / (kNoiseCrestFactor * std::max(1e-9, sigma));
    QFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Truncate))
        throw std::runtime_error(SC_TR("Could not create quiet frequency sweep").toStdString());
    QDataStream out(&file);
    out.setByteOrder(QDataStream::LittleEndian);
    out.writeRawData("RIFF", 4);
    out << quint32(36 + frames * 4);
    out.writeRawData("WAVEfmt ", 8);
    out << quint32(16) << quint16(1) << quint16(2) << quint32(rate)
        << quint32(rate * 4) << quint16(4) << quint16(16);
    out.writeRawData("data", 4);
    out << quint32(frames * 4);
    QVector<int16_t> reference;
    reference.reserve(frames);
    for (int i = 0; i < frames; ++i) {
        const double envelope = std::min({1.0, i / double(rate / 2), (frames - i - 1) / double(rate / 2)});
        const auto value = int16_t(std::lround(std::clamp(signal[i] * scale * envelope, -peak, peak)));
        reference.append(value);
        out << qint16(value) << qint16(value);
    }
    if (out.status() != QDataStream::Ok) throw std::runtime_error(SC_TR("Could not write frequency sweep").toStdString());
    return reference;
}

// Mean squared amplitude of the signal in a narrow band around `frequency` (three Goertzel bins spread over a third of
// an octave), averaged over consecutive windows of samples[first, last).
double noiseBandPower(const QVector<int16_t> &samples, int frequency, int first, int last) {
    const int window = std::clamp(kCalibrationRate * 10 / frequency, kCalibrationRate / 100, kCalibrationRate * 8 / 100);
    first = std::max(0, first);
    last = std::min<int>(last, samples.size());
    double total = 0.0;
    int count = 0;
    for (const double ratio : {std::pow(2.0, -1.0 / 6.0), 1.0, std::pow(2.0, 1.0 / 6.0)}) {
        const double hz = std::min(frequency * ratio, kCalibrationRate / 2.0 - 100.0);
        const double coefficient = 2.0 * std::cos(2.0 * std::numbers::pi * hz / kCalibrationRate);
        for (int start = first; start + window <= last; start += window) {
            double previous = 0.0, beforePrevious = 0.0;
            for (int i = 0; i < window; ++i) {
                const double current = samples[start + i] + coefficient * previous - beforePrevious;
                beforePrevious = previous;
                previous = current;
            }
            const double power = previous * previous + beforePrevious * beforePrevious - coefficient * previous * beforePrevious;
            const double amplitude = 2.0 * std::sqrt(std::max(0.0, power)) / window;
            total += amplitude * amplitude;
            ++count;
        }
    }
    return count ? total / count : 0.0;
}

QJsonArray analyzeNoise(const QByteArray &pcm, const QByteArray &noise, const QVector<int16_t> &reference) {
    const auto recorded = pcmSamples(pcm);
    const auto backgroundSamples = pcmSamples(noise);
    constexpr int margin = int(kCalibrationRate * 1.5); // the start of the recording precedes playback by an unknown delay
    if (recorded.size() < 4 * margin) throw std::runtime_error(SC_TR("Too little test audio reached the microphone. Move it closer or raise the test level slightly.").toStdString());
    QJsonArray levels;
    for (const int frequency : kCalibrationFrequencies) {
        const double heard = noiseBandPower(recorded, frequency, margin, recorded.size() - margin);
        const double background = noiseBandPower(backgroundSamples, frequency, 0, backgroundSamples.size());
        const double expected = noiseBandPower(reference, frequency, margin, reference.size() - margin);
        if (qEnvironmentVariableIsSet("SOUNDCURRENT_CALIBRATION_DEBUG"))
            QTextStream(stderr) << frequency << " Hz: signal " << heard << ", background " << background << Qt::endl;
        if (heard >= std::max(0.003, background * 10.24) && expected > 0.0) // 0.003: well above 16-bit quantization noise in a band
            levels.append(std::sqrt(std::max(0.0, heard - background) / expected));
        else levels.append(QJsonValue::Null);
    }
    return levels;
}

int runCalibration(const QString &output, const QString &input, int levelDb, const QString &mode) {
    const bool sweep = mode == "sweep", noiseMode = mode == "pink" || mode == "white" || mode == "brown";
    try {
        if (levelDb < -54 || levelDb > -5) throw std::runtime_error(SC_TR("Test level is outside the allowed range").toStdString());
        soundcurrent::microphone::AccessPolicy permission;
        { QSettings settings; if(settings.contains("disableMicrophoneAccess"))
            permission=soundcurrent::microphone::AccessPolicy(settings.value("disableMicrophoneAccess").toBool()); }
        try { permission.observe(!inputDevices().isEmpty()); } catch(...) { permission.observe(false); }
        soundcurrent::microphone::permit(permission.allowed());
        if(!permission.allowed())throw std::runtime_error(SC_TR("Microphone access is disabled.").toStdString());

        bool outputFound = false, inputFound = false;
        for (const auto &device : devices()) if (device.name == output) outputFound = true;
#ifndef Q_OS_WIN
        if (output == kSink && nodeId(kSink) >= 0) outputFound = true;
#else
        if (output == kSink) { standardCable(false); outputFound = true; }
#endif
        for (const auto &device : inputDevices()) if (device.name == input) inputFound = true;
        if (!outputFound || !inputFound) throw std::runtime_error(SC_TR("Selected audio device is unavailable").toStdString());
        QTemporaryDir directory(QDir::tempPath() + "/soundcurrent-calibration-XXXXXX");
        if (!directory.isValid()) throw std::runtime_error(SC_TR("Could not create a private test folder").toStdString());
#ifndef Q_OS_WIN
        QProcess recorder;
        recorder.setProgram("parec");
        recorder.setArguments({"--raw", "-d", input, "--format=s16le", "--rate=96000",
                               "--channels=1", "--latency-msec=10", "--process-time-msec=5"});
        recorder.setChildProcessModifier(soundcurrent::terminateWithParent());
        recorder.start();
        if (!recorder.waitForStarted(2000)) throw std::runtime_error(SC_TR("Could not start microphone capture").toStdString());
        auto collect = [&recorder](int milliseconds) {
            QByteArray pcm;
            QElapsedTimer timer;
            timer.start();
            while (timer.elapsed() < milliseconds) {
                recorder.waitForReadyRead(20);
                pcm.append(recorder.readAllStandardOutput());
                if (recorder.state() == QProcess::NotRunning)
                    throw std::runtime_error(SC_TR("Microphone capture stopped during the test").toStdString());
            }
            return pcm;
        };
        collect(350);
        auto playAndRecord = [&](const QString &path) {
            QProcess player;
            player.setProgram("paplay");
            player.setArguments({"-d", output, path});
            player.setChildProcessModifier(soundcurrent::terminateWithParent());
            player.start();
            if (!player.waitForStarted(2000)) throw std::runtime_error(SC_TR("Could not play quiet test audio").toStdString());
            QByteArray recorded;
            while (player.state() != QProcess::NotRunning) {
                player.waitForFinished(20);
                recorded.append(recorder.readAllStandardOutput());
                if (recorder.state() == QProcess::NotRunning)
                    throw std::runtime_error(SC_TR("Microphone capture stopped during playback").toStdString());
            }
            recorded.append(collect(180));
            if (player.exitStatus() != QProcess::NormalExit || player.exitCode() != 0)
                throw std::runtime_error(SC_TR("Could not play test audio through the selected output").toStdString());
            return recorded;
        };
#else
        soundcurrent::WindowsRecorder recorder;
        recorder.start(input.toStdWString(), kCalibrationRate, 1);
        auto take = [&recorder]() {
            const auto pcm = recorder.take();
            return QByteArray(reinterpret_cast<const char *>(pcm.data()), qsizetype(pcm.size() * sizeof(std::int16_t)));
        };
        auto collect = [&](int milliseconds) {
            QByteArray pcm;
            QElapsedTimer clock; clock.start();
            while (clock.elapsed() < milliseconds) {
                QThread::msleep(10); pcm.append(take());
                if (!recorder.running()) throw std::runtime_error(recorder.error());
            }
            return pcm;
        };
        collect(350);
        auto playAndRecord = [&](const QString &path) {
            QFile wav(path);
            if (!wav.open(QIODevice::ReadOnly)) throw std::runtime_error(SC_TR("Could not open test waveform").toStdString());
            const auto bytes = wav.readAll().mid(44); // our own stereo PCM16 WAV writers
            std::vector<std::int16_t> signal(bytes.size() / 2);
            std::memcpy(signal.data(), bytes.constData(), signal.size() * 2);
            recorder.take();
            const auto endpoint = output == kSink ? standardCable(false) : output;
            auto player = std::async(std::launch::async, [endpoint, signal = std::move(signal)] {
                soundcurrent::windowsPlayPcm(endpoint.toStdWString(), signal, kCalibrationRate, 2);
            });
            QByteArray pcm;
            while (player.wait_for(std::chrono::milliseconds(10)) != std::future_status::ready) {
                pcm.append(take());
                if (!recorder.running()) throw std::runtime_error(recorder.error());
            }
            player.get();
            pcm.append(take()); pcm.append(collect(180));
            return pcm;
        };
#endif
        QJsonArray levels;
        int valid = 0;
        if (sweep) {
            QTextStream(stderr) << SC_TR("Playing a logarithmic sweep from 20 Hz to 25 kHz") << Qt::endl;
            const auto noise = collect(1500);
            const auto path = directory.filePath("quiet-sweep.wav");
            const auto reference = writeCalibrationSweep(path, levelDb);
            const auto recorded = playAndRecord(path);
            checkCalibrationClipping(recorded);
            if (qEnvironmentVariableIsSet("SOUNDCURRENT_CALIBRATION_DEBUG"))
                QTextStream(stderr) << SC_TR("Capture bytes: %1, noise bytes: %2").arg(QLocale().toString(recorded.size()),QLocale().toString(noise.size())) << Qt::endl;
            levels = analyzeSweep(recorded, noise, reference);
            for (const auto &value : levels) if (value.isDouble()) ++valid;
        } else if (noiseMode) {
            if (mode == "pink") QTextStream(stderr) << SC_TR("Playing pink noise for about %1 seconds").arg(QLocale().toString(int(kNoiseSeconds))) << Qt::endl;
            else if (mode == "brown") QTextStream(stderr) << SC_TR("Playing brown noise for about %1 seconds").arg(QLocale().toString(int(kNoiseSeconds))) << Qt::endl;
            else QTextStream(stderr) << SC_TR("Playing white noise for about %1 seconds").arg(QLocale().toString(int(kNoiseSeconds))) << Qt::endl;
            const auto noise = collect(1500);
            const auto path = directory.filePath("quiet-noise.wav");
            const auto reference = writeCalibrationNoise(path, levelDb, mode == "pink" ? NoiseColor::Pink : mode == "brown" ? NoiseColor::Brown : NoiseColor::White);
            const auto recorded = playAndRecord(path);
            checkCalibrationClipping(recorded);
            levels = analyzeNoise(recorded, noise, reference);
            for (const auto &value : levels) if (value.isDouble()) ++valid;
        } else {
            for (const auto frequency : kCalibrationFrequencies) {
                QTextStream(stderr) << SC_TR("Checking %1 Hz").arg(QLocale().toString(frequency)) << Qt::endl;
                const auto noise = collect(500);
                const auto path = directory.filePath(QString("tone-%1.wav").arg(frequency));
                writeCalibrationTone(path, frequency, levelDb);
                const auto recorded = playAndRecord(path);
                checkCalibrationClipping(recorded);
                if (qEnvironmentVariableIsSet("SOUNDCURRENT_CALIBRATION_DEBUG"))
                    QTextStream(stderr) << SC_TR("Capture bytes: %1, noise bytes: %2").arg(QLocale().toString(recorded.size()),QLocale().toString(noise.size())) << Qt::endl;
                const double heard = toneAmplitude(recorded, frequency);
                const double background = toneAmplitude(noise, frequency);
                if (qEnvironmentVariableIsSet("SOUNDCURRENT_CALIBRATION_DEBUG"))
                    QTextStream(stderr) << SC_TR("%1 Hz: signal %2, background %3").arg(QLocale().toString(frequency),QLocale().toString(heard),QLocale().toString(background)) << Qt::endl;
                if (heard >= std::max(1.0, background * 3.2)) {
                    levels.append(std::sqrt(std::max(0.0, heard * heard - background * background)));
                    ++valid;
                } else levels.append(QJsonValue::Null);
            }
        }
#ifndef Q_OS_WIN
        recorder.terminate();
        recorder.waitForFinished(1000);
#else
        recorder.stop();
#endif
        if (valid < 4) throw std::runtime_error(SC_TR("Too little test audio reached the microphone. Move it closer or raise the test level slightly.").toStdString());
        QJsonObject result{{"levels", levels}, {"testLevelDb", levelDb},
                           {"mode", mode}};
        QTextStream(stdout) << QJsonDocument(result).toJson(QJsonDocument::Compact) << Qt::endl;
        return 0;
    } catch (const std::exception &error) {
        QTextStream(stderr) << SC_TR("Measurement failed: %1").arg(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what()))) << Qt::endl;
        return 1;
    }
}

struct CalibrationSuggestion {
    Bands bands;
    QString preview;
    int changed = 0;
};

std::optional<CalibrationSuggestion> calibrationSuggestion(const QJsonObject &result,
                                                            const Bands &current) {
    const auto levels = result.value("levels").toArray();
    if (levels.size() != int(kCalibrationFrequencies.size()) || current.isEmpty()) return std::nullopt;
    QVector<double> db;
    for (const auto &value : levels)
        if (value.isDouble() && value.toDouble() > 0.0)
            db.append(20.0 * std::log10(value.toDouble()));
    if (db.size() < 4) return std::nullopt;
    std::sort(db.begin(), db.end());
    const double reference = db[db.size() / 2];
    CalibrationSuggestion suggestion{current, QString(), 0};
    QStringList rows;
    for (int i = 0; i < levels.size(); ++i) {
        if (!levels[i].isDouble() || levels[i].toDouble() <= 0.0) {
            rows << SC_TR("%1 Hz: too quiet to measure").arg(kCalibrationFrequencies[i]);
            continue;
        }
        const double relative = 20.0 * std::log10(levels[i].toDouble()) - reference;
        const double rawChange = std::clamp(-relative * 0.4, -3.0, 3.0);
        const double change = std::round(rawChange * 2.0) / 2.0;
        int nearest = 0;
        double distance = std::numeric_limits<double>::infinity();
        for (int band = 0; band < suggestion.bands.size(); ++band) {
            const double candidate = std::abs(std::log(suggestion.bands[band].frequency /
                                                        kCalibrationFrequencies[i]));
            if (candidate < distance) { distance = candidate; nearest = band; }
        }
        const double before = suggestion.bands[nearest].gain;
        suggestion.bands[nearest].gain = std::clamp(before + change, -12.0, 12.0);
        if (std::abs(suggestion.bands[nearest].gain - before) > 0.01) ++suggestion.changed;
        rows << soundcurrent::i18n::calibrationBandPreviewText(kCalibrationFrequencies[i],relative,change);
    }
    suggestion.preview = rows.join('\n');
    return suggestion;
}

const QMap<QString, std::array<double, 9>> &builtinShapes() {
    static const QMap<QString, std::array<double, 9>> shapes = {
        {"Flat", {0, 0, 0, 0, 0, 0, 0, 0, 0}},
        {"Balanced", {1, 1, 0.5, 0, -0.5, 0, 0.5, 1, 1}},
        {"Loudness", {5, 5, 3, 1, 0, -1, 0, 2, 3}},
        {"Bass Boost", {5, 4, 3, 1.5, 0, 0, 0, 0, 0}},
        {"Deep Bass", {7, 6, 4, 2, 0, -1, -1, -1, -1}},
        {"Punchy Bass", {2, 3, 5, 4, 1, -1, 0, 1, 1}},
        {"Bass Cut", {-6, -5, -4, -2, 0, 0, 0, 0, 0}},
        {"Clear Voice", {-3, -2, -1, 0, 1, 2.5, 3, 1.5, 0}},
        {"Podcast", {-4, -3, -1, 0, 2, 3, 2.5, 0, -1}},
        {"TV Dialogue", {-4, -3, -2, 0, 1.5, 3.5, 4, 1, -1}},
        {"Vocal Focus", {-2, -1, 0, 1, 2, 3, 3, 1, 0}},
        {"Warm", {2.5, 2, 1.5, 0.5, 0, -0.5, -1, -1, -1.5}},
        {"Bright", {-1, -1, -0.5, 0, 0.5, 1, 2, 2.5, 2.5}},
        {"Soft Treble", {0, 0, 0, 0, 0, -0.5, -1.5, -3, -4}},
        {"Treble Detail", {-1, -1, -1, 0, 0, 1, 2.5, 4, 3}},
        {"Movies", {3, 2.5, 1.5, 0, -1, 0, 1, 2, 2}},
        {"Gaming", {3, 2, 0, -2, -1, 1, 3, 2, 0}},
        {"FPS Footsteps", {-5, -4, -3, -2, 0, 2, 4, 3, 1}},
        {"Night Listening", {-6, -5, -3, 0, 2, 3, 1, -3, -5}},
        {"Small Speakers", {-4, -2, 0, 2, 2, 1, 1, 0, -1}},
        {"Headphones", {1, 1, 0, -1, -1.5, 0, 1.5, 2, 1}},
        {"Rock", {3, 2, 1, -1, -2, 0, 2, 3, 2}},
        {"Pop", {2, 2, 1, 0, 1, 2, 2, 2, 1}},
        {"Jazz", {2, 1.5, 1, 0, -1, 0, 1.5, 2, 1}},
        {"Classical", {1, 1, 0, -1, -1, 0, 1, 2, 2}},
        {"Electronic", {4, 4, 3, 0, -2, 0, 2, 3, 3}},
        {"Dance", {4, 4, 2, 0, -1, 0, 2, 3, 2}},
        {"Hip-Hop", {5, 5, 3, 1, -1, 0, 1, 1, 0}},
        {"R&B", {3, 3, 2, 1, 0, 1, 2, 1, 0}},
        {"Acoustic", {1, 1, 0, 1, 2, 2, 1, 1, 0}},
        {"Piano", {0, 0, 0, 1, 2, 2, 1, 0, -1}},
        {"Metal", {4, 3, 1, -2, -2, 1, 3, 2, 1}},
        {"Lo-Fi", {2, 2, 1, 0, -1, -2, -3, -5, -6}},
        {"Live", {2, 1, 0, -1, -1, 1, 2, 2, 1}},
    };
    return shapes;
}

Bands builtinProfile(const QString &name, int count) {
    Bands anchors;
    const auto shape = builtinShapes().value(name);
    for (size_t i = 0; i < shape.size(); ++i) anchors.append({double(kLegacyFrequencies[i]), shape[i], 1.0});
    return remapBands(anchors, count);
}

QJsonArray serializeBands(const Bands &bands) {
    QJsonArray result;
    for (const auto &band : bands)
        result.append(QJsonObject{{"frequency", band.frequency}, {"gain", band.gain}, {"q", band.q}});
    return result;
}

std::optional<Bands> parseBands(const QJsonValue &value) {
    const auto array = value.isObject() ? value.toObject().value("bands").toArray() : value.toArray();
    if (value.isArray() && array.size() == 9) {
        Bands legacy;
        for (int i = 0; i < 9; ++i) {
            if (!array[i].isDouble() || array[i].toDouble() < -12 || array[i].toDouble() > 12) return std::nullopt;
            legacy.append({double(kLegacyFrequencies[i]), array[i].toDouble(), 1.0});
        }
        return legacy;
    }
    if (array.size() < kMinBands || array.size() > kMaxBands) return std::nullopt;
    Bands result;
    for (const auto &item : array) {
        if (!item.isObject()) return std::nullopt;
        const auto band = item.toObject();
        const auto frequency = band.value("frequency");
        const auto gain = band.value("gain");
        const auto q = band.value("q");
        if (!frequency.isDouble() || !gain.isDouble() || !q.isDouble() ||
            frequency.toDouble() < 20 || frequency.toDouble() > 20000 ||
            gain.toDouble() < -12 || gain.toDouble() > 12 ||
            q.toDouble() < 0.3 || q.toDouble() > 10 ||
            (!result.isEmpty() && frequency.toDouble() <= result.last().frequency)) return std::nullopt;
        result.append({frequency.toDouble(), gain.toDouble(), q.toDouble()});
    }
    return result;
}

// Use embedded pixels rather than a desktop-theme name: tray hosts may resolve
// an unavailable/cached theme name to a generic information icon.
QIcon applicationLogo() {
    const QIcon source(":/app-logo.png");
    QIcon result;
    for (const int size : {16, 22, 24, 32, 48, 64, 128, 256})
        result.addPixmap(source.pixmap(size, size));
    return result;
}

QString presetsPath() {
    return QStandardPaths::writableLocation(QStandardPaths::AppConfigLocation) + "/presets.json";
}

struct AmplifierProfile {
    QString id, name, source, conditions;
    Bands filters;
    QJsonObject json;
};
std::optional<AmplifierProfile> parseAmplifierProfile(const QJsonObject &json) {
    if (json.value("schema").toInt() != 1) return std::nullopt;
    AmplifierProfile profile;
    profile.name = json.value("model").toString().trimmed();
    profile.source = json.value("measurementSource").toString();
    profile.conditions = json.value("conditions").toString().trimmed();
    const QUrl source(profile.source);
    if (profile.name.isEmpty() || profile.name.size() > 120 || profile.conditions.isEmpty() ||
        profile.conditions.size() > 500 || profile.source.size() > 2048 ||
        !source.isValid() || source.scheme() != "https" || source.host().isEmpty()) return std::nullopt;
    for (const auto &value : json.value("filters").toArray()) {
        const auto f = value.toObject();
        const auto type = f.value("type").toString();
        using T = soundcurrent::FilterType;
        if (type != "PK" && type != "LS" && type != "HS") return std::nullopt;
        Band band{f.value("frequency").toDouble(-1), f.value("gain").toDouble(999), f.value("q").toDouble(-1),
                  type == "LS" ? T::LowShelf : type == "HS" ? T::HighShelf : T::Peaking};
        if (!std::isfinite(band.frequency) || !std::isfinite(band.gain) || !std::isfinite(band.q) ||
            band.frequency < 20 || band.frequency > 20000 || std::abs(band.gain) > 6 || band.q < 0.1 || band.q > 6)
            return std::nullopt;
        profile.filters.append(band);
    }
    if (profile.filters.isEmpty() || profile.filters.size() > 16) return std::nullopt;
    profile.json = json;
    profile.id = QString::fromLatin1(QCryptographicHash::hash(QJsonDocument(json).toJson(QJsonDocument::Compact),
                                                            QCryptographicHash::Sha256).toHex());
    return profile;
}
QString amplifierProfilesPath() {
    if (qApp->arguments().contains("--ui-self-test")) return QFileInfo(QSettings().fileName()).absolutePath() + "/amplifiers.json";
    return QStandardPaths::writableLocation(QStandardPaths::AppConfigLocation) + "/amplifiers.json";
}

class CurveWidget : public QWidget {
public:
    std::function<void(int)> onSelect;
    std::function<void(int, double, double)> onMove;
    std::function<void(double, double)> onAdd;

    explicit CurveWidget(QWidget *parent = nullptr) : QWidget(parent) {
        setMinimumHeight(230);
        setAccessibleName(SC_TR("Equalizer curve. Select a point or drag it to adjust frequency and gain."));
        setMouseTracking(true);
        setToolTip(SC_TR("Double-click an empty spot on the graph to add a band there."));
    }

    void setBands(const Bands &bands, int selected) {
        bands_ = bands;
        selected_ = selected;
        updateRange();
        update();
    }

    void setCorrection(const Bands &bands) { correction_ = bands; updateRange(); update(); }

    void setLocked(bool locked) { locked_ = locked; dragging_ = -1; }
    double displayedRange() const { return axisLimit_; }

protected:
    void paintEvent(QPaintEvent *) override {
        QPainter painter(this);
        painter.setLayoutDirection(Qt::LeftToRight);
        painter.setRenderHint(QPainter::Antialiasing);
        painter.fillRect(rect(), ::soundcurrent::theme::current().plot);
        const QRectF plot(50, 12, width() - 66, height() - 31);
        painter.setPen(QPen(::soundcurrent::theme::current().grid, 1));
        for (const auto gain : {-axisLimit_, -axisLimit_/2, 0.0, axisLimit_/2, axisLimit_}) {
            const auto y = yForGain(gain, plot);
            painter.drawLine(QPointF(plot.left(), y), QPointF(plot.right(), y));
            painter.setPen(::soundcurrent::theme::current().muted);
            painter.drawText(QRectF(1, y - 9, 43, 18), Qt::AlignRight | Qt::AlignVCenter,
                             QLocale().toString(gain, 'g', 2));
            painter.setPen(QPen(::soundcurrent::theme::current().grid, 1));
        }
        for (const auto frequency : {100.0, 1000.0, 10000.0}) {
            const auto x = xForFrequency(frequency, plot);
            painter.drawLine(QPointF(x, plot.top()), QPointF(x, plot.bottom()));
            painter.setPen(::soundcurrent::theme::current().muted);
            painter.drawText(QRectF(x - 22, plot.bottom() + 2, 44, 17), Qt::AlignCenter,
                             frequency >= 1000 ? QLocale().toString(frequency / 1000, 'g', 2) + "k"
                                               : QLocale().toString(frequency, 'g', 3));
            painter.setPen(QPen(::soundcurrent::theme::current().grid, 1));
        }
        if (bands_.isEmpty()) return;
        painter.save();painter.setClipRect(plot.adjusted(-7,-7,7,7));
        QPainterPath curve;
        for (int x = 0; x <= int(plot.width()); x += 3) {
            const auto frequency = frequencyForX(plot.left() + x, plot);
            const auto y = yForGain(responseDb(bands_, frequency) + responseDb(correction_, frequency), plot);
            if (x == 0) curve.moveTo(plot.left(), y);
            else curve.lineTo(plot.left() + x, y);
        }
        painter.setPen(QPen(::soundcurrent::theme::current().accent, 2.5));
        painter.drawPath(curve);
        for (qsizetype i = 0; i < bands_.size(); ++i) {
            const auto point = QPointF(xForFrequency(bands_[i].frequency, plot), yForGain(bands_[i].gain, plot));
            painter.setPen(QPen(i == selected_ ? ::soundcurrent::theme::current().strong : ::soundcurrent::theme::current().accent, 2));
            painter.setBrush(i == selected_ ? ::soundcurrent::theme::current().accent : ::soundcurrent::theme::current().plot);
            painter.drawEllipse(point, i == selected_ ? 6.5 : 4.5, i == selected_ ? 6.5 : 4.5);
        }
        painter.restore();
    }

    void mousePressEvent(QMouseEvent *event) override {
        if (event->button() != Qt::LeftButton || bands_.isEmpty()) return;
        const QRectF plot(50, 12, width() - 66, height() - 31);
        int closest = -1;
        double distance = 22;
        for (qsizetype i = 0; i < bands_.size(); ++i) {
            const auto point = QPointF(xForFrequency(bands_[i].frequency, plot), yForGain(bands_[i].gain, plot));
            const auto candidate = std::hypot(event->position().x() - point.x(), event->position().y() - point.y());
            if (candidate < distance) { distance = candidate; closest = int(i); }
        }
        if (closest >= 0) {
            dragging_ = closest;
            if (onSelect) onSelect(closest);
        }
    }

    void mouseMoveEvent(QMouseEvent *event) override {
        if (locked_ || dragging_ < 0 || !onMove) return;
        const QRectF plot(50, 12, width() - 66, height() - 31);
        auto frequency = frequencyForX(event->position().x(), plot);
        const auto minimum = dragging_ > 0 ? bands_[dragging_ - 1].frequency * 1.02 : 20.0;
        const auto maximum = dragging_ + 1 < bands_.size() ? bands_[dragging_ + 1].frequency / 1.02 : 20000.0;
        frequency = std::clamp(frequency, minimum, maximum);
        const auto gain = std::clamp(std::round(gainForY(event->position().y(), plot) * 10) / 10, -12.0, 12.0);
        onMove(dragging_, std::round(frequency), gain);
    }

    void mouseReleaseEvent(QMouseEvent *event) override {
        dragging_ = -1;
        awaitingRelease_ = false;
        updateRange();
        update();
        if (!pendingTip_.isEmpty()) {
            QToolTip::showText(event->globalPosition().toPoint(), pendingTip_, this);
            pendingTip_.clear();
        }
    }

public:
    // Qt hides a tooltip on the release that ends a double-click, so wait for that release.
    void explain(const QString &text) {
        if (awaitingRelease_) pendingTip_ = text;
        else QToolTip::showText(QCursor::pos(), text, this);
    }
    QString pendingTip() const { return pendingTip_; }

protected:

    // Double-clicking an empty spot adds a band there; a double-click on a point only selects it.
    void mouseDoubleClickEvent(QMouseEvent *event) override {
        if (locked_ || !onAdd || event->button() != Qt::LeftButton) return;
        const QRectF plot(50, 12, width() - 66, height() - 31);
        if (!plot.contains(event->position())) return;
        for (const auto &band : bands_) {
            const QPointF point(xForFrequency(band.frequency, plot), yForGain(band.gain, plot));
            if (std::hypot(event->position().x() - point.x(), event->position().y() - point.y()) < 22) return;
        }
        const auto gain = std::clamp(std::round(gainForY(event->position().y(), plot) * 10) / 10, -12.0, 12.0);
        awaitingRelease_ = true;
        onAdd(std::round(frequencyForX(event->position().x(), plot)), gain);
    }

private:
    static double xForFrequency(double frequency, const QRectF &plot) {
        return plot.left() + std::log(frequency / 20.0) / std::log(1000.0) * plot.width();
    }
    static double frequencyForX(double x, const QRectF &plot) {
        return 20.0 * std::pow(1000.0, std::clamp((x - plot.left()) / plot.width(), 0.0, 1.0));
    }
    double yForGain(double gain, const QRectF &plot) const {
        return plot.center().y() - gain / axisLimit_ * plot.height() / 2.0;
    }
    double gainForY(double y, const QRectF &plot) const {
        return (plot.center().y() - y) / (plot.height() / 2.0) * axisLimit_;
    }
    void updateRange() {
        if (dragging_ >= 0) return; // Keep pointer-to-gain mapping stable during a drag.
        double extent = 0;
        for (const auto &band : bands_) extent = std::max(extent, std::abs(band.gain));
        for (int i = 0; i <= 1024; ++i) {
            const double hz = 20.0 * std::pow(1000.0, i / 1024.0);
            extent = std::max(extent, std::abs(responseDb(bands_, hz) + responseDb(correction_, hz)));
        }
        axisLimit_ = std::max(15.0, std::ceil((extent + 2.0) / 3.0) * 3.0);
    }
    double axisLimit_ = 15;
    Bands bands_;
    Bands correction_;
    int selected_ = 0;
    int dragging_ = -1;
    bool locked_ = false;
    QString pendingTip_;
    bool awaitingRelease_ = false;
};

// A single row of command buttons. When they do not all fit, arrow buttons at
// either end scroll the row left and right; keyboard focus also brings a button into view.
class CommandStrip final : public QWidget {
public:
    explicit CommandStrip(std::initializer_list<QPushButton *> buttons, QWidget *parent = nullptr) : QWidget(parent) {
        auto *row = new QHBoxLayout(this);
        row->setContentsMargins(0, 0, 0, 0);
        row->setSpacing(2);
        back_ = arrow(QStringLiteral("\u00AB"), SC_TR("Show earlier commands"));
        forward_ = arrow(QStringLiteral("\u00BB"), SC_TR("Show more commands"));
        area_ = new QScrollArea;
        area_->setProperty("scrollsSideways", true); // the arrows reach every command; the label-fit check allows it
        area_->setFrameShape(QFrame::NoFrame);
        area_->setHorizontalScrollBarPolicy(Qt::ScrollBarAlwaysOff);
        area_->setVerticalScrollBarPolicy(Qt::ScrollBarAlwaysOff);
        area_->setWidgetResizable(true);
        area_->setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Fixed);
        area_->setMinimumWidth(0);
        auto *body = new QWidget;
        auto *buttonRow = new QHBoxLayout(body);
        buttonRow->setContentsMargins(0, 0, 0, 0);
        buttonRow->setSpacing(6);
        for (auto *button : buttons) {
            buttons_.append(button);
            buttonRow->addWidget(button);
            button->installEventFilter(this);
        }
        buttonRow->addStretch(1);
        area_->setWidget(body);
        row->addWidget(back_);
        row->addWidget(area_, 1);
        row->addWidget(forward_);
        auto *bar = area_->horizontalScrollBar();
        connect(back_, &QToolButton::clicked, this, [this, bar] { bar->setValue(bar->value() - step()); });
        connect(forward_, &QToolButton::clicked, this, [this, bar] { bar->setValue(bar->value() + step()); });
        connect(bar, &QScrollBar::rangeChanged, this, [this] { updateArrows(); });
        connect(bar, &QScrollBar::valueChanged, this, [this] { updateArrows(); });
        setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Fixed);
        updateArrows();
    }
    QSize sizeHint() const override { return {area_->widget()->sizeHint().width(), area_->widget()->sizeHint().height()}; }
    // Never narrower than the widest command and both arrows, so one whole command always shows.
    QSize minimumSizeHint() const override {
        int widest = 0;
        for (auto *button : buttons_) widest = std::max(widest, button->sizeHint().width());
        return {widest + 2 * (back_->sizeHint().width() + layout()->spacing()), area_->widget()->sizeHint().height()};
    }
    bool canScrollBack() const { return area_->horizontalScrollBar()->value() > 0; }
    bool canScrollForward() const { auto *bar = area_->horizontalScrollBar(); return bar->value() < bar->maximum(); }
    void scrollForward() { forward_->click(); }
    void scrollBack() { back_->click(); }
    QPushButton *firstCommand() const { return buttons_.front(); }
    QPushButton *lastCommand() const { return buttons_.back(); }
    // Whether `widget` is wholly inside the visible part of the row.
    bool shows(QWidget *widget) const {
        const QRect shown(widget->mapTo(area_->viewport(), QPoint()), widget->size());
        return area_->viewport()->rect().contains(shown);
    }

protected:
    bool eventFilter(QObject *watched, QEvent *event) override {
        if (event->type() == QEvent::FocusIn)
            if (auto *widget = qobject_cast<QWidget *>(watched)) area_->ensureWidgetVisible(widget, 8, 0);
        return QWidget::eventFilter(watched, event);
    }
    void resizeEvent(QResizeEvent *event) override {
        QWidget::resizeEvent(event);
        area_->setFixedHeight(area_->widget()->sizeHint().height());
        updateArrows();
    }

private:
    QToolButton *arrow(const QString &glyph, const QString &name) {
        auto *button = new QToolButton;
        button->setText(glyph);
        button->setAutoRaise(true);
        button->setAccessibleName(name);
        button->setToolTip(name);
        button->setFocusPolicy(Qt::NoFocus); // keyboard users reach every command with Tab
        return button;
    }
    int step() const { return std::max(40, area_->viewport()->width() * 3 / 4); }
    void updateArrows() {
        const bool overflow = area_->horizontalScrollBar()->maximum() > 0;
        back_->setVisible(overflow);
        forward_->setVisible(overflow);
        back_->setEnabled(canScrollBack());
        forward_->setEnabled(canScrollForward());
    }
    QScrollArea *area_ = nullptr;
    QToolButton *back_ = nullptr, *forward_ = nullptr;
    QList<QPushButton *> buttons_;
};

class BandLevelMeter : public QWidget {
public:
    explicit BandLevelMeter(QWidget *parent = nullptr) : QWidget(parent) {
        setFixedWidth(11);
        setMinimumHeight(100);
    }

    void setLevel(double db) {
        const double elapsed = peakClock_.isValid() ? peakClock_.restart() / 1000.0 : 0.0;
        if (!peakClock_.isValid()) peakClock_.start();
        levelDb_ = std::clamp(db, -60.0, 12.0);
        peakDb_ = std::max(levelDb_, peakDb_ - 24.0 * elapsed);
        update();
    }

    void setPeakMarkersEnabled(bool enabled) {
        peakMarkersEnabled_ = enabled;
        update();
    }

    void reset() {
        levelDb_ = -60.0;
        peakDb_ = -60.0;
        peakClock_.invalidate();
        update();
    }

protected:
    void paintEvent(QPaintEvent *) override {
        QPainter painter(this);
        painter.setLayoutDirection(Qt::LeftToRight);
        painter.fillRect(rect(), ::soundcurrent::theme::current().track);
        const auto colorFor = [](double db) {
            const auto &theme = ::soundcurrent::theme::current();
            return db >= -3.0 ? theme.danger : db >= -12.0 ? theme.warning : theme.meterNormal;
        };
        const auto heightFor = [this](double db) {
            return std::clamp(int(std::lround((db + 60.0) * height() / 60.0)), 0, height());
        };
        const int filled = heightFor(levelDb_);
        if (filled > 0) painter.fillRect(0, height() - filled, width(), filled, colorFor(levelDb_));
        if (peakMarkersEnabled_ && peakDb_ > -60.0) {
            const int y = std::clamp(height() - heightFor(peakDb_), 1, height() - 1);
            painter.setPen(QPen(::soundcurrent::theme::current().strong, 2));
            painter.drawLine(0, y, width() - 1, y);
        }
    }

private:
    QElapsedTimer peakClock_;
    double levelDb_ = -60.0;
    double peakDb_ = -60.0;
    bool peakMarkersEnabled_ = false;
};

class OverallLevelMeter : public QWidget {
public:
    explicit OverallLevelMeter(QWidget *parent = nullptr) : QWidget(parent) {
        setMinimumSize(180, 16);
        setMaximumHeight(16);
    }

    void setLevel(double db) {
        const double elapsed = peakClock_.isValid() ? peakClock_.restart() / 1000.0 : 0.0;
        if (!peakClock_.isValid()) peakClock_.start();
        levelDb_ = std::clamp(db, -60.0, 12.0);
        peakDb_ = std::max(levelDb_, peakDb_ - 24.0 * elapsed);
        update();
    }

    void setPeakMarkersEnabled(bool enabled) { peakMarkersEnabled_ = enabled; update(); }

    void reset() {
        levelDb_ = peakDb_ = -60.0;
        peakClock_.invalidate();
        update();
    }

protected:
    void paintEvent(QPaintEvent *) override {
        QPainter painter(this);
        painter.setLayoutDirection(Qt::LeftToRight);
        painter.fillRect(rect(), ::soundcurrent::theme::current().track);
        const auto xFor = [this](double db) {
            return std::clamp(int(std::lround((db + 60.0) * width() / 60.0)), 0, width());
        };
        const int filled = xFor(levelDb_);
        const int normalEnd = std::min(filled, xFor(-12.0));
        const int warningEnd = std::min(filled, xFor(-3.0));
        if (normalEnd > 0) painter.fillRect(0, 0, normalEnd, height(), ::soundcurrent::theme::current().meterNormal);
        if (warningEnd > normalEnd)
            painter.fillRect(normalEnd, 0, warningEnd - normalEnd, height(), ::soundcurrent::theme::current().warning);
        if (filled > warningEnd)
            painter.fillRect(warningEnd, 0, filled - warningEnd, height(), ::soundcurrent::theme::current().danger);
        if (peakMarkersEnabled_ && peakDb_ > -60.0) {
            const int x = std::clamp(xFor(peakDb_), 1, width() - 1);
            painter.setPen(QPen(::soundcurrent::theme::current().strong, 2));
            painter.drawLine(x, 0, x, height() - 1);
        }
    }

private:
    QElapsedTimer peakClock_;
    double levelDb_ = -60.0;
    double peakDb_ = -60.0;
    bool peakMarkersEnabled_ = false;
};

class SpectrumMonitor : public QObject {
public:
    std::function<void(const QVector<double> &, double)> onLevels;

    bool active() const {
#ifdef Q_OS_WIN
        return timer_.isActive();
#else
        return process_.state() != QProcess::NotRunning;
#endif
    }

    explicit SpectrumMonitor(bool testing = false) : testing_(testing) {
        timer_.setTimerType(Qt::PreciseTimer);
        timer_.setInterval(16);
        connect(&process_, &QProcess::readyReadStandardOutput, this, [this] {
            appendPcm(process_.readAllStandardOutput());
        });
        connect(&timer_, &QTimer::timeout, this, [this] {
#ifdef Q_OS_WIN
            if (playbackMeterSource) {
                const auto pcm = playbackMeterSource->takeMeterPcm();
                appendPcm(QByteArray(reinterpret_cast<const char *>(pcm.data()), qsizetype(pcm.size() * 2)));
            }
#endif
            analyze();
        });
    }

    void setInterval(int milliseconds) { timer_.setInterval(std::clamp(milliseconds, 1, 100)); }
    int interval() const { return timer_.interval(); }

    void setProfile(const Bands &bands, double outputGainDb, int balancePercent = 0, const Bands &correction = {}) {
        bands_ = bands;
        Bands effective = bands; effective.append(correction);
        outputGainDb_ = outputGainDb;
        headroomDb_ = headroom(effective);
        balanceFactors_ = balanceFactors(balancePercent);
        bandEdges_.clear();
        bandGains_.clear();
        for (qsizetype i = 0; i < bands_.size(); ++i) {
            if (i + 1 < bands_.size())
                bandEdges_.append(std::sqrt(bands_[i].frequency * bands_[i + 1].frequency));
            bandGains_.append(std::pow(10.0, (responseDb(effective, bands_[i].frequency) +
                                                   headroomDb_ + outputGainDb_) / 20.0));
        }
        const auto maxEqBoost = headroomDb_ < 0.0 ? -headroomDb_ - 1.0 : 0.0;
        peakGain_ = std::pow(10.0, (maxEqBoost + headroomDb_ + outputGainDb_) / 20.0);
#ifdef Q_OS_WIN
        if (!testing_) {
            std::fill(bandGains_.begin(), bandGains_.end(), 1.0);
            balanceFactors_ = {1.0, 1.0}; peakGain_ = 1.0;
        }
#endif
    }

    void analyzePcmForTest(const QByteArray &pcm) {
        appendPcm(pcm);
        analyze();
    }

    void start() {
        stop();
#ifndef Q_OS_WIN
        process_.setProgram("parec");
        process_.setArguments({"--raw", "-d", QString(kSink) + ".monitor", "--format=s16le",
                               "--rate=48000", "--channels=2", "--latency-msec=10",
                               "--process-time-msec=5"});
        process_.setChildProcessModifier(soundcurrent::terminateWithParent());
        process_.start();
#endif
        timer_.start();
    }

    void stop() {
        timer_.stop();
        if (process_.state() != QProcess::NotRunning) {
            process_.terminate();
            if (!process_.waitForFinished(500)) process_.kill();
        }
        pcm_.clear();
        bytesSinceAnalysis_ = 0;
        if (onLevels) onLevels(QVector<double>(bands_.size(), 0.0), 0.0);
    }

private:
    bool testing_ = false;
    void appendPcm(const QByteArray &pcm) {
        pcm_.append(pcm);
        bytesSinceAnalysis_ += pcm.size();
        if (pcm_.size() > 131072) {
            const auto excess = pcm_.size() - 131072;
            pcm_.remove(0, (excess + 3) & ~3);
        }
    }

    void analyze() {
        constexpr int n = 4096;
        constexpr int frameBytes = 4;
        if (pcm_.size() < n * frameBytes || bytesSinceAnalysis_ < frameBytes) return;
        const auto *data = reinterpret_cast<const unsigned char *>(pcm_.constData());
        const int frameCount = pcm_.size() / frameBytes;
        std::array<double, 2> peak = {0.0, 0.0};
        const int firstNewFrame = std::max(0, frameCount - int(bytesSinceAnalysis_ / frameBytes));
        for (int i = firstNewFrame; i < frameCount; ++i) {
            for (int channel = 0; channel < 2; ++channel) {
                const auto offset = frameBytes * i + 2 * channel;
                const auto raw = uint16_t(data[offset]) | (uint16_t(data[offset + 1]) << 8);
                const auto sample = int16_t(raw) / 32768.0;
                peak[channel] = std::max(peak[channel], std::abs(sample));
            }
        }
        const int first = (frameCount - n) * frameBytes;
        static const auto window = [] {
            std::array<double, n> values{};
            for (int i = 0; i < n; ++i)
                values[i] = 0.5 - 0.5 * std::cos(2.0 * std::numbers::pi * i / (n - 1));
            return values;
        }();
        std::array<std::complex<double>, n> spectrum;
        for (int i = 0; i < n; ++i) {
            const int offset = first + i * frameBytes;
            const auto left = int16_t(uint16_t(data[offset]) | (uint16_t(data[offset + 1]) << 8));
            const auto right = int16_t(uint16_t(data[offset + 2]) | (uint16_t(data[offset + 3]) << 8));
            spectrum[i] = (double(left) + double(right)) / 65536.0 * window[i];
        }
        if (pcm_.size() > n * frameBytes)
            pcm_.remove(0, (pcm_.size() - n * frameBytes) & ~qsizetype(3));
        bytesSinceAnalysis_ = 0;
        for (int i = 1, j = 0; i < n; ++i) {
            int bit = n >> 1;
            for (; j & bit; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) std::swap(spectrum[i], spectrum[j]);
        }
        for (int length = 2; length <= n; length <<= 1) {
            const auto step = std::polar(1.0, -2.0 * std::numbers::pi / length);
            for (int start = 0; start < n; start += length) {
                std::complex<double> factor{1.0, 0.0};
                for (int j = 0; j < length / 2; ++j) {
                    const auto even = spectrum[start + j];
                    const auto odd = spectrum[start + j + length / 2] * factor;
                    spectrum[start + j] = even + odd;
                    spectrum[start + j + length / 2] = even - odd;
                    factor *= step;
                }
            }
        }
        QVector<double> levels(bands_.size(), 0.0);
        if (!bands_.isEmpty()) {
            int band = 0;
            QVector<bool> hasBin(bands_.size(), false);
            for (int bin = 1; bin < n / 2; ++bin) {
                const auto frequency = 48000.0 * bin / n;
                while (band < bandEdges_.size() && frequency > bandEdges_[band])
                    ++band;
                levels[band] = std::max(levels[band], std::abs(spectrum[bin]) * 4.0 / n);
                hasBin[band] = true;
            }
            // Narrow low bands (e.g. 40 Hz in a 28-31 band layout) can fall between two FFT
            // bins (11.7 Hz wide) and would otherwise read silence forever: use the bin
            // nearest the band's centre instead.
            for (qsizetype i = 0; i < bands_.size(); ++i) {
                if (hasBin[i]) continue;
                const int bin = std::clamp(int(std::lround(bands_[i].frequency * n / 48000.0)), 1, n / 2 - 1);
                levels[i] = std::abs(spectrum[bin]) * 4.0 / n;
            }
            for (qsizetype i = 0; i < bands_.size(); ++i) levels[i] *= bandGains_[i];
        }
        const auto estimatedPeak = std::max(peak[0] * balanceFactors_[0],
                                            peak[1] * balanceFactors_[1]) * peakGain_;
#ifdef Q_OS_WIN
        if (onLevels) onLevels(levels, playbackMeterSource ? std::max(estimatedPeak, double(playbackMeterSource->peak())) : estimatedPeak);
#else
        if (onLevels) onLevels(levels, estimatedPeak);
#endif
    }

    QProcess process_;
    QTimer timer_;
    QByteArray pcm_;
    qsizetype bytesSinceAnalysis_ = 0;
    Bands bands_;
    QVector<double> bandEdges_;
    QVector<double> bandGains_;
    double headroomDb_ = 0.0;
    double outputGainDb_ = 0.0;
    double peakGain_ = 1.0;
    std::array<double, 2> balanceFactors_ = {1.0, 1.0};
};

class PresetComboBox : public QComboBox {
protected:
    void showPopup() override {
        QComboBox::showPopup();
        auto *popup = view()->window();
        const auto rowHeight = std::max(18, view()->sizeHintForRow(0));
        const auto height = std::min(count(), maxVisibleItems()) * rowHeight + 16;
        popup->setFixedHeight(height);
        if (auto *screen = QGuiApplication::screenAt(mapToGlobal(rect().center()))) {
            const auto area = screen->availableGeometry();
            auto position = mapToGlobal(rect().bottomLeft());
            if (position.y() + height > area.bottom())
                position.setY(mapToGlobal(rect().topLeft()).y() - height);
            popup->move(std::clamp(position.x(), area.left(), area.right() - popup->width()),
                        std::clamp(position.y(), area.top(), area.bottom() - height));
        }
    }
};

class BandScrollArea : public QScrollArea {
public:
    std::function<void()> onResize;
    QSize minimumSizeHint() const override {
        auto hint = QScrollArea::minimumSizeHint();
        hint.setWidth(0);
        return hint;
    }

    QSize sizeHint() const override {
        auto hint = QScrollArea::sizeHint();
        hint.setWidth(0);
        return hint;
    }

protected:
    QSize viewportSizeHint() const override {
        auto hint = QScrollArea::viewportSizeHint();
        hint.setWidth(0);
        return hint;
    }
    void resizeEvent(QResizeEvent *event) override {
        QScrollArea::resizeEvent(event);
        if (onResize) onResize();
    }
};

// Gain scale beside the band sliders. Tick positions come from a band slider's own
// handle positions, so they line up with the grooves in every style and theme.
class BandScale : public QWidget {
public:
    std::function<QSlider *()> reference;
    explicit BandScale(QWidget *parent = nullptr) : QWidget(parent) {
        setFixedWidth(QFontMetrics(font()).horizontalAdvance(QLocale().toString(-12) + QStringLiteral("  ")) + 6);
        setSizePolicy(QSizePolicy::Fixed, QSizePolicy::Expanding);
    }
protected:
    void changeEvent(QEvent *event) override {
        QWidget::changeEvent(event);
        if (event->type() == QEvent::FontChange || event->type() == QEvent::LocaleChange)
            setFixedWidth(QFontMetrics(font()).horizontalAdvance(QLocale().toString(-12) + QStringLiteral("  ")) + 6);
    }
    void paintEvent(QPaintEvent *) override {
        auto *slider = reference ? reference() : nullptr;
        if (!slider || !slider->isVisible()) return;
        QStyleOptionSlider option;
        option.initFrom(slider);
        option.orientation = Qt::Vertical;
        option.minimum = slider->minimum();
        option.maximum = slider->maximum();
        option.upsideDown = !slider->invertedAppearance();
        option.subControls = QStyle::SC_SliderHandle | QStyle::SC_SliderGroove;
        QPainter painter(this);
        const auto &colors = ::soundcurrent::theme::current();
        const int right = width() - 3;
        for (const int db : {12, 6, 0, -6, -12}) {
            option.sliderPosition = option.sliderValue = db * slider->maximum() / 12;
            const QRect handle = slider->style()->subControlRect(QStyle::CC_Slider, &option, QStyle::SC_SliderHandle, slider);
            const int y = mapFromGlobal(slider->mapToGlobal(handle.center())).y();
            painter.setPen(db == 0 ? colors.strong : colors.muted);
            painter.drawLine(right - 3, y, right, y);
            const QString label = (db > 0 ? QStringLiteral("+") : QString()) + QLocale().toString(db);
            const QRect box(0, y - fontMetrics().height() / 2, right - 5, fontMetrics().height());
            painter.drawText(box, Qt::AlignRight | Qt::AlignVCenter, label);
        }
    }
};

class ScrollPage : public QWidget {
public:
    QSize minimumSizeHint() const override {
        auto hint = QWidget::minimumSizeHint();
        hint.setWidth(0);
        return hint;
    }

    QSize sizeHint() const override {
        auto hint = QWidget::sizeHint();
        hint.setWidth(0);
        return hint;
    }
};

static soundcurrent::equipment::Profile measuredSystemProfile(const QString &input, const QString &output) {
    soundcurrent::equipment::Profile p;
    p.kind = "speaker"; p.brand = SC_TR("Custom"); p.family = SC_TR("Whole listening system"); p.model = SC_TR("Measured listening position"); p.custom = true;
    p.conditions = SC_TR("Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2").arg(input, output);
    p.provenance = SC_TR("SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.");
    return p;
}

class MainWindow : public QMainWindow {
public:
    explicit MainWindow(bool startEnabled = true, bool testControls = false) : bands_(builtinProfile("Flat", kDefaultBands)) {
        soundcurrent::ui::installResponsiveDialogs();
        captureStartsEnabled_=startEnabled;
        setWindowTitle("SoundCurrent Studio");
        setWindowIcon(applicationLogo());
        setMinimumSize(480, 320);
        if (auto *display = QGuiApplication::primaryScreen()) {
            const auto available = display->availableGeometry();
            resize(std::min(1050, std::max(480, available.width() - 48)),
                   std::min(1060, std::max(320, available.height() - 48)));
        } else resize(1050, 920);

        scroll_ = new QScrollArea;
        scroll_->setLayoutDirection(Qt::LeftToRight);
        scroll_->setWidgetResizable(true);
        scroll_->viewport()->installEventFilter(this);
        tabs_ = new QTabWidget;
        tabs_->setObjectName("mainPages");
        tabs_->setUsesScrollButtons(true);
        tabs_->setElideMode(Qt::ElideRight);
        tabs_->setAccessibleName(SC_TR("Equalizer and configuration pages"));
        tabs_->addTab(scroll_, SC_TR("Equalizer"));
        auto *shell = new QWidget;
        auto *shellLayout = new QVBoxLayout(shell);
        shellLayout->setContentsMargins(0, 0, 0, 0);
        shellLayout->setSpacing(0);
        shellLayout->addWidget(tabs_, 1);
        setCentralWidget(shell);
        auto *playbackBar = new QWidget;
        playbackBar->setObjectName("persistentPlaybackControls");
        auto *playbackLayout = new QVBoxLayout(playbackBar);
        playbackLayout->setContentsMargins(12, 6, 12, 6);
        auto *playbackScroll=new QScrollArea;playbackScroll->setObjectName("persistentPlaybackScroll");
        playbackScroll->setWidgetResizable(true);playbackScroll->setFrameShape(QFrame::NoFrame);
        playbackScroll->setWidget(playbackBar);playbackScroll->setSizePolicy(QSizePolicy::Expanding,QSizePolicy::Preferred);
        shellLayout->addWidget(playbackScroll);
        shellLayout->setSizeConstraint(QLayout::SetNoConstraint);
        auto *container = new ScrollPage;
        auto *root = new QVBoxLayout(container);
        // This page is resized to the outer viewport. Wide children provide
        // their own scrolling and must not create a second page-level bar.
        root->setSizeConstraint(QLayout::SetNoConstraint);
        root->setContentsMargins(12, 10, 12, 10);  // compact: the page should fit without scrolling
        root->setSpacing(10);
        scroll_->setWidget(container);
        auto *settingsScroll = new QScrollArea;
        settingsScroll->setWidgetResizable(true);
        auto *settingsContainer = new ScrollPage;
        auto *settingsRoot = new QVBoxLayout(settingsContainer);
        settingsRoot->setSizeConstraint(QLayout::SetNoConstraint);
        settingsRoot->setContentsMargins(14, 22, 14, 24);
        settingsRoot->setSpacing(16);
        settingsScroll->setWidget(settingsContainer);
        // Set-once preferences live in a Settings dialog opened from the top row;
        // calibration moved beside the Analysis views that measure the same things.
        settingsDialog_ = new QDialog(this);
        settingsDialog_->setObjectName("applicationSettings");
        settingsDialog_->setProperty("soundcurrentSetupDialog", true);
        settingsDialog_->setWindowTitle(SC_TR("Settings"));
        settingsDialog_->setWindowModality(Qt::NonModal);
        {
            auto *dialogLayout = new QVBoxLayout(settingsDialog_);
            settingsScroll->setObjectName("applicationSettingsScroll");
            dialogLayout->addWidget(settingsScroll, 1);
            dialogLayout->addWidget(donateButton("settingsDonate"), 0, Qt::AlignHCenter);
            auto *closeSettings = new QPushButton(SC_TR("Close"));
            closeSettings->setObjectName("applicationSettingsClose");
            dialogLayout->addWidget(closeSettings);
            connect(closeSettings, &QPushButton::clicked, settingsDialog_, &QDialog::close);
        }
        auto *studioScroll=new QScrollArea;studioScroll->setWidgetResizable(true);
        studio_=new soundcurrent::studio::StudioPanel(startEnabled,nullptr,testControls);studioScroll->setWidget(studio_);
        tabs_->insertTab(1,studioScroll,SC_TR("Studio channels && effects"));
        tabs_->setCurrentIndex(0);
        // Settings dialog: audio output details first; set-once preferences (appearance, language, startup, updates) last.
        auto *appearancePanel = soundcurrent::appearancePanel();
        auto *languagePanel = soundcurrent::i18n::settingsPanel();
        auto *startupPanel = soundcurrent::startupPanel();

        auto *deviceBox = new QGroupBox(SC_TR("Output device"));
        auto *deviceLayout = new QVBoxLayout(deviceBox);
        settingsRoot->addWidget(deviceBox);
        settingsRoot->addWidget(soundcurrent::buffering::panel([this] { restartBufferedAudio(); }));
        auto *outputLayout = deviceLayout;
        auto *outputRow = new soundcurrent::ui::ResponsiveRow;
        outputCombo_ = new QComboBox;
        outputCombo_->setAccessibleName(SC_TR("Output device"));
        outputCombo_->setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Preferred);
        auto *deviceRow = new soundcurrent::ui::ResponsiveRow;
        auto *refresh = new QPushButton(SC_TR("Refresh devices"));
        deviceRow->addWidget(refresh);
        deviceLayout->addWidget(deviceRow);
#ifdef Q_OS_WIN
        loopbackRow_ = new soundcurrent::ui::ResponsiveRow;
        loopbackRow_->addWidget(new QLabel(SC_TR("Playback source")));
        loopbackCombo_ = new QComboBox;
        loopbackCombo_->setObjectName("loopbackSource");
        loopbackCombo_->setAccessibleName(SC_TR("Playback source device"));
        loopbackCombo_->setToolTip(SC_TR("Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected."));
        loopbackCombo_->setPlaceholderText(SC_TR("Choose a playback source"));
        loopbackCombo_->setSizePolicy(QSizePolicy::Expanding, QSizePolicy::Preferred);
        loopbackRow_->addWidget(loopbackCombo_, 1);
        deviceLayout->addWidget(loopbackRow_);
        // Outside the row above, which is hidden while there is nothing to choose.
        outputAsSource_ = new QCheckBox(SC_TR("Allow a real output as the playback source"));
        outputAsSource_->setObjectName("outputAsSource");
        outputAsSource_->setToolTip(SC_TR("Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound."));
        outputAsSource_->setChecked(QSettings().value(kOutputAsSourceKey, false).toBool());
        deviceLayout->addWidget(outputAsSource_);
        refreshLoopbackSources();
        connect(outputAsSource_, &QCheckBox::toggled, this, [this](bool allowed) {
            QSettings().setValue(kOutputAsSourceKey, allowed);
            refreshDevices();
            refreshInputs();
        });
        // activated, not currentIndexChanged: choosing the item already shown
        // (the fallback while a saved source is unplugged) must still commit it.
        connect(loopbackCombo_, &QComboBox::activated, this, [this] { applyLoopbackSource(); });
#endif
        power_ = new QCheckBox(SC_TR("Equalizer off"));
        power_->setObjectName("powerToggle");
        power_->setAccessibleName(SC_TR("Equalizer on or off"));
        power_->setToolTip(SC_TR("Click to turn the equalizer on or off"));
        outputRow->addWidget(power_);
        outputCombo_->setObjectName("outputDevice");
        outputCombo_->setToolTip(SC_TR("Output device"));
        outputCombo_->setMinimumContentsLength(14);
        outputCombo_->setSizeAdjustPolicy(QComboBox::AdjustToMinimumContentsLengthWithIcon);
        outputRow->addWidget(outputCombo_, 1);
        auto *updateNow = new QPushButton(SC_TR("Update"));
        updateNow->setObjectName("availableUpdate");
        updateNow->setToolTip(SC_TR("Open release downloads"));
        updateNow->hide();
        auto *openStudio = new QPushButton(SC_TR("Open Studio setup"));openStudio->setObjectName("openStudioSetupHeader");openStudio->setToolTip(SC_TR("Open Studio setup"));
        auto *saveStudio = new QPushButton(SC_TR("Save Studio setup"));saveStudio->setObjectName("saveStudioSetupHeader");saveStudio->setToolTip(SC_TR("Save Studio setup"));
        auto *openAll = new QPushButton(SC_TR("Open"));openAll->setObjectName("openCompleteSetup");openAll->setToolTip(SC_TR("Open a saved complete setup (.scall) for Studio and EQ"));
        auto *saveAll = new QPushButton(SC_TR("Save All"));saveAll->setObjectName("saveCompleteSetup");saveAll->setToolTip(SC_TR("Save All"));
        auto *saveAllAs = new QPushButton(SC_TR("Save all as…"));saveAllAs->setObjectName("saveCompleteSetupAs");saveAllAs->setToolTip(SC_TR("Save all as…"));
        auto *undoAll = new QPushButton(SC_TR("Undo"));undoAll->setObjectName("contextualUndo");undoAll->setToolTip(SC_TR("Undo the last change on the selected page (Ctrl+Z)"));undoActionButton_=undoAll;
        auto *redoAll = new QPushButton(SC_TR("Redo"));redoAll->setObjectName("contextualRedo");redoAll->setToolTip(SC_TR("Redo the last undone change on the selected page (%1)").arg(soundcurrent::redoShortcutText()));redoActionButton_=redoAll;
        auto *resetAll = new QPushButton(SC_TR("Reset all"));resetAll->setObjectName("resetApplication");resetAll->setToolTip(SC_TR("Reset all"));
        auto *quit = new QPushButton(SC_TR("Quit"));
        quit->setAccessibleName(SC_TR("Quit SoundCurrent Studio"));
        quit->setToolTip(SC_TR("Exit SoundCurrent Studio and restore normal audio"));
        quit->setObjectName("persistentQuit");
        auto *appActions = new QWidget;
        appActions->setLayoutDirection(Qt::LeftToRight);
        auto *appActionLayout = new QVBoxLayout(appActions);appActionLayout->setContentsMargins(12,6,12,6);appActionLayout->setSpacing(4);
        auto *commandRow=new QHBoxLayout;
        // The commands stay on one line. When a narrow window or a long translation hides some,
        // arrows at either end scroll them back and forth.
        auto *commands=new CommandStrip({openStudio,saveStudio,openAll,saveAll,saveAllAs,undoAll,redoAll,resetAll});commands->setObjectName("applicationCommands");
        auto *openSettings=new QPushButton(SC_TR("Settings"));openSettings->setObjectName("openApplicationSettings");openSettings->setToolTip(SC_TR("Output, buffering, appearance, language, startup and updates"));connect(openSettings,&QPushButton::clicked,this,[this]{showSettings();});commandRow->addWidget(commands,1);commandRow->addWidget(donateButton("donate"));commandRow->addWidget(openSettings);commandRow->addWidget(updateNow);commandRow->addWidget(quit);appActionLayout->addLayout(commandRow);
        appActionLayout_=appActionLayout;
        auto *processingHeader=new QWidget;processingHeader_=processingHeader;processingHeader->setObjectName("processingHeader");auto *processingHeaderLayout=new QHBoxLayout(processingHeader);processingHeaderLayout->setContentsMargins(6,0,6,0);
        processingHeaderLayout->addWidget(studio_->automaticHeadroomControl());processingHeaderLayout->addWidget(studio_->bypassControl());
        // The processing switches sit at the right end of the tab bar when the tab titles still fit
        // at full width beside them, saving a header line; otherwise they take a line of their own.
        tabs_->setCornerWidget(processingHeader, Qt::TopRightCorner);
        tabs_->installEventFilter(this);tabs_->tabBar()->installEventFilter(this);
        connect(tabs_,&QTabWidget::currentChanged,this,[this]{scheduleProcessingPlacement();});
        shellLayout->insertWidget(0,appActions);
        connect(openStudio,&QPushButton::clicked,studio_,&soundcurrent::studio::StudioPanel::openProfile);
        connect(saveStudio,&QPushButton::clicked,studio_,&soundcurrent::studio::StudioPanel::saveProfile);
        connect(openAll,&QPushButton::clicked,this,[this]{openCompleteSetup();});connect(saveAll,&QPushButton::clicked,this,[this]{saveCompleteSetup(false);});connect(saveAllAs,&QPushButton::clicked,this,[this]{saveCompleteSetup(true);});
        connect(undoAll,&QPushButton::clicked,this,[this]{contextualUndo();});connect(redoAll,&QPushButton::clicked,this,[this]{contextualRedo();});connect(resetAll,&QPushButton::clicked,this,[this]{resetApplication();});
        auto shortcut=[this](const QKeySequence &key,const std::function<void()> &fn){auto *s=new QShortcut(key,this);s->setContext(Qt::WindowShortcut);connect(s,&QShortcut::activated,this,fn);};
        shortcut(QKeySequence::Open,[this]{openCompleteSetup();});shortcut(QKeySequence::Save,[this]{saveCompleteSetup(false);});shortcut(QKeySequence(Qt::CTRL|Qt::SHIFT|Qt::Key_S),[this]{saveCompleteSetup(true);});
        shortcut(QKeySequence(Qt::CTRL|Qt::ALT|Qt::Key_O),[this]{studio_->openProfile();});shortcut(QKeySequence(Qt::CTRL|Qt::ALT|Qt::Key_S),[this]{studio_->saveProfile();});
        shortcut(QKeySequence::Quit,[]{qApp->quit();});shortcut(QKeySequence::Close,[this]{close();});
        studio_->onUndoAvailable=[this](bool){updateContextualUndo();};
        const auto updateProcessingHeader=[this]{studio_->automaticHeadroomControl()->show();studio_->bypassControl()->setVisible(tabs_->currentIndex()==1);};
        connect(tabs_,&QTabWidget::currentChanged,this,[this,updateProcessingHeader]{updateContextualUndo();updateProcessingHeader();});updateProcessingHeader();updateContextualUndo();
        outputCombo_->setLayoutDirection(Qt::LeftToRight);
        systemVolume_ = new soundcurrent::SystemVolumeControl(startEnabled);
        outputRow->addWidget(systemVolume_,1);
        auto *monitorChannels=new QPushButton(SC_TR("Channel meters"));
        monitorChannels->setObjectName("showChannelMeters");
        monitorChannels->setEnabled(studio_->monitoringAvailable());
        connect(monitorChannels,&QPushButton::clicked,studio_,[this]{studio_->showMonitoring();});
        playbackLayout->addWidget(outputRow);
        // Gain and balance share a row when there is room; the responsive row stacks them when there is not.
        auto *gainBalanceRow = new soundcurrent::ui::ResponsiveRow;
        auto *gainControls = new QWidget;
        auto *gainRow = new QHBoxLayout(gainControls);
        gainRow->setContentsMargins(0,0,0,0);
        gainRow->addWidget(new QLabel(SC_TR("Output gain")));
        outputGain_ = new QSlider(Qt::Horizontal);
        outputGain_->setLayoutDirection(Qt::LeftToRight);
        outputGain_->setRange(int(soundcurrent::kMinPostGainDb * 2), 24);
        outputGain_->setSingleStep(1);
        outputGain_->setPageStep(2);
        outputGain_->setTickPosition(QSlider::TicksBelow);
        outputGain_->setTickInterval(12);
        outputGain_->setAccessibleName(SC_TR("Post gain after equalization"));
        outputGain_->setToolTip(SC_TR("Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping."));
        const double savedGain = QSettings().value("outputGainDb", 0.0).toDouble();
        outputGain_->setValue(std::isfinite(savedGain)
                                  ? std::lround(std::clamp(savedGain, soundcurrent::kMinPostGainDb, 12.0) * 2.0) : 0);
        gainRow->addWidget(outputGain_, 1);
        outputGainValue_ = new QLabel;
        outputGainValue_->setMinimumWidth(58);
        outputGainValue_->setAccessibleName(SC_TR("Post gain value in decibels"));
        outputGainValue_->setText(QString(SC_TR("%1%2 dB")).arg(outputGainDb() > 0 ? "+" : "")
                                      .arg(QLocale().toString(outputGainDb(), 'f', 1)));
        gainRow->addWidget(outputGainValue_);
        balanceControls_=new QWidget;
        auto *balanceRow = new QHBoxLayout(balanceControls_);
        balanceRow->setContentsMargins(0,0,0,0);
        balanceRow->addWidget(new QLabel(SC_TR("Balance")));
        balanceRow->addWidget(new QLabel(SC_TR("L")));
        balance_ = new QSlider(Qt::Horizontal);
        balance_->setLayoutDirection(Qt::LeftToRight);
        balance_->setRange(-100, 100);
        balance_->setSingleStep(1);
        balance_->setPageStep(10);
        balance_->setTickPosition(QSlider::TicksBelow);
        balance_->setTickInterval(50);
        balance_->setAccessibleName(SC_TR("Left right balance"));
        balance_->setToolTip(SC_TR("Move toward L or R to reduce the opposite channel; center keeps both at full level"));
        balance_->setValue(std::clamp(QSettings().value("balancePercent", 0).toInt(), -100, 100));
        balanceRow->addWidget(balance_, 1);
        studio_->onStereoBalanceChanged=[this](int value){balance_->setValue(value);};
        balanceRow->addWidget(new QLabel(SC_TR("R")));
        balanceValue_ = new QLabel;
        balanceValue_->setMinimumWidth(62);
        balanceValue_->setAccessibleName(SC_TR("Balance position"));
        balanceValue_->setText(soundcurrent::i18n::balancePositionText(balance_->value()));
        balanceRow->addWidget(balanceValue_);
        gainBalanceRow->addWidget(gainControls,1);
        gainBalanceRow->addWidget(balanceControls_,1);
        playbackLayout->addWidget(gainBalanceRow);
        // The meters button follows the gain row so that volume and gain stay at the top of the
        // scrolling footer; when a small window or tall text makes the footer scroll, the rarely used
        // button is what moves out of view.
        playbackLayout->addWidget(monitorChannels);
        auto *meterRow = new QHBoxLayout;
        meterRow->addWidget(new QLabel(SC_TR("Overall output")));
        overallLevel_ = new OverallLevelMeter;
        overallLevel_->setObjectName("overallOutputMeter");
        overallLevel_->setAccessibleName(SC_TR("Estimated overall output level"));
        overallLevel_->setToolTip(SC_TR("Estimated post-EQ output peak, including post gain and balance"));
        meterRow->addWidget(overallLevel_, 1);
        meterRow->addSpacing(8);
        peakStatus_ = new QLabel(SC_TR("Estimated peak: waiting for audio"));
        peakStatus_->setAccessibleName(SC_TR("Estimated output peak and clipping risk"));
        peakStatus_->setObjectName("peakStatus");
        peakStatus_->setTextFormat(Qt::PlainText);
        peakStatus_->setWordWrap(true);
        peakStatus_->setAlignment(Qt::AlignRight | Qt::AlignVCenter);
        peakStatus_->setLayoutDirection(Qt::LeftToRight);
        peakStatus_->setFont(QFontDatabase::systemFont(QFontDatabase::FixedFont));
        peakClock_.start();
        // The readout must not negotiate the meter width or its own height as
        // digits, warning text and font weight change during playback.
        peakStatus_->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Fixed);
        reservePeakStatusSpace();
        peakStatus_->installEventFilter(this);
        playbackLayout->addLayout(meterRow);
        auto *statusRow = new QHBoxLayout;
        statusRow->addWidget(peakStatus_, 1);
        playbackLayout->addLayout(statusRow);
        auto *refreshRow = new QHBoxLayout;
        refreshRow->addWidget(new QLabel(SC_TR("Level refresh")));
        levelRefresh_ = new soundcurrent::AcceleratingSpinBox;
        levelRefresh_->setRange(1, 100);
        levelRefresh_->setSingleStep(1);
        levelRefresh_->setSuffix(" ms");
        levelRefresh_->setAccessibleName(SC_TR("Level indicator refresh interval"));
        levelRefresh_->setToolTip(SC_TR("Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate"));
        levelRefresh_->setValue(std::clamp(QSettings().value("levelRefreshMs", 16).toInt(), 1, 100));
        refreshRow->addWidget(levelRefresh_);
        peakMarkers_ = new QCheckBox(SC_TR("Peak markers"));
        peakMarkers_->setAccessibleName(SC_TR("Show peak markers on frequency levels"));
        peakMarkers_->setToolTip(SC_TR("Show a falling peak hold line on each frequency level"));
        peakMarkers_->setChecked(QSettings().value("showPeakMarkers", false).toBool());
        refreshRow->addWidget(peakMarkers_);
        overallLevel_->setPeakMarkersEnabled(peakMarkers_->isChecked());
        refreshRow->addStretch();
        outputLayout->addLayout(refreshRow);
        status_ = new QLabel(SC_TR("Equalizer is off. Your audio uses its normal output."));
#ifdef Q_OS_WIN
        if (noAudioRouteShown_) noteNoAudioRoute();  // the constructor found no route before this label existed
#endif
        status_->setWordWrap(true);
        status_->setObjectName("status");
        status_->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Preferred);
        statusRow->insertWidget(0, status_, 1);
#ifdef Q_OS_WIN
        auto *cableSettings = new QPushButton(SC_TR("VB-CABLE settings"));
        cableSettings->setObjectName("cableSettings");
        cableSettings->setAccessibleName(SC_TR("Open VB-CABLE control panel"));
        cableSettings->setToolTip(SC_TR("Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback."));
        deviceLayout->addWidget(cableSettings);
        cableSettings_ = cableSettings;
        updateSetupButtons();
        auto *audioSetup = new QProcess(this);
        audioSetup->setProcessChannelMode(QProcess::MergedChannels);
        auto output = std::make_shared<QByteArray>();
        auto action = std::make_shared<bool>(false);
        auto finish = [this, cableSettings, output](const QString &message, bool error) {
            centralWidget()->setEnabled(true);
            if (trayToggle_) trayToggle_->setEnabled(true);
            cableSettings->setEnabled(true);
            if (message.isEmpty()) return;
            status_->setText(message);
            if (error) QMessageBox::warning(activeSetupParent(), SC_TR("Audio setup could not finish"), message);
            else QMessageBox::information(activeSetupParent(), SC_TR("Audio setup"), message);
            output->clear();
        };
        connect(audioSetup, &QProcess::readyReadStandardOutput, this, [audioSetup, output] {
            output->append(audioSetup->readAllStandardOutput());
            if (output->size() > 65536) output->remove(0, output->size() - 65536);
        });
        connect(audioSetup, &QProcess::errorOccurred, this, [audioSetup, finish](QProcess::ProcessError error) {
            if (error == QProcess::FailedToStart)
                finish(SC_TR("Could not start audio setup: %1. The app remains open.").arg(audioSetup->errorString()), true);
        });
        connect(audioSetup, &QProcess::finished, this, [audioSetup, output, action, finish](int code, QProcess::ExitStatus exitStatus) {
            output->append(audioSetup->readAllStandardOutput());
            auto message = soundcurrent::i18n::audioSetupOutput(*output);
            if (exitStatus != QProcess::NormalExit || (code != 0 && code != 3010)) {
                if (message.isEmpty()) message = SC_TR("Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.");
                finish(SC_TR("%1\nThe app remains open; your settings have been kept.").arg(message), true);
            } else if (code == 3010) {
                const auto restart = SC_TR("Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.");
                finish(message.isEmpty() ? restart : SC_TR("%1\n\nTechnical details:\n%2").arg(restart, message), false);
            } else if (*action && !message.isEmpty()) finish(message, false);
            else finish({}, false);
        });
        auto launch = [this, audioSetup, output, action, finish, cableSettings](bool install) {
            if (audioSetup->state() != QProcess::NotRunning) return;
            const auto script = QDir(QCoreApplication::applicationDirPath()).filePath(install ? "audio-setup.ps1" : "cable-setup.ps1");
            if (!QFileInfo::exists(script)) { finish(SC_TR("Audio setup is missing. Repair or reinstall SoundCurrent."), true); return; }
            if (install) {
                // Release our processing/guardians while retaining the UI.
                if (calibrating_) { finish(SC_TR("Stop the microphone calibration before changing the audio driver."), true); return; }
                power_->setChecked(false); micPower_->setChecked(false);
                meter_.stop(); audio_.stop(); microphone_.stop();
                status_->setText(SC_TR("Audio setup is running. Processing is paused; the app remains open."));
            }
            output->clear(); *action = install;
            centralWidget()->setEnabled(false);
            if (trayToggle_) trayToggle_->setEnabled(false);
            cableSettings->setEnabled(false);
            audioSetup->setProgram("powershell.exe");
            audioSetup->setArguments(soundcurrent::i18n::audioSetupArguments(script, install,
                QCoreApplication::applicationPid(), QCoreApplication::instance()->property("soundcurrentInterfaceLanguage").toString()));
            audioSetup->start();
        };
        connect(cableSettings, &QPushButton::clicked, this, [launch] { launch(false); }); // settings only: the app never installs a driver
#endif
        auto *speakerBox = new QGroupBox(SC_TR("Speaker/amplifier model correction"));
        auto *speakerLayout = new QVBoxLayout(speakerBox);
        auto *speakerRow = new QHBoxLayout;
        speakerCombo_ = new PresetComboBox;
        speakerCombo_->setObjectName("activeSpeakerProfile");
        speakerCombo_->setAccessibleName(SC_TR("Speaker model profile"));
        speakerCombo_->setMaxVisibleItems(12);
        speakerCombo_->addItem(SC_TR("None — use my own EQ"), QString());
        for (const auto &profile : speakerProfiles()) speakerCombo_->addItem(profile.name, profile.id);
        auto savedSpeakerId = QSettings().value("speakerModelId").toString();
        if (savedSpeakerId == "Sony SS-CS5")
            for (const auto &p : speakerProfiles()) if (p.name == "Sony SS-CS5") { savedSpeakerId = p.id; break; }
        const int savedSpeaker = speakerCombo_->findData(savedSpeakerId);
        speakerCombo_->setCurrentIndex(std::max(0, savedSpeaker));
        speakerRow->addWidget(speakerCombo_, 1);
        auto *speakerDetails = new QPushButton(SC_TR("Profile details"));
        speakerRow->addWidget(speakerDetails);
        auto *taxonomy=new QHBoxLayout;
        taxonomy->addWidget(new QLabel(SC_TR("Manufacturer")));speakerBrand_=new PresetComboBox;speakerBrand_->setAccessibleName(SC_TR("Speaker manufacturer"));speakerBrand_->addItem(SC_TR("All manufacturers"));
        taxonomy->addWidget(speakerBrand_,1);taxonomy->addWidget(new QLabel(SC_TR("Type")));speakerType_=new PresetComboBox;speakerType_->setAccessibleName(SC_TR("Speaker type"));speakerType_->addItem(SC_TR("All speaker types"));taxonomy->addWidget(speakerType_,1);
        QStringList brands,types;for(const auto &p:speakerProfiles()){if(!brands.contains(p.brand))brands<<p.brand;if(!types.contains(p.equipmentType))types<<p.equipmentType;}
        brands.sort(Qt::CaseInsensitive);types.sort(Qt::CaseInsensitive);speakerBrand_->addItems(brands);for(const auto &type:types)speakerType_->addItem(soundcurrent::i18n::equipmentTypeText(type),type);
        speakerLayout->addLayout(taxonomy);speakerLayout->addLayout(speakerRow);
        connect(speakerBrand_,&QComboBox::currentIndexChanged,this,[this]{filterSpeakers();});
        connect(speakerType_,&QComboBox::currentIndexChanged,this,[this]{filterSpeakers();});
        auto *speakerHelp = new QLabel(SC_TR("Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement."));
        speakerHelp->setWordWrap(true);
        speakerLayout->addWidget(speakerHelp);
        connect(speakerDetails, &QPushButton::clicked, this, [this] { showSpeakerDetails(); });
        auto manageProfiles = [this](const QString &kind) {
            if (lockButton_->isChecked() || calibrating_) { showError(SC_TR("Unlock controls and finish measurement before editing profiles.")); return; }
            try { soundcurrent::equipment::openLibrary(activeSetupParent(), [this](const auto &profile) { setEquipment(profile); }, kind, [this](const auto &p) { return previewEquipment(p); }, selectedEquipmentForLibrary(kind), [this](const auto &p) { return removeEquipmentProfile(p); }); refreshEquipmentStatus(); }
            catch (const std::exception &e) { showError(QString::fromUtf8(e.what())); }
        };
        auto *manageSpeakers = new QPushButton(SC_TR("Manage profiles"));
        manageSpeakers->setObjectName("manageSpeakerProfiles");
        manageSpeakers->setAccessibleName(SC_TR("Manage profiles") + " — " + SC_TR("Speaker"));
        speakerRow->addWidget(manageSpeakers);
        connect(manageSpeakers, &QPushButton::clicked, this, [manageProfiles] { manageProfiles("speaker"); });
        auto *equipmentButton = new QPushButton(SC_TR("Browse all equipment profiles / editor"));
        equipmentButton->setObjectName("manageAllEquipmentProfiles");
        equipmentButton->setAccessibleName(SC_TR("Import create and edit equipment profiles"));
        speakerLayout->addWidget(equipmentButton);
        equipmentStatus_ = new QLabel;
        equipmentStatus_->setWordWrap(true);
        speakerLayout->addWidget(equipmentStatus_);
        auto *clearEquipment = new QPushButton(SC_TR("Clear imported equipment corrections"));
        speakerLayout->addWidget(clearEquipment);
        connect(equipmentButton, &QPushButton::clicked, this, [this] {
            if (lockButton_->isChecked() || calibrating_) { showError(SC_TR("Unlock controls and finish measurement before editing profiles.")); return; }
            try { soundcurrent::equipment::openLibrary(activeSetupParent(), [this](const auto &profile) { setEquipment(profile); }, {}, [this](const auto &p) { return previewEquipment(p); }, selectedEquipmentForLibrary(), [this](const auto &p) { return removeEquipmentProfile(p); }); refreshEquipmentStatus(); }
            catch (const std::exception &e) { showError(QString::fromUtf8(e.what())); }
        });
        connect(clearEquipment, &QPushButton::clicked, this, [this] {
            setEquipment({});
        });
        refreshEquipmentStatus();
        soundcurrent::ui::settingsSection(settingsRoot, speakerBox, this, "equipmentSetup");
        auto *ampRow = new QGridLayout;
        ampRow->addWidget(new QLabel(SC_TR("Amplifier / receiver")), 0, 0, 1, 2);
        ampCombo_ = new PresetComboBox;
        ampCombo_->setObjectName("activeAmplifierProfile");
        ampCombo_->setAccessibleName(SC_TR("Amplifier model profile"));
        ampCombo_->addItem(SC_TR("None — use my own EQ"), QString());
        loadAmplifierProfiles();
        for (const auto &profile : amplifierProfiles_) ampCombo_->addItem(profile.name, profile.id);
        ampCombo_->setCurrentIndex(std::max(0, ampCombo_->findData(QSettings().value("amplifierModelId").toString())));
        ampRow->addWidget(ampCombo_, 1, 0, 1, 2);
        ampImport_ = new QPushButton(SC_TR("Import measured profile"));
        ampRow->addWidget(ampImport_, 2, 0);
        auto *ampDetails = new QPushButton(SC_TR("Amp details"));
        ampRow->addWidget(ampDetails, 2, 1);
        auto *manageAmplifiers = new QPushButton(SC_TR("Manage profiles"));
        manageAmplifiers->setObjectName("manageAmplifierProfiles");
        manageAmplifiers->setAccessibleName(SC_TR("Manage profiles") + " — " + SC_TR("Amplifier"));
        ampRow->addWidget(manageAmplifiers, 3, 0, 1, 2);
        connect(manageAmplifiers, &QPushButton::clicked, this, [manageProfiles] { manageProfiles("amplifier"); });
        speakerLayout->addLayout(ampRow);
        auto *ampHelp = new QLabel(SC_TR("Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications."));
        ampHelp->setWordWrap(true);
        speakerLayout->addWidget(ampHelp);
        connect(ampImport_, &QPushButton::clicked, this, [this] { importAmplifierProfile(); });
        connect(ampDetails, &QPushButton::clicked, this, [this] { showAmplifierDetails(); });
        refreshEquipmentStatus();



        auto *inputBox = new QGroupBox(SC_TR("Microphone"));
        auto *inputLayout = new QVBoxLayout(inputBox);
        disableMicrophone_ = new QCheckBox(SC_TR("Disable microphone access"));
        disableMicrophone_->setObjectName("disableMicrophoneAccess");
        disableMicrophone_->setChecked(true);
        inputLayout->addWidget(disableMicrophone_);
        { QSettings settings; if(settings.contains("disableMicrophoneAccess"))
            microphoneAccess_ = soundcurrent::microphone::AccessPolicy(settings.value("disableMicrophoneAccess").toBool()); }
        connect(disableMicrophone_, &QCheckBox::toggled, this, [this](bool disabled){
            microphoneAccess_.chooseDisabled(disabled);
            QSettings().setValue("disableMicrophoneAccess",disabled);
            applyMicrophoneAccess();
            refreshInputs();
        });
        auto *inputRow = new QVBoxLayout;
        inputCombo_ = new QComboBox;
        inputCombo_->setAccessibleName(SC_TR("Microphone input device"));
        inputCombo_->addItem(SC_TR("Plug in your microphone to select a microphone profile"), QString());
        inputRow->addWidget(inputCombo_, 1);
        auto *manageMicrophones = new QPushButton(SC_TR("Manage profiles"));
        manageMicrophones->setObjectName("manageMicrophoneProfiles");
        manageMicrophones->setAccessibleName(SC_TR("Manage profiles") + " — " + SC_TR("Microphone"));
        inputRow->addWidget(manageMicrophones);
        connect(manageMicrophones, &QPushButton::clicked, this, [manageProfiles] { manageProfiles("microphone"); });
        micPower_ = new QCheckBox(SC_TR("Natural mic EQ"));
        micPower_->setAccessibleName(SC_TR("Natural microphone equalizer on or off"));
        micPower_->setToolTip(SC_TR("Automatically shape a connected microphone; click to bypass the microphone EQ"));
        micPower_->setChecked(QSettings().value("microphoneEnabled", false).toBool());
        inputRow->addWidget(micPower_);
        inputLayout->addLayout(inputRow);
        auto *toneRow = new QGridLayout;
        const QStringList micNames = {"Warmth", "Boxiness", "Clarity", "Air"};
        for (int i = 0; i < 4; ++i) {
            micLabels_[i] = new QLabel(soundcurrent::i18n::text(micNames[i].toUtf8().constData()));
            micLabels_[i]->setObjectName(QString("micToneValue%1").arg(i));
            toneRow->addWidget(micLabels_[i], 2*(i/2), i%2);
            micSliders_[i] = new QSlider(Qt::Horizontal);
            micSliders_[i]->setObjectName(QString("micTone%1").arg(i));
            micSliders_[i]->setRange(-24, 24);
            micSliders_[i]->setValue(std::clamp(QSettings().value(QString("micBand%1").arg(i), 0).toInt(), -24, 24));
            micSliders_[i]->setAccessibleName(SC_TR("Microphone %1 adjustment").arg(soundcurrent::i18n::text(micNames[i].toUtf8().constData())));
            micSliders_[i]->setToolTip(SC_TR("Adjust this tone band around the natural voice profile"));
            toneRow->addWidget(micSliders_[i], 2*(i/2)+1, i%2);
            toneRow->setColumnStretch(i%2, 1);
            micLabels_[i]->setText(QString(SC_TR("%1 %2%3 dB")).arg(soundcurrent::i18n::text(micNames[i].toUtf8().constData()))
                                      .arg(micSliders_[i]->value() > 0 ? "+" : "")
                                      .arg(QLocale().toString(micSliders_[i]->value() / 2.0, 'f', 1)));
        }
        inputLayout->addLayout(toneRow);
        auto *micGainRow = new QHBoxLayout;
        micGainRow->addWidget(new QLabel(SC_TR("Mic gain")));
        micGain_ = new QSlider(Qt::Horizontal);
        micGain_->setRange(-24, 24);
        micGain_->setValue(std::clamp(QSettings().value("micGain", 0).toInt(), -24, 24));
        micGain_->setAccessibleName(SC_TR("Microphone gain adjustment"));
        micGainRow->addWidget(micGain_, 1);
        micGainValue_ = new QLabel;
        micGainValue_->setText(QString(SC_TR("%1%2 dB")).arg(micGain_->value() > 0 ? "+" : "")
                                   .arg(QLocale().toString(micGain_->value() / 2.0, 'f', 1)));
        micGainRow->addWidget(micGainValue_);
        auto *micReset = new QPushButton(SC_TR("Reset mic tone"));
        micReset->setObjectName("resetMicrophoneTone");
        micGainRow->addWidget(micReset);
        inputLayout->addLayout(micGainRow);
        micStatus_ = new QLabel(SC_TR("Waiting for a microphone."));
        micStatus_->setWordWrap(true);
        inputLayout->addWidget(micStatus_);
#ifdef Q_OS_WIN
        auto *cableRow = new QHBoxLayout;
        cableRow->addWidget(new QLabel(SC_TR("Microphone route")));
        micCableCombo_ = new QComboBox;
        micCableCombo_->setAccessibleName(SC_TR("Second virtual cable for microphone EQ"));
        cableRow->addWidget(micCableCombo_, 1);
        inputLayout->addLayout(cableRow);
        auto *cableHelp = new QLabel(SC_TR("SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available."));
        cableHelp->setWordWrap(true);
        inputLayout->addWidget(cableHelp);
        refreshMicCables();
        connect(micCableCombo_, &QComboBox::currentIndexChanged, this, [this] {
            const auto id = micCableCombo_->currentData().toString();
            QSettings().setValue("micCableId", id);
            microphone_.setCable(id);
            refreshInputs();
        });
#endif

        soundcurrent::ui::settingsSection(settingsRoot, inputBox, this, "microphoneSetup");
        auto *calibrationBox = new QGroupBox(SC_TR("Speaker && room calibration"));
        calibrationBox->setToolTip(SC_TR("Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections."));
        auto *calibrationLayout = new QVBoxLayout(calibrationBox);
        auto *calibrationRow = new QGridLayout;
        calibrationRow->addWidget(new QLabel(SC_TR("Speaker + room check")), 0, 0);
        calibrationMode_ = new QComboBox;
        calibrationMode_->addItem(SC_TR("Quiet logarithmic sweep"), "sweep");
        calibrationMode_->addItem(SC_TR("Separate quiet tones"), "tones");
        calibrationMode_->addItem(SC_TR("Pink noise"), "pink");
        calibrationMode_->addItem(SC_TR("White noise"), "white");
        calibrationMode_->addItem(SC_TR("Brown noise"), "brown");
        calibrationMode_->setAccessibleName(SC_TR("Calibration test signal"));
        calibrationRow->addWidget(calibrationMode_, 0, 1, 1, 3);
        calibrationStart_ = new QPushButton(SC_TR("Measure"));
        calibrationStart_->setAccessibleName(SC_TR("Measure speaker room and microphone response"));
        calibrationStart_->setToolTip(SC_TR("Play quiet test audio and preview suggested playback EQ changes"));
        calibrationRow->addWidget(calibrationStart_, 1, 0);
        calibrationStop_ = new QPushButton(SC_TR("Stop tones"));
        calibrationStop_->setEnabled(false);
        calibrationRow->addWidget(calibrationStop_, 1, 1);
        calibrationRow->addWidget(new QLabel(SC_TR("Test level")), 1, 2);
        calibrationLevel_ = new soundcurrent::AcceleratingSpinBox;
        calibrationLevel_->setRange(-54, -5);
        calibrationLevel_->setValue(-24);
        calibrationLevel_->setSuffix(" dBFS");
        calibrationLevel_->setToolTip(SC_TR("Start quiet. Raise only if the microphone cannot hear the tones."));
        calibrationLevel_->setAccessibleName(SC_TR("Calibration tone level"));
        calibrationRow->addWidget(calibrationLevel_, 1, 3);
        calibrationLayout->addLayout(calibrationRow);
        calibrationStatus_ = new QLabel(SC_TR("Use a quiet room. Measures speakers, room, and microphone together; results include the mic response."));
        calibrationStatus_->setWordWrap(true);
        calibrationLayout->addWidget(calibrationStatus_);
        soundcurrent::ui::settingsSection(settingsRoot, calibrationBox, this, "calibrationSetup");
        auto *updates=new soundcurrent::UpdatePanel("soundcurrent-studio","SoundCurrent Studio",SOUNDCURRENT_VERSION,startEnabled);updates->setObjectName("applicationUpdates");
        updates->onReminder=[this](const QString &message){if(tray_)tray_->showMessage(SC_TR("Application update"),message,QSystemTrayIcon::Information,10000);};
        updates->onAvailabilityChanged = [updateNow, updates](bool available) { updateNow->setVisible(available); updateNow->setToolTip(updates->updateNowToolTip()); };
        connect(updateNow, &QPushButton::clicked, updates, &soundcurrent::UpdatePanel::updateNow);
        settingsRoot->addWidget(appearancePanel);
        settingsRoot->addWidget(languagePanel);
        settingsRoot->addWidget(startupPanel);
        settingsRoot->addWidget(updates);
        settingsRoot->addStretch();
        analysis_ = new soundcurrent::analysis::Panel;
        auto *analysisScroll=new QScrollArea;analysisScroll->setWidgetResizable(true);analysisScroll->setWidget(analysis_);
        auto *analysisPage=new QWidget;analysisPage->setObjectName("analysisCalibrationPage");
        auto *analysisPageLayout=new QVBoxLayout(analysisPage);analysisPageLayout->setContentsMargins(0,6,0,0);analysisPageLayout->setSpacing(4);
        auto *calibrationTools=new soundcurrent::ui::ResponsiveRow;calibrationTools->setObjectName("calibrationTools");
        for(const auto *id:{"calibrationSetupOpen","microphoneSetupOpen","equipmentSetupOpen"}){
            auto *launch=findChild<QPushButton *>(id);if(!launch)continue;
            settingsRoot->removeWidget(launch);calibrationTools->addWidget(launch);
        }
        auto *toolsHolder=new QWidget;auto *toolsLayout=new QHBoxLayout(toolsHolder);toolsLayout->setContentsMargins(12,0,12,0);
        toolsLayout->addWidget(calibrationTools);toolsLayout->addStretch(1);
        analysisPageLayout->addWidget(toolsHolder);analysisPageLayout->addWidget(analysisScroll,1);
        tabs_->addTab(analysisPage, SC_TR("Analysis && calibration"));
        if(auto *calibrate=findChild<QPushButton *>("calibrationSetupOpen")){
            // Calibration measures a frequency response, which the graph views show; the Tuner has no graph.
            const auto calibrationTip=calibrate->toolTip();
            auto followView=[calibrate,calibrationTip](int view){
                const bool graph=view!=int(soundcurrent::analysis::View::Tuner);
                calibrate->setEnabled(graph);
                calibrate->setToolTip(graph?calibrationTip:SC_TR("Calibration works with the graph views. Choose a view other than Tuner."));
            };
            if(auto *view=analysis_->findChild<QComboBox *>("analysisView")){
                connect(view,&QComboBox::currentIndexChanged,calibrate,[view,followView]{followView(view->currentData().toInt());});
                followView(view->currentData().toInt());
            }
        }
        analysisCapture_ = new soundcurrent::analysis::Capture(this);
        analysis_->microphoneSources = [] {
            QVector<QPair<QString,QString>> result;
            try {for(const auto &device:inputDevices()) result.append({device.name,device.description});}catch(...){}
            return result;
        };
        analysis_->onActivity = [this,startEnabled](const QString &source,bool active) {
            // Recording mode (documentation videos): with --preview, SOUNDCURRENT_RECORDING_MONITOR names an output whose monitor feeds the Analysis page. Capture only reads audio; no routing, volume or default-device change is made.
            const QString recordingMonitor=qApp->arguments().contains("--preview")?qEnvironmentVariable("SOUNDCURRENT_RECORDING_MONITOR"):QString();
            const bool recording=!startEnabled && !recordingMonitor.isEmpty();
            if(!active || (!startEnabled && !recording) || (!source.isEmpty() && !soundcurrent::microphone::allowed())){analysisCapture_->stop();return;}
            QString endpoint=source;
            try {
                if(source.isEmpty() && recording) endpoint=recordingMonitor;
                else if(source.isEmpty()) {
                    endpoint=audio_.active()?audio_.target():defaultSink();
                    if(endpoint==kSink || endpoint.isEmpty())endpoint=selectedDevice().name;
                }
                const auto route=(source.isEmpty()?QString("playback:"):QString("microphone:"))+endpoint;
                if(route!=analysisRoute_){analysis_->reset();analysisRoute_=route;}
                analysisCapture_->start(endpoint,source.isEmpty());
            }catch(const std::exception &){analysis_->captureError(SC_TR("Could not start playback monitoring"));}
        };
        analysisCapture_->onPcm=[this](const QByteArray &pcm){analysis_->pushPcm(pcm,analysisCapture_->endFrame());};
        analysisCapture_->onError=[this](const QString &error){analysis_->captureError(error);};
        analysis_->onProfile=[this](soundcurrent::equipment::Profile profile){
            try {soundcurrent::equipment::saveNewProfile(activeSetupParent(),std::move(profile),[this](const auto &draft){return previewEquipment(draft);});refreshEquipmentStatus();}
            catch(const std::exception &error){showError(error.what());}
        };


        auto *presetBox = new QGroupBox(SC_TR("Listening preset"));
        auto *presetLayout = new QVBoxLayout(presetBox);
        presetCombo_ = new PresetComboBox;
        presetCombo_->setObjectName("localizedPresetSelector");
        presetCombo_->setAccessibleName(SC_TR("Listening preset"));
        presetCombo_->setView(new QListView(presetCombo_));
        presetCombo_->setMaxVisibleItems(12);
        presetCombo_->view()->setVerticalScrollBarPolicy(Qt::ScrollBarAlwaysOn);
        auto *presetRow = new soundcurrent::ui::ResponsiveRow;
        presetRow->addWidget(presetCombo_, 1);  // the preset choice shares its buttons' row
        auto *save = new QPushButton(SC_TR("Save preset"));
        presetRow->addWidget(save);
        auto *reset = new QPushButton(SC_TR("Reset to flat"));
        presetRow->addWidget(reset);
        savePresetButton_ = save;
        resetButton_ = reset;
        lockButton_ = new QPushButton(SC_TR("Lock EQ"));
        lockButton_->setCheckable(true);
        lockButton_->setChecked(startEnabled && QSettings().value("eqLocked", false).toBool());
        lockButton_->setAccessibleName(SC_TR("Lock equalizer settings"));
        lockButton_->setToolTip(SC_TR("Prevent changes to presets, EQ bands, post gain, and balance"));
        presetRow->addWidget(lockButton_);
        undoButton_ = new QPushButton(SC_TR("Undo"));
        undoButton_->setAccessibleName(SC_TR("Undo last equalizer change"));
        undoButton_->setToolTip(SC_TR("Restore the previous EQ setting (Ctrl+Z)"));
        undoButton_->setEnabled(false);
        presetRow->addWidget(undoButton_);
        redoButton_ = new QPushButton(SC_TR("Redo"));
        redoButton_->setAccessibleName(SC_TR("Redo last undone equalizer change"));
        redoButton_->setToolTip(SC_TR("Restore the EQ setting you undid (%1)").arg(soundcurrent::redoShortcutText()));
        redoButton_->setEnabled(false);
        presetRow->addWidget(redoButton_);
        presetLayout->addWidget(presetRow);
        root->addWidget(presetBox);

        auto *eqBox = new QGroupBox(SC_TR("Equalizer"));
        eqBox->setLayoutDirection(Qt::LeftToRight);
        auto *eqLayout = new QVBoxLayout(eqBox);
        auto *toolbar = new QHBoxLayout;
        toolbar->addWidget(new QLabel(SC_TR("Bands")));
        countBox_ = new soundcurrent::AcceleratingSpinBox;
        countBox_->setRange(kMinBands, kMaxBands);
        countBox_->setValue(kDefaultBands);
        countBox_->setAccessibleName(SC_TR("Number of equalizer bands"));
        toolbar->addWidget(countBox_);
        toolbar->addSpacing(14);
        // The drag hint is the graph's tooltip; as a label it squeezed into a tall column in narrow windows.
        const QString curveHelp = SC_TR("Drag curve points or tune the selected band below.");
        toolbar->addStretch(1);
        // Band count, hint, headroom and the graph switch share one row to keep the section short.
        headroom_ = new QLabel;
        headroom_->setWordWrap(false);  // one line; the drag hint wraps instead
        headroom_->setObjectName("autoHeadroom");
        headroom_->setLayoutDirection(QApplication::layoutDirection());
        toolbar->addWidget(headroom_);
        eqLayout->addLayout(toolbar);

        auto *details = new QWidget;
        auto *detailsLayout = new QVBoxLayout(details);
        detailsLayout->setContentsMargins(0, 2, 0, 2);
        auto *detailsRow = new soundcurrent::ui::ResponsiveRow;
        detailsRow->setObjectName("selectedBandEditor");
        // One row: the title, then each field with its label beside it.
        detailsRow->addWidget(new QLabel(SC_TR("Selected band")));
        auto *frequencyField = new QWidget;
        auto *frequencyLayout = new QHBoxLayout(frequencyField);
        frequencyLayout->setContentsMargins(0, 0, 0, 0);
        frequencyLayout->addWidget(new QLabel(SC_TR("Frequency")));
        frequencyBox_ = new soundcurrent::AcceleratingDoubleSpinBox;
        frequencyBox_->setRange(20, 20000);
        frequencyBox_->setDecimals(0);
        frequencyBox_->setSingleStep(1);
        frequencyBox_->setSuffix(" Hz");
        frequencyBox_->setAccessibleName(SC_TR("Selected band frequency"));
        frequencyBox_->setSizePolicy(QSizePolicy::Expanding,QSizePolicy::Fixed);
        frequencyLayout->addWidget(frequencyBox_);
        detailsRow->addWidget(frequencyField,1);
        auto *gainField = new QWidget;
        auto *gainLayout = new QHBoxLayout(gainField);
        gainLayout->setContentsMargins(0, 0, 0, 0);
        gainLayout->addWidget(new QLabel(SC_TR("Gain")));
        gainBox_ = new soundcurrent::AcceleratingDoubleSpinBox;
        gainBox_->setRange(-12, 12);
        gainBox_->setDecimals(1);
        gainBox_->setSingleStep(0.1);
        gainBox_->setSuffix(" dB");
        gainBox_->setAccessibleName(SC_TR("Selected band gain"));
        gainBox_->setSizePolicy(QSizePolicy::Expanding,QSizePolicy::Fixed);
        gainLayout->addWidget(gainBox_);
        detailsRow->addWidget(gainField,1);
        auto *qField = new QWidget;
        auto *qLayout = new QHBoxLayout(qField);
        qLayout->setContentsMargins(0, 0, 0, 0);
        qLayout->addWidget(new QLabel(SC_TR("Filter Q")));
        qBox_ = new soundcurrent::AcceleratingDoubleSpinBox;
        qBox_->setRange(0.3, 10.0);
        qBox_->setDecimals(2);
        qBox_->setSingleStep(0.1);
        qBox_->setAccessibleName(SC_TR("Selected band filter Q"));
        qBox_->setSizePolicy(QSizePolicy::Expanding,QSizePolicy::Fixed);
        qLayout->addWidget(qBox_);
        detailsRow->addWidget(qField,1);
        detailsLayout->addWidget(detailsRow);
        eqLayout->addWidget(details);

        auto *showCurve = new QCheckBox(SC_TR("Show EQ response graph"));
        showCurve->setObjectName("showResponseGraph");
        showCurve->setChecked(QSettings().value("view/responseGraph", true).toBool());
        toolbar->addWidget(showCurve);
        curve_ = new CurveWidget;
        curve_->setObjectName("responseGraph");
        curve_->setToolTip(curveHelp);
        curve_->setAccessibleDescription(curveHelp);
        curve_->setVisible(showCurve->isChecked());
        connect(showCurve, &QCheckBox::toggled, curve_, [this](bool visible) {
            curve_->setVisible(visible);
            QSettings().setValue("view/responseGraph", visible);
        });
        eqLayout->addWidget(curve_);

        bandScroll_ = new BandScrollArea;
        bandScroll_->setProperty("scrollsSideways", true); // many bands may scroll; the label-fit check allows it
        bandScroll_->setLayoutDirection(Qt::LeftToRight);
        bandScroll_->setWidgetResizable(false);
        // The fixed-width band strip scrolls inside this viewport.  Do not let
        // its width become the minimum width of the entire Equalizer page.
        bandScroll_->setMinimumWidth(0);
        bandScroll_->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Fixed);
        bandScroll_->setHorizontalScrollBarPolicy(Qt::ScrollBarAsNeeded);
        bandScroll_->setVerticalScrollBarPolicy(Qt::ScrollBarAlwaysOff);
        bandScroll_->setFixedHeight(235);
        static_cast<BandScrollArea *>(bandScroll_)->onResize = [this] { scheduleBandFit(); };
        bandScale_ = new BandScale;
        bandScale_->setObjectName("bandGainScale");
        bandScale_->reference = [this]() -> QSlider * { return sliders_.isEmpty() ? nullptr : sliders_.front(); };
        auto *bandRow = new QHBoxLayout;
        bandRow->setSpacing(0);
        bandRow->addWidget(bandScale_);
        bandRow->addWidget(bandScroll_, 1);
        eqLayout->addLayout(bandRow);
        // The meter explanation is a tooltip on the band strip rather than a line of text, saving height.
        const QString meterHelp = SC_TR("Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.");
        bandScroll_->setToolTip(meterHelp);
        bandScroll_->setAccessibleDescription(meterHelp);
        bandScale_->setToolTip(meterHelp);
        root->insertWidget(0, eqBox);

        root->addStretch();

        loadCustomPresets();
        restoreListeningState();
        rebuildBandControls();
        syncBandControls();
        if (!startEnabled) refreshDevices();
        if (!startEnabled) {
            try {
                for (const auto &device : inputDevices())
                    inputCombo_->addItem(device.description + (device.channels == 1 ? SC_TR(" · mono") : SC_TR(" · stereo")), device.name);
            } catch (const std::exception &) {}
            if (inputCombo_->count() > 1) inputCombo_->setItemText(0, SC_TR("Automatic (follow connected microphones)"));
        }

        connect(refresh, &QPushButton::clicked, this, [this] { refreshDevices(); });
        connect(quit, &QPushButton::clicked, qApp, [] { qApp->quit(); });
        connect(power_, &QCheckBox::toggled, this, [this](bool on) { togglePower(on); });
        connect(micPower_, &QCheckBox::toggled, this, [this](bool on) {
            QSettings().setValue("microphoneEnabled", on);
            if (on) refreshInputs();
            else { microphone_.stop(); micStatus_->setText(SC_TR("Microphone EQ is off.")); }
        });
        connect(inputCombo_, &QComboBox::currentIndexChanged, this, [this] { refreshInputs(); });
        for (int i = 0; i < 4; ++i) {
            connect(micSliders_[i], &QSlider::valueChanged, this, [this, i](int value) {
                QSettings().setValue(QString("micBand%1").arg(i), value);
                const QStringList names = {"Warmth", "Boxiness", "Clarity", "Air"};
                micLabels_[i]->setText(QString(SC_TR("%1 %2%3 dB")).arg(soundcurrent::i18n::text(names[i].toUtf8().constData()))
                                           .arg(value > 0 ? "+" : "").arg(QLocale().toString(value / 2.0, 'f', 1)));
                try { microphone_.update(micAdjustments(), micGain_->value() / 2.0); }
                catch (const std::exception &error) { micStatus_->setText(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what()))); }
            });
        }
        connect(micGain_, &QSlider::valueChanged, this, [this](int value) {
            QSettings().setValue("micGain", value);
            micGainValue_->setText(QString(SC_TR("%1%2 dB")).arg(value > 0 ? "+" : "")
                                       .arg(QLocale().toString(value / 2.0, 'f', 1)));
            try { microphone_.update(micAdjustments(), value / 2.0); }
            catch (const std::exception &error) { micStatus_->setText(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what()))); }
        });
        connect(micReset, &QPushButton::clicked, this, [this] {
            for (auto *slider : micSliders_) slider->setValue(0);
            micGain_->setValue(0);
        });
        connect(calibrationStart_, &QPushButton::clicked, this, [this] { startCalibration(); });
        connect(calibrationStop_, &QPushButton::clicked, this, [this] {
            calibrationCancelled_ = true;
            calibration_.kill();
        });
#ifndef Q_OS_WIN
        calibration_.setChildProcessModifier(soundcurrent::terminateWithParent());
#endif
        connect(&calibration_, &QProcess::readyReadStandardError, this, [this] {
            readCalibrationMessages();
        });
        connect(&calibration_, &QProcess::readyReadStandardOutput, this, [this] {
            calibrationOutput_.append(calibration_.readAllStandardOutput());
        });
        connect(&calibration_, qOverload<int, QProcess::ExitStatus>(&QProcess::finished), this,
                [this](int code, QProcess::ExitStatus status) { finishCalibration(code, status); });
        connect(outputCombo_, &QComboBox::currentIndexChanged, this, [this] { outputChanged(); });
        // Choosing Automatic while a pinned device is unplugged does not change
        // the index, so clear the pin on any explicit choice.
        connect(outputCombo_, &QComboBox::activated, this, [this] {
            QSettings().setValue(kPinnedOutputKey, outputCombo_->currentData().toString());
        });
        connect(presetCombo_, &QComboBox::currentIndexChanged, this, [this] { presetChanged(); });
        connect(speakerCombo_, &QComboBox::currentIndexChanged, this, [this] {
            const auto savedProfile = speakerCombo_->currentData(Qt::UserRole + 2).toByteArray();
            if (!savedProfile.isEmpty()) { setEquipment(soundcurrent::equipment::parse(savedProfile)); return; }
            recordChange(speakerCombo_);
            const auto selectedId = speakerCombo_->currentData();
            QSettings().remove("equipment/speaker");
            QSettings().setValue("speakerModelId", selectedId);
            refreshEquipmentStatus();
            syncBandControls(); applyChanges(); commitChange();
        });
        connect(ampCombo_, &QComboBox::currentIndexChanged, this, [this] {
            const auto savedProfile = ampCombo_->currentData(Qt::UserRole + 2).toByteArray();
            if (!savedProfile.isEmpty()) { setEquipment(soundcurrent::equipment::parse(savedProfile)); return; }
            recordChange(ampCombo_);
            const auto selectedId = ampCombo_->currentData();
            QSettings().remove("equipment/amplifier");
            QSettings().setValue("amplifierModelId", selectedId);
            refreshEquipmentStatus();
            syncBandControls(); applyChanges(); commitChange();
        });
        connect(save, &QPushButton::clicked, this, [this] { savePreset(); });
        connect(reset, &QPushButton::clicked, this, [this] { presetCombo_->setCurrentIndex(presetCombo_->findData("Flat")); });
        connect(lockButton_, &QPushButton::toggled, this, [this, startEnabled](bool locked) {
            if (startEnabled) QSettings().setValue("eqLocked", locked);
            updateControlsLock();
        });
        connect(undoButton_, &QPushButton::clicked, this, [this] { undoChange(); });
        auto *undoShortcut = new QShortcut(QKeySequence::Undo, this);
        // Like the command bar, act only on the Equalizer or Studio page.
        connect(undoShortcut, &QShortcut::activated, this, [this] { contextualUndo(); });
        connect(redoButton_, &QPushButton::clicked, this, [this] { redoChange(); });
        auto *redoShortcut = new QShortcut(QKeySequence::Redo, this);
        connect(redoShortcut, &QShortcut::activated, this, [this] { contextualRedo(); });
        studio_->onChanged=[this,monitorChannels]{
            monitorChannels->setEnabled(studio_->monitoringAvailable());
            balanceControls_->setVisible(studio_->session().engine.channels.size()==2);
            try { audio_.setStudio(studio_->session());applyChanges();
                studio_->liveStatus(studio_->session().offline || audio_.active()?QString():
                                    SC_TR("Studio settings ready. Enable playback on the Equalizer tab."));
            }
            catch(const std::exception &error){showError(error.what());studio_->liveStatus(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what())),true);}
        };
        auto *studioLevels=new QTimer(this);studioLevels->setInterval(40);
        connect(studioLevels,&QTimer::timeout,this,[this]{studio_->setLiveLevels(audio_.levels());});studioLevels->start();
        audio_.setStudio(studio_->session());
        balanceControls_->setVisible(studio_->session().engine.channels.size()==2);
        connect(outputGain_, &QSlider::valueChanged, this, [this](int) {
            recordChange(outputGain_);
            const double value = outputGainDb();
            QSettings().setValue("outputGainDb", value);
            outputGainValue_->setText(QString(SC_TR("%1%2 dB")).arg(value > 0 ? "+" : "")
                                          .arg(QLocale().toString(value, 'f', 1)));
            meter_.setProfile(bands_, value, balance_->value(), speakerCorrection());
            try { applyChanges(); }
            catch (const std::exception &error) { showError(error.what()); }
            commitChange();
        });
        connect(balance_, &QSlider::valueChanged, this, [this](int value) {
            recordChange(balance_);
            QSettings().setValue("balancePercent", value);
            balanceValue_->setText(soundcurrent::i18n::balancePositionText(value));
            meter_.setProfile(bands_, outputGainDb(), value, speakerCorrection());
            try { applyChanges(); }
            catch (const std::exception &error) { showError(error.what()); }
            commitChange();
        });
        connect(levelRefresh_, &QSpinBox::valueChanged, this, [this](int milliseconds) {
            QSettings().setValue("levelRefreshMs", milliseconds);
            meter_.setInterval(milliseconds);
        });
        connect(peakMarkers_, &QCheckBox::toggled, this, [this](bool enabled) {
            QSettings().setValue("showPeakMarkers", enabled);
            for (auto *level : levelBars_) level->setPeakMarkersEnabled(enabled);
            overallLevel_->setPeakMarkersEnabled(enabled);
        });
        connect(countBox_, &QSpinBox::valueChanged, this, [this](int count) { changeBandCount(count); });
        connect(frequencyBox_, &QDoubleSpinBox::valueChanged, this, [this] { detailChanged(); });
        connect(gainBox_, &QDoubleSpinBox::valueChanged, this, [this] { detailChanged(); });
        connect(qBox_, &QDoubleSpinBox::valueChanged, this, [this] { detailChanged(); });
        curve_->onSelect = [this](int index) { selectBand(index); revealBand(index); };
        curve_->onAdd = [this](double frequency, double gain) { addBand(frequency, gain); };
        curve_->onMove = [this](int index, double frequency, double gain) {
            if (index < 0 || index >= bands_.size()) return;
            recordChange(curve_);
            bands_[index].frequency = frequency;
            bands_[index].gain = gain;
            selectBand(index);
            markCustom();
            syncBandControls();
            applyChanges();
            commitChange();
        };
        meter_.onLevels = [this](const QVector<double> &levels, double peak) { showLevels(levels, peak); };
        meter_.setProfile(bands_, outputGainDb(), balance_->value(), speakerCorrection());
        meter_.setInterval(levelRefresh_->value());
        inputHotplug_.setSingleShot(true);inputHotplug_.setInterval(150);
        connect(&inputHotplug_,&QTimer::timeout,this,[this]{refreshDevices();refreshInputs();});
#ifdef Q_OS_WIN
        monitor_.setInterval(1500);
#else
        monitor_.setInterval(15000); // safety net only: device changes arrive as pactl subscribe events (inputHotplug_), and each poll blocks the UI thread
#endif
        connect(&monitor_, &QTimer::timeout, this, [this] { refreshDevices(); refreshInputs(); if(analysis_->isVisible()){analysis_->refreshSources();if(analysis_->active() && analysis_->onActivity)analysis_->onActivity(analysis_->source(),true);} });
        if(startEnabled)monitor_.start();
#ifndef Q_OS_WIN
        volumeEvents_.setProgram("pactl");
        volumeEvents_.setArguments({"subscribe"});
        volumeEvents_.setChildProcessModifier(soundcurrent::terminateWithParent());
        connect(&volumeEvents_, &QProcess::readyReadStandardOutput, this, [this] {
            volumeEventBuffer_.append(volumeEvents_.readAllStandardOutput());
            invalidateCommandCache();
            if (volumeEventBuffer_.size() > 4096) volumeEventBuffer_.remove(0, volumeEventBuffer_.size() - 4096);
            int newline = 0;
            while ((newline = volumeEventBuffer_.indexOf('\n')) >= 0) {
                const auto event = volumeEventBuffer_.left(newline);
                volumeEventBuffer_.remove(0, newline + 1);
                if(event.contains("on source ") || event.contains("on card ") || (event.contains("on sink ") && (event.contains("'new'") || event.contains("'remove'"))))inputHotplug_.start();
                if (event.contains("on server") && power_->isChecked() && audio_.legacyVolumeManaged()) {
                    try { if (defaultSink() != kSink) power_->setChecked(false); }
                    catch (const std::exception &) {}
                }
            }
        });
        if(startEnabled)volumeEvents_.start();
#endif
        for (auto *widget : findChildren<QWidget *>())
            if (qobject_cast<QComboBox *>(widget) || qobject_cast<QAbstractSpinBox *>(widget) ||
                qobject_cast<QSlider *>(widget)) widget->installEventFilter(this);
        try{microphoneAccess_.observe(!inputDevices().isEmpty());}catch(...){microphoneAccess_.observe(false);}
        applyMicrophoneAccess();
        currentSnapshot_ = snapshot();
        snapshotReady_ = true;
        if (startEnabled) setupTray();
        if (startEnabled) QTimer::singleShot(100,this,[this]{
            refreshDevices();refreshInputs();
            if(power_->isEnabled())power_->setChecked(true);
        });
    }

    void selfTestMicrophonePrivacy() {
        QSettings settings;const bool existed=settings.contains("disableMicrophoneAccess");
        const auto saved=settings.value("disableMicrophoneAccess");
        microphoneAccess_.observe(true);microphoneAccess_.chooseDisabled(false);applyMicrophoneAccess();
        if(disableMicrophone_->isChecked() || !disableMicrophone_->isEnabled())qFatal("Available microphone consent UI did not initialize");
        disableMicrophone_->click();
        if(!QSettings().value("disableMicrophoneAccess").toBool() || soundcurrent::microphone::allowed() || microphone_.active() || calibrationStart_->isEnabled() || inputCombo_->isEnabled())qFatal("Microphone opt-out did not close capture/UI");
        {const auto reopened=std::make_unique<MainWindow>(false);if(!reopened->disableMicrophone_->isChecked() || reopened->microphone_.active() || reopened->inputCombo_->isEnabled())qFatal("Microphone opt-out did not survive reopening");}
        microphoneAccess_.observe(true);microphoneAccess_.chooseDisabled(true);applyMicrophoneAccess();
        disableMicrophone_->click();
        if(QSettings().value("disableMicrophoneAccess").toBool())qFatal("Manual microphone permission was not saved");
        microphoneAccess_.observe(false);applyMicrophoneAccess();
        if(!disableMicrophone_->isChecked() || disableMicrophone_->isEnabled() || QSettings().value("disableMicrophoneAccess").toBool() || soundcurrent::microphone::allowed())qFatal("Disconnect overwrote consent or allowed capture");
        if(existed)settings.setValue("disableMicrophoneAccess",saved);else settings.remove("disableMicrophoneAccess");settings.sync();
        microphoneAccess_=existed?soundcurrent::microphone::AccessPolicy(saved.toBool()):soundcurrent::microphone::AccessPolicy();
        try{microphoneAccess_.observe(!inputDevices().isEmpty());}catch(...){microphoneAccess_.observe(false);}applyMicrophoneAccess();
    }

    ~MainWindow() override {
        soundcurrent::microphone::permit(false);
        if(analysis_){analysis_->onActivity={};analysis_->onProfile={};}
        if(analysisCapture_)analysisCapture_->stop();

        if (calibration_.state() != QProcess::NotRunning) {
            calibration_.kill();
            calibration_.waitForFinished(1000);
        }
        if (volumeEvents_.state() != QProcess::NotRunning) {
            volumeEvents_.terminate();
            if (!volumeEvents_.waitForFinished(500)) volumeEvents_.kill();
        }
        meter_.stop();
        audio_.stop();
        microphone_.stop();
    }

    void stopForConflict() {
        if (calibrating_) { calibrationCancelled_=true; calibration_.kill(); calibration_.waitForFinished(1000); }
        meter_.stop(); audio_.stop(); microphone_.stop();
        const QSignalBlocker a(power_),b(micPower_);power_->setChecked(false);micPower_->setChecked(false);
    }
    void reopen() {
        showNormal();
        fitToDisplay();
        raise();
        activateWindow();
    }

protected:
    bool eventFilter(QObject *watched, QEvent *event) override {
        if (event->type() == QEvent::Resize && scroll_ && watched == scroll_->viewport()) scheduleBandFit();
        if (tabs_ && (watched == tabs_ || watched == tabs_->tabBar()) &&
            (event->type() == QEvent::Resize || event->type() == QEvent::LayoutRequest || event->type() == QEvent::FontChange ||
             event->type() == QEvent::LanguageChange || event->type() == QEvent::StyleChange)) {
            if (event->type() != QEvent::Resize && event->type() != QEvent::LayoutRequest) processingBlockedWidth_ = 0;
            scheduleProcessingPlacement();
        }
        if (watched == peakStatus_ && event->type() == QEvent::FontChange) reservePeakStatusSpace();
        if (event->type() == QEvent::Wheel && scroll_ &&
            (!qobject_cast<QWidget *>(watched) || qobject_cast<QWidget *>(watched)->window()==this || qobject_cast<QWidget *>(watched)->window()->property("soundcurrentSetupDialog").toBool())) {
            auto *wheel = static_cast<QWheelEvent *>(event);
            if (wheel->angleDelta().y() || wheel->pixelDelta().y()) {
                QScrollArea *page = nullptr;
                for(auto *parent=qobject_cast<QWidget *>(watched);parent;parent=parent->parentWidget())
                    if(auto *area=qobject_cast<QScrollArea *>(parent))if(area->verticalScrollBar()->maximum()>area->verticalScrollBar()->minimum()){page=area;break;}
                if(!page)page=qobject_cast<QScrollArea *>(tabs_->currentWidget());
                auto *bar = (page ? page : scroll_)->verticalScrollBar();
                QWheelEvent forwarded(QPointF(bar->rect().center()), wheel->globalPosition(),
                                      wheel->pixelDelta(), wheel->angleDelta(), wheel->buttons(),
                                      wheel->modifiers(), wheel->phase(), wheel->inverted(),
                                      wheel->source());
                QCoreApplication::sendEvent(bar, &forwarded);
                return true;
            }
        }
        return QMainWindow::eventFilter(watched, event);
    }

    void showEvent(QShowEvent *event) override {
        QMainWindow::showEvent(event);
        QTimer::singleShot(0, this, [this] {
            fitToDisplay();
            if (isVisible() && power_->isChecked() && !meter_.active()) meter_.start();
        });
    }

#ifdef Q_OS_WIN
    bool nativeEvent(const QByteArray &type,void *message,qintptr *result) override {
        if(static_cast<MSG*>(message)->message==WM_DEVICECHANGE)inputHotplug_.start();
        return QMainWindow::nativeEvent(type,message,result);
    }
#endif

    bool event(QEvent *event) override {
        const auto type=event->type();
        if(type==QEvent::ScreenChangeInternal || type==QEvent::FontChange || type==QEvent::ApplicationFontChange)
            QTimer::singleShot(0,this,[this]{fitToDisplay();});
        return QMainWindow::event(event);
    }

    void resizeEvent(QResizeEvent *event) override {
        QMainWindow::resizeEvent(event);
        QTimer::singleShot(0,this,[this]{fitToDisplay();});
    }

    void closeEvent(QCloseEvent *event) override {
        if (calibrating_) {
            calibrationCancelled_ = true;
            calibration_.kill();
            calibration_.waitForFinished(1000);
        }
        if (tray_ && QSystemTrayIcon::isSystemTrayAvailable()) {
            meter_.stop();
            hide();
            event->ignore();
            if (!backgroundNoticeShown_) {
                tray_->showMessage("SoundCurrent Studio", SC_TR("Equalizer is still running. Use the tray icon to reopen or quit."));
                backgroundNoticeShown_ = true;
            }
            return;
        }
        QMainWindow::closeEvent(event);
    }

public:
    void selfTestPlaybackLayout() {
        auto *bar = findChild<QWidget *>("persistentPlaybackControls");
        if (!bar || !bar->isAncestorOf(outputGain_) || !bar->isAncestorOf(power_) || !bar->isAncestorOf(systemVolume_->slider())) qFatal("System volume is not in the persistent playback bar");
        systemVolume_->applyRead(71,false);
        if(systemVolume_->slider()->value()!=71)qFatal("System volume read synchronization failed");
        systemVolume_->slider()->setValue(42); // Isolated test: never changes system audio.
        if(!(peakStatus_->alignment() & Qt::AlignRight))qFatal("Peak readout not right aligned");
        const auto oldSize = size();
        const int oldTab = tabs_->currentIndex();
        const QSignalBlocker blockPower(power_);
        const bool oldPower = power_->isChecked();
        power_->setChecked(true); // Blocked: exercise metering, never start audio.
        // The Equalizer page fits a typical window without scrolling: only the band strip shrinks.
        resize(1050, 900);fitToDisplay();tabs_->setCurrentIndex(0);
        for(int i=0;i<4;++i){fitBandControls();QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
        qInfo("Equalizer page fit: window %dx%d, page overflow %d px",width(),height(),scroll_->verticalScrollBar()->maximum());
        if(height()>=880 && scroll_->verticalScrollBar()->maximum()>0){qWarning()<<"Equalizer page overflow"<<scroll_->verticalScrollBar()->maximum()<<size();qFatal("The Equalizer page needs scrolling in a 1050x900 window");}
        for (const auto &size : {QSize(1050, 640), QSize(800, 600), QSize(640, 480)}) {
            resize(size);
            // A requested test size may exceed the real display. Settle the
            // application's fit before attributing geometry changes to metering.
            fitToDisplay();
            for (int page = 0; page < tabs_->count(); ++page) {
                tabs_->setCurrentIndex(page);
                QCoreApplication::processEvents();
                showLevels({},0.0);
                QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);
                QCoreApplication::processEvents();
                const QRect gainRect(systemVolume_->slider()->mapTo(this, QPoint()), systemVolume_->slider()->size());
                if (!systemVolume_->slider()->isVisible() || !rect().contains(gainRect))
                    qFatal("System volume is inaccessible without scrolling");
                auto *quit=findChild<QPushButton *>("persistentQuit");
                const QRect quitRect(quit->mapTo(this,QPoint()),quit->size());
                const QRect outputRect(outputGain_->mapTo(this,QPoint()),outputGain_->size());
                if(!quit->isVisible() || !rect().contains(quitRect) || !rect().contains(outputRect)){qWarning()<<"Window"<<rect()<<"requested"<<size<<"page"<<page<<"quit"<<quitRect<<quit->isVisible()<<"output gain"<<outputRect<<"commands"<<findChild<QWidget *>("applicationCommands")->geometry();qFatal("Quit/output gain scrolled out of view");}
                selfTestQuitVisibility();
                {   // Let any deferred layout pass finish before taking the baseline; under load it can land late.
                    QRect a,b,c;
                    for(int pass=0;pass<20;++pass){
                        QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();
                        const QRect m=overallLevel_->geometry(),t=peakStatus_->geometry(),g=systemVolume_->slider()->geometry();
                        if(pass && m==a && t==b && g==c)break;
                        a=m;b=t;c=g;
                    }
                }
                const auto meterGeometry = overallLevel_->geometry();
                const auto textGeometry = peakStatus_->geometry();
                const auto gainGeometry = systemVolume_->slider()->geometry();
                for (double peak : {0.0, 0.000002, 0.01, 0.5, 0.95, 1.2, 0.0}) {
                    showLevels({}, peak);
                    // Let any layout pass the new text triggers land before comparing (it can come late under load);
                    // a real reflow still shows as moved geometry once settled.
                    {   // Timers (peak throttling, deferred fits) can fire late under load: wait until the
                        // footer geometry holds for three passes, up to half a second.
                        QElapsedTimer waited;waited.start();QRect m,t,g;int steady=0;
                        while(steady<3 && waited.elapsed()<500){
                            QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents(QEventLoop::AllEvents,20);
                            const QRect nm=overallLevel_->geometry(),nt=peakStatus_->geometry(),ng=systemVolume_->slider()->geometry();
                            steady=(nm==m && nt==t && ng==g)?steady+1:0;m=nm;t=nt;g=ng;
                        }
                    }
                    auto normalFont = peakStatus_->font(); normalFont.setBold(false);
                    if (peakStatus_->height() < 2 * QFontMetrics(normalFont).lineSpacing())
                        qFatal("Peak readout reserved height does not fit its font");
                    if (overallLevel_->geometry() != meterGeometry || peakStatus_->geometry() != textGeometry ||
                        systemVolume_->slider()->geometry() != gainGeometry) {
                        qWarning() << "Peak layout changed" << size << page << peak << meterGeometry << overallLevel_->geometry()
                                   << textGeometry << peakStatus_->geometry() << gainGeometry << systemVolume_->slider()->geometry()
                                   << "window" << this->size();
                        qFatal("Peak label reflow moved the meter or volume slider");
                    }
                }
            }
        }
        power_->setChecked(oldPower);
        showLevels({}, 0.0);
        tabs_->setCurrentIndex(oldTab);
        resize(oldSize);
        QCoreApplication::processEvents();
    }


public:
    void selfTestBandScaling() {
        const int original=countBox_->value();
        {   // Settle first: the page's scroll bar can still be showing from the previous size.
            QSize last;QRect lastCurve;
            for(int pass=0;pass<10;++pass){QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();fitBandControls();QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();
                const QSize now=bandScroll_->widget()->size();const QRect curve=curve_->geometry();if(pass && now==last && curve==lastCurve)break;last=now;lastCurve=curve;}
        }
        const QRect curveGeometry=curve_->geometry();
        const QRect outputGeometry=outputGain_->geometry();
        countBox_->setValue(15);
        for(int round=0;round<2;++round){fitBandControls();QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
        if(sliders_.size()!=15 || frequencyButtons_.size()!=15)qFatal("Fifteen-band controls are incomplete");
        const int width15=bandScroll_->widget()->width();
        const QSize slider15=sliders_.front()->size();
        for(int i=0;i<sliders_.size();++i){
            if(sliders_[i]->size()!=slider15 || sliders_[i]->height()<90)qFatal("Fifteen-band sliders scaled unevenly");
            if(i && sliders_[i-1]->geometry().right()>=sliders_[i]->geometry().left())qFatal("Fifteen-band sliders overlap");
        }
        countBox_->setValue(16);QCoreApplication::processEvents();
        if(sliders_.size()!=16 || frequencyButtons_.size()!=16)qFatal("Sixteenth band was not added");
        // Fitting can show or hide the page's scroll bar, which changes the width; settle twice.
        for(int round=0;round<2;++round){fitBandControls();QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
        {   const int visible=bandScroll_->width()-2*bandScroll_->frameWidth();
            int column=kMinBandColumn;auto *row=bandScroll_->widget()->layout();for(int i=0;i<row->count();++i)column=std::max(column,row->itemAt(i)->minimumSize().width()+row->spacing());for(auto *caption:frequencyButtons_)column=std::max(column,caption->fontMetrics().horizontalAdvance(caption->text())+kBandCaptionPadding);
            const int expected=std::max(16*column,visible);
            if(std::abs(bandScroll_->widget()->width()-expected)>1){qWarning()<<"Band widths"<<width15<<bandScroll_->widget()->width()<<"expected"<<expected;qFatal("The band strip does not fit the window width");}
            if(visible>=16*column && bandScroll_->horizontalScrollBar()->maximum()>0)qFatal("The band strip scrolls although the bands fit");
        }
        for(auto *slider:sliders_)if(slider->size()!=sliders_.front()->size() || (bandScroll_->horizontalScrollBar()->maximum()==0 && slider->height()!=slider15.height()))qFatal("Adding band 16 changed the slider height or made columns uneven");
        if(sliders_.front()->maximum()!=12*kBandSliderSteps || sliders_.front()->singleStep()!=1)qFatal("Band sliders do not move in 0.1 dB steps");
        if(!bandScale_ || !bandScale_->isVisible() || bandScale_->width()<=0)qFatal("The dB scale beside the band sliders is missing");
        {   // Fitting settles: a second fit changes nothing, and resizing narrow, wide, short or tall does not make the strip creep.
            // Run pending layout passes and refits until the strip holds its size on two passes (capped):
            // right after a resize the page's viewport can still report its old height.
            const auto settle=[this]{QSize last;for(int pass=0;pass<10;++pass){QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();fitBandControls();QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();const QSize now=bandScroll_->widget()->size();if(pass && now==last)break;last=now;}};
            settle();const QSize fitted=bandScroll_->widget()->size();fitBandControls();QCoreApplication::processEvents();
            if(bandScroll_->widget()->size()!=fitted)qFatal("The band strip keeps resizing after it was fitted");
            const QSize was=size();
            for(const QSize trial:{QSize(700,620),QSize(1400,620),QSize(1400,1000),QSize(700,1000),was}){
                resize(trial);settle();const QSize first=bandScroll_->widget()->size();settle();
                if(bandScroll_->widget()->size()!=first){qWarning()<<"Band strip"<<first<<bandScroll_->widget()->size()<<"window"<<trial;qFatal("The band strip creeps after a resize");}
                if(bandScroll_->widget()->height()>kMaxBandStrip && bandScroll_->widget()->height()>bandScroll_->widget()->minimumSizeHint().height())qFatal("The band strip grew past its maximum");
            }
            if(sliders_.front()->pageStep()!=kBandSliderSteps)qFatal("Page Up/Down does not move a band 1 dB");
        }
        auto *bar=bandScroll_->horizontalScrollBar();bar->setValue(bar->maximum());QCoreApplication::processEvents();
        const QRect last(frequencyButtons_.back()->mapTo(bandScroll_->viewport(),QPoint()),frequencyButtons_.back()->size());
        if(!bandScroll_->viewport()->rect().intersects(last))qFatal("Band 16 cannot be reached by scrolling");
        if(curve_->geometry()!=curveGeometry || outputGain_->geometry()!=outputGeometry){qWarning()<<"Curve"<<curveGeometry<<curve_->geometry()<<"output gain"<<outputGeometry<<outputGain_->geometry();qFatal("Band-count change moved unrelated controls");}
        bar->setValue(0);countBox_->setValue(31);QCoreApplication::processEvents();fitBandControls();QCoreApplication::processEvents();
        if(bar->maximum()>0){const int chosen=selected_;const auto shown=[this](int i){const auto *b=frequencyButtons_[i];return bandScroll_->viewport()->rect().contains(QRect(b->mapTo(bandScroll_->viewport(),QPoint()),b->size()));};
            bar->setValue(0);curve_->onSelect(30);QCoreApplication::processEvents();if(!shown(30))qFatal("Selecting the last band on the graph does not scroll to it");
            curve_->onSelect(0);QCoreApplication::processEvents();if(!shown(0))qFatal("Selecting the first band on the graph does not scroll to it");
            selectBand(chosen);bar->setValue(0);QCoreApplication::processEvents();}
        {   int column=kMinBandColumn;auto *row=bandScroll_->widget()->layout();for(int i=0;i<row->count();++i)column=std::max(column,row->itemAt(i)->minimumSize().width()+row->spacing());for(auto *caption:frequencyButtons_)column=std::max(column,caption->fontMetrics().horizontalAdvance(caption->text())+kBandCaptionPadding);
            const int visible=bandScroll_->width()-2*bandScroll_->frameWidth();
            if((visible<31*column)!=(bandScroll_->horizontalScrollBar()->maximum()>0))qFatal("31 bands scroll sideways when they fit, or do not when they do not fit");
            for(auto *slider:sliders_)if(slider->width()!=sliders_.front()->width())qFatal("31-band columns are uneven");
            for(auto *caption:frequencyButtons_)if(caption->fontMetrics().horizontalAdvance(caption->text())+4>caption->width()){qWarning()<<caption->text()<<caption->width();qFatal("A band caption is cut off at 31 bands");}
        }
        countBox_->setValue(original);QCoreApplication::processEvents();
    }
    void selfTestCompleteSetup() {
        auto *toolbar=findChild<QWidget *>("applicationCommands");auto *open=findChild<QPushButton *>("openCompleteSetup"),*save=findChild<QPushButton *>("saveCompleteSetup"),*saveAs=findChild<QPushButton *>("saveCompleteSetupAs"),*reset=findChild<QPushButton *>("resetApplication");
        if(!toolbar||!open||!save||!saveAs||!reset||!toolbar->isAncestorOf(open)||!toolbar->isAncestorOf(save)||!toolbar->isAncestorOf(saveAs)||!toolbar->isAncestorOf(reset)||!reset->shortcut().isEmpty())qFatal("Application command header or click-only reset is incomplete");
        {   // In a narrow window the arrows scroll every command into view, and back again.
            auto *strip=static_cast<CommandStrip *>(toolbar);const QSize oldSize=size();
            resize(560,480);for(int i=0;i<4;++i){QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
            if(strip->canScrollBack())qFatal("Command row did not start at its first command");
            if(strip->canScrollForward()){
                if(!strip->shows(strip->firstCommand()))qFatal("First command hidden before scrolling");
                for(int i=0;i<20 && strip->canScrollForward();++i){strip->scrollForward();QCoreApplication::processEvents();}
                if(!strip->shows(strip->lastCommand()))qFatal("The forward arrow did not reach the last command");
                for(int i=0;i<20 && strip->canScrollBack();++i){strip->scrollBack();QCoreApplication::processEvents();}
                if(!strip->shows(strip->firstCommand()))qFatal("The back arrow did not return to the first command");
                // Deliver the focus event directly: an inactive test window (no window manager) gets none from setFocus.
                {QFocusEvent tabbedIn(QEvent::FocusIn,Qt::TabFocusReason);QCoreApplication::sendEvent(strip->lastCommand(),&tabbedIn);}
                QCoreApplication::processEvents();
                if(!strip->shows(strip->lastCommand()))qFatal("Keyboard focus did not bring a hidden command into view");
            }
            resize(oldSize);QCoreApplication::processEvents();
        }
        {   // The processing switches never cut tab titles short: narrow (420 px), they take their own line.
            const QSize was=size();
            for(const QSize trial:{QSize(420,480),was}){
                resize(trial);for(int pass=0;pass<6;++pass){QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
                auto *bar=tabs_->tabBar();
                for(int i=0;i<bar->count();++i)if(tabs_->cornerWidget(Qt::TopRightCorner) && bar->tabRect(i).width()<shownTabTextWidth(bar,i)+16){qWarning()<<"Tab"<<bar->tabText(i)<<bar->tabRect(i)<<"window"<<size();qFatal("The processing switches cut a tab title short");}
            }
            resize(420,480);for(int pass=0;pass<6;++pass){QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
            if(tabs_->cornerWidget(Qt::TopRightCorner)==processingHeader_)qFatal("The processing switches stayed beside the tabs in a narrow window");
            resize(was);for(int pass=0;pass<6;++pass){QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);QCoreApplication::processEvents();}
        }
        auto *processing=findChild<QWidget *>("processingHeader");auto *headroom=findChild<QCheckBox *>("automaticEqHeadroom"),*bypass=findChild<QCheckBox *>("bypassStudioProcessing");
        if(!processing||!headroom||!bypass||!processing->isAncestorOf(headroom)||!processing->isAncestorOf(bypass)||!headroom->isVisible()||bypass->isVisible())qFatal("Global processing header is incorrect outside Studio");
        const int page=tabs_->currentIndex();tabs_->setCurrentIndex(1);QCoreApplication::processEvents();if(!headroom->isVisible()||!bypass->isVisible())qFatal("Studio processing controls are not visible on the Studio page");tabs_->setCurrentIndex(page);QCoreApplication::processEvents();
        const auto setup=completeSetupObject();if(setup.value("schema").toInt()!=1||setup.value("equalizer").toObject().value("bands").toArray().isEmpty()||setup.value("studio").toObject().isEmpty()||setup.value("analysis").toObject().isEmpty())qFatal("Complete setup omitted a page");
        QString error;if(!applyCompleteSetup(setup,&error)||!error.isEmpty())qFatal("Complete setup did not round trip");
        {   // Opening a setup can be undone and redone on the Equalizer page.
            const double original=bands_[0].gain;auto altered=bands_;altered[0].gain=original==3.0?-3.0:3.0;
            auto equalizer=setup.value("equalizer").toObject();equalizer["bands"]=serializeBands(altered);auto changed=setup;changed["equalizer"]=equalizer;
            if(!applyCompleteSetup(changed,&error)||bands_[0].gain!=altered[0].gain||undoStack_.isEmpty()||!redoStack_.isEmpty())qFatal("Opening a setup was not recorded for Undo");
            undoChange();if(bands_[0].gain!=original)qFatal("Undo did not restore the EQ from before the setup was opened");
            redoChange();if(bands_[0].gain!=altered[0].gain)qFatal("Redo did not reapply the opened setup");
            undoChange();
        }
        auto invalid=setup;invalid["schema"]=99;if(applyCompleteSetup(invalid,&error)||error.isEmpty())qFatal("Invalid complete setup was accepted silently");
        const QList<QKeySequence> required={QKeySequence::Open,QKeySequence::Save,QKeySequence(Qt::CTRL|Qt::SHIFT|Qt::Key_S),QKeySequence::Undo,QKeySequence::Redo,QKeySequence::Quit,QKeySequence::Close};
        for(const auto &key:required){bool found=false;for(auto *shortcut:findChildren<QShortcut *>())if(shortcut->key()==key){found=true;break;}if(!found)qFatal("Application shortcut is missing: %s",qPrintable(key.toString()));}
    }
    void selfTestAnalysisIdle() {
        const int page=tabs_->currentIndex();tabs_->setCurrentIndex(tabs_->indexOf(findChild<QWidget *>("analysisCalibrationPage")));QCoreApplication::processEvents();auto *viewBox=findChild<QComboBox *>("analysisView");const int savedView=viewBox?viewBox->currentIndex():0;if(viewBox)viewBox->setCurrentIndex(0);QCoreApplication::processEvents();auto *canvas=findChild<QWidget *>("analysisCanvas");if(!canvas)qFatal("Analysis canvas is missing");
        const int before=canvas->property("idleFrames").toInt();QElapsedTimer wait;wait.start();while(wait.elapsed()<220){QCoreApplication::processEvents(QEventLoop::AllEvents,20);QThread::msleep(5);}if(canvas->property("idleFrames").toInt()<=before)qFatal("Selected spectrogram stopped while playback was silent");
        QByteArray gapTone(8192*4,'\0');for(int i=0;i<8192;++i){const auto v=int16_t(std::lround(8000.*std::sin(2.*std::numbers::pi*1000.*i/48000.)));for(int c=0;c<2;++c){gapTone[i*4+c*2]=char(uint16_t(v)&0xff);gapTone[i*4+c*2+1]=char(uint16_t(v)>>8);}}
        // Sample-clock spectrogram: audio arriving at real-time rate must produce columns at the sample-exact rate (history/width seconds apart), never more than real time allows, and never from the display timer's own cadence.
        QElapsedTimer settle;settle.start();while(settle.elapsed()<120){QCoreApplication::processEvents(QEventLoop::AllEvents,10);QThread::msleep(5);} // let the silence fill take over first
        const int pumpBefore=canvas->property("pumpFrames").toInt(),columnsBefore=canvas->property("columns").toInt();
        QElapsedTimer stream;stream.start();const qint64 baseEnd=1000000;
        while(stream.elapsed()<1000){analysis_->pushPcm(gapTone,baseEnd+stream.elapsed()*48);QCoreApplication::processEvents(QEventLoop::AllEvents,4);QThread::msleep(8);}
        if(canvas->property("pumpFrames").toInt()<=pumpBefore)qFatal("The spectrogram did not render from the buffered audio");
        const double columnsPerSecond=canvas->property("columnsPerSecond").toDouble(),made=canvas->property("columns").toInt()-columnsBefore;
        if(columnsPerSecond<=0||made<=0||made>columnsPerSecond*1.05+3)qFatal("Spectrogram columns are not spaced by the sample clock (%g columns in 1 s, expected at most %g)",made,columnsPerSecond);
        QElapsedTimer silence;silence.start();const int silentBefore=canvas->property("idleFrames").toInt();while(silence.elapsed()<420){QCoreApplication::processEvents(QEventLoop::AllEvents,20);QThread::msleep(5);}
        if(canvas->property("idleFrames").toInt()<=silentBefore)qFatal("A stall in the audio did not keep scrolling silence");
        // The Waveform scrolls on the sample clock like the spectrogram: columns come from the audio's sample positions, never faster than real time, and a stall keeps scrolling silence.
        if(viewBox){viewBox->setCurrentIndex(2);QElapsedTimer switched;switched.start();while(switched.elapsed()<1200){QCoreApplication::processEvents(QEventLoop::AllEvents,20);QThread::msleep(5);}
            const int waveBefore=canvas->property("pumpFrames").toInt(),waveColumnsBefore=canvas->property("columns").toInt();QElapsedTimer wave;wave.start();const qint64 waveBase=3000000;
            while(wave.elapsed()<1000){analysis_->pushPcm(gapTone,waveBase+wave.elapsed()*48);QCoreApplication::processEvents(QEventLoop::AllEvents,4);QThread::msleep(8);}
            const double waveRate=canvas->property("columnsPerSecond").toDouble(),waveMade=canvas->property("columns").toInt()-waveColumnsBefore;
            if(canvas->property("pumpFrames").toInt()-waveBefore<1)qFatal("The waveform was not rendered by the display timer");
            if(waveRate<=0||waveMade<=0||waveMade>waveRate*1.05+3)qFatal("Waveform columns are not spaced by the sample clock (%g columns in 1 s, expected at most %g)",waveMade,waveRate);
            const int waveSilent=canvas->property("idleFrames").toInt();QElapsedTimer waveStall;waveStall.start();while(waveStall.elapsed()<420){QCoreApplication::processEvents(QEventLoop::AllEvents,20);QThread::msleep(5);}
            if(canvas->property("idleFrames").toInt()<=waveSilent)qFatal("A stall in the audio did not keep the waveform scrolling");}
        if(viewBox)viewBox->setCurrentIndex(savedView);tabs_->setCurrentIndex(page);QCoreApplication::processEvents();
    }
    void selfTestQuitVisibility() const {
        const auto *quit=findChild<QPushButton*>("persistentQuit");
        if(!quit || !quit->isVisible() ||
           !quit->visibleRegion().boundingRect().contains(quit->rect()))
            qFatal("Quit is clipped by its parent layout");
        for(auto *ancestor=quit->parentWidget();ancestor;ancestor=ancestor->parentWidget()){
            const QRect mapped(quit->mapTo(ancestor,QPoint()),quit->size());
            if(!ancestor->rect().contains(mapped))
                qFatal("Quit extends outside an ancestor widget");
            if(ancestor==this)break;
        }
    }
    void testEquipmentSelection() {
        using namespace soundcurrent::equipment;
        // A real correction shape exercises the main-window routing, independently of file dialogs.
        Profile imported; imported.id = "ui-imported-speaker"; imported.kind = "speaker";
        imported.brand = "Acoustic Research"; imported.family = "AR classic";
        imported.model = "AR-2ax test"; imported.source = "https://example.invalid/test";
        imported.conditions = "UI routing fixture"; imported.filters = {{1000, -2.0, 1.0}};
        const auto fixturePath = qEnvironmentVariable("SOUNDCURRENT_PROFILE_IMPORT_FIXTURE");
        if (!fixturePath.isEmpty()) {
            QFile file(fixturePath);
            if (!file.open(QIODevice::ReadOnly)) qFatal("Cannot read main-window profile import fixture");
            imported = parse(file.readAll());
        }
        if (speakerCombo_->count() < 2) qFatal("No legacy speaker choice for displacement test");
        speakerCombo_->setCurrentIndex(1);
        const auto oldId = speakerCombo_->currentData().toString();
        const auto oldName = speakerCombo_->currentText();
        const auto savedLibrary = loadLibrary();
        auto library = savedLibrary; library.append(imported); saveLibrary(library);
        speakerBrand_->setCurrentIndex(std::min(1, speakerBrand_->count()-1));
        speakerType_->setCurrentIndex(std::min(1, speakerType_->count()-1));
        setEquipment(imported);
        if (speakerBrand_->currentIndex() || speakerType_->currentIndex()) qFatal("Applying import left stale speaker filters");
        auto check = [&] {
            if (speakerCombo_->currentData().toString() != imported.id ||
                !speakerCombo_->currentText().contains(imported.model) ||
                !equipmentStatus_->text().contains(imported.model)) qFatal("Imported speaker is not visibly selected");
            const auto correction = speakerCorrection();
            if (correction.size() != imported.filters.size()) qFatal("Imported speaker retained previous filters");
            for (int i = 0; i < correction.size(); ++i)
                if (correction[i].frequency != imported.filters[i].frequency || correction[i].gain != imported.filters[i].gainDb ||
                    correction[i].q != imported.filters[i].q || correction[i].type != imported.filters[i].type)
                    qFatal("Imported speaker did not replace previous correction");
        };
        check(); filterSpeakers(); check();
        const auto settingsBeforePreview = QSettings().value("equipment/speaker").toByteArray();
        const auto undoBeforePreview = undoStack_.size();
        auto temporary = imported; temporary.filters[0].gainDb = imported.filters[0].gainDb == 0 ? 1 : 0;
        if (!previewEquipment(temporary) || speakerCorrection()[0].gain != temporary.filters[0].gainDb)
            qFatal("Profile preview did not reach processing filters");
        if (QSettings().value("equipment/speaker").toByteArray()!=settingsBeforePreview || undoStack_.size()!=undoBeforePreview)
            qFatal("Temporary preview changed saved selection or undo history");
        if (!previewEquipment(std::nullopt)) qFatal("Preview restore failed");
        check();
        {
            // Windows' default thread stack cannot hold a second full audio engine.
            const auto reopened = std::make_unique<MainWindow>(false);
            if (reopened->speakerCombo_->currentData().toString() != imported.id ||
                reopened->speakerCorrection().size() != imported.filters.size() ||
                reopened->speakerCorrection()[0].gain != imported.filters[0].gainDb)
                qFatal("Reopening lost imported speaker selection or correction");
        }
        if (QSettings().value("speakerModelId").toString() != imported.id) qFatal("Imported selection not persisted");
        speakerCombo_->setCurrentIndex(speakerCombo_->findData(oldId));
        if (equipmentProfile("speaker")) qFatal("Legacy selection retained hidden imported correction");
        int savedRow = -1;
        for(int row=0; row<speakerCombo_->count(); ++row)
            if (!speakerCombo_->itemData(row,Qt::UserRole+2).toByteArray().isEmpty() && speakerCombo_->itemData(row).toString()==imported.id) {savedRow=row;break;}
        if(savedRow<0) qFatal("Switching speakers removed saved custom profile");
        speakerCombo_->setCurrentIndex(savedRow); check();
        speakerCombo_->setCurrentIndex(speakerCombo_->findData(oldId));
        undoChange(); check();
        Profile none; none.kind = "speaker"; setEquipment(none);
        if (speakerCombo_->currentIndex() != 0 || !speakerCorrection().isEmpty()) qFatal("None did not clear speaker correction");
        undoChange(); check();
        imported.kind = "amplifier"; imported.id = "ui-imported-amplifier";
        setEquipment(imported);
        if (ampCombo_->currentData().toString() != imported.id) qFatal("Imported amplifier is not selected");
        Profile clear; setEquipment(clear);
        if (!speakerCorrection().isEmpty() || speakerCombo_->currentIndex() != 0 || ampCombo_->currentIndex() != 0)
            qFatal("Clear all left an active correction");
        imported.kind = "speaker"; imported.id = oldId; imported.model = "Edited copy";
        setEquipment(imported);
        if (!speakerCombo_->currentText().contains(imported.model)) qFatal("ID collision hid custom copy");
        setEquipment(clear);
        if (speakerCombo_->itemText(speakerCombo_->findData(oldId)) != oldName)
            qFatal("Custom copy renamed bundled speaker choice");
        saveLibrary(savedLibrary);
        for (const auto name : {"manageSpeakerProfiles", "manageAllEquipmentProfiles"}) {
            auto *entry = findChild<QPushButton *>(name);
            if (!entry) qFatal("Missing library management entry point");
            Profile created = imported; created.id = "ui-library-only"; created.model = "Library only";
            QTimer::singleShot(0, this, [&, created] {
                auto *manager = qobject_cast<QDialog *>(QApplication::activeModalWidget());
                if (!manager || manager->objectName() != "equipmentProfileManager") qFatal("Missing library modal");
                auto changed = savedLibrary; changed.append(created); saveLibrary(changed); manager->accept();
            });
            entry->click();
            if (speakerCombo_->findData(created.id) < 0 || speakerCombo_->currentIndex() != 0 || equipmentProfile("speaker"))
                qFatal("Closing manager failed to add saved choice without applying it");
            QTimer::singleShot(0, this, [&] {
                auto *manager = qobject_cast<QDialog *>(QApplication::activeModalWidget());
                if (!manager || manager->objectName() != "equipmentProfileManager") qFatal("Missing deletion modal");
                saveLibrary(savedLibrary); manager->accept();
            });
            entry->click();
            if (speakerCombo_->findData(created.id) >= 0) qFatal("Deleted inactive profile remained selectable");
        }
        for (auto *button : findChildren<QAbstractButton *>()) {
            if (button->text().isEmpty() && button->accessibleName().isEmpty()) continue;
            soundcurrent::ui::describeButton(button);
            if (button->toolTip().isEmpty() || button->accessibleDescription().isEmpty()) qFatal("Button has no hover/accessibility help: %s",qUtf8Printable(button->objectName()+" / "+button->text()));
        }
        QPushButton toggleHelp(SC_TR("Show advanced controls"));
        soundcurrent::ui::describeButton(&toggleHelp);
        toggleHelp.setText(SC_TR("Hide advanced controls"));
        soundcurrent::ui::describeButton(&toggleHelp);
        if (!toggleHelp.accessibleDescription().contains(SC_TR("Hide advanced controls"))) qFatal("Cached help retained stale toggle caption");
        QPushButton literalHelp(QStringLiteral("Literal <b>name</b>"));
        soundcurrent::ui::describeButton(&literalHelp);
        if (literalHelp.accessibleDescription() != literalHelp.text() || !literalHelp.toolTip().contains("&lt;b&gt;"))
            qFatal("Contextual help interpreted literal button text as markup");
    }

private:
    static QStringList completeSettingKeys() {
        QStringList keys={"outputGainDb","balancePercent","speakerModelId","amplifierModelId","equipment/speaker","equipment/amplifier","equipment/microphone","microphoneEnabled","micGain","audio/bufferMs","levelRefreshMs","showPeakMarkers","view/responseGraph","analysis/view","analysis/settings","i18n/language","i18n/formatLocale","updates/reminders","updates/previews"};
        for(int i=0;i<4;++i)keys<<QString("micBand%1").arg(i);
        return keys;
    }
    static QJsonObject encodeSetting(const QVariant &value) {
        if(value.typeId()==QMetaType::QByteArray)return {{"type","bytes"},{"value",QString::fromLatin1(value.toByteArray().toBase64())}};
        if(value.typeId()==QMetaType::Bool)return {{"type","bool"},{"value",value.toBool()}};
        if(value.canConvert<double>() && value.typeId()!=QMetaType::QString)return {{"type","number"},{"value",value.toDouble()}};
        return {{"type","string"},{"value",value.toString()}};
    }
    static std::optional<QVariant> decodeSetting(const QJsonValue &value) {
        if(!value.isObject())return {};
        const auto object=value.toObject();const auto type=object.value("type").toString();const auto stored=object.value("value");
        if(type=="bytes"&&stored.isString())return QByteArray::fromBase64(stored.toString().toLatin1());
        if(type=="bool"&&stored.isBool())return stored.toBool();
        if(type=="number"&&stored.isDouble())return stored.toDouble();
        if(type=="string"&&stored.isString())return stored.toString();
        return {};
    }
    QJsonObject completeSetupObject() {
        saveListeningState();QSettings settings;QJsonObject values;for(const auto &key:completeSettingKeys())if(settings.contains(key))values.insert(key,encodeSetting(settings.value(key)));
        const QJsonObject equalizer{{"schema",1},{"preset",presetCombo_->currentData().toString()},{"bands",serializeBands(bands_)}};
        return {{"schema",1},{"product","SoundCurrent Studio"},{"equalizer",equalizer},{"studio",studio_->session().json()},{"analysis",analysis_?analysis_->engine().settings.json():QJsonObject{}},{"settings",values}};
    }
    bool applyCompleteSetup(const QJsonObject &root,QString *error=nullptr) {
        // Opening a setup is one undoable step, so an unsaved EQ can be brought back.
        const auto history=undoStack_;const auto before=snapshot();
        try {
            if(root.value("schema").toInt()!=1||root.value("product").toString()!="SoundCurrent Studio")throw std::runtime_error(SC_TR("Setup cannot be read or exceeds 8 MiB").toStdString());
            const auto equalizer=root.value("equalizer").toObject();const auto parsedBands=parseBands(equalizer);if(!parsedBands)throw std::runtime_error(SC_TR("Setup cannot be read or exceeds 8 MiB").toStdString());
            const auto nextStudio=soundcurrent::studio::Session::parse(root.value("studio").toObject());const auto nextAnalysis=soundcurrent::analysis::Settings::parse(root.value("analysis").toObject());if(!nextAnalysis)throw std::runtime_error(SC_TR("Setup cannot be read or exceeds 8 MiB").toStdString());
            QSettings settings;for(const auto &key:completeSettingKeys())settings.remove(key);const auto stored=root.value("settings").toObject();for(const auto &key:completeSettingKeys())if(stored.contains(key)){const auto decoded=decodeSetting(stored.value(key));if(!decoded)throw std::runtime_error(SC_TR("Setup cannot be read or exceeds 8 MiB").toStdString());settings.setValue(key,*decoded);}settings.setValue("listening/state",QJsonDocument(equalizer).toJson(QJsonDocument::Compact));settings.sync();
            bands_=*parsedBands;selected_=0;{const QSignalBlocker block(countBox_);countBox_->setValue(int(bands_.size()));}rebuildPresetList(equalizer.value("preset").toString("Custom"));rebuildBandControls();syncBandControls();
            outputGain_->setValue(std::clamp(int(std::lround(settings.value("outputGainDb",0.).toDouble()*2)),-120,48));balance_->setValue(std::clamp(settings.value("balancePercent",0).toInt(),-100,100));
            ensureSpeakerChoice(settings.value("speakerModelId").toString());speakerCombo_->setCurrentIndex(std::max(0,speakerCombo_->findData(settings.value("speakerModelId").toString())));ampCombo_->setCurrentIndex(std::max(0,ampCombo_->findData(settings.value("amplifierModelId").toString())));
            micPower_->setChecked(settings.value("microphoneEnabled",false).toBool());micGain_->setValue(std::clamp(settings.value("micGain",0).toInt(),-24,24));for(int i=0;i<4;++i)micSliders_[i]->setValue(std::clamp(settings.value(QString("micBand%1").arg(i),0).toInt(),-24,24));
            levelRefresh_->setValue(std::clamp(settings.value("levelRefreshMs",16).toInt(),1,100));peakMarkers_->setChecked(settings.value("showPeakMarkers",false).toBool());if(auto *show=findChild<QCheckBox *>("showResponseGraph"))show->setChecked(settings.value("view/responseGraph",true).toBool());
            if(!analysis_->applySettings(*nextAnalysis)||!studio_->loadSession(nextStudio,true))throw std::runtime_error(SC_TR("Setup cannot be read or exceeds 8 MiB").toStdString());
            applyChanges();refreshEquipmentStatus();status_->setText(SC_TR("Studio setup loaded for offline review. Uncheck offline editing to use it live."));currentSnapshot_=snapshot();undoStack_=history;undoStack_.append(before);if(undoStack_.size()>50)undoStack_.removeFirst();redoStack_.clear();lastChangeSource_=nullptr;changeClock_.invalidate();updateUndoButtons();return true;
        } catch(const std::exception &exception){if(error)*error=soundcurrent::i18n::audioErrorText(QString::fromUtf8(exception.what()));return false;}
    }
    void saveCompleteSetup(bool choosePath) {
        QString path=completeSetupPath_;if(choosePath||path.isEmpty())path=soundcurrent::i18n::FileDialogs::getSaveFileName(this,SC_TR("Save All"),path,SC_TR("SoundCurrent complete setup (*.scall)"));if(path.isEmpty())return;if(!path.endsWith(".scall",Qt::CaseInsensitive))path+=".scall";
        QSaveFile file(path);if(!file.open(QIODevice::WriteOnly)){QMessageBox::warning(this,SC_TR("Save All"),SC_TR("Cannot save setup"));return;}file.setPermissions(QFileDevice::ReadOwner|QFileDevice::WriteOwner);file.write(QJsonDocument(completeSetupObject()).toJson());if(!file.commit()){QMessageBox::warning(this,SC_TR("Save All"),SC_TR("Cannot finish saving setup."));return;}completeSetupPath_=path;status_->setText(SC_TR("Studio setup saved."));
    }
    void openCompleteSetup() {
        const auto path=soundcurrent::i18n::FileDialogs::getOpenFileName(this,SC_TR("Open all"),completeSetupPath_,SC_TR("SoundCurrent complete setup (*.scall)"));if(path.isEmpty())return;QFile file(path);if(!file.open(QIODevice::ReadOnly)||file.size()>8*1024*1024){QMessageBox::warning(this,SC_TR("Open all"),SC_TR("Setup cannot be read or exceeds 8 MiB"));return;}QJsonParseError parse;const auto document=QJsonDocument::fromJson(file.readAll(),&parse);QString error;if(parse.error!=QJsonParseError::NoError||!document.isObject()||!applyCompleteSetup(document.object(),&error)){QMessageBox::warning(this,SC_TR("Open all"),error.isEmpty()?SC_TR("Setup cannot be read or exceeds 8 MiB"):error);return;}completeSetupPath_=path;
    }
    void contextualUndo(){if(tabs_->currentIndex()==1)studio_->undo();else if(tabs_->currentIndex()==0)undoChange();updateContextualUndo();}
    void contextualRedo(){if(tabs_->currentIndex()==1)studio_->redo();else if(tabs_->currentIndex()==0)redoChange();updateContextualUndo();}
    void updateContextualUndo(){
        if(undoActionButton_)soundcurrent::setHistoryButtonEnabled(undoActionButton_,tabs_&&((tabs_->currentIndex()==0&&!equalizerLocked()&&!undoStack_.isEmpty())||(tabs_->currentIndex()==1&&studio_&&studio_->canUndo())));
        if(redoActionButton_)soundcurrent::setHistoryButtonEnabled(redoActionButton_,tabs_&&((tabs_->currentIndex()==0&&!equalizerLocked()&&!redoStack_.isEmpty())||(tabs_->currentIndex()==1&&studio_&&studio_->canRedo())));
    }
    void resetApplication() {
        QMessageBox box(QMessageBox::Warning,SC_TR("Reset all"),SC_TR("Reset all application settings and quit? Custom equipment profiles and files you saved will be kept. This cannot be undone."),QMessageBox::Cancel,this);auto *reset=box.addButton(SC_TR("Reset all"),QMessageBox::DestructiveRole);box.setDefaultButton(QMessageBox::Cancel);box.exec();if(box.clickedButton()!=reset)return;
        soundcurrent::StartupRegistration(QCoreApplication::applicationFilePath()).setEnabled(false);QSettings settings;settings.clear();settings.sync();QMessageBox::information(this,SC_TR("Reset all"),SC_TR("Settings were reset."));qApp->quit();
    }
    QWidget *activeSetupParent() {
        auto *modal=QApplication::activeModalWidget();
        return modal && (modal==this || isAncestorOf(modal))?modal:this;
    }
    struct EqSnapshot {
        Bands bands;
        QString preset;
        QString speaker, amplifier;
        int selected = 0;
        int gain = 0;
        int balance = 0;
        std::array<QByteArray,3> equipment;
    };

    EqSnapshot snapshot() const {
        return {bands_, presetCombo_->currentData().toString(), speakerCombo_->currentData().toString(), ampCombo_->currentData().toString(), selected_, outputGain_->value(), balance_->value(), {QSettings().value("equipment/speaker").toByteArray(), QSettings().value("equipment/amplifier").toByteArray(), QSettings().value("equipment/microphone").toByteArray()}};
    }

    void recordChange(QObject *source) {
        if (!snapshotReady_ || restoring_) return;
        if (qobject_cast<QComboBox *>(source) || source != lastChangeSource_ || !changeClock_.isValid() || changeClock_.elapsed() > 450) {
            undoStack_.append(currentSnapshot_);
            if (undoStack_.size() > 50) undoStack_.removeFirst();
        }
        // A new edit replaces whatever was undone.
        redoStack_.clear();
        lastChangeSource_ = source;
        changeClock_.restart();
        updateUndoButtons();
    }

    // Lock EQ also holds the history, as the Studio page's lock does.
    bool equalizerLocked() const { return lockButton_ && lockButton_->isChecked(); }

    void updateUndoButtons() {
        soundcurrent::setHistoryButtonEnabled(undoButton_, !equalizerLocked() && !undoStack_.isEmpty());
        soundcurrent::setHistoryButtonEnabled(redoButton_, !equalizerLocked() && !redoStack_.isEmpty());
        updateContextualUndo();
    }

    void commitChange() {
        if (snapshotReady_ && !restoring_) currentSnapshot_ = snapshot();
    }

    void undoChange() {
        if (equalizerLocked() || undoStack_.isEmpty()) return;
        redoStack_.append(snapshot());
        restoreSnapshot(undoStack_.takeLast());
    }

    void redoChange() {
        if (equalizerLocked() || redoStack_.isEmpty()) return;
        undoStack_.append(snapshot());
        if (undoStack_.size() > 50) undoStack_.removeFirst();
        restoreSnapshot(redoStack_.takeLast());
    }

    void restoreSnapshot(const EqSnapshot &previous) {
        restoring_ = true;
        {
            const QSignalBlocker presetBlock(presetCombo_);
            const QSignalBlocker speakerBlock(speakerCombo_);
            const QSignalBlocker amplifierBlock(ampCombo_);
            const QSignalBlocker countBlock(countBox_);
            const QSignalBlocker gainBlock(outputGain_);
            const QSignalBlocker balanceBlock(balance_);
            bands_ = previous.bands;
            selected_ = std::clamp(previous.selected, 0, int(bands_.size()) - 1);
            countBox_->setValue(int(bands_.size()));
            presetCombo_->setCurrentIndex(presetCombo_->findData(previous.preset));
            ensureSpeakerChoice(previous.speaker);
            speakerCombo_->setCurrentIndex(std::max(0, speakerCombo_->findData(previous.speaker)));
            QSettings().setValue("speakerModelId", previous.speaker);
            ampCombo_->setCurrentIndex(std::max(0, ampCombo_->findData(previous.amplifier)));
            QSettings().setValue("amplifierModelId", previous.amplifier);
            const QStringList kinds={"speaker","amplifier","microphone"};
            for(int i=0;i<3;++i) { if(previous.equipment[i].isEmpty())QSettings().remove("equipment/"+kinds[i]);else QSettings().setValue("equipment/"+kinds[i],previous.equipment[i]); }
            refreshEquipmentStatus();
            outputGain_->setValue(previous.gain);
            balance_->setValue(previous.balance);
            rebuildBandControls();
            syncBandControls();
        }
        outputGainValue_->setText(QString(SC_TR("%1%2 dB")).arg(outputGainDb() > 0 ? "+" : "")
                                      .arg(QLocale().toString(outputGainDb(), 'f', 1)));
        balanceValue_->setText(soundcurrent::i18n::balancePositionText(balance_->value()));
        QSettings().setValue("outputGainDb", outputGainDb());
        QSettings().setValue("balancePercent", balance_->value());
        applyChanges();
        try { microphone_.update(micAdjustments(), micGain_->value() / 2.0); } catch (const std::exception &e) { showError(e.what()); }
        restoring_ = false;
        currentSnapshot_ = snapshot();
        lastChangeSource_ = nullptr;
        changeClock_.invalidate();
        updateUndoButtons();
    }

    void updateControlsLock() {
        studio_->setLocked(lockButton_->isChecked());
        const bool editable = !lockButton_->isChecked();
        if (auto *buffering = findChild<QWidget *>("audioBufferingPanel")) buffering->setEnabled(editable && !calibrating_);
        lockButton_->setText(editable ? SC_TR("Lock EQ") : SC_TR("Unlock EQ"));
        outputGain_->setEnabled(editable);
        balance_->setEnabled(editable);
        speakerBrand_->setEnabled(editable);speakerType_->setEnabled(editable);
        presetCombo_->setEnabled(editable);
        speakerCombo_->setEnabled(editable);
        ampCombo_->setEnabled(editable);
        ampImport_->setEnabled(editable);
        savePresetButton_->setEnabled(editable);
        resetButton_->setEnabled(editable);
        countBox_->setEnabled(editable);
        frequencyBox_->setEnabled(editable);
        gainBox_->setEnabled(editable);
        qBox_->setEnabled(editable);
        curve_->setLocked(!editable);
        if (!calibrating_) calibrationStart_->setEnabled(editable && soundcurrent::microphone::allowed());
        for (auto *slider : sliders_) slider->setEnabled(editable);
        updateUndoButtons();
    }

    void fitToDisplay() {
        fitBandControls();
        auto *display = screen() ? screen() : QGuiApplication::primaryScreen();
        if (!display) return;
        const auto area = display->availableGeometry().adjusted(12, 12, -12, -12);
        if (!area.isValid()) return;
        const auto frame = frameGeometry().size() - geometry().size();
        const auto clientWidth = std::max(1, area.width() - std::max(0, frame.width()));
        const auto clientHeight = std::max(1, area.height() - std::max(0, frame.height()));
        setMinimumSize(std::min(480, clientWidth), std::min(320, clientHeight));
        resize(std::min(width(), clientWidth), std::min(height(), clientHeight));
        // The footer takes its full content height, but never more than half the display or the
        // room left once the command strip and a usable page area are reserved. In a small window
        // (tall translated text, 640x480) it then scrolls inside itself instead of running off the
        // bottom of the window.
        if(auto *footer=findChild<QScrollArea*>("persistentPlaybackScroll")){
            auto *body=footer->widget();auto *layout=body->layout();layout->activate();
            const int hint=layout->totalHeightForWidth(footer->viewport()->width());
            const int needed=std::max({1,hint,body->minimumSizeHint().height(),body->sizeHint().height()});
            const int header=appActionLayout_&&appActionLayout_->parentWidget()?appActionLayout_->parentWidget()->sizeHint().height():0;
            const int page=tabs_?tabs_->minimumSizeHint().height():150;
            const int room=std::max(100,height()-header-page);
            footer->setFixedHeight(std::min({std::max(100,area.height()/2),needed+4,room}));
        }
        if (!area.contains(frameGeometry())) {
            const auto maxX = std::max(area.left(), area.right() - frameGeometry().width() + 1);
            const auto maxY = std::max(area.top(), area.bottom() - frameGeometry().height() + 1);
            const auto x = std::clamp(frameGeometry().x(), area.left(), maxX);
            const auto y = std::clamp(frameGeometry().y(), area.top(), maxY);
            move(x, y);
        }
    }

    double outputGainDb() const { return outputGain_->value() / 2.0; }

    MicTuning micAdjustments() const {
        MicTuning tuning{};
        for (int i = 0; i < 4; ++i) tuning[i] = micSliders_[i]->value() / 2.0;
        tuning.correction = equipmentBands("microphone");
        return tuning;
    }

    void startCalibration() {
        if (!soundcurrent::microphone::allowed()) { calibrationStatus_->setText(SC_TR("Microphone access is disabled.")); return; }
        if (calibrating_) return;
        QString output, input;
        bool found = false;
        try {
            output = audio_.active() ? (audio_.smart() ? audio_.target() : QString(kSink))
                                     : selectedDevice().name;
            input = inputCombo_->currentData().toString();
            if(input.isEmpty())input = microphone_.active() ? microphone_.target() : defaultSource();
            for (const auto &device : inputDevices()) if (device.name == input) found = true;
        } catch (const std::exception &error) {
            calibrationStatus_->setText(SC_TR("Cannot start measurement: %1").arg(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what()))));
            return;
        }
        if (output.isEmpty() || !found) {
            calibrationStatus_->setText(SC_TR("Connect an output and a microphone before measuring."));
            return;
        }
        calibrationInput_=input;
        calibrating_ = true;
        updateControlsLock();
        calibrationCancelled_ = false;
        calibrationOutput_.clear();
        calibrationMessages_.reset();
        calibrationStart_->setEnabled(false);
        calibrationStop_->setEnabled(true);
        calibrationLevel_->setEnabled(false);
        calibrationMode_->setEnabled(false);
        inputCombo_->setEnabled(false);
        outputCombo_->setEnabled(false);
        if (loopbackCombo_) loopbackCombo_->setEnabled(false);
        if (outputAsSource_) outputAsSource_->setEnabled(false);
        micPower_->setEnabled(false);
        microphone_.stop();
        calibrationStatus_->setText(SC_TR("Playing quiet test audio. Stop if it is uncomfortable."));
        auto workerEnvironment=QProcessEnvironment::systemEnvironment();
        workerEnvironment.insert("SOUNDCURRENT_WORKER_LANGUAGE",QCoreApplication::instance()->property("soundcurrentInterfaceLanguage").toString());
        workerEnvironment.insert("SOUNDCURRENT_WORKER_FORMAT_LOCALE",QLocale().name());
        calibration_.setProcessEnvironment(workerEnvironment);
        calibration_.setProgram(QCoreApplication::applicationFilePath());
        calibration_.setArguments({"--calibration-worker", output, input,
                                   QString::number(calibrationLevel_->value()),
                                   calibrationMode_->currentData().toString()});
        calibration_.start();
        if (!calibration_.waitForStarted(2000)) {
            calibrating_ = false;
            updateControlsLock();
            calibrationStart_->setEnabled(!lockButton_->isChecked());
            calibrationStop_->setEnabled(false);
            calibrationLevel_->setEnabled(true);
            calibrationMode_->setEnabled(true);
            inputCombo_->setEnabled(true);
            outputCombo_->setEnabled(true);
            if (loopbackCombo_) loopbackCombo_->setEnabled(true);
            if (outputAsSource_) outputAsSource_->setEnabled(true);
            micPower_->setEnabled(true);
            refreshInputs();
            calibrationStatus_->setText(SC_TR("Could not start the measurement."));
        }
    }

    void readCalibrationMessages(bool final=false) {
        const auto message=calibrationMessages_.append(calibration_.readAllStandardError(),final);
        if(!message.isEmpty())calibrationStatus_->setText(message);
    }

    void finishCalibration(int code, QProcess::ExitStatus exitStatus) {
        if (!calibrating_) return;
        readCalibrationMessages(true);
        calibrationOutput_.append(calibration_.readAllStandardOutput());
        const bool cancelled = calibrationCancelled_;
        calibrating_ = false;
        updateControlsLock();
        calibrationStart_->setEnabled(!lockButton_->isChecked());
        calibrationStop_->setEnabled(false);
        calibrationLevel_->setEnabled(true);
        calibrationMode_->setEnabled(true);
        inputCombo_->setEnabled(true);
        outputCombo_->setEnabled(true);
        if (loopbackCombo_) loopbackCombo_->setEnabled(true);
        if (outputAsSource_) outputAsSource_->setEnabled(true);
        micPower_->setEnabled(true);
        refreshInputs();
        if (cancelled) { calibrationStatus_->setText(SC_TR("Measurement stopped.")); return; }
        if (exitStatus != QProcess::NormalExit || code != 0) {
            calibrationStatus_->setText(calibrationMessages_.failure().isEmpty()?
                SC_TR("Measurement failed. Try a higher test level or move the mic closer."):calibrationMessages_.failure());
            return;
        }
        const auto result = QJsonDocument::fromJson(calibrationOutput_).object();
        const auto suggestion = calibrationSuggestion(result, bands_);
        if (!suggestion) { calibrationStatus_->setText(SC_TR("Measurement data was incomplete.")); return; }
        QMessageBox preview(activeSetupParent());
        preview.setWindowTitle(SC_TR("Speaker and room measurement"));
        preview.setIcon(QMessageBox::Information);
        preview.setText(SC_TR("Suggested changes to the playback EQ"));
        preview.setInformativeText(SC_TR("Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.\n\n%1").arg(suggestion->preview));
        auto *saveMeasured = preview.addButton(SC_TR("Save system response profile"), QMessageBox::ActionRole);
        auto *apply = preview.addButton(SC_TR("Apply suggested EQ"), QMessageBox::AcceptRole);
        preview.addButton(SC_TR("Keep current EQ"), QMessageBox::RejectRole);
        preview.exec();
        if (preview.clickedButton() == saveMeasured) {
            auto p = measuredSystemProfile(inputCombo_->currentText(), outputCombo_->currentText());
            const auto levels = result.value("levels").toArray(); QVector<double> db;
            for (const auto &v : levels) if (v.isDouble() && v.toDouble() > 0) db.append(20 * std::log10(v.toDouble()));
            std::sort(db.begin(),db.end()); const double reference = db[db.size()/2];
            for (int i=0;i<levels.size();++i) if (levels[i].isDouble() && levels[i].toDouble()>0) p.response.append({double(kCalibrationFrequencies[i]),20*std::log10(levels[i].toDouble())-reference});
            try { p.filters = soundcurrent::equipment::fitResponse(p.response); soundcurrent::equipment::saveNewProfile(activeSetupParent(),p,[this](const auto &draft) { return previewEquipment(draft); }); calibrationStatus_->setText(SC_TR("System response profile editor opened. Saved profiles are available in the equipment library.")); }
            catch (const std::exception &e) { showError(e.what()); }
            return;
        }
        if (preview.clickedButton() == apply && suggestion->changed > 0) {
            recordChange(calibrationStart_);
            bands_ = suggestion->bands;
            markCustom();
            syncBandControls();
            applyChanges();
            commitChange();
            calibrationStatus_->setText(SC_TR("Suggested EQ applied. Use Save preset to keep it."));
        } else calibrationStatus_->setText(SC_TR("Current EQ kept."));
    }

    void updateMicrophoneUi() {
        if(!disableMicrophone_)return;
        const QSignalBlocker blocker(disableMicrophone_);
        disableMicrophone_->setChecked(!microphoneAccess_.allowed());
        disableMicrophone_->setEnabled(microphoneAccess_.connected());
        const bool enabled=microphoneAccess_.allowed() && !calibrating_;
        inputCombo_->setEnabled(enabled);micPower_->setEnabled(enabled);
        for(auto *slider:micSliders_)slider->setEnabled(enabled);
        micGain_->setEnabled(enabled);
        if(auto *reset=findChild<QPushButton*>("resetMicrophoneTone"))reset->setEnabled(enabled);
        calibrationMode_->setEnabled(enabled);calibrationLevel_->setEnabled(enabled);
#ifdef Q_OS_WIN
        if(micCableCombo_)micCableCombo_->setEnabled(enabled);
#endif
        calibrationStart_->setEnabled(enabled && !lockButton_->isChecked());
        if(!microphoneAccess_.allowed())micStatus_->setText(microphoneAccess_.connected()?SC_TR("Microphone access is disabled."):SC_TR("No microphone connected."));
        else if(!micPower_->isChecked())micStatus_->setText(SC_TR("Microphone EQ is off."));
    }
    void applyMicrophoneAccess() {
        soundcurrent::microphone::permit(captureStartsEnabled_ && microphoneAccess_.allowed());
        if(!microphoneAccess_.allowed()){
            microphone_.stop();
            if(analysisCapture_ && analysis_ && !analysis_->source().isEmpty())analysisCapture_->stop();
            if(calibrating_){calibrationCancelled_=true;calibration_.kill();calibration_.waitForFinished(2000);}
        }
        updateMicrophoneUi();
        if(analysis_)analysis_->refreshSources();
    }

    void refreshInputs() {
#ifdef Q_OS_WIN
        refreshMicCables();
#endif
        try {
            const auto latest = inputDevices();
            microphoneAccess_.observe(!latest.isEmpty());
            applyMicrophoneAccess();
            if(calibrating_){
                const bool present=std::any_of(latest.begin(),latest.end(),[this](const auto&device){return device.name==calibrationInput_;});
                if(!present){calibrationCancelled_=true;calibration_.kill();calibration_.waitForFinished(2000);}
                return;
            }
            const auto manual = inputCombo_->currentData().toString();
            const auto previousTarget = microphone_.target();
            QString disconnected;
            for (const auto &old : inputs_)
                if (std::none_of(latest.begin(), latest.end(), [&](const InputDevice &now) {
                        return now.name == old.name;
                    }) && (old.name == previousTarget || old.name == manual))
                    disconnected = old.description;
            QList<InputDevice> added;
            for (const auto &device : latest) if (!knownInputNames_.contains(device.name)) added.append(device);
            if (std::any_of(added.begin(), added.end(), [](const InputDevice &device) {
                    return device.name.contains(".usb-");
                })) micDisconnectNotice_.clear();
            const bool changed = latest.size() != inputs_.size() ||
                !std::equal(latest.begin(), latest.end(), inputs_.begin(), [](const InputDevice &a, const InputDevice &b) {
                    return a.name == b.name && a.description == b.description && a.channels == b.channels;
                });
            inputs_ = latest;
            knownInputNames_.clear();
            for (const auto &device : inputs_) knownInputNames_.append(device.name);
            if (changed) {
                inputCombo_->blockSignals(true);
                inputCombo_->clear();
                inputCombo_->addItem(inputs_.isEmpty() ? SC_TR("Plug in your microphone to select a microphone profile")
                                                     : SC_TR("Automatic (follow connected microphones)"), QString());
                for (const auto &device : inputs_)
                    inputCombo_->addItem(device.description + (device.channels == 1 ? SC_TR(" · mono") : SC_TR(" · stereo")), device.name);
                int index = inputCombo_->findData(manual);
                if(index<0 && !manual.isEmpty()){
                    inputCombo_->addItem(SC_TR("No microphone connected."),manual);
                    index=inputCombo_->count()-1;
                }
                inputCombo_->setCurrentIndex(index < 0 ? 0 : index);
                inputCombo_->blockSignals(false);
            }
            updateMicrophoneUi();
            if(!captureStartsEnabled_ || !microphoneAccess_.allowed())return;
            if (!disconnected.isEmpty()) micDisconnectNotice_ = SC_TR("%1 disconnected. ").arg(disconnected);
            if (!micPower_->isChecked()) {
                micStatus_->setText(micDisconnectNotice_ + SC_TR("Microphone EQ is off."));
                return;
            }
            if (inputs_.isEmpty()) {
                microphone_.stop();
                micStatus_->setText(micDisconnectNotice_.isEmpty() ? SC_TR("No microphone connected.")
                                                               : micDisconnectNotice_ + SC_TR("No microphone connected."));
                return;
            }
            InputDevice desired;
            if (!manual.isEmpty())
                for (const auto &device : inputs_) if (device.name == manual) desired = device;
            if(!manual.isEmpty() && desired.name.isEmpty()){
                microphone_.stop();micStatus_->setText(SC_TR("No microphone connected."));return;
            }
            if (desired.name.isEmpty() && !added.isEmpty())
                desired = *std::max_element(added.begin(), added.end(), [](const InputDevice &a, const InputDevice &b) {
                    return a.priority < b.priority;
                });
            if (desired.name.isEmpty()) {
                const auto current = defaultSource();
                for (const auto &device : inputs_) if (device.name == current) desired = device;
            }
            if (desired.name.isEmpty() && !microphone_.target().isEmpty())
                for (const auto &device : inputs_) if (device.name == microphone_.target()) desired = device;
            if (desired.name.isEmpty())
                desired = *std::max_element(inputs_.begin(), inputs_.end(), [](const InputDevice &a, const InputDevice &b) {
                    return a.priority < b.priority;
                });
            if (!microphone_.active() || microphone_.target() != desired.name) {
                microphone_.start(desired, micAdjustments(), micGain_->value() / 2.0);
            }
            const bool usbConnected = std::any_of(inputs_.begin(), inputs_.end(), [](const InputDevice &device) {
                return device.name.contains(".usb-");
            });
            micStatus_->setText(micDisconnectNotice_ + SC_TR("Natural mic EQ on · %1").arg(desired.description) +
                                (!usbConnected ? usbMicrophoneHint() : ""));
        } catch (const std::exception &error) { microphoneAccess_.observe(false);applyMicrophoneAccess();micStatus_->setText(SC_TR("Microphone error: %1").arg(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what())))); }
    }

    void showPlaybackStatus(const Device &device) {
        status_->setText(SC_TR("On · Playing through %1").arg(device.description));
#ifdef Q_OS_WIN
        const auto picked = fallbackLoopbackSourceName();
        if (!picked.isEmpty()) status_->setText(status_->text() + ' ' + SC_TR("No playback source was chosen, so %1 is being used. You can change it under Playback source.").arg(picked));
#endif
    }

    void setupTray() {
        if (!QSystemTrayIcon::isSystemTrayAvailable()) return;
        tray_ = new QSystemTrayIcon(applicationLogo(), this);
        tray_->setToolTip("SoundCurrent Studio");
        auto *menu = new QMenu(this);
        menu->addAction(SC_TR("Open"), this, [this] { reopen(); });
        trayToggle_ = menu->addAction(power_->isChecked() ? SC_TR("Turn equalizer off") : SC_TR("Turn equalizer on"), this, [this] { power_->setChecked(!power_->isChecked()); });
        connect(power_, &QCheckBox::toggled, this, [this](bool on) {
            trayToggle_->setText(on ? SC_TR("Turn equalizer off") : SC_TR("Turn equalizer on"));
            tray_->setToolTip(QStringLiteral("SoundCurrent Studio · ") + (on ? SC_TR("Equalizer on") : SC_TR("Equalizer off")));
        });
        menu->addSeparator();
        menu->addAction(QStringLiteral("\u2764\uFE0F ") + SC_TR("Donate"), this, [] { openDonationPage(); });
        menu->addAction(SC_TR("Quit SoundCurrent Studio"), qApp, [] { qApp->quit(); });
        tray_->setContextMenu(menu);
        connect(tray_, &QSystemTrayIcon::activated, this, [this](QSystemTrayIcon::ActivationReason reason) {
            if (reason == QSystemTrayIcon::Trigger || reason == QSystemTrayIcon::DoubleClick) reopen();
        });
        tray_->show();
        qApp->setQuitOnLastWindowClosed(false);
    }

    static QString frequencyLabel(double frequency) {
        return frequency >= 1000 ? QLocale().toString(frequency / 1000.0, 'g', 3) + "k"
                                 : QLocale().toString(frequency, 'g', 4);
    }

    void rebuildBandControls() {
        if (auto *old = bandScroll_->takeWidget()) old->deleteLater();
        sliders_.clear();
        gainLabels_.clear();
        frequencyButtons_.clear();
        levelBars_.clear();
        auto *container = new QWidget;
        container->setLayoutDirection(Qt::LeftToRight);
        auto *row = new QHBoxLayout(container);
        row->setContentsMargins(8, 4, 8, 8);
        row->setSpacing(4);
        row->setSizeConstraint(QLayout::SetNoConstraint);
        for (qsizetype i = 0; i < bands_.size(); ++i) {
            auto *column = new QVBoxLayout;
            auto *value = new QLabel;
            value->setAlignment(Qt::AlignCenter);
            value->setObjectName("value");
            gainLabels_.append(value);
            column->addWidget(value);
            auto *slider = new QSlider(Qt::Vertical);
            slider->setRange(-12 * kBandSliderSteps, 12 * kBandSliderSteps);
            slider->setSingleStep(1);
            slider->setPageStep(kBandSliderSteps);
            slider->setMinimumHeight(100);
            slider->setAccessibleName(QString(SC_TR("Band %1 gain")).arg(QLocale().toString(i + 1)));
            slider->installEventFilter(this);
            sliders_.append(slider);
            auto *sliderRow = new QHBoxLayout;
            sliderRow->setSpacing(3);
            sliderRow->addWidget(slider, 1, Qt::AlignHCenter);
            auto *level = new BandLevelMeter;
            level->setPeakMarkersEnabled(peakMarkers_->isChecked());
            level->setAccessibleName(QString(SC_TR("Estimated output level near band %1")).arg(QLocale().toString(i + 1)));
            level->setToolTip(SC_TR("Estimated post-EQ level near this frequency"));
            levelBars_.append(level);
            sliderRow->addWidget(level);
            column->addLayout(sliderRow, 1);
            auto *frequency = new QPushButton;
            frequency->setMinimumWidth(0);
            frequency->setSizePolicy(QSizePolicy::Ignored, QSizePolicy::Fixed);
            frequency->setStyleSheet(QStringLiteral("padding-left:2px;padding-right:2px;"));
            frequency->setToolTip(SC_TR("Select this band to edit frequency, gain, and Q"));
            frequency->setAccessibleName(QString(SC_TR("Select band %1")).arg(QLocale().toString(i + 1)));
            frequencyButtons_.append(frequency);
            column->addWidget(frequency);
            row->addLayout(column);
            connect(slider, &QSlider::valueChanged, this, [this, i](int value) {
                if (changing_) return;
                recordChange(sliders_[i]);
                bands_[i].gain = double(value) / kBandSliderSteps;
                selectBand(int(i));
                markCustom();
                applyChanges();
                commitChange();
            });
            connect(frequency, &QPushButton::clicked, this, [this, i] { selectBand(int(i)); });
        }
        container->setMinimumHeight(kMinBandStrip);
        bandScroll_->setWidget(container);
        fitBandControls();
        lastChangeSource_ = nullptr;
        if (lockButton_->isChecked()) updateControlsLock();
    }

    void reservePeakStatusSpace() {
        auto normalFont = peakStatus_->font();
        normalFont.setBold(false);
        const int height = 2 * QFontMetrics(normalFont).lineSpacing() + 4;
        if (peakStatus_->minimumHeight() != height || peakStatus_->maximumHeight() != height)
            peakStatus_->setFixedHeight(height);
    }

    void showLevels(const QVector<double> &levels, double peak) {
        const auto count = std::min(levels.size(), levelBars_.size());
        for (qsizetype i = 0; i < count; ++i) {
            const double db = 20.0 * std::log10(std::max(levels[i], 0.000001));
            if (power_->isChecked()) levelBars_[i]->setLevel(db);
            else levelBars_[i]->reset();
            levelBars_[i]->setToolTip(soundcurrent::i18n::estimatedBandLevelText(frequencyLabel(bands_[i].frequency),db));
        }
        if (!power_->isChecked()) {
            peakReadout_.reset();
            overallLevel_->reset();
            peakStatus_->setText(SC_TR("Estimated peak: EQ off"));
            setPeakTone("muted");
        } else {
            const double db = 20.0 * std::log10(std::max(peak, 0.000001));
            overallLevel_->setLevel(db);
            overallLevel_->setToolTip(soundcurrent::i18n::numberWithUnit(
                SC_TR("Estimated overall output peak: %1 dBFS"),
                QLocale().toString(db, 'f', 1), QStringLiteral("dBFS")));
            const auto now = peakClock_.elapsed();
            if (!peakReadout_.update(peak, now)) return;
            const double readableDb = peakReadout_.db();
            const bool clipping = peakReadout_.clipping(now);
            if (readableDb <= -119) {
                peakStatus_->setText(SC_TR("Estimated peak: waiting for audio"));
                setPeakTone("muted");
                peakStatus_->setToolTip(peakStatus_->text());
                return;
            }
            peakStatus_->setText(clipping
                                     ? soundcurrent::i18n::numberWithUnit(SC_TR("Clipping risk · estimated peak %1 dBFS"),
                                           QLocale().toString(readableDb, 'f', 1), QStringLiteral("dBFS"))
                                     : soundcurrent::i18n::numberWithUnit(SC_TR("Estimated peak %1 dBFS"),
                                           QLocale().toString(readableDb, 'f', 1), QStringLiteral("dBFS")));
            setPeakTone(clipping ? "danger" : readableDb >= -6.0 ? "warning" : "ok");
        }
        peakStatus_->setToolTip(peakStatus_->text());
    }

    void showSettings() {
        if (!settingsDialog_->isVisible()) {
            const auto area = (screen() ? screen() : QGuiApplication::primaryScreen())->availableGeometry();
            settingsDialog_->resize(std::min(820, area.width() - 30), std::min(760, area.height() - 40));
        }
        settingsDialog_->show();
        settingsDialog_->raise();
        settingsDialog_->activateWindow();
    }

    void setPeakTone(const char *tone) {
        if (peakStatus_->property("tone").toString() == QLatin1String(tone)) return;
        peakStatus_->setProperty("tone", QString::fromLatin1(tone));
        ::soundcurrent::theme::repolish(peakStatus_);
    }

    void scheduleProcessingPlacement() {
        if (processingPlacementPending_) return;
        processingPlacementPending_ = true;
        QTimer::singleShot(0, this, [this] { processingPlacementPending_ = false; placeProcessingSwitches(); });
    }

    static int shownTabTextWidth(const QTabBar *bar, int index) {
        QString shown = bar->tabText(index);
        shown.replace(QStringLiteral("&&"), QString(QChar(0x1))).remove(QLatin1Char('&')).replace(QChar(0x1), QLatin1Char('&'));
        return bar->fontMetrics().horizontalAdvance(shown);
    }

    // Puts the processing switches in the tab bar's corner when every tab title fits there at full
    // width, else on their own line under the commands. A title found cut short in the corner sends
    // them back to their line until the window grows past that width.
    void placeProcessingSwitches() {
        if (!tabs_ || !processingHeader_ || !appActionLayout_) return;
        auto *bar = tabs_->tabBar();
        const bool inCorner = tabs_->cornerWidget(Qt::TopRightCorner) == processingHeader_;
        const int needed = bar->sizeHint().width() + processingHeader_->sizeHint().width() + 24;
        bool cutShort = false;
        if (inCorner)
            for (int i = 0; i < bar->count(); ++i)
                if (bar->tabRect(i).width() < shownTabTextWidth(bar, i) + 16) cutShort = true;
        bool wantCorner = inCorner ? (!cutShort && tabs_->width() >= needed) : (tabs_->width() >= needed + 16);
        if (cutShort) processingBlockedWidth_ = tabs_->width();
        if (!inCorner && processingBlockedWidth_ > 0 && tabs_->width() <= processingBlockedWidth_ + 16) wantCorner = false;
        if (wantCorner == inCorner) return;
        if (wantCorner) {
            appActionLayout_->removeWidget(processingHeader_);
            tabs_->setCornerWidget(processingHeader_, Qt::TopRightCorner);
        } else {
            tabs_->setCornerWidget(nullptr, Qt::TopRightCorner);
            appActionLayout_->addWidget(processingHeader_);
        }
        processingHeader_->show();
    }

    void scheduleBandFit() {
        if (bandFitPending_) return;
        bandFitPending_ = true;
        QTimer::singleShot(0, this, [this] { bandFitPending_ = false; fitBandControls(); });
    }

    void fitBandControls() {
        if(!bandScroll_ || !bandScroll_->widget())return;
        auto *body=bandScroll_->widget();body->layout()->invalidate();
        const int frame=2*bandScroll_->frameWidth();
        // Columns share the visible width equally; the strip scrolls only when a
        // column would be narrower than kMinBandColumn or than its own contents.
        int column=kMinBandColumn;
        if(auto *row=body->layout())for(int i=0;i<row->count();++i)column=std::max(column,row->itemAt(i)->minimumSize().width()+row->spacing());
        // Captions must fit too (fonts differ: Noto Sans on Linux is wider than Segoe UI).
        for(auto *caption:frequencyButtons_)column=std::max(column,caption->fontMetrics().horizontalAdvance(caption->text())+kBandCaptionPadding);
        const int visible=std::max(0,bandScroll_->width()-frame);
        const int width=std::max(int(bands_.size())*column,visible);
        // Taller windows give taller sliders, using only the page's spare height
        // (the response graph keeps its size for fine dragging), within limits. The strip's own height is measured
        // from what is shown now (bandStripHeight_), not from a freshly rebuilt body.
        int height=bandStripHeight_>0?bandStripHeight_:kMinBandStrip;
        if(scroll_ && scroll_->widget() && scroll_->viewport()->height()>0){
            auto *content=scroll_->widget();
            const int page=scroll_->viewport()->height();
            // Measure at the width the page has without its vertical scroll bar: the aim is a page
            // that fits, which hides the bar. Measuring at the current width made the strip flip
            // between two sizes as the bar came and went.
            const int fullWidth=std::max(1,scroll_->width()-2*scroll_->frameWidth());
            const int needed=content->layout() && content->layout()->hasHeightForWidth()
                ? content->layout()->totalHeightForWidth(fullWidth) : content->sizeHint().height();
            height=height+page-needed;  // only the spare height, so the page fits without scrolling
        }
        height=std::max(std::min(height,kMaxBandStrip),std::max(kMinBandStrip,body->minimumSizeHint().height()));
        // Ignore one- or two-pixel differences from rounding so the strip settles.
        if(bandStripHeight_>0 && std::abs(height-bandStripHeight_)<=2)height=bandStripHeight_;
        bandStripHeight_=height;
        if(body->width()!=width || body->height()!=height)body->setFixedSize(width,height);
        const int bar=width>visible?bandScroll_->horizontalScrollBar()->sizeHint().height():0;
        if(bandScroll_->height()!=height+bar+frame)bandScroll_->setFixedHeight(height+bar+frame);
        if(bandScale_)bandScale_->update();
    }

    void syncBandControls() {
        changing_ = true;
        for (qsizetype i = 0; i < bands_.size(); ++i) {
            const auto &band = bands_[i];
            sliders_[i]->setValue(int(std::lround(band.gain * kBandSliderSteps)));
            gainLabels_[i]->setText((band.gain > 0 ? "+" : "") + QLocale().toString(band.gain, 'g', 3));
            frequencyButtons_[i]->setText(frequencyLabel(band.frequency));
            if (frequencyButtons_[i]->property("selectedBand").toBool() != (i == selected_)) {
                frequencyButtons_[i]->setProperty("selectedBand", i == selected_);
                ::soundcurrent::theme::repolish(frequencyButtons_[i]);
            }
        }
        changing_ = false;
        const auto &band = bands_[selected_];
        const QSignalBlocker frequencyBlock(frequencyBox_);
        const QSignalBlocker gainBlock(gainBox_);
        const QSignalBlocker qBlock(qBox_);
        const auto minimum = selected_ > 0 ? std::ceil(bands_[selected_ - 1].frequency * 1.02) : 20.0;
        const auto maximum = selected_ + 1 < bands_.size() ? std::floor(bands_[selected_ + 1].frequency / 1.02) : 20000.0;
        frequencyBox_->setRange(minimum, maximum);
        frequencyBox_->setValue(band.frequency);
        gainBox_->setValue(band.gain);
        qBox_->setValue(band.q);
        headroom_->setText(soundcurrent::i18n::numberWithUnit(SC_TR("Auto headroom %1 dB"),
            QLocale().toString(headroom(processingBands()), 'f', 1), QStringLiteral("dB")));
        curve_->setBands(bands_, selected_);
        curve_->setCorrection(speakerCorrection());
        fitBandControls();
    }

    // A band picked on the graph may be outside the sideways band strip: bring it to the middle.
    void revealBand(int index) {
        if (index < 0 || index >= int(frequencyButtons_.size()) || !bandScroll_->widget()) return;
        const auto *button = frequencyButtons_[index];
        const int centre = button->mapTo(bandScroll_->widget(), button->rect().center()).x();
        auto *bar = bandScroll_->horizontalScrollBar();
        const int width = bandScroll_->viewport()->width(), half = button->width() / 2;
        if (centre - half >= bar->value() && centre + half <= bar->value() + width) return;
        bar->setValue(centre - width / 2);
    }

    static void openDonationPage() { QDesktopServices::openUrl(QUrl(QString::fromLatin1(kDonationUrl))); }
    // Borderless; the heart is added here so translators only translate the word.
    QPushButton *donateButton(const char *name) {
        auto *button = new QPushButton(QStringLiteral("\u2764\uFE0F ") + SC_TR("Donate"));
        button->setObjectName(name);
        button->setProperty("donate", true);
        button->setAutoDefault(false);
        connect(button, &QPushButton::clicked, this, [] { openDonationPage(); });
        return button;
    }

    void selectBand(int index) {
        if (index < 0 || index >= bands_.size()) return;
        selected_ = index;
        syncBandControls();
        commitChange();
    }

    // The graph is on the Equalizer page, so say why beside the pointer rather than in the Settings status line.
    void explainNoBand(const QString &reason) {
        curve_->explain(reason);
    }

    bool addBand(double frequency, double gain) {
        if (bands_.size() >= kMaxBands) {
            explainNoBand(SC_TR("The equalizer already has the most bands (%1).").arg(kMaxBands));
            return false;
        }
        frequency = std::clamp(std::round(frequency), 20.0, 20000.0);
        int index = 0;
        while (index < bands_.size() && bands_[index].frequency < frequency) ++index;
        // Keep the same spacing a drag keeps between neighbouring bands.
        if ((index > 0 && frequency < bands_[index - 1].frequency * 1.02) ||
            (index < bands_.size() && frequency > bands_[index].frequency / 1.02)) {
            explainNoBand(SC_TR("That spot is too close to an existing band. Drag that band instead."));
            return false;
        }
        changeClock_.invalidate(); // Each added band is its own Undo step.
        recordChange(curve_);
        bands_.insert(index, Band{frequency, std::clamp(gain, -12.0, 12.0),
                                  std::clamp(interpolate(bands_, frequency, true), 0.3, 10.0)});
        selected_ = index;
        {
            const QSignalBlocker blocker(countBox_);
            countBox_->setValue(int(bands_.size()));
        }
        rebuildBandControls();
        markCustom();
        syncBandControls();
        applyChanges();
        commitChange();
        lastChangeSource_ = nullptr; // A drag right after adding gets its own Undo step.
        changeClock_.invalidate();
        return true;
    }

    void markCustom() {
        changing_ = true;
        presetCombo_->setCurrentIndex(presetCombo_->findData("Custom"));
        changing_ = false;
    }

    static QString usbMicrophoneHint() {
#ifdef Q_OS_WIN
        return {};
#else
        return SC_TR(" · no USB microphone detected");
#endif
    }
    QLabel *equipmentStatus_ = nullptr;
    std::optional<soundcurrent::equipment::Profile> equipmentPreview_;
    bool previewEquipment(const std::optional<soundcurrent::equipment::Profile> &profile) {
        if (!profile && !equipmentPreview_)
            return true;
        const bool inert = qApp->arguments().contains("--ui-self-test");
        if (profile && (lockButton_->isChecked() || calibrating_)) {
            showError(SC_TR("Unlock controls and finish measurement before editing profiles."));
            return false;
        }
        if (profile && !inert && (profile->kind == "microphone" ? !microphone_.active() : !audio_.active())) {
            showError(SC_TR("Turn on the equalizer or microphone EQ before previewing."));
            return false;
        }
        const auto kind = profile ? profile->kind : equipmentPreview_ ? equipmentPreview_->kind : QString();
        equipmentPreview_ = profile;
        auto update = [&] {
            if (kind == "microphone")
                microphone_.update(micAdjustments(), micGain_->value() / 2.0);
            else {
                meter_.setProfile(bands_, outputGainDb(), balance_->value(), speakerCorrection());
                curve_->setCorrection(speakerCorrection());
                audio_.update(processingBands(), outputGainDb(), balance_->value());
            }
        };
        try {
            update();
            return true;
        } catch (const std::exception &error) {
            equipmentPreview_.reset();
            bool restored = true;
            try {
                update();
            } catch (...) {
                restored = false;
                // An unavailable device must not leave the temporary correction running.
                try {
                    if (kind == "microphone")
                        microphone_.stop();
                    else
                        audio_.stop();
                } catch (...) {
                }
            }
            if (profile)
                showError(QString::fromUtf8(error.what()));
            else if (!restored)
                qWarning("Could not restore profile preview: %s", error.what());
            return !profile && restored;
        }
    }
    bool removeEquipmentProfile(const soundcurrent::equipment::Profile &profile) {
        const auto active = equipmentProfile(profile.kind);
        if (!active || soundcurrent::equipment::serialize(*active) != soundcurrent::equipment::serialize(profile)) return false;
        soundcurrent::equipment::Profile none; none.kind = profile.kind;
        setEquipment(none); return true;
    }
    std::optional<soundcurrent::equipment::Profile> selectedEquipmentForLibrary(const QString &kind = {}) const {
        if (!kind.isEmpty()) return equipmentProfile(kind);
        for (const auto &route : {QString("speaker"), QString("microphone"), QString("amplifier")})
            if (const auto profile = equipmentProfile(route)) return profile;
        return {};
    }
    std::optional<soundcurrent::equipment::Profile> equipmentProfile(const QString &kind) const {
        if (equipmentPreview_ && equipmentPreview_->kind == kind) return equipmentPreview_;
        const auto bytes = QSettings().value("equipment/" + kind).toByteArray();
        if (bytes.isEmpty()) return {};
        try { return soundcurrent::equipment::parse(bytes); } catch (const std::exception &) { return {}; }
    }
    Bands equipmentBands(const QString &kind) const {
        Bands result;
        if (const auto p = equipmentProfile(kind)) for (const auto &b : p->filters) result.append({b.frequency,b.gainDb,b.q,b.type});
        return result;
    }
    // Imported corrections are the selected model, not a hidden layer beneath it.
    void syncEquipmentChoice(QComboBox *combo, const QString &kind, const QString &key) {
        if (!combo) return;
        const auto selected = combo->currentData().toString();
        const auto active = equipmentProfile(kind);
        const auto bytes = [](const soundcurrent::equipment::Profile &p) {
            return QJsonDocument(soundcurrent::equipment::serialize(p)).toJson(QJsonDocument::Compact);
        };
        const auto activeBytes = active ? bytes(*active) : QByteArray();
        const QSignalBlocker block(combo);
        for (int i = combo->count() - 1; i > 0; --i)
            if (combo->itemData(i, Qt::UserRole + 1).toBool()) combo->removeItem(i);
        int index = combo->findData(selected);
        bool activeListed = false;
        QVector<soundcurrent::equipment::Profile> choices;
        try { choices = soundcurrent::equipment::loadLibrary(); }
        catch (const std::exception &e) { qWarning("Saved equipment library unavailable: %s", e.what()); }
        const int savedCount = choices.size();
        int entry = -1;
        if (active) choices.append(*active); // Keep an applied copy if its library entry was removed.
        QList<QByteArray> seen;
        for (const auto &profile : choices) {
            ++entry;
            if (profile.kind != kind) continue;
            const auto serialized = bytes(profile);
            if (seen.contains(serialized)) continue;
            seen.append(serialized);
            const bool isActive = active && serialized == activeBytes;
            if (kind == "speaker" && speakerBrand_ && speakerType_) {
                if (!isActive && ((speakerBrand_->currentIndex() && speakerBrand_->currentText() != profile.brand) ||
                    (speakerType_->currentIndex() && speakerType_->currentData().toString() != profile.equipmentType))) continue;
            }
            combo->addItem(profile.brand + " / " + soundcurrent::equipment::profileLabel(profile) + ((entry < savedCount || profile.custom) ? SC_TR(" [custom]") : QString()), profile.id);
            const int row = combo->count() - 1;
            combo->setItemData(row, true, Qt::UserRole + 1);
            combo->setItemData(row, serialized, Qt::UserRole + 2);
            if (isActive && !activeListed) { index = row; activeListed = true; }
        }
        combo->setCurrentIndex(std::max(0, index));
        QSettings().setValue(key, combo->currentData());
    }
    void refreshEquipmentStatus() {
        syncEquipmentChoice(speakerCombo_, "speaker", "speakerModelId");
        syncEquipmentChoice(ampCombo_, "amplifier", "amplifierModelId");
        QStringList names;
        for (const auto &kind : {"speaker","amplifier","microphone"}) if (const auto p = equipmentProfile(kind)) names << (QString(kind) == "speaker" ? SC_TR("Speaker") : QString(kind) == "amplifier" ? SC_TR("Amplifier") : SC_TR("Microphone")) + ": " + p->brand + " / " + p->family + " / " + soundcurrent::equipment::profileLabel(*p);
        equipmentStatus_->setText(names.isEmpty() ? SC_TR("No imported equipment correction selected.") : names.join("\n"));
    }
    void setEquipment(const soundcurrent::equipment::Profile &profile) {
        if (lockButton_->isChecked() || calibrating_) return;
        // Each profile selection is a discrete, undoable action.
        recordChange(speakerCombo_);
        if (profile.id.isEmpty()) {
            for (const QString kind : {QString("speaker"), QString("amplifier"), QString("microphone")}) {
                if (!profile.kind.isEmpty() && profile.kind != kind) continue;
                QSettings().remove("equipment/" + kind);
                if (kind == "speaker") { const QSignalBlocker b(speakerCombo_); speakerCombo_->setCurrentIndex(0); QSettings().remove("speakerModelId"); }
                if (kind == "amplifier") { const QSignalBlocker b(ampCombo_); ampCombo_->setCurrentIndex(0); QSettings().remove("amplifierModelId"); }
            }
        } else {
            QSettings().setValue("equipment/" + profile.kind, QJsonDocument(soundcurrent::equipment::serialize(profile)).toJson(QJsonDocument::Compact));
        }
        if (!profile.id.isEmpty() && profile.kind == "speaker") {
            const QSignalBlocker brandBlock(speakerBrand_), typeBlock(speakerType_);
            speakerBrand_->setCurrentIndex(0); speakerType_->setCurrentIndex(0);
            filterSpeakers();
        }
        refreshEquipmentStatus(); syncBandControls(); applyChanges(); commitChange();
        try { microphone_.update(micAdjustments(), micGain_->value() / 2.0); } catch (const std::exception &e) { showError(e.what()); }
    }
    Bands speakerCorrection() const {
        const auto id = speakerCombo_->currentData().toString();
        Bands correction;
        for (const auto &p : speakerProfiles()) if (p.id == id) correction = p.filters;
        if (equipmentProfile("speaker")) correction = equipmentBands("speaker");
        const auto amplifier = ampCombo_->currentData().toString();
        if (equipmentProfile("amplifier")) correction.append(equipmentBands("amplifier"));
        else for (const auto &p : amplifierProfiles_) if (p.id == amplifier) correction.append(p.filters);
        return correction;
    }
    Bands processingBands() const {
        auto result = bands_;
        result.resize(kMaxBands);
        result.append(speakerCorrection());
        return result;
    }
    void loadAmplifierProfiles() {
        QFile file(amplifierProfilesPath());
        if (!file.open(QIODevice::ReadOnly) || file.size() > 2 * 1024 * 1024) return;
        const auto profiles = QJsonDocument::fromJson(file.readAll()).array();
        for (const auto &value : profiles) {
            if (amplifierProfiles_.size() >= 32) break;
            const auto parsed = parseAmplifierProfile(value.toObject());
            if (parsed) amplifierProfiles_.append(*parsed);
        }
    }
    void importAmplifierProfile() {
        const auto path = soundcurrent::i18n::FileDialogs::getOpenFileName(activeSetupParent(), SC_TR("Import measured amplifier correction"), {}, SC_TR("Correction profile (*.json)"));
        if (path.isEmpty()) return;
        QFile file(path);
        if (!file.open(QIODevice::ReadOnly) || file.size() > 65536) { showError(SC_TR("Profile must be readable and smaller than 64 KiB.")); return; }
        const auto profile = parseAmplifierProfile(QJsonDocument::fromJson(file.readAll()).object());
        if (!profile) { showError(SC_TR("Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.")); return; }
        QMessageBox preview(QMessageBox::Question, SC_TR("Apply amplifier correction?"),
                            soundcurrent::i18n::amplifierPreviewText(profile->name, profile->conditions, profile->source),
                            QMessageBox::Apply | QMessageBox::Cancel, this);
        preview.setTextFormat(Qt::PlainText);
        if (preview.exec() != QMessageBox::Apply) return;
        int index = ampCombo_->findData(profile->id);
        if (index < 0) {
            if (amplifierProfiles_.size() >= 32) { showError(SC_TR("Maximum of 32 amplifier profiles reached.")); return; }
            auto proposed = amplifierProfiles_; proposed.append(*profile);
            QJsonArray array; for (const auto &p : proposed) array.append(p.json);
            const auto destination = amplifierProfilesPath();
            if (!QDir().mkpath(QFileInfo(destination).absolutePath())) { showError(SC_TR("Cannot create amplifier profile folder.")); return; }
            QSaveFile save(destination);
            if (!save.open(QIODevice::WriteOnly)) { showError(SC_TR("Cannot save amplifier profile.")); return; }
            save.setPermissions(QFileDevice::ReadOwner | QFileDevice::WriteOwner);
            save.write(QJsonDocument(array).toJson());
            if (!save.commit()) { showError(SC_TR("Cannot finish saving amplifier profile.")); return; }
            amplifierProfiles_ = proposed;
            ampCombo_->addItem(profile->name, profile->id);
            index = ampCombo_->count() - 1;
        }
        ampCombo_->setCurrentIndex(index);
    }
    void showAmplifierDetails() {
        if (const auto profile = equipmentProfile("amplifier")) {
            QMessageBox details(QMessageBox::Information, SC_TR("Amplifier profile details"),
                profile->brand + " / " + profile->model + "\n" + profile->source + "\n" + profile->conditions + "\n" + profile->provenance,
                QMessageBox::Ok, activeSetupParent());
            details.setTextFormat(Qt::PlainText); details.exec(); return;
        }
        const auto id = ampCombo_->currentData().toString();
        for (const auto &p : amplifierProfiles_) if (p.id == id) {
            QMessageBox details(QMessageBox::Information, SC_TR("Amplifier profile details"),
                soundcurrent::i18n::amplifierDetailsText(p.name, p.conditions, p.source,
                    QString::fromUtf8(QJsonDocument(p.json.value("filters").toArray()).toJson())),
                QMessageBox::Ok, activeSetupParent());
            details.setTextFormat(Qt::PlainText); details.exec(); return;
        }
        QMessageBox::information(activeSetupParent(), SC_TR("Amplifier profile details"), SC_TR("No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve."));
    }
    QVector<AmplifierProfile> amplifierProfiles_;
    QComboBox *ampCombo_ = nullptr;
    QPushButton *ampImport_ = nullptr;

    QComboBox *speakerBrand_=nullptr,*speakerType_=nullptr;
    void ensureSpeakerChoice(const QString &id){
        if(id.isEmpty() || speakerCombo_->findData(id)>=0)return;
        for(const auto &p:speakerProfiles())if(p.id==id){speakerCombo_->addItem(p.name+SC_TR(" (restored selection)"),p.id);return;}
    }
    void filterSpeakers(){
        const auto selected=speakerCombo_->currentData().toString();const QSignalBlocker block(speakerCombo_);
        speakerCombo_->clear();speakerCombo_->addItem(SC_TR("None — use my own EQ"),QString());
        for(const auto &p:speakerProfiles()){
            const bool matches=(speakerBrand_->currentIndex()==0 || p.brand==speakerBrand_->currentText()) && (speakerType_->currentIndex()==0 || p.equipmentType==speakerType_->currentData().toString());
            if(matches || p.id==selected)speakerCombo_->addItem(p.name+(matches?QString():SC_TR(" (currently selected)")),p.id);
        }
        speakerCombo_->setCurrentIndex(std::max(0,speakerCombo_->findData(selected)));
        syncEquipmentChoice(speakerCombo_, "speaker", "speakerModelId");
    }
    void showSpeakerDetails() {
        if (const auto profile = equipmentProfile("speaker")) {
            QMessageBox details(QMessageBox::Information, SC_TR("Speaker profile details"),
                profile->brand + " / " + profile->model + "\n" + profile->source + "\n" + profile->conditions + "\n" + profile->provenance,
                QMessageBox::Ok, activeSetupParent());
            details.setTextFormat(Qt::PlainText); details.exec(); return;
        }
        const auto id = speakerCombo_->currentData().toString();
        for (const auto &p : speakerProfiles()) if (p.id == id) {
            QString text = soundcurrent::i18n::speakerDetailsHeader(p.name, p.attribution);
            for (const auto &b : p.filters) {
                using T = soundcurrent::FilterType;
                text += soundcurrent::i18n::speakerFilterLine(b.frequency, b.gain, b.q,
                    b.type == T::LowShelf ? SC_TR("Low-shelf filter") : b.type == T::HighShelf ? SC_TR("High-shelf filter") : SC_TR("Peaking filter"));
            }
            text += "\n" + soundcurrent::i18n::measurementSourcesText(p.links);
            QMessageBox details(QMessageBox::Information, SC_TR("Speaker profile details"), text, QMessageBox::Ok, activeSetupParent());
            details.setTextFormat(Qt::PlainText); details.exec();
            return;
        }
        QMessageBox::information(activeSetupParent(), SC_TR("Speaker profile details"), SC_TR("No model correction selected. Your listening EQ works normally."));
    }
#ifdef Q_OS_WIN
    void refreshMicCables() {
        const auto current = micCableCombo_->count() ? micCableCombo_->currentData().toString()
                                                   : QSettings().value("micCableId").toString();
        const auto cables = microphoneCables();
        QStringList ids;
        for (const auto &c : cables) ids.append(c.render);
        if (ids != micCableIds_ || !micCableCombo_->count()) {
            const QSignalBlocker block(micCableCombo_);
            micCableCombo_->clear();
            micCableCombo_->addItem(SC_TR("Automatic (SoundCurrent Microphone)"), QString());
            for (const auto &c : cables) micCableCombo_->addItem(c.description, c.render);
            micCableCombo_->setCurrentIndex(std::max(0, micCableCombo_->findData(current)));
            micCableIds_ = ids;
        }
        microphone_.setCable(micCableCombo_->currentData().toString());
        // Playback may have taken the cable this route uses; stop it so the
        // caller restarts it on the cable it should use now.
        if (microphone_.active() && microphone_.cable() != microphone_.resolvedCable()) microphone_.stop();
    }
    QComboBox *micCableCombo_ = nullptr;
    QStringList micCableIds_;
#endif
    QComboBox *speakerCombo_ = nullptr;
    soundcurrent::studio::StudioPanel *studio_ = nullptr;

    void restoreListeningState() {
        QString preset = "Flat";
        const auto state = QJsonDocument::fromJson(QSettings().value("listening/state").toByteArray()).object();
        if (state.value("schema").toInt() == 1) {
            if (const auto restored = parseBands(state)) {
                bands_ = *restored;
                preset = state.value("preset").toString();
                const auto expected = builtinShapes().contains(preset)
                    ? builtinProfile(preset, bands_.size()) : custom_.value(preset);
                // Removed/changed named presets retain their actual curve as Custom.
                if (serializeBands(expected) != serializeBands(bands_)) preset = "Custom";
            }
        }
        const QSignalBlocker block(countBox_);
        countBox_->setValue(bands_.size());
        rebuildPresetList(preset);
    }

    void saveListeningState() const {
        const QJsonObject state{{"schema", 1}, {"preset", presetCombo_->currentData().toString()},
                                {"bands", serializeBands(bands_)}};
        QSettings().setValue("listening/state", QJsonDocument(state).toJson(QJsonDocument::Compact));
    }

    void applyChanges() {
        saveListeningState();
        std::vector<soundcurrent::EqBand> shared;for(const auto &b:processingBands())shared.push_back({b.frequency,b.gain,b.q,b.type});
        studio_->setShared(shared,outputGainDb(),balance_->value());
        meter_.setProfile(bands_, outputGainDb(), balance_->value(), speakerCorrection());
        try { audio_.update(processingBands(), outputGainDb(), balance_->value()); }
        catch (const std::exception &error) { showError(error.what()); }
    }

    void detailChanged() {
        if (changing_ || bands_.isEmpty()) return;
        recordChange(sender());
        auto &band = bands_[selected_];
        band.frequency = frequencyBox_->value();
        band.gain = gainBox_->value();
        band.q = qBox_->value();
        markCustom();
        syncBandControls();
        applyChanges();
        commitChange();
    }

    void changeBandCount(int count) {
        if (changing_ || count == bands_.size()) return;
        recordChange(countBox_);
        bands_ = remapBands(bands_, count);
        selected_ = std::min(selected_, count - 1);
        rebuildBandControls();
        markCustom();
        syncBandControls();
        applyChanges();
        commitChange();
    }

    void presetChanged() {
        if (changing_) return;
        const auto name = presetCombo_->currentData().toString();
        if (!builtinShapes().contains(name) && !custom_.contains(name)) return;
        recordChange(presetCombo_);
        if (builtinShapes().contains(name)) bands_ = builtinProfile(name, countBox_->value());
        else bands_ = custom_[name];
        selected_ = std::min(selected_, int(bands_.size()) - 1);
        const QSignalBlocker blocker(countBox_);
        countBox_->setValue(int(bands_.size()));
        rebuildBandControls();
        syncBandControls();
        applyChanges();
        commitChange();
    }

    void loadCustomPresets() {
        QFile file(presetsPath());
        if (!file.open(QIODevice::ReadOnly)) return;
        const auto object = QJsonDocument::fromJson(file.readAll()).object();
        for (auto it = object.begin(); it != object.end(); ++it) {
            if (it.key().trimmed().isEmpty() || it.key() == "Custom" || builtinShapes().contains(it.key())) continue;
            const auto parsed = parseBands(it.value());
            if (parsed) custom_.insert(it.key(), *parsed);
        }
    }

    void rebuildPresetList(const QString &selected) {
        const QSignalBlocker blocker(presetCombo_);
        presetCombo_->clear();
        auto addGroup = [this](const QStringList &names) {
            if (presetCombo_->count()) presetCombo_->insertSeparator(presetCombo_->count());
            for (const auto &name : names) presetCombo_->addItem(soundcurrent::i18n::text(name.toUtf8().constData()),name);
        };
        addGroup({"Balanced", "Flat", "Loudness", "Warm", "Bright", "Soft Treble", "Treble Detail",
                  "Headphones", "Small Speakers", "Night Listening"});
        addGroup({"Bass Boost", "Deep Bass", "Punchy Bass", "Bass Cut",
                  "Clear Voice", "Podcast", "TV Dialogue", "Vocal Focus"});
        addGroup({"Movies", "Gaming", "FPS Footsteps", "Live"});
        addGroup({"Rock", "Pop", "Jazz", "Classical", "Electronic", "Dance", "Hip-Hop",
                  "R&B", "Acoustic", "Piano", "Metal", "Lo-Fi"});
        if (!custom_.isEmpty()) {
            presetCombo_->insertSeparator(presetCombo_->count());
            for (auto it = custom_.begin(); it != custom_.end(); ++it) presetCombo_->addItem(it.key(),it.key());
        }
        presetCombo_->addItem(SC_TR("Custom"), QStringLiteral("Custom"));
        presetCombo_->setCurrentIndex(presetCombo_->findData(selected));
    }

    void savePreset() {
        bool ok = false;
        const auto name = QInputDialog::getText(activeSetupParent(), SC_TR("Save EQ preset"), SC_TR("Preset name:"), QLineEdit::Normal, {}, &ok).trimmed();
        if (!ok) return;
        if (name.isEmpty() || name == "Custom" || builtinShapes().contains(name)) {
            showError(SC_TR("Choose a name that is not a built-in preset."));
            return;
        }
        custom_[name] = bands_;
        QJsonObject object;
        for (auto it = custom_.begin(); it != custom_.end(); ++it)
            object.insert(it.key(), QJsonObject{{"bands", serializeBands(it.value())}});
        const auto path = presetsPath();
        if (!QDir().mkpath(QFileInfo(path).absolutePath())) { showError(SC_TR("Could not create preset folder.")); return; }
        QSaveFile file(path);
        if (!file.open(QIODevice::WriteOnly)) { showError(SC_TR("Could not save preset.")); return; }
        file.setPermissions(QFileDevice::ReadOwner | QFileDevice::WriteOwner);
        file.write(QJsonDocument(object).toJson());
        if (!file.commit()) { showError(SC_TR("Could not finish saving preset.")); return; }
        rebuildPresetList(name);
        saveListeningState();
        commitChange();
        status_->setText(SC_TR("Saved preset “%1”.").arg(name));
    }

    Device bestDevice(const QList<Device> &candidates) const {
        if (candidates.isEmpty()) return {};
        return *std::max_element(candidates.begin(), candidates.end(), soundcurrent::lessPreferredOutput<Device>);
    }

    void noteOutput(const QString &name) {
        if (name.isEmpty()) return;
        recentOutputs_.removeAll(name);
        recentOutputs_.prepend(name);
    }

    // Automatic's replacement for a device that went away. Without this it would take whichever
    // device the system happens to list first, such as the built-in speakers.
    Device fallbackDevice() const {
        const auto recent = soundcurrent::mostRecentOutput<Device>(devices_, recentOutputs_);
        return recent.name.isEmpty() ? bestDevice(devices_) : recent;
    }
    QStringList recentOutputs_;

    QList<Device> automaticChoices(const QList<Device> &candidates) const {
        QList<Device> result;
        for (const auto &device : candidates)
            if (soundcurrent::automaticEligible(devices_, device)) result.append(device);
        return result;
    }

    Device findDevice(const QString &name) const {
        for (const auto &device : devices_) if (device.name == name) return device;
        return {};
    }

    Device selectedDevice() const {
        const auto manual = outputCombo_->currentData().toString();
        if (!manual.isEmpty()) return findDevice(manual);
        try {
            const auto current = defaultSink();
            if (current != kSink) {
                const auto device = findDevice(current);
                if (!device.name.isEmpty() && soundcurrent::automaticEligible(devices_, device)) return device;
            }
        } catch (const std::exception &) {}
        return bestDevice(devices_);
    }

#ifdef Q_OS_WIN
    void refreshLoopbackSources() {
        if (!loopbackCombo_) return;
        const auto saved = QSettings().value(kLoopbackSourceKey).toString();
        QStringList ids;
        const auto candidates = loopbackSourceCandidates();
        for (const auto &d : candidates) ids.append(QString::fromStdWString(d.id));
        // The installed built-in route (empty setting) is listed by its own
        // name, and only when it exists.
        const auto route = automaticRoute();
        const QString builtIn = route == AutomaticRoute::SoundCurrent ? QStringLiteral("SoundCurrent Audio")
                              : route == AutomaticRoute::Cable ? QStringLiteral("VB-CABLE") : QString();
        ids.prepend(builtIn);
        const QSignalBlocker block(loopbackCombo_);
        if (ids != loopbackSourceIds_) {
            loopbackSourceIds_ = ids;
            loopbackCombo_->clear();
            if (!builtIn.isEmpty()) loopbackCombo_->addItem(builtIn, QString());
            for (const auto &d : candidates)
                loopbackCombo_->addItem(QString::fromStdWString(d.name), QString::fromStdWString(d.id));
        }
        // A saved source that is unplugged stays saved; the built-in route
        // applies meanwhile. With neither, the placeholder asks for a choice.
        int index = loopbackCombo_->findData(saved);
        if (index < 0 && !builtIn.isEmpty()) index = 0;
        const auto picked = fallbackLoopbackSourceName();
        if (index < 0 && !picked.isEmpty()) {
            index = loopbackCombo_->findData(customLoopbackSource());
            // Say so once; while the equalizer is on, the playback status carries it.
            if (status_ && !power_->isChecked() && picked != announcedSource_) {
                announcedSource_ = picked;
                status_->setText(SC_TR("No playback source was chosen, so %1 is being used. You can change it under Playback source.").arg(picked));
            }
        }
        loopbackCombo_->setCurrentIndex(index);
        if (loopbackRow_) loopbackRow_->setVisible(loopbackCombo_->count() > 0);
        updateSetupButtons();
        if (builtIn.isEmpty() && candidates.empty()) noteNoAudioRoute();
    }
    // No virtual-audio endpoint at all: say so plainly, once per run. Test runs and the hidden
    // login start (--background) never open a dialog, and the status line is set only this once so
    // the periodic device refresh cannot overwrite other messages.
    void noteNoAudioRoute() {
        // The status line is set as soon as the label exists, separately from the one-time dialog.
        if (!noAudioRouteStatus_ && status_) { status_->setText(SC_TR("SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows."));noAudioRouteStatus_ = true; }
        if (noAudioRouteShown_) return;
        noAudioRouteShown_ = true;
        for (const auto &arg : QCoreApplication::arguments())
            if (arg == "--ui-self-test" || arg == "--localization-ui-test" || arg == "--preview" || arg == "--background" || arg.startsWith("--windows-")) return;
        QTimer::singleShot(0, this, [this] {
            QMessageBox::information(activeSetupParent(), SC_TR("No audio route found"),
                SC_TR("SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows."));
        });
    }
    bool noAudioRouteShown_ = false;
    QString announcedSource_;
    bool noAudioRouteStatus_ = false;
    // VB-CABLE settings only when VB-CABLE exists. The app never installs a driver.
    void updateSetupButtons() {
        const QDir folder(QCoreApplication::applicationDirPath());
        const bool cable = vbCableInstalled();
        if (cableSettings_) cableSettings_->setVisible(cable && QFileInfo::exists(folder.filePath("cable-setup.ps1")));
    }
    soundcurrent::ui::ResponsiveRow *loopbackRow_ = nullptr;
    QPushButton *cableSettings_ = nullptr;
    // Switch the playback source live. Processing stops first so Windows'
    // default output returns to the real speakers before the device lists
    // change; otherwise the old source looks like a physical output and the
    // restart picks it as the destination or reports a bypass. If the new
    // source cannot start, the previous one is restored and restarted.
    void applyLoopbackSource() {
        QSettings settings;
        const auto previous = settings.value(kLoopbackSourceKey).toString();
        const auto chosen = loopbackCombo_->currentData().toString();
        if (chosen == previous) return;
        const bool wasOn = power_->isChecked();
        // The new source may be the pinned output, which then leaves the
        // output list; a rollback must put that choice back.
        const auto output = outputCombo_->currentData().toString();
        if (wasOn) {
            const QSignalBlocker block(power_);
            meter_.stop();
            audio_.stop();
            power_->setChecked(false);
        }
        settings.setValue(kLoopbackSourceKey, chosen);
        refreshDevices();
        // Move a microphone route off a cable that playback now uses.
        refreshInputs();
        if (!wasOn) return;
        power_->setChecked(true);
        if (power_->isChecked()) return;
        const auto failure = status_->text();
        settings.setValue(kLoopbackSourceKey, previous);
        refreshDevices();
        if (const int index = outputCombo_->findData(output); index >= 0) {
            const QSignalBlocker block(outputCombo_);
            outputCombo_->setCurrentIndex(index);
        }
        refreshInputs();
        power_->setChecked(true);
        status_->setText(failure + ' ' + SC_TR("Kept the previous playback source."));
    }
    QStringList loopbackSourceIds_;
#endif
    QComboBox *loopbackCombo_ = nullptr;
    QCheckBox *outputAsSource_ = nullptr;
#ifdef Q_OS_WIN
    // A small local record of what routing saw, written only when it changes. It is for problems
    // that depend on someone's own devices, such as a newly plugged one not being followed.
    void logRouting() {
        try {
            const auto text = [](const std::wstring &value) { return QString::fromStdWString(value); };
            QString state = QStringLiteral("on=%1 default=%2 source=%3 target=%4 choice=%5")
                .arg(power_->isChecked()).arg(text(soundcurrent::windowsDefaultOutputId()), audio_.source(),
                     audio_.target(), outputCombo_->currentData().toString());
            for (const auto &d : soundcurrent::windowsAudioEndpoints(false))
                state += QStringLiteral("\n  %1 [%2] channels=%3 software=%4 managed=%5")
                    .arg(text(d.name), text(d.id)).arg(d.channels).arg(d.softwareDevice).arg(d.virtualCable || d.soundCurrent);
            if (state == routingState_) return;
            routingState_ = state;
            const QDir folder(QStandardPaths::writableLocation(QStandardPaths::AppLocalDataLocation));
            if (!folder.mkpath(QStringLiteral("."))) return;
            const auto path = folder.filePath(QStringLiteral("routing.log"));
            if (QFileInfo(path).size() > 256 * 1024) {
                QFile::remove(path + QStringLiteral(".old"));
                QFile::rename(path, path + QStringLiteral(".old"));
            }
            QFile file(path);
            if (!file.open(QIODevice::Append | QIODevice::Text)) return;
            file.write((QDateTime::currentDateTime().toString(Qt::ISODateWithMs) + ' ' + state + '\n').toUtf8());
        } catch (const std::exception &) {}
    }
    QString routingState_;
#endif

    void refreshDevices() {
#ifdef Q_OS_WIN
        try { refreshLoopbackSources(); } catch (const std::exception &) {}
        logRouting();
#endif
        try {
            const auto latest = devices();
            // The saved pin is the source of truth, so a pinned device that is
            // unplugged and returns, or a restart, selects it again.
            const auto selectedName = QSettings().value(kPinnedOutputKey).toString();
            QList<Device> added;
            for (const auto &device : latest) if (!knownNames_.contains(device.name)) added.append(device);
            const bool initial = knownNames_.isEmpty();
            const bool changed = devices_.size() != latest.size() ||
                !std::equal(devices_.begin(), devices_.end(), latest.begin(), [](const Device &a, const Device &b) {
                    return a.name == b.name && a.description == b.description;
                });
            devices_ = latest;
            knownNames_.clear();
            for (const auto &device : devices_) knownNames_.append(device.name);
            // Newest last wins: the device in use, then anything just plugged in.
            noteOutput(audio_.target());
            if (!initial) for (const auto &device : automaticChoices(added)) noteOutput(device.name);
            int index = outputCombo_->findData(selectedName);
            if (changed) {
                outputCombo_->blockSignals(true);
                outputCombo_->clear();
                outputCombo_->addItem(SC_TR("Automatic (follow connected devices)"), QString());
                for (const auto &device : devices_) outputCombo_->addItem(device.description, device.name);
                index = outputCombo_->findData(selectedName);
                outputCombo_->setCurrentIndex(index >= 0 ? index : 0);
                outputCombo_->blockSignals(false);
            }
            power_->setEnabled(!devices_.isEmpty());
            if (!power_->isChecked()) return;
            bool reconnectDisconnectedOutput = false, sourceChanged = false;
#ifdef Q_OS_WIN
            // Device invalidation may stop WASAPI before this refresh observes
            // the unplug. Keep the user's enabled state while choosing a new
            // physical output, provided crash recovery is still available.
            reconnectDisconnectedOutput = audio_.routeHealthy() &&
                !audio_.target().isEmpty() && findDevice(audio_.target()).name.isEmpty();
            // The playback source is resolved again on every refresh: a saved
            // source that returns replaces the fallback, and one that goes away
            // falls back to the built-in route instead of turning processing off.
            sourceChanged = !audio_.source().isEmpty() && audio_.source() != playbackCapture();
#endif
            if (!audio_.active() && !reconnectDisconnectedOutput && !sourceChanged) {
                power_->setChecked(false);
                showError(SC_TR("The audio processor stopped unexpectedly."));
                return;
            }
#ifdef Q_OS_WIN
            // A direct Windows choice bypasses the managed route. A pinned
            // output must show Off even when Windows selects another device.
            // Leave unplug recovery and automatic-follow switching available.
            const auto windowsOutput = defaultSink();
            const bool pinnedOutputBypassed = !selectedName.isEmpty() && index >= 0 &&
                !findDevice(audio_.target()).name.isEmpty() &&
                !findDevice(windowsOutput).name.isEmpty();
            if (!sourceChanged && (windowsOutput == audio_.target() || pinnedOutputBypassed)) {
                power_->setChecked(false);
                status_->setText(SC_TR("Equalizer is off. Windows selected the physical output directly."));
                return;
            }
            // Automatic does not follow Windows into a virtual device, which
            // may play nothing, and an unlisted one bypasses the route for any
            // output choice. Leave Windows' choice in place and show Off.
            const auto chosen = findDevice(windowsOutput);
            const bool virtualBypass = windowsOutput != kSink &&
                (chosen.name.isEmpty() ? softwareOutput(windowsOutput)
                    : selectedName.isEmpty() && !soundcurrent::automaticEligible(devices_, chosen));
            if (!sourceChanged && virtualBypass && !findDevice(audio_.target()).name.isEmpty()) {
                power_->setChecked(false);
                status_->setText(SC_TR("Equalizer is off. Your audio uses its normal output."));
                return;
            }
#endif
            if (audio_.legacyVolumeManaged() && defaultSink() != kSink) {
                power_->setChecked(false);
                return;
            }
#ifndef Q_OS_WIN
            if (audio_.smart() && defaultSink() == kSink)
                command("pactl", {"set-default-sink", audio_.target()});
#endif
            Device desired;
            if (!selectedName.isEmpty() && index >= 0) desired = findDevice(selectedName);
            else if (!selectedName.isEmpty() && index < 0) {
                desired = fallbackDevice();
                status_->setText(SC_TR("Selected output was unplugged. Switched to automatic output."));
            } else if (const auto arrived = initial ? QList<Device>() : automaticChoices(added); !arrived.isEmpty()) {
                desired = bestDevice(arrived);
            } else if (!findDevice(audio_.target()).name.isEmpty()) {
                desired = findDevice(audio_.target());
                const auto current = defaultSink();
                const auto followed = current != kSink ? findDevice(current) : Device();
                if (!followed.name.isEmpty() && soundcurrent::automaticEligible(devices_, followed)) desired = followed;
            } else desired = fallbackDevice();
            if (desired.name != audio_.target() || (sourceChanged && !desired.name.isEmpty())) {
#ifdef Q_OS_WIN
                // Free any microphone cable the new source takes before playback starts.
                if (sourceChanged) refreshInputs();
#endif
                if (desired.name.isEmpty()) {
                    meter_.stop();
                    audio_.stop();
                    power_->setChecked(false);
                    status_->setText(SC_TR("No output device is connected."));
                } else {
                    meter_.stop();
                    try { audio_.start(desired, processingBands(), outputGainDb(), balance_->value()); }
                    catch (...) { if (sourceChanged) power_->setChecked(false); throw; }
                    if (isVisible()) meter_.start();
                    showPlaybackStatus(desired);
                }
            }
        } catch (const std::exception &error) { showError(error.what()); }
    }

    void restartBufferedAudio() {
        if (qApp->arguments().contains("--ui-self-test"))
            return;
        if (lockButton_->isChecked() || calibrating_)
            throw std::runtime_error(
                SC_TR("Unlock controls and finish measurement before editing profiles.").toStdString());
        const bool playback = power_->isChecked();
        const bool mic = soundcurrent::microphone::allowed() && micPower_->isChecked() && !inputs_.isEmpty();
        auto output = selectedDevice();
        if (outputCombo_->currentData().toString().isEmpty())
            for (const auto &device : devices_)
                if (device.name == audio_.target())
                    output = device;
        InputDevice input;
        const auto manual = inputCombo_->currentData().toString();
        const auto preferred = manual.isEmpty() ? microphone_.target() : manual;
        for (const auto &device : inputs_)
            if (device.name == preferred)
                input = device;
        if (input.name.isEmpty() && !inputs_.isEmpty())
            input = inputs_.first();
        meter_.stop();
        audio_.stop();
        microphone_.stop();
        try {
            if (playback) {
                audio_.start(output, processingBands(), outputGainDb(), balance_->value());
                if (isVisible())
                    meter_.start();
                showPlaybackStatus(output);
            }
            if (mic)
                microphone_.start(input, micAdjustments(), micGain_->value() / 2.0);
        } catch (...) {
            meter_.stop();
            audio_.stop();
            microphone_.stop();
            throw;
        }
    }

    void outputChanged() {
        QSettings().setValue(kPinnedOutputKey, outputCombo_->currentData().toString());
        if (!power_->isChecked()) return;
        const auto desired = selectedDevice();
        if (desired.name.isEmpty() || desired.name == audio_.target()) return;
        try {
            meter_.stop();
            audio_.start(desired, processingBands(), outputGainDb(), balance_->value());
            if (isVisible()) meter_.start();
            showPlaybackStatus(desired);
        } catch (const std::exception &error) { showError(error.what()); }
    }

    void togglePower(bool on) {
        power_->setText(on ? SC_TR("Equalizer on") : SC_TR("Equalizer off"));
        if (on) {
            const auto device = selectedDevice();
            if (device.name.isEmpty()) { power_->setChecked(false); showError(SC_TR("No output device is available.")); return; }
            try {
                audio_.start(device, processingBands(), outputGainDb(), balance_->value());
                if (isVisible()) meter_.start();
                showPlaybackStatus(device);
            } catch (const std::exception &error) {
                power_->setChecked(false);
                showError(error.what());
                studio_->liveStatus(soundcurrent::i18n::audioErrorText(QString::fromUtf8(error.what())),
                                    dynamic_cast<const SetupRejected *>(&error) != nullptr);
            }
        } else {
            meter_.stop();
            audio_.stop();
            status_->setText(SC_TR("Equalizer is off. Your audio uses its normal output."));
        }
    }

    void showError(const QString &message) { status_->setText(SC_TR("Audio error: %1").arg(soundcurrent::i18n::audioErrorText(message))); }

    AudioEngine audio_;
    MicrophoneEngine microphone_;
    QProcess calibration_;
    QByteArray calibrationOutput_;
    soundcurrent::i18n::CalibrationMessageState calibrationMessages_;
    bool calibrating_ = false;
    bool calibrationCancelled_ = false;
    SpectrumMonitor meter_;
    Bands bands_;
    QList<Device> devices_;
    QStringList knownNames_;
    QList<InputDevice> inputs_;
    QStringList knownInputNames_;
    QString micDisconnectNotice_;
    QMap<QString, Bands> custom_;
    QTabWidget *tabs_ = nullptr;
    QWidget *processingHeader_ = nullptr;
    QBoxLayout *appActionLayout_ = nullptr;
    bool processingPlacementPending_ = false;
    int processingBlockedWidth_ = 0;
    QScrollArea *scroll_ = nullptr;
    QComboBox *outputCombo_ = nullptr;
    QTimer inputHotplug_;
    QDialog *settingsDialog_ = nullptr;
    QString calibrationInput_;
    bool captureStartsEnabled_=false;
    soundcurrent::microphone::AccessPolicy microphoneAccess_;
    QCheckBox *disableMicrophone_ = nullptr;
    QComboBox *inputCombo_ = nullptr;
    QCheckBox *micPower_ = nullptr;
    std::array<QSlider *, 4> micSliders_{};
    std::array<QLabel *, 4> micLabels_{};
    QSlider *micGain_ = nullptr;
    QLabel *micGainValue_ = nullptr;
    QLabel *micStatus_ = nullptr;
    QPushButton *calibrationStart_ = nullptr;
    QPushButton *calibrationStop_ = nullptr;
    QComboBox *calibrationMode_ = nullptr;
    QSpinBox *calibrationLevel_ = nullptr;
    QLabel *calibrationStatus_ = nullptr;
    QComboBox *presetCombo_ = nullptr;
    QPushButton *savePresetButton_ = nullptr;
    QPushButton *resetButton_ = nullptr;
    QPushButton *lockButton_ = nullptr;
    QPushButton *undoButton_ = nullptr;
    QPushButton *undoActionButton_ = nullptr;
    QPushButton *redoButton_ = nullptr;
    QPushButton *redoActionButton_ = nullptr;
    QCheckBox *power_ = nullptr;
    QWidget *balanceControls_ = nullptr;
    soundcurrent::SystemVolumeControl *systemVolume_ = nullptr;
    QSlider *outputGain_ = nullptr;
    QLabel *outputGainValue_ = nullptr;
    QSlider *balance_ = nullptr;
    QLabel *balanceValue_ = nullptr;
    OverallLevelMeter *overallLevel_ = nullptr;
    QSpinBox *levelRefresh_ = nullptr;
    QCheckBox *peakMarkers_ = nullptr;
    QLabel *peakStatus_ = nullptr;
    QElapsedTimer peakClock_;
    soundcurrent::ReadablePeak peakReadout_;
    QLabel *status_ = nullptr;
    QLabel *headroom_ = nullptr;
    QSpinBox *countBox_ = nullptr;
    QScrollArea *bandScroll_ = nullptr;
    QString analysisRoute_;
    soundcurrent::analysis::Panel *analysis_ = nullptr;
    soundcurrent::analysis::Capture *analysisCapture_ = nullptr;
    CurveWidget *curve_ = nullptr;
    QDoubleSpinBox *frequencyBox_ = nullptr;
    QDoubleSpinBox *gainBox_ = nullptr;
    QDoubleSpinBox *qBox_ = nullptr;
    QVector<QSlider *> sliders_;
    QVector<QLabel *> gainLabels_;
    QVector<QPushButton *> frequencyButtons_;
    BandScale *bandScale_ = nullptr;
    bool bandFitPending_ = false;
    int bandStripHeight_ = 0;
    static constexpr int kBandSliderSteps = 10; // slider steps per dB
    static constexpr int kMinBandColumn = 44;   // narrowest band column before the strip scrolls
    static constexpr int kMinBandStrip = 170;  // low enough that a 1050x900 window needs no page scrolling
    static constexpr int kMaxBandStrip = 520;
    static constexpr int kBandCaptionPadding = 14; // caption button side padding, border and column spacing
    QVector<BandLevelMeter *> levelBars_;
    QTimer monitor_;
    QProcess volumeEvents_;
    QByteArray volumeEventBuffer_;
    QSystemTrayIcon *tray_ = nullptr;
    QAction *trayToggle_ = nullptr;
    int selected_ = 0;
    EqSnapshot currentSnapshot_;
    QVector<EqSnapshot> undoStack_;
    QVector<EqSnapshot> redoStack_;
    QElapsedTimer changeClock_;
    QObject *lastChangeSource_ = nullptr;
    bool snapshotReady_ = false;
    bool restoring_ = false;
    bool changing_ = false;
    bool backgroundNoticeShown_ = false;
    QString completeSetupPath_;
};

} // namespace

// Printed before any Qt or audio start-up, so `soundcurrent-studio --help` works from a terminal without a display and never launches the window.
static int printCommandLineHelp(bool versionOnly) {
    if (versionOnly) { std::printf("SoundCurrent Studio %s%s\n", SOUNDCURRENT_VERSION, qPrintable(soundcurrent::commitSuffix())); return 0; }
    std::printf(
        "SoundCurrent Studio %s%s\n"
        "Equalizer, channel effects and analysis for your system audio.\n\n"
        "Usage: soundcurrent-studio [options]\n\n"
        "Options:\n"
        "  -h, --help          Show this help and exit.\n"
        "  --version           Show the version and exit.\n"
        "  --background        Start hidden in the tray when a tray is available.\n"
        "  --quit              Ask a running SoundCurrent Studio to quit, restoring normal audio.\n"
        "  --language TAG      Interface language, for example es, pt-BR, fr, de, ja or zh-Hans.\n"
        "  --preview           Isolated session: temporary settings, processing off, no change to\n"
        "                      playback or microphone routing.\n"
        "  --test-controls     With --preview, enable the controls that need active processing.\n\n"
        "Environment (with --preview):\n"
        "  SOUNDCURRENT_RECORDING_MONITOR=NAME  Let the Analysis page read the monitor of output NAME\n"
        "                      (read-only; used to record documentation videos).\n\n"
        "Developer tests: --ui-self-test and --localization-ui-test.\n"
        "Offline rendering of a WAVE file: soundcurrent-studio-render --help\n",
        SOUNDCURRENT_VERSION, qPrintable(soundcurrent::commitSuffix()));
    return 0;
}

int main(int argc, char **argv) {
    for (int i = 1; i < argc; ++i) {
        if (std::strcmp(argv[i], "--help") == 0 || std::strcmp(argv[i], "-h") == 0) return printCommandLineHelp(false);
        if (std::strcmp(argv[i], "--version") == 0) return printCommandLineHelp(true);
    }
    for (int i = 1; i < argc; ++i) {
        if (std::strcmp(argv[i], "--windows-audio-setup-test") == 0 || std::strcmp(argv[i], "--ui-self-test") == 0 || std::strcmp(argv[i], "--localization-ui-test") == 0 || std::strcmp(argv[i], "--windows-live-manual-route-test") == 0 || std::strcmp(argv[i], "--windows-live-conflict-test") == 0) {
            qInstallMessageHandler([](QtMsgType, const QMessageLogContext &, const QString &message) {
                const auto utf8 = message.toUtf8();
                std::fprintf(stderr, "%s\n", utf8.constData());
                std::fflush(stderr);
            });
        }
    }
    if (argc == 6 && QString::fromLocal8Bit(argv[1]) == "--calibration-worker") {
        QCoreApplication workerApp(argc, argv);
        workerApp.setOrganizationName("SoundCurrent");
        workerApp.setApplicationName("soundcurrent-studio");
        soundcurrent::i18n::Runtime workerLocalization;
        workerLocalization.initialize(false,qEnvironmentVariable("SOUNDCURRENT_WORKER_LANGUAGE"),
                                      qEnvironmentVariable("SOUNDCURRENT_WORKER_FORMAT_LOCALE"));
        bool valid = false;
        const int level = QString::fromLocal8Bit(argv[4]).toInt(&valid);
        const auto mode = QString::fromLocal8Bit(argv[5]);
        if (!valid || (mode != "sweep" && mode != "tones" && mode != "pink" && mode != "white" && mode != "brown")) return 2;
        return runCalibration(QString::fromLocal8Bit(argv[2]), QString::fromLocal8Bit(argv[3]), level, mode);
    }
#ifndef Q_OS_WIN
    if (argc == 5 && QString::fromLocal8Bit(argv[1]) == "--volume-guardian") {
        QCoreApplication guardianApp(argc, argv);
        return guardOutputVolume(QString::fromLocal8Bit(argv[2]), QString::fromLocal8Bit(argv[3]),
                                 QString::fromLocal8Bit(argv[4]));
    }
#endif
    QApplication app(argc, argv);
    if(app.arguments().contains("--ui-self-test") || app.arguments().contains("--localization-ui-test")){
        bool okay=false;const double scale=qEnvironmentVariable("SOUNDCURRENT_TEST_FONT_SCALE").toDouble(&okay);
        if(okay && scale>=0.5 && scale<=3.0){auto font=app.font();font.setPointSizeF(font.pointSizeF()*scale);app.setFont(font);}
    }

    if (app.arguments().contains("--ui-self-test") || app.arguments().contains("--localization-ui-test"))
        qInfo("UI test application initialized");
    QCoreApplication::setOrganizationName("SoundCurrent");
    QCoreApplication::setApplicationName("soundcurrent-studio");
    QTemporaryDir testSettings;
    if (app.arguments().contains("--windows-audio-setup-test") || app.arguments().contains("--windows-live-conflict-test") || app.arguments().contains("--windows-live-manual-route-test") || app.arguments().contains("--windows-live-hotplug-test") || app.arguments().contains("--windows-live-ui-test") || app.arguments().contains("--ui-self-test") || app.arguments().contains("--localization-ui-test") || app.arguments().contains("--preview")) {
#ifndef Q_OS_WIN
        const QJsonArray unpluggedPorts{QJsonObject{{"name", "rear-mic"}, {"availability", "not available"}}};
        if (inputPortAvailable(QJsonObject{{"active_port", "rear-mic"}, {"ports", unpluggedPorts}}))
            qFatal("Disconnected microphone jack remains selectable");
        const QJsonArray usbPorts{QJsonObject{{"name", "mic"}, {"availability", "availability unknown"}}};
        if (!inputPortAvailable(QJsonObject{{"active_port", "mic"}, {"ports", usbPorts}}))
            qFatal("USB microphone without jack detection was hidden");
#endif
        QSettings::setDefaultFormat(QSettings::IniFormat);
        QSettings::setPath(QSettings::IniFormat, QSettings::UserScope, testSettings.path());
    }
    soundcurrent::i18n::Runtime localization;
    if (app.arguments().contains("--localization-ui-test")) {
        const auto testFormat = qEnvironmentVariable("SOUNDCURRENT_TEST_FORMAT_LOCALE");
        if (!testFormat.isEmpty()) QSettings().setValue("i18n/formatLocale", testFormat);
    }
    localization.initialize(app.arguments().contains("--ui-self-test"));
    soundcurrent::ui::installButtonHelp();
    QGuiApplication::setDesktopFileName("io.github.rhamenator.SoundCurrentStudio");
    app.setWindowIcon(applicationLogo());
    if (app.arguments().size() == 3 && app.arguments()[1] == "--check-amplifier-profile") {
        QFile file(app.arguments()[2]);
        if (!file.open(QIODevice::ReadOnly) || file.size() > 65536) return 2;
        return parseAmplifierProfile(QJsonDocument::fromJson(file.readAll()).object()) ? 0 : 2;
    }
    if ((app.arguments().size() == 4 && app.arguments()[1] == "--dump-speaker-controls") ||
        (app.arguments().size() == 5 && app.arguments()[1] == "--dump-speaker-filter")) {
        const bool graph = app.arguments()[1] == "--dump-speaker-filter";
        const auto model = app.arguments()[graph ? 3 : 2], preset = app.arguments()[graph ? 4 : 3];
        if (!builtinShapes().contains(preset)) return 2;
        auto bands = builtinProfile(preset, kDefaultBands); bands.resize(kMaxBands);
        bool found = model == "None";
        for (const auto &profile : speakerProfiles()) if (profile.id == model) { bands.append(profile.filters); found = true; }
        if (!found) return 2;
        QTextStream(stdout) << (graph ? filterConfig(app.arguments()[2], bands) : filterControls(bands));
        return 0;
    }
    if (app.arguments().size() == 3 && app.arguments()[1] == "--dump-filter-config") {
        QTextStream(stdout) << filterConfig(app.arguments()[2], defaultBands(kDefaultBands));
        return 0;
    }
    if (app.arguments().size() == 4 && app.arguments()[1] == "--dump-mic-config") {
        bool valid = false;
        const int channels = app.arguments()[3].toInt(&valid);
        if (!valid || channels < 1 || channels > 2) return 2;
        QTextStream(stdout) << micConfig(app.arguments()[2], channels, {}, 0.0, false);
        return 0;
    }
#ifndef Q_OS_WIN
    if (app.arguments().contains("--mic-self-test")) {
        try {
            const auto available = inputDevices();
            if (available.isEmpty()) throw std::runtime_error("No microphone is connected");
            const auto before = defaultSource();
            auto selected = available.front();
            for (const auto &device : available) if (device.name == before) selected = device;
            MicrophoneEngine test;
            test.start(selected, {}, 0.0);
            if (nodeId(kMicSource) < 0) throw std::runtime_error("Microphone filter is missing");
            if (!command("pw-link", {"-l"}).contains(selected.name + ":capture_"))
                throw std::runtime_error("Microphone filter did not connect to the selected device");
            test.update({0.0, 0.0, 3.0, 0.0}, 2.0);
            test.stop();
            if (defaultSource() != before) throw std::runtime_error("Original microphone was not restored");
            qInfo("Microphone routing self-test passed using %s", qPrintable(selected.description));
            return 0;
        } catch (const std::exception &error) {
            qCritical("Microphone routing self-test failed: %s", error.what());
            return 1;
        }
    }
#endif
    if (app.arguments().size() >= 3 && app.arguments().size() <= 5 &&
        app.arguments()[1] == "--dump-preset-controls") {
        const auto name = app.arguments()[2];
        if (!builtinShapes().contains(name)) return 2;
        bool valid = true;
        const double gain = app.arguments().size() >= 4 ? app.arguments()[3].toDouble(&valid) : 0.0;
        if (!valid || !std::isfinite(gain) || gain < soundcurrent::kMinPostGainDb || gain > 12.0) return 2;
        const int balance = app.arguments().size() == 5 ? app.arguments()[4].toInt(&valid) : 0;
        if (!valid || balance < -100 || balance > 100) return 2;
        QTextStream(stdout) << filterControls(builtinProfile(name, kDefaultBands), gain, balance);
        return 0;
    }
#ifndef Q_OS_WIN
    if (app.arguments().contains("--self-test")) {
        try {
            const auto standard = defaultBands(kDefaultBands);
            if (standard.size() != 15 || standard.first().frequency != 25 || standard.last().frequency != 16000)
                throw std::runtime_error("Default band layout is invalid");
            const auto full = remapBands(standard, kMaxBands);
            const auto parsed = parseBands(QJsonObject{{"bands", serializeBands(full)}});
            if (!parsed || parsed->size() != kMaxBands) throw std::runtime_error("Custom preset round trip failed");
            QJsonArray legacy;
            for (int i = 0; i < 9; ++i) legacy.append(double(i - 4));
            const auto migrated = parseBands(legacy);
            if (!migrated || migrated->size() != 9 || migrated->first().gain != -4)
                throw std::runtime_error("Nine-band preset migration failed");
            auto available = devices();
            if (available.isEmpty()) throw std::runtime_error("No audio output devices found");
            const auto current = defaultSink();
            auto selected = available.front();
            for (const auto &device : available) if (device.name == current) selected = device;
            const auto before = defaultSink();
            const auto volumeBefore = sinkState(selected.name);
            AudioEngine test;
            test.start(selected, builtinProfile("Bass Boost", kDefaultBands));
            auto adjusted = builtinProfile("Clear Voice", kMaxBands);
            adjusted[12].frequency = 320.0;
            adjusted[12].q = 2.0;
            test.update(adjusted);
            test.updateGain(3.0, -20);
            if (defaultSink() != (test.smart() ? selected.name : kSink))
                throw std::runtime_error("Equalizer chose the wrong system output");
            if (test.smart() && sinkState(kSink).volumes.first() != "65536")
                throw std::runtime_error("Transparent filter applies a second volume reduction");
            if (test.legacyVolumeManaged() && sinkState(selected.name).volumes.first() != "65536")
                throw std::runtime_error("Legacy filter still applies a second volume reduction");
            test.stop();
            if (defaultSink() != before) throw std::runtime_error("Original output was not restored");
            const auto volumeAfter = sinkState(selected.name);
            if (volumeAfter.volumes != volumeBefore.volumes || volumeAfter.muted != volumeBefore.muted)
                throw std::runtime_error("Original output volume was not restored");
            qInfo("Audio routing self-test passed using %s", qPrintable(selected.description));
            return 0;
        } catch (const std::exception &error) {
            qCritical("Audio routing self-test failed: %s", error.what());
            return 1;
        }
    }
#endif
    // Colors follow the chosen theme (Settings > Appearance), or the system light or dark setting.
    soundcurrent::theme::Manager::instance().start();

#ifdef Q_OS_WIN
#include "windows_audio_setup_test.inc"
#include "windows_live_ui_test.inc"
#endif
    if (app.arguments().contains("--ui-self-test")) {
        QJsonObject ampTest{{"schema", 1}, {"model", "Test fixture"},
            {"measurementSource", "https://example.invalid/test"}, {"conditions", "8 ohms; analog input; controls flat"},
            {"filters", QJsonArray{QJsonObject{{"type", "HS"}, {"frequency", 8000}, {"gain", -1.0}, {"q", 0.707}}}}};
        if (!parseAmplifierProfile(ampTest)) qFatal("Valid measured amplifier profile rejected");
        ampTest.insert("conditions", "");
        if (parseAmplifierProfile(ampTest)) qFatal("Amplifier profile without measurement conditions accepted");
        ampTest.insert("conditions", "8 ohms"); ampTest.insert("filters", QJsonArray{});
        if (parseAmplifierProfile(ampTest)) qFatal("Empty amplifier profile accepted");
        qInfo("UI self-test: constructing window");
        MainWindow testWindow(false,true);
        qInfo("UI self-test: window constructed");
        for (const auto *name : {"contextualUndo", "contextualRedo"}) {
            const auto *button = testWindow.findChild<QPushButton *>(name);
            if (!button || button->isEnabled()) qFatal("Toolbar Undo or Redo is enabled with no history");
        }
        testWindow.selfTestMicrophonePrivacy();
        qInfo("UI self-test: microphone privacy and saved choice checks passed");
        testWindow.testEquipmentSelection();
        for (const auto &entry : {std::pair{"manageSpeakerProfiles", "speaker"},
                                  std::pair{"manageMicrophoneProfiles", "microphone"},
                                  std::pair{"manageAmplifierProfiles", "amplifier"}}) {
            auto *button = testWindow.findChild<QPushButton *>(entry.first);
            if (!button) qFatal("Missing equipment setup entry point");
            bool checked = false;
            QTimer::singleShot(0, &testWindow, [&checked, entry] {
                auto *dialog = qobject_cast<QDialog *>(QApplication::activeModalWidget());
                if (!dialog || dialog->objectName() != "equipmentProfileManager") qFatal("Setup entry point did not open profile manager");
                auto *kind = dialog->findChild<QComboBox *>("equipmentKindFilter");
                if (!kind || kind->currentData().toString() != entry.second) qFatal("Setup entry point opened wrong equipment type");
                checked = true; dialog->accept();
            });
            button->click();
            if (!checked) qFatal("Equipment setup dialog was not exercised");
        }

        for(auto *widget:testWindow.findChildren<QWidget *>())
            if(auto *panel=dynamic_cast<soundcurrent::studio::StudioPanel *>(widget))panel->selfTest();
        SpectrumMonitor spectrumTest(true);
        if (spectrumTest.interval() != 16) qFatal("Default level interval is not 16 ms");
        spectrumTest.setInterval(5);
        if (spectrumTest.interval() != 5) qFatal("Five millisecond level interval is unavailable");
        spectrumTest.setInterval(1);
        if (spectrumTest.interval() != 1) qFatal("One millisecond level interval is unavailable");
        spectrumTest.setInterval(0);
        if (spectrumTest.interval() != 1) qFatal("Level interval minimum is not enforced");
        spectrumTest.setInterval(500);
        if (spectrumTest.interval() != 100) qFatal("Level interval maximum is not enforced");
        spectrumTest.setProfile(defaultBands(kDefaultBands), 0.0);
        if (balanceFactors(0) != std::array<double, 2>{1.0, 1.0} ||
            balanceFactors(-100) != std::array<double, 2>{1.0, 0.0} ||
            balanceFactors(100) != std::array<double, 2>{0.0, 1.0})
            qFatal("Balance must attenuate only the opposite channel");
        const auto config = filterConfig("test_output", defaultBands(kDefaultBands));
        if (!config.contains("inputs = [ \"left_preamp:In\" \"right_preamp:In\" ]") ||
            !config.contains("outputs = [ \"left_output_gain:Out\" \"right_output_gain:Out\" ]"))
            qFatal("Filter graph channels are not mapped separately");
        QSettings().setValue("audio/bufferMs", 20);
        const auto requestedGraph = filterConfig("test_output", defaultBands(kDefaultBands));
        const auto requestedMicGraph = micConfig("test_microphone", 1, {}, 0.0, false);
        if (requestedGraph.count("node.latency = 960/48000") != 2 || requestedMicGraph.count("node.latency = 960/48000") != 2)
            qFatal("Audio buffer request did not reach both PipeWire graph streams");
        QSettings().remove("audio/bufferMs");
        const auto micMono = micConfig("test_microphone", 1, {}, 0.0, true);
        const auto micStereo = micConfig("test_microphone", 2, {}, 0.0, true);
        if (!micMono.contains("audio.position = [ MONO ]") ||
            !micMono.contains("label = bq_highpass") ||
            !micMono.contains("filter.smart = true") ||
            !micStereo.contains("audio.position = [ FL FR ]") ||
            !micStereo.contains("right_mic_4:Out"))
            qFatal("Microphone filter layouts are invalid");
        Bands maximumCombined(95, Band{1000, 0, 1});
        maximumCombined.last().gain = -6;
        const auto combinedGraph = filterConfig("test_output", maximumCombined);
        const auto combinedControls = filterControls(maximumCombined);
        if (!combinedGraph.contains("right_band_95") || !combinedControls.contains("right_band_95:b0"))
            qFatal("Combined equipment correction graph was truncated");
        MicTuning detailedMic;
        detailedMic.correction = Bands(32, Band{1000, 0, 1});
        detailedMic.correction.last().gain = -6;
        const auto detailedMicGraph = micConfig("test_microphone", 2, detailedMic, 0, false);
        const auto detailedMicControls = micControls(detailedMic, 0, 2);
        if (!detailedMicGraph.contains("right_profile_31") || !detailedMicControls.contains("right_profile_31:b0"))
            qFatal("Microphone correction graph was truncated");
        QByteArray calibrationPcm(kCalibrationRate / 4 * 2, '\0');
        for (int i = 0; i < kCalibrationRate / 4; ++i) {
            const auto sample = int16_t(std::lround(3000.0 *
                std::sin(2.0 * std::numbers::pi * 1000.0 * i / kCalibrationRate)));
            calibrationPcm[2 * i] = char(uint16_t(sample) & 0xff);
            calibrationPcm[2 * i + 1] = char(uint16_t(sample) >> 8);
        }
        if (std::abs(toneAmplitude(calibrationPcm, 1000) - 3000.0) > 5.0 ||
            toneAmplitude(calibrationPcm, 2000) > 10.0)
            qFatal("Calibration tone analysis is inaccurate");
        checkCalibrationClipping(calibrationPcm);
        QByteArray clippedCapture(4096, '\x7f');
        for (int i = 0; i < clippedCapture.size(); i += 2) clippedCapture[i] = '\xff';
        bool rejectedClipping = false;
        try { checkCalibrationClipping(clippedCapture); }
        catch (const std::runtime_error &) { rejectedClipping = true; }
        if (!rejectedClipping) qFatal("Clipped microphone capture was accepted for calibration");
        QTemporaryDir sweepTestDir;
        const auto sweepReference = writeCalibrationSweep(sweepTestDir.filePath("sweep.wav"), -48);
        QByteArray sweepRecording((sweepReference.size() + kCalibrationRate / 10) * 2, '\0');
        for (int i = 0; i < sweepReference.size(); ++i) {
            const auto sample = int16_t(std::lround(sweepReference[i] * 0.5));
            sweepRecording[2 * (i + kCalibrationRate / 10)] = char(uint16_t(sample) & 0xff);
            sweepRecording[2 * (i + kCalibrationRate / 10) + 1] = char(uint16_t(sample) >> 8);
        }
        const auto sweptLevels = analyzeSweep(sweepRecording, QByteArray(24000, '\0'), sweepReference);
        if (sweptLevels.size() != int(kCalibrationFrequencies.size()))
            qFatal("Sweep analysis returned the wrong band count");
        for (const auto &level : sweptLevels)
            if (!level.isDouble() || std::abs(level.toDouble() - 0.5) > 0.12) {
                qWarning("Unexpected synthetic sweep level: %s", qPrintable(QString::fromUtf8(QJsonDocument(sweptLevels).toJson(QJsonDocument::Compact))));
                qFatal("Sweep analysis did not recover a delayed quiet signal");
            }
        const auto rejectedLevels = analyzeSweep(sweepRecording, sweepRecording, sweepReference);
        for (const auto &level : rejectedLevels)
            if (!level.isNull()) qFatal("Background noise was mistaken for a calibration signal");
        for (const auto color : {NoiseColor::Pink, NoiseColor::White, NoiseColor::Brown}) {
            const auto noiseReference = writeCalibrationNoise(sweepTestDir.filePath("noise.wav"), -48, color);
            QByteArray noiseRecording((noiseReference.size() + kCalibrationRate / 3) * 2, '\0');
            for (int i = 0; i < noiseReference.size(); ++i) {
                const auto sample = int16_t(std::lround(noiseReference[i] * 0.5));
                noiseRecording[2 * (i + kCalibrationRate / 3)] = char(uint16_t(sample) & 0xff);
                noiseRecording[2 * (i + kCalibrationRate / 3) + 1] = char(uint16_t(sample) >> 8);
            }
            const auto noiseLevels = analyzeNoise(noiseRecording, QByteArray(24000, '\0'), noiseReference);
            if (noiseLevels.size() != int(kCalibrationFrequencies.size())) qFatal("Noise analysis returned the wrong band count");
            int valid = 0;
            for (const auto &level : noiseLevels) {
                if (level.isNull() && color == NoiseColor::Brown) continue; // brown noise has almost no treble to measure
                if (level.isDouble()) ++valid;
                if (!level.isDouble() || std::abs(level.toDouble() - 0.5) > 0.08) {
                    qWarning("Unexpected synthetic noise level: %s", qPrintable(QString::fromUtf8(QJsonDocument(noiseLevels).toJson(QJsonDocument::Compact))));
                    qFatal("Noise analysis did not recover a delayed attenuated signal");
                }
            }
            if (valid < 6) qFatal("Noise analysis measured too few bands");
            for (const auto &level : analyzeNoise(noiseRecording, noiseRecording, noiseReference))
                if (!level.isNull()) qFatal("Background noise was mistaken for a calibration noise signal");
        }
        QJsonArray trialLevels{50.0, 80.0, 100.0, 150.0, 200.0, 300.0, 400.0, 500.0,
                               600.0, 700.0, 800.0, 900.0};
        auto trialSuggestion = calibrationSuggestion(QJsonObject{{"levels", trialLevels}}, defaultBands(15));
        if (!trialSuggestion || trialSuggestion->changed < 2 ||
            trialSuggestion->bands[3].gain <= 0.0)
            qFatal("Calibration suggestion was not generated");
        QVector<double> testLevels;
        double testPeak = 0.0;
        int levelUpdates = 0;
        spectrumTest.onLevels = [&](const QVector<double> &levels, double peak) {
            testLevels = levels;
            testPeak = peak;
            ++levelUpdates;
        };
        QByteArray tone(4096 * 4, '\0');
        for (int i = 0; i < 4096; ++i) {
            const auto sample = int16_t(std::lround(8192.0 *
                std::sin(2.0 * std::numbers::pi * 100.0 * i / 48000.0)));
            for (int channel = 0; channel < 2; ++channel) {
                tone[i * 4 + channel * 2] = char(uint16_t(sample) & 0xff);
                tone[i * 4 + channel * 2 + 1] = char(uint16_t(sample) >> 8);
            }
        }
        spectrumTest.analyzePcmForTest(tone);
        if (testLevels.size() != kDefaultBands || testLevels[3] < 0.15 ||
            std::abs(testPeak - 0.25) > 0.01)
            qFatal("FFT level analysis failed");
        spectrumTest.analyzePcmForTest(tone.left(2048 * 4));
        if (levelUpdates != 2) qFatal("Overlapping FFT window did not refresh");
        spectrumTest.analyzePcmForTest(QByteArray{});
        if (levelUpdates != 2) qFatal("Level display refreshed without new audio");
        spectrumTest.setProfile(defaultBands(kDefaultBands), 6.0);
        spectrumTest.analyzePcmForTest(tone.left(2048 * 4));
        if (std::abs(testPeak - 0.5) > 0.03 || testLevels[3] < 0.3)
            qFatal("Output gain was not reflected in the level estimate");
        // Regression: in a 28-31 band layout the 40 Hz band holds no FFT bin and its meter stayed dead.
        QByteArray lowTone(4096 * 4, '\0');
        for (int i = 0; i < 4096; ++i) {
            const auto sample = int16_t(std::lround(8192.0 * std::sin(2.0 * std::numbers::pi * 40.0 * i / 48000.0)));
            for (int channel = 0; channel < 2; ++channel) {
                lowTone[i * 4 + channel * 2] = char(uint16_t(sample) & 0xff);
                lowTone[i * 4 + channel * 2 + 1] = char(uint16_t(sample) >> 8);
            }
        }
        for (const int count : {28, 29, 30, 31}) {
            spectrumTest.setProfile(defaultBands(count), 0.0);
            spectrumTest.analyzePcmForTest(lowTone);
            qsizetype fortyHz = -1;
            for (qsizetype i = 0; i < defaultBands(count).size(); ++i) if (defaultBands(count)[i].frequency == 40.0) fortyHz = i;
            if (fortyHz < 0 || testLevels.size() != count || testLevels[fortyHz] < 0.1)
                qFatal("The 40 Hz band meter stays silent for a 40 Hz tone");
        }
        spectrumTest.setProfile(defaultBands(kDefaultBands), 0.0);
        QByteArray leftOnly = tone;
        for (int i = 0; i < 4096; ++i) {
            leftOnly[i * 4 + 2] = '\0';
            leftOnly[i * 4 + 3] = '\0';
        }
        spectrumTest.setProfile(defaultBands(kDefaultBands), 0.0, 100);
        spectrumTest.analyzePcmForTest(leftOnly);
        if (testPeak > 0.001) qFatal("Muted left channel still raises the overall level");
        spectrumTest.setProfile(defaultBands(kDefaultBands), 0.0, -100);
        spectrumTest.analyzePcmForTest(leftOnly);
        if (std::abs(testPeak - 0.25) > 0.01)
            qFatal("Balance is missing from the overall level estimate");
        BandLevelMeter peakTest;
        peakTest.resize(11, 140);
        peakTest.setPeakMarkersEnabled(true);
        peakTest.setLevel(-3.0);
        peakTest.setLevel(-20.0);
        const auto withMarker = peakTest.grab().toImage();
        peakTest.setPeakMarkersEnabled(false);
        const auto withoutMarker = peakTest.grab().toImage();
        bool markerVisible = false;
        for (int y = 0; y < withMarker.height(); ++y)
            for (int x = 0; x < withMarker.width(); ++x) {
                const auto color = withMarker.pixelColor(x, y);
                // The marker is drawn in the theme's strongest text color.
                const auto marker = ::soundcurrent::theme::current().strong;
                if (color != withoutMarker.pixelColor(x, y) && std::abs(color.red() - marker.red()) < 56 &&
                    std::abs(color.green() - marker.green()) < 56 && std::abs(color.blue() - marker.blue()) < 56)
                    markerVisible = true;
            }
        if (!markerVisible) qFatal("Peak marker did not follow its toggle");
        OverallLevelMeter overallTest;
        overallTest.resize(200, 16);
        overallTest.setPeakMarkersEnabled(true);
        overallTest.setLevel(-3.0);
        overallTest.setLevel(-20.0);
        const auto overallWithMarker = overallTest.grab().toImage();
        overallTest.setPeakMarkersEnabled(false);
        const auto overallWithoutMarker = overallTest.grab().toImage();
        if (overallWithMarker == overallWithoutMarker)
            qFatal("Overall meter peak marker did not follow its toggle");
        if (builtinShapes().size() < 30) qFatal("Preset library is incomplete");
        if (testWindow.windowTitle() != "SoundCurrent Studio") qFatal("Window title is missing");
        for (const auto *label : testWindow.findChildren<QLabel *>()) {
            if (label->text() == "SoundCurrent Studio" ||
                label->text() == "Shape your sound with an adjustable parametric equalizer.")
                qFatal("Removed in-window heading is still visible");
        }
        auto findSpin = [&testWindow](const QString &name) {
            for (auto *spin : testWindow.findChildren<QSpinBox *>())
                if (spin->accessibleName() == name) return spin;
            return static_cast<QSpinBox *>(nullptr);
        };
        auto findDouble = [&testWindow](const QString &name) {
            for (auto *spin : testWindow.findChildren<QDoubleSpinBox *>())
                if (spin->accessibleName() == name) return spin;
            return static_cast<QDoubleSpinBox *>(nullptr);
        };
        auto *count = findSpin("Number of equalizer bands");
        auto *frequency = findDouble("Selected band frequency");
        auto *gain = findDouble("Selected band gain");
        auto *q = findDouble("Selected band filter Q");
        if (!count || !frequency || !gain || !q) qFatal("UI controls missing");
        QComboBox *presets = nullptr;
        for (auto *combo : testWindow.findChildren<QComboBox *>())
            if (combo->accessibleName() == "Listening preset") presets = combo;
        if (!presets) qFatal("Preset menu is missing");
        QPushButton *quit = nullptr;
        for (auto *button : testWindow.findChildren<QPushButton *>())
            if (button->accessibleName() == "Quit SoundCurrent Studio") quit = button;
        if (!quit) qFatal("Quit button is missing");
        auto *showResponse=testWindow.findChild<QCheckBox *>("showResponseGraph");
        auto *response=dynamic_cast<CurveWidget *>(testWindow.findChild<QWidget *>("responseGraph"));
        if(!showResponse || !response || response->minimumHeight()<220)qFatal("Response graph controls or larger height missing");
        showResponse->setChecked(false);
        if(!response->isHidden())qFatal("Response graph did not hide");
        {
            auto reopened=std::make_unique<MainWindow>(false, true);
            if(!reopened->findChild<QWidget *>("responseGraph")->isHidden())qFatal("Response graph visibility was not remembered");
        }
        showResponse->setChecked(true);
        auto rangeProbe=std::make_unique<CurveWidget>();
        auto boosted=builtinProfile("Flat",31);for(auto &band:boosted){band.gain=12;band.q=.3;}
        rangeProbe->setBands(boosted,0);
        if(rangeProbe->displayedRange()<=15)qFatal("Response graph clipped overlapping filter boosts");
        rangeProbe->setBands(builtinProfile("Flat",15),0);
        if(rangeProbe->displayedRange()!=15)qFatal("Response graph did not restore its automatic default range");

        QCheckBox *power = nullptr;
        for (auto *check : testWindow.findChildren<QCheckBox *>())
            if (check->accessibleName() == "Equalizer on or off") power = check;
        if (!power || power->objectName() != "powerToggle") qFatal("Power cartouche is missing");
        QComboBox *microphoneInput = nullptr;
        for (auto *combo : testWindow.findChildren<QComboBox *>())
            if (combo->accessibleName() == "Microphone input device") microphoneInput = combo;
        if (!microphoneInput) qFatal("Microphone device selection is missing");
        if (microphoneInput->count() == 1 && microphoneInput->itemText(0) != "Plug in your microphone to select a microphone profile")
            qFatal("Missing microphone connection prompt");
        QPushButton *calibrationStart = nullptr, *calibrationStop = nullptr;
        for (auto *button : testWindow.findChildren<QPushButton *>()) {
            if (button->accessibleName() == "Measure speaker room and microphone response") calibrationStart = button;
            if (button->text() == "Stop tones") calibrationStop = button;
        }
        if (!calibrationStart || !calibrationStop || calibrationStop->isEnabled())
            qFatal("Calibration start or stop control is invalid");
        QComboBox *calibrationMode = nullptr;
        for (auto *combo : testWindow.findChildren<QComboBox *>())
            if (combo->accessibleName() == "Calibration test signal") calibrationMode = combo;
        if (!calibrationMode || calibrationMode->currentData().toString() != "sweep" ||
            calibrationMode->findData("tones") < 0)
            qFatal("Quiet sweep is not the default calibration signal");
        QSpinBox *calibrationLevel = nullptr;
        for (auto *spin : testWindow.findChildren<QSpinBox *>())
            if (spin->accessibleName() == "Calibration tone level") calibrationLevel = spin;
        if (!calibrationLevel || calibrationLevel->minimum() != -54 ||
            calibrationLevel->maximum() != -5 || calibrationLevel->value() != -24)
            qFatal("Calibration level limits or default are invalid");
        int micControlsFound = 0;
        for (auto *slider : testWindow.findChildren<QSlider *>())
            if (slider->accessibleName().startsWith("Microphone ")) ++micControlsFound;
        if (micControlsFound != 5) qFatal("Microphone tone and gain controls are missing");
        QSlider *outputGain = nullptr;
        QSlider *balance = nullptr;
        for (auto *slider : testWindow.findChildren<QSlider *>()) {
            if (slider->accessibleName() == "Post gain after equalization") outputGain = slider;
            if (slider->accessibleName() == "Left right balance") balance = slider;
        }
        if (!outputGain || outputGain->minimum() != -120 || outputGain->maximum() != 24 ||
            !balance || balance->minimum() != -100 || balance->maximum() != 100)
            qFatal("Post gain or balance slider is missing");
        bool overallMeter = false;
        for (auto *widget : testWindow.findChildren<QWidget *>())
            if (dynamic_cast<OverallLevelMeter *>(widget)) overallMeter = true;
        if (!overallMeter) qFatal("Overall level indicator is missing");
        auto *levelRefresh = findSpin("Level indicator refresh interval");
        if (!levelRefresh || levelRefresh->minimum() != 1 || levelRefresh->maximum() != 100 ||
            levelRefresh->singleStep() != 1)
            qFatal("Level refresh control is missing");
        QCheckBox *peakMarkers = nullptr;
        for (auto *check : testWindow.findChildren<QCheckBox *>())
            if (check->accessibleName() == "Show peak markers on frequency levels") peakMarkers = check;
        if (!peakMarkers) qFatal("Peak marker toggle is missing");
        if (presets->currentText() != "Flat") qFatal("Flat is not the default preset");
        presets->setCurrentIndex(presets->findData("Balanced"));
        {
            auto reopened = std::make_unique<MainWindow>(false, true);
            bool restoredSelection = false;
            for (auto *combo : reopened->findChildren<QComboBox *>())
                if (combo->findData("Balanced") >= 0)
                    restoredSelection = combo->currentData().toString() == "Balanced";
            if (!restoredSelection) qFatal("Reopened UI lost the listening preset");
            // Verify persisted stable ID and actual bands, independently of captions.
            const auto state = QJsonDocument::fromJson(QSettings().value("listening/state").toByteArray()).object();
            if (state.value("preset").toString() != "Balanced" ||
                state.value("bands").toArray() != serializeBands(builtinProfile("Balanced", kDefaultBands)))
                qFatal("Listening preset did not survive reopen");
        }
        gain->setValue(3.5);
        {
            auto reopened = std::make_unique<MainWindow>(false, true);
            bool custom = false;
            for (auto *combo : reopened->findChildren<QComboBox *>())
                if (combo->findData("Balanced") >= 0)
                    custom = combo->currentData().toString() == "Custom";
            if (!custom) qFatal("Edited curve lost Custom identity on reopen");
        }
        count->setValue(9);
        presets->setCurrentIndex(presets->findData("Balanced"));
        {
            auto reopened = std::make_unique<MainWindow>(false, true);
            bool nineBands = false;
            for (auto *spin : reopened->findChildren<QSpinBox *>())
                if (spin->accessibleName() == "Number of equalizer bands") nineBands = spin->value() == 9;
            if (!nineBands) qFatal("Structured nine-band state was mistaken for legacy gains");
            for (auto *combo : reopened->findChildren<QComboBox *>())
                if (combo->findData("Balanced") >= 0 && combo->currentData().toString() != "Balanced")
                    qFatal("Nine-band preset identity did not survive reopen");
        }
        count->setValue(kDefaultBands);
        if (applicationLogo().isNull() || applicationLogo().pixmap(22, 22).isNull() ||
            !applicationLogo().name().isEmpty()) qFatal("Embedded tray logo is missing or theme-dependent");
        QSettings().setValue("listening/state", QByteArray("{invalid"));
        {
            auto reopened = std::make_unique<MainWindow>(false, true);
            for (auto *combo : reopened->findChildren<QComboBox *>())
                if (combo->findData("Balanced") >= 0 && combo->currentData().toString() != "Flat")
                    qFatal("Invalid saved listening state did not fall back to Flat");
        }
        presets->setCurrentIndex(presets->findData("Flat"));
        if (presets->findText("Loudness") < 0) qFatal("Loudness preset is missing");
        if (presets->findText("Entertainment") >= 0) qFatal("Category title appears as a preset");
        for (auto it = builtinShapes().begin(); it != builtinShapes().end(); ++it) {
            if (presets->findText(it.key()) < 0) qFatal("A built-in preset is missing from the menu");
            presets->setCurrentText(it.key());
            if (std::abs(gain->value() - builtinProfile(it.key(), kDefaultBands).first().gain) > 0.11)
                qFatal("A built-in preset did not update the band controls");
        }
        presets->setCurrentText("Flat");
        testWindow.show();
        app.processEvents();
        testWindow.selfTestBandScaling();
        testWindow.selfTestCompleteSetup();
        testWindow.selfTestAnalysisIdle();
        testWindow.selfTestPlaybackLayout();
        if (auto *display = testWindow.screen()) {
            const auto available = display->availableGeometry();
            if (testWindow.width() > available.width() || testWindow.height() > available.height())
                qFatal("Window exceeds the display size");
        }
        if (qEnvironmentVariableIsSet("SOUNDCURRENT_SCREENSHOT"))
            testWindow.grab().save(qEnvironmentVariable("SOUNDCURRENT_SCREENSHOT"));
        presets->showPopup();
        app.processEvents();
        if (presets->maxVisibleItems() != 12 ||
            presets->view()->verticalScrollBar()->maximum() <= 0)
            qFatal("Preset menu does not scroll");
        presets->hidePopup();
        testWindow.hide();
        presets->setCurrentText("Deep Bass");
        if (gain->value() < 6.0) qFatal("Deep Bass preset did not change the bands");
        presets->setCurrentText("Flat");
        if (gain->value() != 0.0) qFatal("Flat preset did not reset the bands");
        auto bandSliderCount = [&testWindow] {
            int total = 0;
            for (auto *slider : testWindow.findChildren<QSlider *>())
                if (slider->accessibleName().startsWith("Band ") &&
                    slider->accessibleName().endsWith(" gain")) ++total;
            return total;
        };
        count->setValue(31);
        if (bandSliderCount() != 31) qFatal("31-band layout failed");
        int levelCount = 0;
        for (auto *widget : testWindow.findChildren<QWidget *>())
            if (dynamic_cast<BandLevelMeter *>(widget)) ++levelCount;
        if (levelCount != 31) qFatal("Level indicators are missing");
        frequency->setValue(22);
        gain->setValue(4);
        q->setValue(1.8);
        if (frequency->value() != 22 || gain->value() != 4 || q->value() != 1.8)
            qFatal("Selected-band editing failed");
        count->setValue(15);
        if (bandSliderCount() != 15) qFatal("Band-count change failed");
        QPushButton *lock = nullptr, *undo = nullptr, *redo = nullptr;
        for (auto *button : testWindow.findChildren<QPushButton *>()) {
            if (button->accessibleName() == "Lock equalizer settings") lock = button;
            if (button->accessibleName() == "Undo last equalizer change") undo = button;
            if (button->accessibleName() == "Redo last undone equalizer change") redo = button;
        }
        if (!lock || !undo || !redo) qFatal("Lock, Undo or Redo control is missing");
        auto firstBandSlider = [&testWindow] {
            for (auto *slider : testWindow.findChildren<QSlider *>())
                if (slider->accessibleName() == "Band 1 gain") return slider;
            return static_cast<QSlider *>(nullptr);
        };
        presets->setCurrentText("Flat");
        auto *band = firstBandSlider();
        if (!band) qFatal("First band slider is missing");
        band->setValue(2);
        band->setValue(4);
        band->setValue(6);
        if (!undo->isEnabled() || std::abs(gain->value() - 0.6) > 0.01) qFatal("EQ change was not recorded for Undo");
        undo->click();
        band = firstBandSlider();
        if (!band || band->value() != 0 || presets->currentText() != "Flat")
            qFatal("Undo did not restore the previous band and preset");
        if (!redo->isEnabled()) qFatal("Undo did not make Redo available");
        redo->click();
        if (firstBandSlider()->value() != 6 || redo->isEnabled() || !undo->isEnabled())
            qFatal("Redo did not restore the undone band change");
        undo->click();
        if (firstBandSlider()->value() != 0 || presets->currentText() != "Flat")
            qFatal("Undo after Redo did not restore the band");
        {
            auto *pages = testWindow.findChild<QTabWidget *>("mainPages");
            QShortcut *redoKey = nullptr;
            for (auto *shortcut : testWindow.findChildren<QShortcut *>())
                if (shortcut->key() == QKeySequence(QKeySequence::Redo)) redoKey = shortcut;
            if (!pages || !redoKey) qFatal("Pages or the Redo shortcut are missing");
            pages->setCurrentIndex(2);
            emit redoKey->activated();
            pages->setCurrentIndex(0);
            if (firstBandSlider()->value() != 0 || !redo->isEnabled())
                qFatal("The Redo shortcut changed the Equalizer page while another page was shown");
            emit redoKey->activated();
            if (firstBandSlider()->value() != 6) qFatal("The Redo shortcut did not act on the Equalizer page");
            undo->click();
        }
        {   // Double-clicking the graph adds a band; a double-click on a point does not.
            auto *graph = dynamic_cast<CurveWidget *>(testWindow.findChild<QWidget *>("responseGraph"));
            if (!graph) qFatal("Response graph is missing");
            const QRectF plot(50, 12, graph->width() - 66, graph->height() - 31);
            auto doubleClick = [graph](QPointF at) {
                QMouseEvent event(QEvent::MouseButtonDblClick, at, graph->mapToGlobal(at), Qt::LeftButton, Qt::LeftButton, Qt::NoModifier);
                QCoreApplication::sendEvent(graph, &event);
            };
            auto xFor = [&plot](double hz) { return plot.left() + std::log(hz / 20.0) / std::log(1000.0) * plot.width(); };
            const int before = count->value();
            doubleClick(QPointF(xFor(1000), plot.center().y()));
            if (count->value() != before) qFatal("Double-clicking a band point added a band");
            doubleClick(QPointF(xFor(3150), plot.center().y() - plot.height() / 4));
            if (count->value() != before + 1 || bandSliderCount() != before + 1 || !undo->isEnabled())
                qFatal("Double-clicking the graph did not add a band");
            if (gain->value() <= 0 || frequency->value() < 2600 || frequency->value() > 3800)
                qFatal("The added band is not where the graph was double-clicked");
            undo->click();
            if (count->value() != before || bandSliderCount() != before)
                qFatal("Undo did not remove the added band");
            // A refused band says why, once the release that ends the double-click has passed.
            auto release = [graph](QPointF at) {
                QMouseEvent event(QEvent::MouseButtonRelease, at, graph->mapToGlobal(at), Qt::LeftButton, Qt::NoButton, Qt::NoModifier);
                QCoreApplication::sendEvent(graph, &event);
            };
            const QString tooClose = "That spot is too close to an existing band. Drag that band instead.";
            const QPointF belowBand(xFor(1000), plot.center().y() + plot.height() / 4);
            doubleClick(belowBand);
            if (count->value() != before || graph->pendingTip() != tooClose)
                qFatal("A spot too close to a band was not refused with a reason");
            release(belowBand);
            if (!graph->pendingTip().isEmpty() || QToolTip::text() != tooClose)
                qFatal("The too-close tooltip was not shown after the release");
            graph->explain("immediate");
            if (QToolTip::text() != "immediate" || !graph->pendingTip().isEmpty())
                qFatal("A reason given outside a double-click was not shown at once");
            count->setValue(31);
            const QPointF empty(xFor(3150), plot.center().y() - plot.height() / 4);
            doubleClick(empty);
            if (count->value() != 31 || graph->pendingTip() != "The equalizer already has the most bands (31).")
                qFatal("A band above the limit was not refused with a reason");
            release(empty);
            if (QToolTip::text() != "The equalizer already has the most bands (31).")
                qFatal("The band-limit tooltip was not shown after the release");
            QToolTip::hideText();
            undo->click();
            if (count->value() != before) qFatal("Undo did not restore the band count");
        }
        presets->setCurrentText("Deep Bass");
        if (redo->isEnabled()) qFatal("A new EQ change did not clear Redo");
        undo->click();
        if (presets->currentText() != "Flat" || firstBandSlider()->value() != 0)
            qFatal("Undo did not restore the previous preset");
        redo->click();
        if (presets->currentText() != "Deep Bass") qFatal("Redo did not restore the undone preset");
        undo->click();
        if (presets->currentText() != "Flat") qFatal("Undo after preset Redo failed");
        const int originalOutputGain = outputGain->value();
        outputGain->setValue(-120);
        if (redo->isEnabled()) qFatal("A post gain change did not clear Redo");
        if (QSettings().value("outputGainDb").toDouble() != -60.0)
            qFatal("Low post gain was not saved immediately");
        {
            auto reopened = std::make_unique<MainWindow>(false);
            QSlider *restored = nullptr;
            for (auto *slider : reopened->findChildren<QSlider *>())
                if (slider->accessibleName() == "Post gain after equalization") restored = slider;
            if (!restored || restored->value() != -120)
                qFatal("Low post gain did not survive reopening");
        }
        undo->click();
        if (outputGain->value() != originalOutputGain)
            qFatal("Undo did not restore post gain");
        const int originalBalance = balance->value();
        balance->setValue(originalBalance == balance->maximum()
                              ? originalBalance - 1 : originalBalance + 1);
        undo->click();
        if (balance->value() != originalBalance)
            qFatal("Undo did not restore balance");
        QComboBox *speakers = nullptr;
        for (auto *combo : testWindow.findChildren<QComboBox *>())
            if (combo->accessibleName() == "Speaker model profile") speakers = combo;
        if (!speakers || speakers->count() != speakerProfiles().size() + 1 || speakers->currentData().toString() != "")
            qFatal("Speaker profiles are missing or correction is enabled by default");
        QComboBox *manufacturer=nullptr,*speakerType=nullptr;
        for(auto *combo:testWindow.findChildren<QComboBox *>()){if(combo->accessibleName()=="Speaker manufacturer")manufacturer=combo;if(combo->accessibleName()=="Speaker type")speakerType=combo;}
        if(!manufacturer || !speakerType || manufacturer->count()<200 || speakerType->count()<10 || speakers->count()<1000)qFatal("Full speaker taxonomy missing");
        manufacturer->setCurrentText("JBL");if(speakers->count()<10 || !speakers->currentData().toString().isEmpty())qFatal("Speaker filtering applied a correction");
        const int bookshelf=speakerType->findData("Bookshelf");if(bookshelf<0)qFatal("Stable speaker subtype key missing");
        speakerType->setItemText(bookshelf,QString::fromUtf8("Bibliothèque / 棚型"));speakerType->setCurrentIndex(bookshelf);if(speakers->count()<2)qFatal("Speaker type filtering failed with a localized caption");
        for(int row=1;row<speakers->count();++row){const auto id=speakers->itemData(row).toString();bool matches=false;for(const auto &profile:speakerProfiles())if(profile.id==id)matches=profile.equipmentType=="Bookshelf" && profile.brand=="JBL";if(!matches)qFatal("Speaker filtering used display text instead of the stable key");}
        manufacturer->setCurrentIndex(0);speakerType->setCurrentIndex(0);
        const int kali = speakers->findData("Kali LP-6v2");
        speakers->setCurrentIndex(kali);
        presets->setCurrentText("Bass Boost");
        if (speakers->currentIndex() != kali) qFatal("Listening preset removed speaker correction");
        undo->click();
        if (speakers->currentIndex() != kali) qFatal("Undo preset removed speaker correction");
        undo->click();
        if (!speakers->currentData().toString().isEmpty()) qFatal("Undo did not restore speaker selection");
        speakers->setCurrentIndex(speakers->findData("Kali LP-6v2"));
        manufacturer->setCurrentText("JBL");if(speakers->currentData().toString()!="Kali LP-6v2")qFatal("Browsing changed active correction");
        const int jbl=speakers->findData("JBL 305P Mark ii");if(jbl<0)qFatal("Filtered JBL speaker missing");speakers->setCurrentIndex(jbl);
        manufacturer->setCurrentText("KEF");undo->click();if(speakers->currentData().toString()!="Kali LP-6v2")qFatal("Undo lost filtered speaker");
        undo->click();manufacturer->setCurrentIndex(0);speakerType->setCurrentIndex(0);
        {   // Lock EQ also stops Undo and Redo, by button or shortcut.
            // Space the edits so they stay separate history entries: the Undo
            // target, current value and Redo target must all differ.
            for (const int value : {2, 4, 6}) {
                firstBandSlider()->setValue(value);
                QThread::msleep(500);
            }
            undo->click();
            const int held = firstBandSlider()->value();
            if (held != 4) qFatal("Lock test did not get separate history entries");
            QList<QShortcut *> keys;
            for (auto *shortcut : testWindow.findChildren<QShortcut *>())
                if (shortcut->key() == QKeySequence(QKeySequence::Undo) || shortcut->key() == QKeySequence(QKeySequence::Redo))
                    keys.append(shortcut);
            if (keys.size() < 2) qFatal("Undo or Redo shortcut is missing");
            lock->click();
            if (undo->isEnabled() || redo->isEnabled()) qFatal("Lock left Undo or Redo enabled");
            for (auto *shortcut : keys) {
                emit shortcut->activated();
                if (firstBandSlider()->value() != held) qFatal("Undo or Redo changed a locked equalizer");
            }
            lock->click();
            if (!undo->isEnabled() || !redo->isEnabled()) qFatal("Unlock did not restore Undo and Redo");
            undo->click();
            if (firstBandSlider()->value() != 2) qFatal("Locked shortcuts disturbed the Undo history");
            undo->click();
        }
        {   // Running out of history must not send focus to a field that would
            // take Ctrl+Z, and a disabled button must look disabled.
            int redone = 0, undone = 0;
            redo->setFocus();
            while (redo->isEnabled() && redone < 100) { redo->click(); ++redone; }
            if (!redone || testWindow.focusWidget() != redo->parentWidget())
                qFatal("Running out of Redo moved focus to another control");
            const auto disabledLook = redo->grab().toImage();
            undo->setFocus();
            while (undo->isEnabled() && undone < 100) { undo->click(); ++undone; }
            if (testWindow.focusWidget() != undo->parentWidget())
                qFatal("Running out of Undo moved focus to another control");
            if (redo->grab().toImage() == disabledLook) qFatal("Disabled buttons look enabled");
            for (; undone > redone; --undone) redo->click();
        }
        lock->click();
        if (!lock->isChecked() || firstBandSlider()->isEnabled() || presets->isEnabled() ||
            outputGain->isEnabled() || balance->isEnabled() || speakers->isEnabled())
            qFatal("Lock did not protect playback EQ controls");
        {   // Whichever editing mode is selected must look held while locked.
            const auto *live = testWindow.findChild<QPushButton *>("studioLiveEditing");
            const auto *offline = testWindow.findChild<QPushButton *>("studioOfflineEditing");
            if (!live || !offline) qFatal("Studio mode buttons are missing");
            auto *mode = const_cast<QPushButton *>(live->isChecked() ? live : offline);
            const QColor active(live->isChecked() ? soundcurrent::theme::current().accent : soundcurrent::theme::current().warning);
            const auto image = mode->grab().toImage();
            int bright = 0;
            for (int y = 0; y < image.height(); ++y)
                for (int x = 0; x < image.width(); ++x) bright += image.pixelColor(x, y) == active;
            if (!mode->isChecked() || mode->isEnabled() || bright > image.width() * image.height() / 4)
                qFatal("Locked Studio mode button still looks active");
        }
        lock->click();
        if (!firstBandSlider()->isEnabled()) qFatal("Unlock did not restore editing");
        testWindow.show();
        app.processEvents();
        auto *tabs = testWindow.findChild<QTabWidget *>();
        if (!tabs || tabs->count() != 3 || tabs->currentIndex() != 0 || tabs->tabText(0) != "Equalizer" ||
            tabs->tabText(3-1) != "Analysis && calibration")
            qFatal("Expected Equalizer first and selected, and Analysis && calibration last");
        auto *updateShortcut=testWindow.findChild<QPushButton *>("availableUpdate");
        if(!updateShortcut || !updateShortcut->isHidden())qFatal("Update shortcut is visible without an available update");
        updateShortcut->show();app.processEvents();
        if(updateShortcut->mapTo(&testWindow,QPoint()).x()>=quit->mapTo(&testWindow,QPoint()).x())qFatal("Update shortcut is not left of Quit");
        updateShortcut->hide();app.processEvents();
        auto *outer = qobject_cast<QScrollArea *>(tabs->widget(0));
        auto *settingsPage = testWindow.findChild<QScrollArea *>("applicationSettingsScroll");
        auto *playbackStrip = testWindow.findChild<QWidget *>("persistentPlaybackControls");
        auto *equipmentSetup=testWindow.findChild<QDialog *>("equipmentSetup");
        auto *calibrationSetup=testWindow.findChild<QDialog *>("calibrationSetup");
        auto *microphoneSetup=testWindow.findChild<QDialog *>("microphoneSetup");
        if(!equipmentSetup || !calibrationSetup || !microphoneSetup)qFatal("Setup sections are missing their dialogs");

        if (!outer || !settingsPage || !outer->isAncestorOf(firstBandSlider()) ||
            !outer->isAncestorOf(presets) || outer->isAncestorOf(outputGain) ||
            !equipmentSetup->isAncestorOf(speakers))
            qFatal("Equalizer and configuration controls are on the wrong tabs");
        auto *firstGroup = qobject_cast<QGroupBox *>(outer->widget()->layout()->itemAt(0)->widget());
        if (!firstGroup || firstGroup->title() != "Equalizer")
            qFatal("Equalizer must be at the top of the first page");
        for (auto *combo : testWindow.findChildren<QComboBox *>()) {
            if ((combo->accessibleName() == "Output device" && !playbackStrip->isAncestorOf(combo)) ||
                (combo->accessibleName() == "Calibration test signal" && !calibrationSetup->isAncestorOf(combo)))
                qFatal("The output device is not in the playback strip, or the sweep is outside calibration");
        }
        const auto screenshotDirectory = qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");
        auto settleUi=[&]{
            // Native window/layout messages can arrive after processEvents returns.
            QEventLoop loop;QTimer::singleShot(50,&loop,&QEventLoop::quit);loop.exec();
            testWindow.selfTestQuitVisibility();
        };
        auto checkSelectedBandEditor=[&]{
            auto *editor=testWindow.findChild<QWidget *>("selectedBandEditor");
            if(!editor || editor->height()<editor->minimumSizeHint().height() ||
               !frequency->isVisible() || !gain->isVisible() || !q->isVisible() ||
               frequency->height()<frequency->sizeHint().height() || gain->height()<gain->sizeHint().height() ||
               q->height()<q->sizeHint().height())
                qFatal("Selected-band editor collapsed: row %d/%d; frequency %d/%d visible %d; gain %d/%d visible %d; Q %d/%d visible %d",
                       editor?editor->height():-1,editor?editor->minimumSizeHint().height():-1,
                       frequency->height(),frequency->sizeHint().height(),frequency->isVisible(),
                       gain->height(),gain->sizeHint().height(),gain->isVisible(),q->height(),q->sizeHint().height(),q->isVisible());
        };
        settleUi();checkSelectedBandEditor();
        if (!screenshotDirectory.isEmpty()) {
            testWindow.resize(1050, 920);
            settleUi();checkSelectedBandEditor();
            if (!QDir().mkpath(screenshotDirectory) ||
                !testWindow.grab().save(QDir(screenshotDirectory).filePath("equalizer.png")))
                qFatal("Cannot save equalizer UI test screenshot");
        }
        tabs->setCurrentIndex(2);
        settleUi();
        if (!screenshotDirectory.isEmpty() &&
            !testWindow.grab().save(QDir(screenshotDirectory).filePath("analysis.png")))
            qFatal("Cannot save analysis UI test screenshot");
        tabs->setCurrentIndex(1);settleUi();
        auto *studioLayout=testWindow.findChild<QComboBox *>("studioLayoutSelector");
        if(!studioLayout || !studioLayout->isVisible() || studioLayout->currentText().isEmpty() ||
           studioLayout->height()<studioLayout->sizeHint().height())
            qFatal("Studio layout selector collapsed or hid its selection");
        if (!screenshotDirectory.isEmpty() && !testWindow.grab().save(QDir(screenshotDirectory).filePath("studio.png")))
            qFatal("Cannot save Studio UI screenshot");
        testWindow.selfTestQuitVisibility();
        if(!screenshotDirectory.isEmpty()) {
            auto *workPages=testWindow.findChild<QTabWidget *>("studioWorkPages");
            for(int page=0;page<workPages->count();++page) {workPages->setCurrentIndex(page);settleUi();
                testWindow.grab().save(QDir(screenshotDirectory).filePath(QString("studio-page-%1.png").arg(page)));}
            workPages->setCurrentIndex(0);
        }
        tabs->setCurrentIndex(2);app.processEvents();
        for (const auto *id : {"calibrationSetupOpen", "microphoneSetupOpen", "equipmentSetupOpen"}) {
            auto *launch = testWindow.findChild<QPushButton *>(id);
            auto *tools = testWindow.findChild<QWidget *>("calibrationTools");
            if (!launch || !tools || !tools->isAncestorOf(launch) || !launch->isVisible())
                qFatal("Setup launcher %s is not on the Analysis && calibration page", id);
        }
        {   // Calibration follows the Analysis view: available for graphs, not for the Tuner.
            auto *view = testWindow.findChild<QComboBox *>("analysisView");
            auto *calibrate = testWindow.findChild<QPushButton *>("calibrationSetupOpen");
            const int before = view->currentIndex();
            view->setCurrentIndex(view->findData(int(soundcurrent::analysis::View::Tuner)));app.processEvents();
            if (calibrate->isEnabled() || calibrate->toolTip().isEmpty()) qFatal("Calibration stayed available in the Tuner");
            view->setCurrentIndex(view->findData(int(soundcurrent::analysis::View::Spectrum)));app.processEvents();
            if (!calibrate->isEnabled()) qFatal("Calibration is unavailable in a graph view");
            view->setCurrentIndex(before);app.processEvents();
        }
        {   // Settings opens from the top row as a dialog that leaves the window usable.
            auto *open = testWindow.findChild<QPushButton *>("openApplicationSettings");
            auto *settings = testWindow.findChild<QDialog *>("applicationSettings");
            if (!open || !settings || !open->isVisible() || open->mapTo(&testWindow, QPoint()).x() >= quit->mapTo(&testWindow, QPoint()).x())
                qFatal("Settings button is missing from the top row");
            open->click();app.processEvents();
            if (!settings->isVisible() || settings->isModal()) qFatal("Settings did not open as a non-modal dialog");
            for (const auto *name : {"appearancePanel", "uiLanguage", "startAtLogin", "loopbackSource"}) {
                auto *part = testWindow.findChild<QWidget *>(name);
                if (part && !settings->isAncestorOf(part)) qFatal("%s is not in the Settings dialog", name);
                if (!part && QByteArray(name) != "loopbackSource") qFatal("%s is missing", name);
            }
            if (!settings->findChild<QWidget *>("applicationUpdates"))
                qFatal("Settings dialog has no update controls");
            if (!screenshotDirectory.isEmpty() && !settings->grab().save(QDir(screenshotDirectory).filePath("settings.png")))
                qFatal("Cannot save settings UI test screenshot");
            settings->findChild<QPushButton *>("applicationSettingsClose")->click();app.processEvents();
            if (settings->isVisible()) qFatal("Settings dialog did not close");
        }
        for(auto *setup:{equipmentSetup,microphoneSetup,calibrationSetup}){
            setup->show();app.processEvents();
            if(!setup->isModal() || !setup->isVisible())qFatal("Setup dialog did not open modally");
            setup->hide();app.processEvents();
        }
        tabs->setCurrentIndex(0);
        testWindow.resize(testWindow.width(), 400);
        app.processEvents();
        if (outer->verticalScrollBar()->maximum() <= 0)
            qFatal("Window cannot scroll to the level indicators");
        outer->verticalScrollBar()->setValue(0);
        band = firstBandSlider();
        const int beforeWheel = band->value();
        QWheelEvent wheel(QPointF(5, 5), QPointF(band->mapToGlobal(QPoint(5, 5))),
                          QPoint(), QPoint(0, -120), Qt::NoButton, Qt::NoModifier,
                          Qt::NoScrollPhase, false);
        QCoreApplication::sendEvent(band, &wheel);
        if (band->value() != beforeWheel || outer->verticalScrollBar()->value() <= 0)
            qFatal("Mouse wheel changed an EQ band instead of scrolling the window");
        tabs->setCurrentIndex(2);
        app.processEvents();
        calibrationSetup->show();
        auto *calibrationScroll=calibrationSetup->findChild<QScrollArea *>("calibrationSetupScroll");
        calibrationScroll->setFixedHeight(80);app.processEvents();
        calibrationScroll->verticalScrollBar()->setValue(0);
        const int beforeCalibrationWheel = calibrationLevel->value();
        QWheelEvent settingsWheel(QPointF(5, 5),
                                 QPointF(calibrationLevel->mapToGlobal(QPoint(5, 5))),
                                 QPoint(), QPoint(0, -120), Qt::NoButton, Qt::NoModifier,
                                 Qt::NoScrollPhase, false);
        QCoreApplication::sendEvent(calibrationLevel, &settingsWheel);
        if (calibrationLevel->value() != beforeCalibrationWheel ||
            calibrationScroll->verticalScrollBar()->value() <= 0)
            qFatal("Mouse wheel changed sweep level instead of scrolling its setup dialog");
        calibrationSetup->hide();
        tabs->setCurrentIndex(0);
        {   // Exactly one band shows as selected, through the theme rather than a fixed color.
            int selectedBands = 0;
            for (const auto *button : testWindow.findChildren<QPushButton *>())
                selectedBands += button->property("selectedBand").toBool();
            if (selectedBands != 1) qFatal("Expected one selected band button, found %d", selectedBands);
            QFrame sample;
            sample.resize(60, 40);
            soundcurrent::theme::selfTestThemes(&testWindow, &sample);
        }
        bool quitRequested = false;
        QObject::connect(&app, &QCoreApplication::aboutToQuit, &testWindow,
                         [&quitRequested] { quitRequested = true; });
        testWindow.show();
        QTimer::singleShot(0, quit, &QPushButton::click);
        if (app.exec() != 0 || !quitRequested) qFatal("Quit button did not exit the application");
        qInfo("UI self-test passed with %lld presets and editable 5–31 band layout",
              static_cast<long long>(builtinShapes().size()));
        return 0;
    }
    if (app.arguments().contains("--localization-ui-test")) {
        auto ownedWindow=std::make_unique<MainWindow>(false);
        auto &window=*ownedWindow;
        {   // "Apply changes" restarts in a new language; it is available only after a change.
            auto *apply=window.findChild<QPushButton *>("applyLanguage");auto *languageChoice=window.findChild<QComboBox *>("uiLanguage");
            if(!apply || !languageChoice || apply->isEnabled())qFatal("Language Apply changes button missing or enabled without a change");
            const int was=languageChoice->currentIndex();languageChoice->setCurrentIndex(was==0?1:0);
            if(!apply->isEnabled())qFatal("Changing the language did not enable Apply changes");
            languageChoice->setCurrentIndex(was);
            if(apply->isEnabled())qFatal("Restoring the language left Apply changes enabled");
        }
        // With --check-label-fit, every visible label, button and content-sized drop-down
        // must show its whole text at a typical window size in this language.
        if(app.arguments().contains("--check-label-fit")) {
            const auto problems=soundcurrent::ui::unfittedTextInApplication(&window);
            for(const auto &problem:problems)qWarning().noquote()<<problem;
            if(!problems.isEmpty())qFatal("%lld text controls are too narrow for their text",static_cast<long long>(problems.size()));
            qInfo("Label fit check passed");
        }
        if(QCoreApplication::instance()->property("soundcurrentInterfaceLanguage").toString()!=localization.loaded())
            qFatal("Audio helper language does not follow the loaded interface catalog");
        for (auto *widget : window.findChildren<QWidget *>())
            if (auto *panel = dynamic_cast<soundcurrent::studio::StudioPanel *>(widget)) {panel->selfTestFormatting(); panel->selfTestChannelNames(); panel->selfTestRenderErrors();}
        for(const auto &reason:QStringList{"Unsupported Studio profile schema","Studio profile has an invalid numeric field","Studio profile has an invalid boolean field","Invalid Studio channel count","Invalid Studio profile channel count","Invalid Studio channel name or filters","Too many Studio channel filters","Invalid Studio route","Duplicate Studio route","Invalid route indexes or weight","Invalid route number","Too many Studio routes","Invalid filter type","Shared and channel EQ exceed 96 filters; remove some channel filters","Invalid enhancement parameter count","Invalid enhancement parameter type","Enhancements outside supported ranges"})
            if(soundcurrent::i18n::audioErrorText(reason)!=soundcurrent::i18n::text(reason.toUtf8().constData()))
                qFatal("Studio validation diagnostic missed the localized display boundary");
        // Reject malformed persisted fields before localizing their display diagnostics.
        const auto profileSnapshot=soundcurrent::studio::Session(2).json();
        auto legacyNames = profileSnapshot;
        auto legacyChannels = legacyNames.value("channels").toArray();
        for (int c=0;c<legacyChannels.size();++c) {
            auto row=legacyChannels[c].toObject(); row.remove("nameProvenance"); legacyChannels[c]=row;
        }
        legacyNames["channels"]=legacyChannels;
        auto legacySession=soundcurrent::studio::Session::parse(legacyNames);
        if (!legacySession.defaultNameRole(0).isEmpty() || legacySession.json()!=legacyNames)
            qFatal("Legacy channel names were inferred or rewritten");
        if(soundcurrent::studio::channelNameText(legacySession,0)!=QStringLiteral("Left"))
            qFatal("Legacy matching English channel name was translated");
        auto futureNames=profileSnapshot;auto futureChannels=futureNames.value("channels").toArray();
        auto futureRow=futureChannels[0].toObject();
        futureRow["nameProvenance"]=QJsonObject{{"version",2},{"role","future-role"},{"opaque","%1 / 音声"}};
        futureChannels[0]=futureRow;futureNames["channels"]=futureChannels;
        auto futureSession=soundcurrent::studio::Session::parse(futureNames);
        if (!futureSession.defaultNameRole(0).isEmpty() || futureSession.json()!=futureNames)
            qFatal("Unknown channel name metadata was applied or lost");
        if(soundcurrent::studio::channelNameText(futureSession,0)!=QStringLiteral("Left"))
            qFatal("Unknown channel name metadata changed displayed text");
        auto defaultSession=soundcurrent::studio::Session::parse(profileSnapshot);
        if(defaultSession.defaultNameRole(0)!="left" || defaultSession.defaultNameRole(1)!="right")
            qFatal("Default channel role did not survive save/reopen");
        defaultSession.names[0]="Custom %1 / 音声";
        if(!defaultSession.defaultNameRole(0).isEmpty())qFatal("Stale metadata overrode custom channel text");
        const QStringList profileKeys={"schema","postGain","offline"};
        const QStringList profileReasons={"Unsupported Studio profile schema","Studio profile has an invalid numeric field","Studio profile has an invalid boolean field"};
        for(int index=0;index<profileKeys.size();++index) {
            auto malformed=profileSnapshot;
            if(index==0)malformed[profileKeys[index]]=99;
            else if(index==1)malformed[profileKeys[index]]=QStringLiteral("1,5");
            else malformed[profileKeys[index]]=QStringLiteral("true");
            const auto unchanged=malformed;bool rejected=false;
            try {soundcurrent::studio::Session::parse(malformed);}
            catch(const std::exception &error) {
                rejected=true;const auto reason=QString::fromUtf8(error.what());
                if(reason!=profileReasons[index] || soundcurrent::i18n::audioErrorText(reason)!=soundcurrent::i18n::text(reason.toUtf8().constData()))
                    qFatal("Session rejection changed invariant diagnostics or missed translation");
            }
            if(!rejected || malformed!=unchanged)qFatal("Locale reinterpreted or rewrote malformed Studio profile data");
        }
        const auto expectOwnedRejection=[&](const char *expected,const auto &operation) {
            bool rejected=false;
            try {operation();}catch(const std::exception &error) {
                rejected=true;const auto reason=QString::fromUtf8(error.what());
                const auto displayed=soundcurrent::i18n::audioErrorText(reason);
                const auto expectedDisplay=soundcurrent::i18n::text(expected);
                if(reason!=QString::fromUtf8(expected) || displayed!=expectedDisplay) {
                    // Hex preserves exact UTF-8 diagnostics in Windows CI logs. These
                    // strings come only from this bounded, synthetic validation test.
                    qFatal("Owned Studio validation mismatch: expected=%s actual=%s displayed=%s expectedDisplay=%s",
                           QByteArray(expected).toHex().constData(), reason.toUtf8().toHex().constData(),
                           displayed.toUtf8().toHex().constData(), expectedDisplay.toUtf8().toHex().constData());
                }
            }
            if(!rejected)qFatal("Malformed Studio setup was accepted");
        };
        expectOwnedRejection("Invalid Studio channel count",[]{soundcurrent::studio::Session invalid(0);});
        expectOwnedRejection("Invalid Studio channel count",[]{soundcurrent::studio::Session invalid(soundcurrent::studio::maxChannels+1);});
        const auto rejectProfile=[&](QJsonObject malformed,const char *reason) {
            const auto original=malformed;
            expectOwnedRejection(reason,[&]{soundcurrent::studio::Session::parse(malformed);});
            if(malformed!=original)qFatal("Studio validation rewrote malformed saved data");
        };
        auto malformedChannels=profileSnapshot;malformedChannels["channels"]=QJsonArray{};
        rejectProfile(malformedChannels,"Invalid Studio profile channel count");
        const auto validChannel=profileSnapshot["channels"].toArray().first().toObject();
        const auto rejectChannel=[&](const QJsonObject &row,const char *reason) {
            auto malformed=profileSnapshot;auto channels=malformed["channels"].toArray();channels[0]=row;malformed["channels"]=channels;
            rejectProfile(malformed,reason);
        };
        auto row=validChannel;row["name"]=QString();rejectChannel(row,"Invalid Studio channel name or filters");
        row=validChannel;row["bands"]=QStringLiteral("not an array");rejectChannel(row,"Invalid Studio channel name or filters");
        const QJsonObject filter{{"frequency",1000},{"gain",0},{"q",1},{"type",0}};
        QJsonArray tooManyFilters;for(std::size_t i=0;i<=soundcurrent::kMaxProcessingBands;++i)tooManyFilters.append(filter);
        row=validChannel;row["bands"]=tooManyFilters;rejectChannel(row,"Too many Studio channel filters");
        auto fractionalFilter=filter;fractionalFilter["type"]=.5;
        row=validChannel;row["bands"]=QJsonArray{fractionalFilter};rejectChannel(row,"Invalid filter type");
        // Wrap a single edge explicitly: brace-initializing QJsonArray from
        // another QJsonArray can select its copy constructor and flatten it.
        const auto singleRoute=[](const QJsonArray &edge) {
            QJsonArray rows;rows.append(QJsonValue(edge));
            if(rows.size()!=1 || !rows[0].isArray() || rows[0].toArray()!=edge)
                qFatal("Studio route fixture lost its nested edge");
            return rows;
        };
        const auto rejectRoutes=[&](const QJsonArray &routes,const char *reason) {
            auto malformed=profileSnapshot;malformed["routing"]=routes;rejectProfile(malformed,reason);
        };
        rejectRoutes(singleRoute(QJsonArray{0,0}),"Invalid Studio route");
        rejectRoutes(QJsonArray{QJsonArray{0,0,1},QJsonArray{0,0,.5}},"Duplicate Studio route");
        rejectRoutes(singleRoute(QJsonArray{2,0,1}),"Invalid route indexes or weight");
        rejectRoutes(singleRoute(QJsonArray{0,.5,1}),"Invalid route indexes or weight");
        rejectRoutes(singleRoute(QJsonArray{0,0,5}),"Invalid route indexes or weight");
        rejectRoutes(singleRoute(QJsonArray{0,0,QStringLiteral("1,5")}),"Invalid route number");
        QJsonArray tooManyRoutes;for(int i=0;i<5;++i)tooManyRoutes.append(QJsonArray{0,0,1});
        rejectRoutes(tooManyRoutes,"Too many Studio routes");
        auto malformedEffects=profileSnapshot;malformedEffects["enhancements"]=QJsonArray{0};
        rejectProfile(malformedEffects,"Invalid enhancement parameter count");
        auto values=profileSnapshot["enhancements"].toArray();values[0]=true;malformedEffects["enhancements"]=values;
        rejectProfile(malformedEffects,"Invalid enhancement parameter type");
        values=profileSnapshot["enhancements"].toArray();values[0]=2;malformedEffects["enhancements"]=values;
        rejectProfile(malformedEffects,"Enhancements outside supported ranges");
        soundcurrent::studio::Session crowded(2);crowded.engine.channels[0].bands.assign(soundcurrent::kMaxProcessingBands,{1000,0,1});
        const auto beforeCrowded=crowded.json();const std::array<soundcurrent::EqBand,1> sharedFilter{{{1000,0,1}}};
        expectOwnedRejection("Shared and channel EQ exceed 96 filters; remove some channel filters",[&]{crowded.effective(sharedFilter);});
        if(crowded.json()!=beforeCrowded)qFatal("Combined EQ rejection changed saved filters");
        auto weighted=profileSnapshot;weighted["routing"]=singleRoute(QJsonArray{0,1,-.5});
        if(soundcurrent::studio::Session::parse(weighted).json()!=weighted)qFatal("Locale changed a valid signed routing coefficient");
        if(soundcurrent::studio::Session::parse(profileSnapshot).json()!=profileSnapshot)
            qFatal("Localized session validation changed a valid saved profile");
        QComboBox *speakerTaxonomy=nullptr;
        for(auto *combo:window.findChildren<QComboBox *>())
            if(combo->accessibleName()==SC_TR("Speaker type"))speakerTaxonomy=combo;
        if(!speakerTaxonomy)qFatal("Localized speaker taxonomy missing");
        for(const auto &key:QStringList{"Bookshelf","Center","Floorstanding","In-wall","Unclassified","Cinema","Column","Constant beamwidth","Omnidirectional","Outdoor","Panel","Portable PA","Soundbar","Surround","Touring PA"}) {
            const int row=speakerTaxonomy->findData(key);
            if(row<0 || speakerTaxonomy->itemText(row)!=soundcurrent::i18n::equipmentTypeText(key))
                qFatal("Localized taxonomy lost caption or stable key");
        }
        int sonyCount = 0;
        for (const auto &profile : speakerProfiles()) if (profile.name == "Sony SS-CS5") ++sonyCount;
        if (sonyCount != 1) qFatal("Expected one canonical Sony SS-CS5 profile");
        window.show();
        window.selfTestPlaybackLayout();
        auto *preset=window.findChild<QComboBox *>("localizedPresetSelector");
        if(!preset || preset->currentData().toString()!="Flat") qFatal("Localized preset lost its stable ID");
        for (auto *combo : window.findChildren<QComboBox *>())
            if (combo->accessibleName() == SC_TR("Speaker model profile") || combo->accessibleName() == SC_TR("Amplifier model profile"))
                if (!combo->currentData().toString().isEmpty()) qFatal("First startup selected an equipment correction");
        QDoubleSpinBox *selectedGain=nullptr;
        for(auto *spin:window.findChildren<QDoubleSpinBox *>())
            if(spin->accessibleName()==SC_TR("Selected band gain"))selectedGain=spin;
        if(!selectedGain || selectedGain->value()!=0)qFatal("Localized Flat preset has nonzero gain");
        preset->setCurrentIndex(preset->findData("Night Listening"));
        if(preset->currentData().toString()!="Night Listening") qFatal("Localized preset selection changed its ID");
        const auto expected=builtinProfile("Night Listening",kDefaultBands).front().gain;
        if(std::abs(selectedGain->value()-expected)>0.1)qFatal("Translated preset name blocked its EQ change");
        preset->setCurrentIndex(preset->findData("Flat"));
        if(selectedGain->value()!=0) qFatal("Localized Flat reset failed");
        selectedGain->setValue(1.5);
        if(preset->currentData().toString()!=QStringLiteral("Custom") || preset->currentText()!=SC_TR("Custom"))
            qFatal("Editing a localized band lost the Custom preset stable ID");
        preset->setCurrentIndex(preset->findData("Flat"));
        if(selectedGain->value()!=0) qFatal("Flat reset after a Custom edit failed");
        auto *language=window.findChild<QComboBox *>("uiLanguage");
        auto *format=window.findChild<QComboBox *>("formatLocale");
        if(!language || !format || format->count()<100) qFatal("Locale selection is missing");
        QSlider *postGain=nullptr;QLabel *postGainValue=nullptr;
        for(auto *slider:window.findChildren<QSlider *>())
            if(slider->accessibleName()==SC_TR("Post gain after equalization"))postGain=slider;
        for(auto *label:window.findChildren<QLabel *>())
            if(label->accessibleName()==SC_TR("Post gain value in decibels"))postGainValue=label;
        if(!postGain || !postGainValue)qFatal("Post gain controls missing");
        const int originalPostGain=postGain->value();postGain->setValue(3);
        if(!postGainValue->text().contains(QLocale().toString(1.5,'f',1)))
            qFatal("Moving post gain lost the selected regional number format");
        postGain->setValue(originalPostGain);

        QSlider *balanceSlider=nullptr;QLabel *balanceCaption=nullptr;
        for(auto *slider:window.findChildren<QSlider *>())
            if(slider->accessibleName()==SC_TR("Left right balance"))balanceSlider=slider;
        for(auto *label:window.findChildren<QLabel *>())
            if(label->accessibleName()==SC_TR("Balance position"))balanceCaption=label;
        if(!balanceSlider || !balanceCaption)qFatal("Balance controls missing");
        const int originalBalance=balanceSlider->value();
        for(int position:{-37,0,42}) {
            balanceSlider->setValue(position);
            if(position==0 ? balanceCaption->text()!=SC_TR("Center") :
               !balanceCaption->text().contains(QLocale().toString(position<0?-position:position)+QLocale().percent()))
                qFatal("Moving balance lost regional digits or percent symbol");
        }
        balanceSlider->setValue(originalBalance);

        for(int i=0;i<5;++i) {
            auto *slider=window.findChild<QSlider *>(QString("enhancementAmount%1").arg(i));
            auto *label=window.findChild<QLabel *>(QString("enhancementValue%1").arg(i));
            if(!slider || !label) qFatal("Enhancement amount controls are missing");
            const int previous=slider->value();
            slider->setValue(previous==41 ? 42 : 41);
            if(label->text()!=QLocale().toString(slider->value())+QLocale().percent())
                qFatal("Enhancement amount lost regional digits or percent symbol");
            slider->setValue(previous);
        }
        // Imported text may itself contain placeholder-looking tokens. Rendering
        // must translate application prose without modifying that supplied data.
        const QString fixtureName=QString::fromUtf8("Model %1 %2 混合");
        const QString fixtureConditions=QString::fromUtf8("Load %1 / room %2 — original conditions");
        const QString fixtureSource="https://example.invalid/a%20b?x=%25";
        const QString fixtureFilters="[{\"type\":\"PK\",\"frequency\":50,\"gain\":-2.5}]";
        const auto previewText=soundcurrent::i18n::amplifierPreviewText(fixtureName,fixtureConditions,fixtureSource);
        const auto detailsText=soundcurrent::i18n::amplifierDetailsText(fixtureName,fixtureConditions,fixtureSource,fixtureFilters);
        for(const auto &rendered:{previewText,detailsText}) {
            if(!rendered.contains(fixtureName) || !rendered.contains(fixtureConditions) || !rendered.contains(fixtureSource))
                qFatal("Amplifier display modified imported names, conditions or URL");
            if(!rendered.contains(SC_TR("Measurement conditions: %1").arg(soundcurrent::i18n::equipmentDisplayData(fixtureConditions))))
                qFatal("Amplifier measurement conditions lost translation");
            if(!rendered.contains(SC_TR("Source: %1").arg(soundcurrent::i18n::equipmentDisplayData(fixtureSource,true))))
                qFatal("Amplifier source label lost translation or URL direction isolation");
        }
        if(!detailsText.contains(fixtureFilters) || !detailsText.contains(SC_TR("Correction filters:")) ||
           !previewText.contains(SC_TR("Apply only if these conditions match your system.")))
            qFatal("Amplifier filter details or apply warning are missing");
        const auto speakerHeader=soundcurrent::i18n::speakerDetailsHeader(fixtureName,fixtureConditions);
        if(!speakerHeader.contains(fixtureName) || !speakerHeader.contains(fixtureConditions) ||
           !speakerHeader.contains(SC_TR("Measurement: %1").arg(soundcurrent::i18n::equipmentDisplayData(fixtureConditions))))
            qFatal("Speaker details modified attribution or lost measurement translation");
        const auto speakerRow=soundcurrent::i18n::speakerFilterLine(1250.5,-2.5,.707,SC_TR("Low-shelf filter"));
        for(const auto &token:{QLocale().toString(1250.5,'g',6)+" Hz",QLocale().toString(-2.5,'g',6)+" dB",
                              QStringLiteral("Q ")+QLocale().toString(.707,'g',6),SC_TR("Low-shelf filter")})
            if(!speakerRow.contains(token)) qFatal("Speaker correction filter lost regional formatting or filter meaning");
        const auto speakerSources=soundcurrent::i18n::measurementSourcesText({fixtureSource,"https://example.invalid/%25literal"});
        if(!speakerSources.contains(fixtureSource) || !speakerSources.contains("https://example.invalid/%25literal"))
            qFatal("Speaker measurement URL was modified");
        const auto speakerPolicy=soundcurrent::i18n::speakerPolicyText();
        for(const auto &token:{QStringLiteral("±")+QLocale().toString(6)+" dB",QLocale().toString(6),QLocale().toString(80)+" Hz"})
            if(!speakerPolicy.contains(token)) qFatal("Speaker correction policy lost actual limits or regional format");
        const QString measuredInput=QString::fromUtf8("Mic %1 %2 混合");
        const QString measuredOutput=QString::fromUtf8("Speaker %2 %1 Original");
        const auto measured=measuredSystemProfile(measuredInput,measuredOutput);
        if(measured.kind!="speaker" || !measured.custom || measured.brand!=SC_TR("Custom") ||
           measured.family!=SC_TR("Whole listening system") || measured.model!=SC_TR("Measured listening position") ||
           !measured.conditions.contains(measuredInput) || !measured.conditions.contains(measuredOutput) ||
           measured.provenance!=SC_TR("SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included."))
            qFatal("Measured profile defaults lost translation, identity or opaque device captions");
        auto measuredForSave=measured;
        measuredForSave.filters.append({1000,0,.707,soundcurrent::FilterType::Peaking});
        const auto savedMeasured=soundcurrent::equipment::serialize(measuredForSave);
        const auto reopenedMeasured=soundcurrent::equipment::parse(QJsonDocument(savedMeasured).toJson());
        if(reopenedMeasured.brand!=measured.brand || reopenedMeasured.family!=measured.family ||
           reopenedMeasured.model!=measured.model || reopenedMeasured.conditions!=measured.conditions ||
           reopenedMeasured.provenance!=measured.provenance || reopenedMeasured.kind!=measured.kind ||
           reopenedMeasured.filters.front().gainDb!=0)
            qFatal("Reopening measured profile changed metadata or numerical filter data");
        for(const auto &field:QStringList{"brand","family","model","conditions","provenance"})
            if(savedMeasured.value(field).toString().isEmpty())qFatal("Measured profile serialization lost authored metadata");
        const QStringList microphoneToneNames={"Warmth","Boxiness","Clarity","Air"};
        for(int i=0;i<4;++i) {
            auto *slider=window.findChild<QSlider *>(QString("micTone%1").arg(i));
            auto *label=window.findChild<QLabel *>(QString("micToneValue%1").arg(i));
            if(!slider || !label) qFatal("Microphone tone controls are missing");
            const int previous=slider->value();
            slider->setValue(previous==3 ? 5 : 3);
            const auto expected=SC_TR("%1 %2%3 dB")
                .arg(soundcurrent::i18n::text(microphoneToneNames[i].toUtf8().constData()))
                .arg("+").arg(QLocale().toString(slider->value()/2.0,'f',1));
            if(label->text()!=expected) qFatal("Moving microphone tone lost translation or regional formatting");
            slider->setValue(previous);
        }
        window.show();
        QTimer::singleShot(100, &app, [&] {
            if(qEnvironmentVariableIsSet("SOUNDCURRENT_LAYOUT_DIAGNOSTICS")) {
                auto *outer=qobject_cast<QScrollArea *>(window.findChild<QTabWidget *>()->widget(0));
                const int width=outer->viewport()->width();
                qInfo("Layout viewport %d; horizontal range %d",width,outer->horizontalScrollBar()->maximum());
                auto *tabs=window.findChild<QTabWidget *>();
                for(int page=0;page<tabs->count();++page) {
                    tabs->setCurrentIndex(page);QApplication::processEvents();
                    if(auto *scroll=qobject_cast<QScrollArea *>(tabs->widget(page))){
                        qInfo("Layout tab %d viewport %d; horizontal range %d",page,scroll->viewport()->width(),scroll->horizontalScrollBar()->maximum());
                        for(auto *widget:scroll->widget()->findChildren<QWidget *>())if(widget->minimumSizeHint().width()>scroll->viewport()->width()-40) {
                            QString detail=widget->accessibleName();
                            if(auto *group=qobject_cast<QGroupBox *>(widget))detail=group->title();
                            else if(auto *button=qobject_cast<QAbstractButton *>(widget))detail=button->text();
                            else if(auto *label=qobject_cast<QLabel *>(widget))detail=label->text();
                            detail=detail.simplified().left(160);
                            qInfo("Wide tab %d widget %s: minimum %d; object %s; text %s",page,widget->metaObject()->className(),widget->minimumSizeHint().width(),qPrintable(widget->objectName()),qPrintable(detail));
                        }
                    }
                }
                tabs->setCurrentIndex(0);QApplication::processEvents();
                for(auto *widget:outer->widget()->findChildren<QWidget *>())
                    if(widget->minimumSizeHint().width()>width-76)
                        qInfo("Wide widget %s: minimum %d; name %s",widget->metaObject()->className(),widget->minimumSizeHint().width(),qPrintable(widget->accessibleName()));
            }
            const auto dir=qEnvironmentVariable("SOUNDCURRENT_UI_SCREENSHOT_DIR");
            if(!dir.isEmpty()){
                QDir().mkpath(dir);window.grab().save(dir+"/localized.png");
                auto *tabs=window.findChild<QTabWidget *>();
                for(int page=0;tabs && page<tabs->count();++page){
                    tabs->setCurrentIndex(page);QApplication::processEvents();
                    window.grab().save(dir+"/localized-tab-"+QString::number(page)+".png");
                    if(qEnvironmentVariableIsSet("SOUNDCURRENT_UI_CAPTURE_SCROLL")) {
                        if(auto *scroll=qobject_cast<QScrollArea *>(tabs->widget(page))) {
                            auto *bar=scroll->verticalScrollBar();
                            for(int step=1;step<=2;++step) {
                                bar->setValue(bar->maximum()*step/2);
                                QApplication::processEvents();
                                if(!window.grab().save(dir+"/localized-tab-"+QString::number(page)+"-scroll-"+QString::number(step)+".png"))
                                    qFatal("Cannot capture scrolled localization fixture");
                            }
                            bar->setValue(0);
                        }
                    }
                }
            }
            if(auto *tabs=window.findChild<QTabWidget *>()){
                const int original=tabs->currentIndex();
                for(int page=0;page<tabs->count();++page){
                    tabs->setCurrentIndex(page);
                    QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);
                    QApplication::processEvents();
                    QCoreApplication::sendPostedEvents(nullptr,QEvent::LayoutRequest);
                    QApplication::processEvents();
                    // Some platform plugins deliver the responsive row's resize
                    // after the first layout request. Test the settled geometry,
                    // not that transient intermediate size.
                    QEventLoop settled;QTimer::singleShot(40,&settled,&QEventLoop::quit);settled.exec();
                    if(auto *scroll=qobject_cast<QScrollArea *>(tabs->widget(page));scroll && scroll->horizontalScrollBar()->maximum()>0){
                        qWarning("Localized tab %d retained horizontal range %d after settling",page,scroll->horizontalScrollBar()->maximum());
                        for(auto *widget:scroll->widget()->findChildren<QWidget *>())if(widget->minimumSizeHint().width()>scroll->viewport()->width()-40)
                            qWarning("Wide widget %s minimum %d object %s",widget->metaObject()->className(),widget->minimumSizeHint().width(),qPrintable(widget->objectName()));
                        qFatal("Localized tab %d requires horizontal page scrolling",page);
                    }
                }
                tabs->setCurrentIndex(original);
            }
            // Test completion is a protocol result, independent of Qt logging filters.
            QTextStream(stdout) << "Localization UI: " << localization.requested()
                                << " -> " << localization.loaded() << Qt::endl;
            app.quit();
        });
        return app.exec();
    }
#ifdef Q_OS_WIN
    const auto runtime = QStandardPaths::writableLocation(QStandardPaths::AppLocalDataLocation);
    if (!QDir().mkpath(runtime)) { qCritical("%s", qUtf8Printable(SC_TR("Cannot create user settings directory"))); return 1; }
#else
    const auto runtime = QStandardPaths::writableLocation(QStandardPaths::RuntimeLocation);
#endif
    if (runtime.isEmpty() || !QFileInfo(runtime).isDir()) {
        qCritical("%s", qUtf8Printable(SC_TR("A private user runtime directory is required")));
        return 1;
    }
    // A preview session has its own instance lock and socket, so it never activates (or is mistaken for) the normal running application.
    const bool previewInstance = app.arguments().contains("--preview");
    #ifdef Q_OS_WIN
    const auto socketPath = QString(previewInstance ? "SoundCurrentStudio-Preview-%1" : "SoundCurrentStudio-%1").arg(QString::number(qHash(runtime), 16));
#else
    const auto socketPath = QDir(runtime).filePath(previewInstance ? "soundcurrent-studio-preview.sock" : "soundcurrent-studio.sock");
#endif
    QLockFile instanceLock(QDir(runtime).filePath(previewInstance ? "soundcurrent-studio-preview.lock" : "soundcurrent-studio.lock"));
    instanceLock.setStaleLockTime(0);
    // A copy started by "Apply changes" waits for the previous copy to finish closing.
    // It never hands off to the closing copy, which would leave nothing running.
    const bool restartedCopy = soundcurrent::i18n::restarted();
    if (!instanceLock.tryLock(restartedCopy ? 60000 : 200)) {
        if (!restartedCopy && instanceLock.error() == QLockFile::LockFailedError) {
            QElapsedTimer timer;
            timer.start();
            while (timer.elapsed() < 2000) {
                QLocalSocket client;
                client.connectToServer(socketPath);
                if (client.waitForConnected(200)) {
                    client.write(app.arguments().contains("--quit") ? "Q" : "S");
                    client.waitForBytesWritten(500);
                    client.disconnectFromServer();
                    return 0;
                }
                QThread::msleep(50);
            }
        }
        qCritical("%s", qUtf8Printable(SC_TR("%1 is already running or its instance lock is unavailable").arg("SoundCurrent Studio")));
        return 1;
    }
    if (app.arguments().contains("--quit")) return 0;
    QLocalServer instanceServer;
    instanceServer.setSocketOptions(QLocalServer::UserAccessOption);
    QLocalServer::removeServer(socketPath);
    if (!instanceServer.listen(socketPath)) {
        qCritical("%s", qUtf8Printable(SC_TR("Could not create the local activation socket for %1: %2").arg("SoundCurrent Studio", instanceServer.errorString())));
        return 1;
    }
    soundcurrent::ProcessingGuard processingGuard;
    auto showConflict=[&](const QString &reason){
        QMessageBox box(QMessageBox::Warning,SC_TR("Equalizer conflict"),reason,QMessageBox::Ok);
        box.setTextFormat(Qt::PlainText);
#ifdef Q_OS_WIN
        if(app.arguments().contains("--windows-live-conflict-test")) {
            bool foundPower=false;
            for(auto *widget:app.topLevelWidgets()) {
                if(auto *power=widget->findChild<QCheckBox *>("powerToggle")) {
                    foundPower=true;
                    if(power->isChecked()) qFatal("Conflict left processing enabled before warning");
                }
            }
            if(!foundPower) qFatal("Conflict test did not reach live window");
            const auto owned=standardCable(false).toStdWString();
            for(int role=0;role<3;++role)
                if(soundcurrent::windowsDefaultEndpointId(false,role)==owned)
                    qFatal("Conflict retained managed route before warning");
            qCritical("Live conflict: %s",qPrintable(reason));
            qInfo("PASS: processing off and route released before conflict dialog");
            // Dismiss only the opt-in fixture dialog; retain the production
            // conflict detection, processor shutdown and event-loop flow.
            QTimer::singleShot(0,&box,&QDialog::accept);
        }
#endif
        box.exec();
    };
    if (!previewInstance && !processingGuard.acquire(soundcurrent::processingGuardDirectory())) { showConflict(processingGuard.error()); return 1; }
    const auto conflict = previewInstance ? QString() : soundcurrent::otherEqualizerConflict(kSink);
    if (!conflict.isEmpty()) { showConflict(conflict); return 1; }
    MainWindow window(!app.arguments().contains("--preview"),
                      app.arguments().contains("--preview") || app.arguments().contains("--test-controls"));
#ifdef Q_OS_WIN
#include "windows_live_conflict_test.inc"
#endif
    QTimer conflictMonitor;
    conflictMonitor.setInterval(2000);
    // The check scans /proc and runs pw-dump (60-160 ms); run it off the UI thread so the live displays do not hitch every 2 s.
    QPointer<QThread> conflictThread;
    struct ConflictJoin{QPointer<QThread> &thread;~ConflictJoin(){if(thread)thread->wait(5000);}} conflictJoin{conflictThread}; // declared after `window`, so the worker is finished before the window is destroyed
    QObject::connect(&conflictMonitor,&QTimer::timeout,&window,[&]{
        if(conflictThread)return; // previous check still running
        conflictThread=QThread::create([&window,&conflictMonitor,&showConflict]{
            const auto reason=soundcurrent::otherEqualizerConflict(kSink);
            QMetaObject::invokeMethod(&window,[&window,&conflictMonitor,&showConflict,reason]{
                if(!reason.isEmpty()){conflictMonitor.stop();window.stopForConflict();showConflict(reason);qApp->quit();}
            },Qt::QueuedConnection);
        });
        QObject::connect(conflictThread,&QThread::finished,conflictThread,&QObject::deleteLater);
        conflictThread->start();
    });
    if (!previewInstance) conflictMonitor.start();   // a preview session never processes audio, so it has nothing to conflict with

    QObject::connect(&instanceServer, &QLocalServer::newConnection, &window, [&] {
        while (instanceServer.hasPendingConnections()) {
            auto *client = instanceServer.nextPendingConnection();
            QObject::connect(client, &QLocalSocket::readyRead, &window, [client, &window] {
                const auto request = client->readAll();
                if (request.startsWith('Q')) qApp->quit();
                else if (request.startsWith('H')) window.close();
                else if (request.startsWith('S')) window.reopen();
                client->disconnectFromServer();
            });
            QObject::connect(client, &QLocalSocket::disconnected, client, &QLocalSocket::deleteLater);
        }
    });
    if (!app.arguments().contains("--background") || !QSystemTrayIcon::isSystemTrayAvailable())
        window.show();
    const int exitCode = app.exec();
    soundcurrent::i18n::restartIfRequested();
    return exitCode;
}
