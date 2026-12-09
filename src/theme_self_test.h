// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Self-test for themes: every theme and accent keeps text readable, and the
// Appearance controls switch the whole interface live and remember the choice.
#include "appearance_controls.h"
#include "theme.h"
#include <QApplication>
#include <QComboBox>
#include <QGroupBox>
#include <QImage>
#include <QLineEdit>
#include <QPushButton>
#include <QSettings>
#include <QtGlobal>

namespace soundcurrent::theme {

// Check text and graphics stay readable on their backgrounds. Returns the first failure, or empty.
inline QString contrastProblem(const Palette &p) {
    struct Pair { const char *what; QColor fg, bg; double need; };
    const Pair pairs[] = {
        {"text on window", p.text, p.window, 7}, {"text on panel", p.text, p.panel, 7},
        {"text on control", p.text, p.control, 4.5}, {"text on hovered control", p.text, p.controlHover, 4.5},
        {"text on popup", p.text, p.popup, 7}, {"muted text on panel", p.muted, p.panel, 4.5},
        {"muted text on window", p.muted, p.window, 4.5}, {"muted text on graph", p.muted, p.plot, 4.5},
        {"disabled text", p.disabledText, p.disabledControl, 3}, {"selected text", p.onAccentFill, p.accentFill, 4.5},
        {"value text", p.valueText, p.panel, 4.5}, {"value text on window", p.valueText, p.window, 4.5},
        {"accent on graph", p.accent, p.plot, 3}, {"accent on window", p.accent, p.window, 3}, {"text on accent", p.onAccent, p.accent, 4.5},
        {"text on warning", p.onWarning, p.warning, 4.5},
        {"disabled selected text", p.accentDisabledText, p.accentDisabledFill, 3},
        {"disabled warning text", p.warningDisabledText, p.warningDisabledFill, 3},
        {"normal level", p.ok, p.window, 3}, {"normal meter level", p.meterNormal, p.window, 3},
        {"normal meter level on its track", p.meterNormal, p.track, 2}, {"warning level", p.warning, p.window, 3}, {"clip level", p.danger, p.window, 3},
        {"left channel on graph", p.left, p.plot, 3}, {"peak on graph", p.peak, p.plot, 3},
        {"reference on graph", p.reference, p.plot, 3}, {"warning on graph", p.warning, p.plot, 3},
        // Shapes, not text: panels stand apart from the window and controls show their edges.
        // High contrast keeps fills black and marks them with strong borders instead.
        {"panel on window", p.panel, p.window, contrast(p.border, p.window) >= 3 ? 1 : 1.1},
        {"control edge on panel", p.controlBorder, p.panel, 2},
        {"control on panel", p.control, p.panel, contrast(p.controlBorder, p.panel) >= 3 ? 1 : 1.12}, {"slider groove on panel", p.groove, p.panel, 1.4},
        {"graph grid", p.grid, p.plot, 1.3},
    };
    for (const auto &pair : pairs) {
        const double ratio = contrast(pair.fg, pair.bg);
        if (ratio < pair.need)
            return QStringLiteral("%1 theme: %2 is %3:1 (%4 on %5), needs %6:1")
                .arg(p.name, QLatin1String(pair.what)).arg(ratio, 0, 'f', 2).arg(pair.fg.name(), pair.bg.name()).arg(pair.need);
    }
    return {};
}

inline void checkThemeContrast() {
    QList<QColor> accents{QColor()};
    for (const auto *color : accentSwatchColors) accents.append(QColor(color));
    // Extremes a person could type into the custom field.
    for (const auto *color : {"#ffffff", "#000000", "#ffff00", "#0000ff", "#808080", "#ff0000", "#00ff00"}) accents.append(QColor(color));
    QList<Palette> themes;
    for (const auto &choice : themeChoices)
        if (choice.mode != Mode::System && choice.mode != Mode::Custom) themes.append(paletteFor(choice.mode));
    // Each theme looks different and is stored under its own name.
    for (int i = 0; i < themes.size(); ++i) {
        if (themes[i].name != QLatin1String(modeKey(modeFromKey(themes[i].name))))
            qFatal("The %s theme is not stored under its own name", qPrintable(themes[i].name));
        for (int j = 0; j < i; ++j)
            if (themes[i].window == themes[j].window && themes[i].panel == themes[j].panel)
                qFatal("The %s and %s themes look the same", qPrintable(themes[i].name), qPrintable(themes[j].name));
    }
    // Custom backgrounds: the presets, and extremes a person could type, mid gray included.
    auto backgrounds = themes;
    for (const auto *color : backgroundSwatchColors) backgrounds.append(backgroundPalette("custom", QColor(color)));
    for (const auto *color : {"#ffffff", "#000000", "#808080", "#767676", "#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"})
        backgrounds.append(backgroundPalette("custom", QColor(color)));
    for (const auto &base : backgrounds) {
        for (const auto &accent : accents) {
            auto p = base;
            useAccent(p, accent);
            p.meterNormal = meterNormalFor(p);
            // Accents that could be read as warning or clipping leave the meters' normal color alone.
            for (const auto *confusable : {"#f0605d", "#f5913d", "#e8c33a", "#f06ab2", "#ff0000", "#ffff00", "#808080"})
                if (accent == QColor(confusable) && p.meterNormal != p.ok)
                    qFatal("%s theme: accent %s colors the meters' normal range", qPrintable(p.name), confusable);
            const auto problem = contrastProblem(p);
            if (!problem.isEmpty())
                qFatal("%s (accent %s)", qPrintable(problem), qPrintable(accent.isValid() ? accent.name() : QStringLiteral("default")));
        }
    }
}

// Share of a widget's pixels that are exactly `color`.
inline double share(QWidget *widget, const QColor &color) {
    const auto image = widget->grab().toImage();
    qint64 hits = 0;
    for (int y = 0; y < image.height(); ++y)
        for (int x = 0; x < image.width(); ++x) hits += image.pixelColor(x, y).rgb() == color.rgb();
    return image.isNull() ? 0 : double(hits) / (qint64(image.width()) * image.height());
}

// `root` holds the Appearance panel; `sample` is a plain widget painted with the window color.
inline void selfTestThemes(QWidget *root, QWidget *sample) {
    checkThemeContrast();
    auto &manager = Manager::instance();
    auto *mode = root->findChild<QComboBox *>("appearanceTheme");
    auto *accent = root->findChild<QComboBox *>("appearanceAccent");
    auto *reset = root->findChild<QPushButton *>("appearanceAccentReset");
    auto *hex = root->findChild<QLineEdit *>("appearanceAccentHex");
    const auto swatches = root->findChildren<QPushButton *>("accentSwatch");
    const auto backgroundSwatches = root->findChildren<QPushButton *>("backgroundSwatch");
    auto *backgroundHex = root->findChild<QLineEdit *>("appearanceBackgroundHex");
    if (!mode || !accent || !reset || !hex || !backgroundHex || swatches.size() != int(std::size(accentSwatchColors)) ||
        backgroundSwatches.size() != int(std::size(backgroundSwatchColors)))
        qFatal("Appearance controls are missing");
    if (manager.mode() != Mode::System || manager.accent() != Accent::Default)
        qFatal("Appearance does not start by following the system with the theme's accent");

    const auto expectTheme = [&](Mode wanted, const Palette &expected) {
        mode->setCurrentIndex(mode->findData(int(wanted)));
        QApplication::processEvents();
        const auto &p = current();
        if (manager.mode() != wanted || p.name != expected.name || p.window != expected.window)
            qFatal("Choosing the %s theme did not apply it", qPrintable(expected.name));
        if (QApplication::palette().color(QPalette::Window) != expected.window ||
            !qApp->styleSheet().contains(expected.window.name()) || !qApp->styleSheet().contains(expected.text.name()))
            qFatal("The %s theme did not reach the application palette and style sheet", qPrintable(expected.name));
        if (share(sample, expected.window) < 0.5)
            qFatal("Widgets were not repainted in the %s theme", qPrintable(expected.name));
        if (QSettings().value("appearance/theme").toString() != expected.name)
            qFatal("The %s theme was not remembered", qPrintable(expected.name));
    };
    for (const auto &choice : themeChoices)
        if (mode->findData(int(choice.mode)) < 0) qFatal("The theme menu does not list the %s theme", choice.key);
    for (const auto &choice : themeChoices)
        if (choice.mode != Mode::System && choice.mode != Mode::Dark && choice.mode != Mode::Custom)
            expectTheme(choice.mode, paletteFor(choice.mode));

    // A background swatch builds and applies a custom theme around it.
    const QColor navy(QString::fromLatin1(backgroundSwatchColors[0]));
    backgroundSwatches[0]->click();
    QApplication::processEvents();
    expectTheme(Mode::Custom, backgroundPalette("custom", navy));
    if (manager.customBackground() != navy || !backgroundSwatches[0]->isChecked() ||
        QSettings().value("appearance/customBackground").toString() != navy.name())
        qFatal("Choosing a background swatch did not apply and remember it");
    // A typed background, including a hard mid gray, stays readable.
    const auto typedGray = QStringLiteral("#808080");
    backgroundHex->setText(typedGray);
    emit backgroundHex->textEdited(backgroundHex->text());
    QApplication::processEvents();
    if (manager.mode() != Mode::Custom || manager.customBackground() != QColor(typedGray) ||
        backgroundSwatches[0]->isChecked() || !contrastProblem(current()).isEmpty())
        qFatal("A typed background color was not applied readably");
    expectTheme(Mode::Dark, darkPalette());
    if (backgroundSwatches[0]->isChecked()) qFatal("A background swatch stayed selected after leaving the custom theme");

    // A swatch picks a custom accent straight away.
    const QColor blue(QString::fromLatin1(accentSwatchColors[1]));
    swatches[1]->click();
    QApplication::processEvents();
    if (manager.accent() != Accent::Custom || manager.customAccent() != blue || current().accent == darkPalette().accent ||
        !swatches[1]->isChecked() || swatches[0]->isChecked() || accent->currentData().toInt() != int(Accent::Custom) ||
        QSettings().value("appearance/customAccent").toString() != blue.name())
        qFatal("Choosing an accent swatch did not apply and remember it");
    if (current().meterNormal != current().accent) qFatal("A blue accent did not reach the level meters");
    if (!qApp->styleSheet().contains(current().accentFill.name()))
        qFatal("The chosen accent did not reach the style sheet");
    // Color codes typed by a person, not interface text.
    const auto typedYellow = QStringLiteral("#ffff00"), typedIncomplete = QStringLiteral("#12");
    hex->setText(typedYellow);
    emit hex->textEdited(hex->text());
    QApplication::processEvents();
    if (manager.customAccent() != QColor("#ffff00") || !contrastProblem(current()).isEmpty())
        qFatal("A typed accent color was not applied readably");
    hex->setText(typedIncomplete);
    emit hex->textEdited(hex->text());
    if (manager.customAccent() != QColor("#ffff00")) qFatal("An incomplete accent color was applied");
    // The accent carries across theme changes.
    expectTheme(Mode::Light, lightPalette());
    if (current().accent == lightPalette().accent || !contrastProblem(current()).isEmpty())
        qFatal("The custom accent did not carry over to the light theme readably");
    reset->click();
    QApplication::processEvents();
    if (manager.accent() != Accent::Default || current().accent != lightPalette().accent ||
        accent->currentData().toInt() != int(Accent::Default) || swatches[1]->isChecked())
        qFatal("Reset accent did not restore the theme's accent");

    // Follow system resolves to the system's light or dark setting.
    mode->setCurrentIndex(mode->findData(int(Mode::System)));
    QApplication::processEvents();
    const auto system = Manager::systemHighContrast() ? highContrastPalette()
                      : manager.systemPrefersLight() ? lightPalette() : darkPalette();
    if (current().name != system.name) qFatal("Follow system did not match the system color scheme");
    if (QSettings().value("appearance/theme").toString() != "system") qFatal("Follow system was not remembered");
    qInfo("Theme self-test passed: %s by system, contrast checked for %d accents in %d themes and %d custom backgrounds",
          qPrintable(current().name), int(std::size(accentSwatchColors)) + 8, int(std::size(themeChoices)) - 2,
          int(std::size(backgroundSwatchColors)) + 10);
}

} // namespace soundcurrent::theme
