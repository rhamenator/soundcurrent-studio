// SPDX-License-Identifier: GPL-3.0-only
// Themes: contrast in every theme and accent, live switching, and remembered choices.
#include "theme_self_test.h"
#include <QApplication>
#include <QFrame>
#include <QSettings>
#include <QTemporaryDir>
#include <QVBoxLayout>

int main(int argc, char **argv) {
    QApplication::setOrganizationName("SoundCurrent");
    QApplication::setApplicationName("soundcurrent-theme-test");
    QSettings::setDefaultFormat(QSettings::IniFormat);
    QTemporaryDir settingsDir;
    QSettings::setPath(QSettings::IniFormat, QSettings::UserScope, settingsDir.path());
    QApplication app(argc, argv);
    soundcurrent::theme::Manager::instance().start();
    QWidget host;
    auto *layout = new QVBoxLayout(&host);
    layout->addWidget(soundcurrent::appearancePanel());
    QFrame sample;
    sample.resize(60, 40);
    soundcurrent::theme::selfTestThemes(&host, &sample);

    // A saved choice is restored when the app starts again.
    soundcurrent::theme::Manager::instance().set(soundcurrent::theme::Mode::Light, soundcurrent::theme::Accent::Custom, QColor("#a27cf5"));
    soundcurrent::theme::Manager::instance().load();
    soundcurrent::theme::Manager::instance().apply();
    const auto &p = soundcurrent::theme::current();
    if (p.name != "light" || soundcurrent::theme::Manager::instance().customAccent() != QColor("#a27cf5"))
        qFatal("Saved appearance was not restored");
    // A hand-edited translucent or named accent is not used.
    for (const auto *saved : {"#80ff0000", "transparent", "red"}) {
        QSettings().setValue("appearance/accent", "custom");
        QSettings().setValue("appearance/customAccent", saved);
        soundcurrent::theme::Manager::instance().load();
        if (soundcurrent::theme::Manager::instance().accent() != soundcurrent::theme::Accent::Default)
            qFatal("Saved accent %s was accepted", saved);
    }
    // Unknown saved values fall back to safe defaults.
    QSettings().setValue("appearance/theme", "sepia");
    QSettings().setValue("appearance/accent", "rainbow");
    soundcurrent::theme::Manager::instance().load();
    if (soundcurrent::theme::Manager::instance().mode() != soundcurrent::theme::Mode::System ||
        soundcurrent::theme::Manager::instance().accent() != soundcurrent::theme::Accent::Default)
        qFatal("Unknown saved appearance values were not ignored");
    return 0;
}
