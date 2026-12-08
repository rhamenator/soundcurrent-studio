// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#include "studio_model.h"
#include "enhancement_controls.h"
#include <QWidget>
#include <QTimer>
#include <atomic>
#include <functional>
#include <future>
class QComboBox;
class QCheckBox;
class QSpinBox;
class QDoubleSpinBox;
class QSlider;
class QTableWidget;
class QLineEdit;
class QLabel;
class QPushButton;
class QProgressBar;
class QDialog;
class QTabWidget;

namespace soundcurrent::studio {
class ChannelMeterView;
class RoomBalancePad;
class ApplicationMixer;
class StudioPanel : public QWidget {
public:
    explicit StudioPanel(bool persist, QWidget *parent = nullptr, bool testControls = false);
    ~StudioPanel() override;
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
    Session session() const { return session_; }
    void setShared(std::span<const EqBand>, double gain, int balance);
    void setLocked(bool);
    void undo();
    void redo();
    bool canUndo() const { return !locked_ && !history_.empty(); }
    bool canRedo() const { return !locked_ && !redo_.empty(); }
    QCheckBox *bypassControl() const { return bypass_; }
    QCheckBox *automaticHeadroomControl() const { return headroom_; }
    void saveProfile();
    void openProfile();
    bool loadSession(const Session &, bool offlineReview = true);
    void setLiveLevels(std::span<const float>);
    void showMonitoring();
    bool monitoringAvailable() const { return testControls_ || session_.engine.channels.size()>1; }
    std::function<void(int)> onStereoBalanceChanged;
    void liveStatus(const QString &, bool rejected = false);
    void selfTest();
    void selfTestFormatting();
    void selfTestRenderErrors();
    void selfTestChannelNames();
    std::function<void()> onChanged;
    std::function<void(bool)> onUndoAvailable;
private:
    void rebuild();
    void loadChannel();
    void rebuildMixer();
    void syncMixer();
    void updateApplyState();
    void updateDisplayedLevels(std::span<const float>);
    void commit(const Session &before);
    void restore(Session);
    void change(const std::function<void(Session &)> &);
    void effectPreset(int);
    void render();
    void renderFiles(const QString &input, const QString &output);
    void tick();
    void startPreview();
    soundcurrent::EnhancementControls *enhancements_;
    Session session_;
    std::vector<Session> history_;
    std::vector<Session> redo_;
    std::vector<EqBand> shared_;
    double sharedGain_ = 0;
    int balance_ = 0;
    bool persist_, rebuilding_ = false, locked_ = false, testControls_ = false;
    QDialog *monitorDialog_;
    QTabWidget *pages_;
    QTableWidget *mixer_;
    ApplicationMixer *applicationMixer_;
    QSlider *preGain_, *stereoBalance_;
    QLabel *preGainValue_, *stereoBalanceValue_;
    QWidget *stereoBalanceControls_;
    QPushButton *showMeters_, *centerBalance_;
    QPushButton *apply_, *offline_, *live_;
    QWidget *modePanel_;
    QSpinBox *count_, *routeInput_;
    QComboBox *layout_, *channel_, *preset_, *filterType_;
    QCheckBox *mute_, *solo_, *delay_, *reverb_, *bypass_, *headroom_, *preview_;
    QLineEdit *name_;
    QSlider *trim_, *wetDelay_, *wetReverb_;
    QDoubleSpinBox *delayMs_, *feedback_, *decay_, *damping_, *filterHz_, *filterDb_, *filterQ_, *routeGain_, *tail_;
    QTableWidget *filters_, *routes_, *meters_;
    QComboBox *meterBank_;
    ChannelMeterView *meterView_;
    RoomBalancePad *roomBalance_;
    QWidget *roomBalanceBox_;
    QLabel *status_, *modeHint_, *meterSource_;
    QPushButton *render_, *cancel_;
    QProgressBar *progress_;
    QWidget *editing_;
    QTimer timer_;
    std::unique_ptr<AudioEngine> previewEngine_;
    std::unique_ptr<ChannelRouter> previewRouter_;
    std::vector<float> raw_, processed_;
    std::uint64_t previewFrame_ = 0;
    std::future<QString> renderJob_;
    std::atomic<bool> cancelJob_{false};
    std::atomic<int> jobProgress_{0};
};
}
