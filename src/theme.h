// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// One place for every interface color. Widgets ask for a role
// (theme::current().accent) instead of hard-coding a color, so the
// built-in themes, the system light/dark setting and a chosen accent
// all apply everywhere, including custom-painted graphs and meters.
#include <QApplication>
#include <QColor>
#include <QGuiApplication>
#include <QObject>
#include <QPalette>
#include <QSettings>
#include <QPointer>
#include <QRegularExpression>
#include <QTimer>
#include <QStyle>
#include <QStyleHints>
#if QT_VERSION >= QT_VERSION_CHECK(6, 10, 0)
#include <QAccessibilityHints>
#endif
#include <QWidget>
#include <algorithm>
#include <cmath>
#include <functional>
#include <vector>
#ifdef Q_OS_WIN
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#endif

namespace soundcurrent::theme {

// Values are stored in menus; add new themes at the end.
enum class Mode { System, Dark, Light, HighContrast, Black, Graphite, Midnight, Paper,
                  Ocean, Forest, Wine, Espresso, Sky, Mint, Rose, Lavender,
                  Steel, Denim, Moss, Heather, Stone, Sage, Dusk, Phosphor, Amber, Custom };
enum class Accent { Default, System, Custom };

struct Palette {
    QString name;            // the settings key: "dark", "black", "paper", ...
    bool dark = true;
    // Surfaces and text.
    QColor window, panel, border, control, controlHover, controlBorder, popup;
    QColor text, muted, strong;
    QColor disabledControl, disabledText, disabledBorder;
    // Accent: bright accent for lines and marks, fill for selected or checked controls.
    QColor accent, onAccent, accentFill, onAccentFill, valueText;
    QColor accentDisabledFill, accentDisabledText, accentDisabledBorder;
    // Graphs, meters and sliders.
    QColor plot, plotDeep, plotAlt, grid, gridStrong, track, outline, groove, handle;
    // Meaning, not decoration: level ranges, channels and comparison traces.
    QColor ok, warning, onWarning, warningDisabledFill, warningDisabledText, danger;
    QColor peak, left, reference;
    // The normal range of level meters: the accent, or `ok` where the accent
    // could be mistaken for the warning or clipping colors. Set by meterNormalFor.
    QColor meterNormal;
};

inline double luminance(const QColor &c) {
    const auto channel = [](double v) { return v <= 0.03928 ? v / 12.92 : std::pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * channel(c.redF()) + 0.7152 * channel(c.greenF()) + 0.0722 * channel(c.blueF());
}
// WCAG contrast ratio, 1 to 21.
inline double contrast(const QColor &a, const QColor &b) {
    const double x = luminance(a), y = luminance(b);
    return (std::max(x, y) + 0.05) / (std::min(x, y) + 0.05);
}
inline QColor mix(const QColor &a, const QColor &b, double t) {
    return QColor::fromRgbF(float(a.redF() + (b.redF() - a.redF()) * t), float(a.greenF() + (b.greenF() - a.greenF()) * t),
                            float(a.blueF() + (b.blueF() - a.blueF()) * t));
}
inline QColor readableOn(const QColor &background) {
    return contrast(Qt::black, background) >= contrast(Qt::white, background) ? QColor(Qt::black) : QColor(Qt::white);
}
// Move a color toward `toward` until it reaches the wanted contrast with `against`.
inline QColor withContrast(QColor c, const QColor &against, double wanted, const QColor &toward) {
    for (int i = 0; i < 40 && contrast(c, against) < wanted; ++i) c = mix(c, toward, 0.08);
    return c;
}

inline Palette darkPalette() {
    Palette p;
    p.name = "dark"; p.dark = true;
    p.window = QColor("#111827"); p.panel = QColor("#1c293c"); p.border = QColor("#33445e");
    p.control = QColor("#2d405a"); p.controlHover = QColor("#385572"); p.controlBorder = QColor("#4a5d77"); p.popup = QColor("#26374d");
    p.text = QColor("#e8edf6"); p.muted = QColor("#9bacc2"); p.strong = QColor("#f4f8ff");
    p.disabledControl = QColor("#1b2736"); p.disabledText = QColor("#7b8798"); p.disabledBorder = QColor("#334357");
    p.accent = QColor("#55d7c3"); p.onAccent = QColor("#101820"); p.accentFill = QColor("#1f746e"); p.onAccentFill = QColor("#ffffff");
    p.valueText = QColor("#90d9ce");
    p.accentDisabledFill = QColor("#1d3f44"); p.accentDisabledText = QColor("#9db4b2"); p.accentDisabledBorder = QColor("#3d7a72");
    p.plot = QColor("#172337"); p.plotDeep = QColor("#0f1722"); p.plotAlt = QColor("#16202d");
    p.grid = QColor("#334862"); p.gridStrong = QColor("#475569"); p.track = QColor("#30425c"); p.outline = QColor("#43536a");
    p.groove = QColor("#344762"); p.handle = QColor("#eafbf7");
    p.ok = QColor("#50d1ba"); p.warning = QColor("#e6b450"); p.onWarning = QColor("#101820");
    p.warningDisabledFill = QColor("#4d442f"); p.warningDisabledText = QColor("#bdb196"); p.danger = QColor("#f16b76");
    p.peak = QColor("#f28d9b"); p.left = QColor("#72a7ff"); p.reference = QColor("#cbd5e1");
    return p;
}

inline Palette lightPalette() {
    Palette p;
    p.name = "light"; p.dark = false;
    p.window = QColor("#eef2f7"); p.panel = QColor("#ffffff"); p.border = QColor("#cbd5e1");
    p.control = QColor("#e3e9f1"); p.controlHover = QColor("#d5dfeb"); p.controlBorder = QColor("#a9b7c8"); p.popup = QColor("#ffffff");
    p.text = QColor("#111827"); p.muted = QColor("#4a5a70"); p.strong = QColor("#000000");
    p.disabledControl = QColor("#f1f4f8"); p.disabledText = QColor("#7d8898"); p.disabledBorder = QColor("#dbe2ea");
    p.accent = QColor("#0e8174"); p.onAccent = QColor("#ffffff"); p.accentFill = QColor("#0b6f64"); p.onAccentFill = QColor("#ffffff");
    p.valueText = QColor("#0b6f64");
    p.accentDisabledFill = QColor("#cfe4e0"); p.accentDisabledText = QColor("#3f625d"); p.accentDisabledBorder = QColor("#9cc6bf");
    p.plot = QColor("#ffffff"); p.plotDeep = QColor("#f3f6fa"); p.plotAlt = QColor("#e7edf4");
    p.grid = QColor("#d6dee8"); p.gridStrong = QColor("#aebbcb"); p.track = QColor("#dce3ec"); p.outline = QColor("#aebbcb");
    p.groove = QColor("#bfcad8"); p.handle = QColor("#0b6f64");
    p.ok = QColor("#16876f"); p.warning = QColor("#9a6104"); p.onWarning = QColor("#ffffff");
    p.warningDisabledFill = QColor("#efe4cc"); p.warningDisabledText = QColor("#6e5a2f"); p.danger = QColor("#c2303b");
    p.peak = QColor("#b8326a"); p.left = QColor("#2563b8"); p.reference = QColor("#475569");
    return p;
}

inline Palette highContrastPalette() {
    Palette p;
    p.name = "high-contrast"; p.dark = true;
    p.window = QColor("#000000"); p.panel = QColor("#000000"); p.border = QColor("#ffffff");
    p.control = QColor("#000000"); p.controlHover = QColor("#1f1f1f"); p.controlBorder = QColor("#ffffff"); p.popup = QColor("#000000");
    p.text = QColor("#ffffff"); p.muted = QColor("#e6e6e6"); p.strong = QColor("#ffffff");
    p.disabledControl = QColor("#000000"); p.disabledText = QColor("#a6a6a6"); p.disabledBorder = QColor("#7a7a7a");
    p.accent = QColor("#00ffff"); p.onAccent = QColor("#000000"); p.accentFill = QColor("#00ffff"); p.onAccentFill = QColor("#000000");
    p.valueText = QColor("#00ffff");
    p.accentDisabledFill = QColor("#003a3a"); p.accentDisabledText = QColor("#b3e6e6"); p.accentDisabledBorder = QColor("#00a6a6");
    p.plot = QColor("#000000"); p.plotDeep = QColor("#000000"); p.plotAlt = QColor("#141414");
    p.grid = QColor("#5c5c5c"); p.gridStrong = QColor("#9e9e9e"); p.track = QColor("#333333"); p.outline = QColor("#ffffff");
    p.groove = QColor("#8c8c8c"); p.handle = QColor("#ffffff");
    p.ok = QColor("#00ff7f"); p.warning = QColor("#ffd400"); p.onWarning = QColor("#000000");
    p.warningDisabledFill = QColor("#3d3300"); p.warningDisabledText = QColor("#e0d08a"); p.danger = QColor("#ff5252");
    p.peak = QColor("#ff6ec7"); p.left = QColor("#5cb3ff"); p.reference = QColor("#ffffff");
    return p;
}

inline void useAccent(Palette &p, const QColor &chosen);

// A theme built from a few base colors. Every other role is derived from them
// and pushed far enough from its background to stay readable.
inline Palette derivedPalette(const char *name, bool dark, const QColor &window, const QColor &panel, const QColor &text,
                              const QColor &accent) {
    // Level, channel and comparison colors start from the matching built-in theme.
    Palette p = dark ? darkPalette() : lightPalette();
    const QColor away = dark ? QColor(Qt::white) : QColor(Qt::black);
    p.name = QString::fromLatin1(name);
    p.dark = dark;
    p.window = window; p.panel = panel; p.text = text;
    p.border = mix(panel, text, 0.18);
    p.control = mix(panel, text, 0.10);
    p.controlHover = mix(panel, text, dark ? 0.17 : 0.16);
    p.controlBorder = mix(panel, text, dark ? 0.28 : 0.34);
    p.popup = mix(panel, text, 0.05);
    p.strong = mix(text, away, 0.6);
    p.plot = dark ? mix(window, panel, 0.6) : panel;
    p.plotDeep = dark ? mix(window, QColor(Qt::black), 0.35) : mix(panel, window, 0.6);
    p.plotAlt = mix(p.plot, text, 0.05);
    p.grid = mix(p.plot, text, 0.16); p.gridStrong = mix(p.plot, text, 0.30);
    p.track = mix(panel, text, 0.13); p.outline = mix(panel, text, 0.28); p.groove = mix(panel, text, 0.22);
    p.handle = dark ? mix(text, away, 0.5) : p.handle;
    // Saturated colors change luminance slowly when mixed, so make sure shapes
    // still stand out: outlines, buttons, slider grooves and graph grids.
    p.border = withContrast(p.border, panel, 1.4, text);
    p.controlBorder = withContrast(p.controlBorder, panel, 2.2, text);
    p.control = withContrast(p.control, panel, 1.15, text);
    p.controlHover = withContrast(p.controlHover, panel, 1.3, text);
    p.groove = withContrast(p.groove, panel, 1.5, text);
    p.grid = withContrast(p.grid, p.plot, 1.35, text);
    p.muted = mix(text, window, 0.38);
    for (const auto &background : {panel, window, p.plot, p.popup}) p.muted = withContrast(p.muted, background, 4.6, text);
    p.disabledControl = mix(window, panel, 0.5);
    p.disabledBorder = mix(panel, text, 0.12);
    p.disabledText = withContrast(mix(text, p.disabledControl, 0.55), p.disabledControl, 3.2, text);
    for (QColor *meaning : {&p.ok, &p.warning, &p.danger, &p.peak, &p.left, &p.reference})
        for (const auto &background : {window, p.plot}) *meaning = withContrast(*meaning, background, 3.1, away);
    p.onWarning = readableOn(p.warning);
    p.warningDisabledFill = mix(p.warning, p.disabledControl, 0.7);
    p.warningDisabledText = withContrast(mix(p.warning, text, 0.4), p.warningDisabledFill, 3.2, away);
    useAccent(p, accent);
    return p;
}

// True black, for OLED screens and dark rooms.
inline Palette blackPalette() {
    return derivedPalette("black", true, QColor("#000000"), QColor("#141414"), QColor("#e8e8e8"), QColor("#55d7c3"));
}
// Neutral gray with no blue tint.
inline Palette graphitePalette() {
    return derivedPalette("graphite", true, QColor("#1c1d20"), QColor("#28292d"), QColor("#e6e7ea"), QColor("#6ea8ff"));
}
// Deep blue-violet.
inline Palette midnightPalette() {
    return derivedPalette("midnight", true, QColor("#0b0f24"), QColor("#161b38"), QColor("#e7e9fb"), QColor("#a493ff"));
}
// Warm, paper-like light theme.
inline Palette paperPalette() {
    return derivedPalette("paper", false, QColor("#f3eee4"), QColor("#fffcf6"), QColor("#2a241d"), QColor("#b4532a"));
}

inline Palette oceanPalette() {
    return derivedPalette("ocean", true, QColor("#08191e"), QColor("#10272e"), QColor("#e2f1f3"), QColor("#3fc8d8"));
}
inline Palette forestPalette() {
    return derivedPalette("forest", true, QColor("#0e1a12"), QColor("#18281d"), QColor("#e6f0e6"), QColor("#7ccf6a"));
}
inline Palette winePalette() {
    return derivedPalette("wine", true, QColor("#1c0d13"), QColor("#2e1722"), QColor("#f4e6eb"), QColor("#f07a9e"));
}
inline Palette espressoPalette() {
    return derivedPalette("espresso", true, QColor("#1b1512"), QColor("#28201b"), QColor("#f1e8e1"), QColor("#e0a15a"));
}
inline Palette skyPalette() {
    return derivedPalette("sky", false, QColor("#e2ecf8"), QColor("#f8fbff"), QColor("#0f1e33"), QColor("#1d6fd1"));
}
inline Palette mintPalette() {
    return derivedPalette("mint", false, QColor("#ddefe5"), QColor("#f7fdf9"), QColor("#10261b"), QColor("#14875a"));
}
inline Palette rosePalette() {
    return derivedPalette("rose", false, QColor("#f6e2e7"), QColor("#fff8f9"), QColor("#2e1219"), QColor("#c2335e"));
}
inline Palette lavenderPalette() {
    return derivedPalette("lavender", false, QColor("#efebfa"), QColor("#fbf9ff"), QColor("#1d1733"), QColor("#6c4fd0"));
}

// Green and amber text on black, like an old terminal.
inline Palette phosphorPalette() {
    return derivedPalette("phosphor", true, QColor("#020a04"), QColor("#0b1f10"), QColor("#7dff9a"), QColor("#39ff6a"));
}
inline Palette amberPalette() {
    return derivedPalette("amber", true, QColor("#0c0700"), QColor("#21160a"), QColor("#ffc35c"), QColor("#ffb000"));
}

// A theme built around any background color: light or dark text is chosen to
// suit it, and the background is deepened or lightened only as far as text needs.
inline Palette backgroundPalette(const char *name, const QColor &chosen, const QColor &accentWanted = {}) {
    QColor background = chosen.isValid() ? chosen : QColor("#2f5487");
    background.setAlpha(255);
    const bool dark = readableOn(background) == QColor(Qt::white);
    const QColor away = dark ? QColor(Qt::black) : QColor(Qt::white);
    const QColor text = dark ? mix(QColor(Qt::white), background, 0.03) : mix(QColor(Qt::black), background, 0.05);
    QColor window = withContrast(background, text, 9.5, away);
    // On a dark background, panels sit deeper than the window: lifting them
    // would take away contrast the text needs. On a light one they sit lighter.
    QColor panel = dark ? mix(window, QColor(Qt::black), 0.25)
                        : withContrast(mix(window, QColor(Qt::white), 0.45), text, 9.5, away);
    // At the extremes there is no room that way: a black window gets lifted
    // panels, and a white window is toned down so white panels stand out.
    if (contrast(panel, window) < 1.15) {
        if (dark) panel = withContrast(window, window, 1.15, QColor(Qt::white));
        else window = withContrast(window, panel, 1.15, QColor(Qt::black));
    }
    QColor accent = accentWanted;
    if (!accent.isValid()) {
        // An accent across the color wheel from the background; teal for grays.
        const int hue = background.hslHue();
        accent = hue < 0 || background.hslSaturation() < 30 ? (dark ? QColor("#55d7c3") : QColor("#0e8174"))
                                                             : QColor::fromHsl((hue + 150) % 360, 200, dark ? 170 : 85);
    }
    return derivedPalette(name, dark, window, panel, text, accent);
}
// Medium tones, between the dark and light themes.
inline Palette steelPalette() { return backgroundPalette("steel", QColor("#485a70"), QColor("#8fd3ff")); }
inline Palette denimPalette() { return backgroundPalette("denim", QColor("#2f5487"), QColor("#ffd166")); }
inline Palette mossPalette() { return backgroundPalette("moss", QColor("#3d5a45"), QColor("#c5e86c")); }
inline Palette heatherPalette() { return backgroundPalette("heather", QColor("#5a4463"), QColor("#ffb3d9")); }
inline Palette stonePalette() { return backgroundPalette("stone", QColor("#b4b8bd"), QColor("#1d5fa8")); }
inline Palette sagePalette() { return backgroundPalette("sage", QColor("#b3c6b0"), QColor("#2f6b3a")); }
inline Palette duskPalette() { return backgroundPalette("dusk", QColor("#a9b9d3"), QColor("#4a3fb0")); }
// The default for a custom background before one is chosen.
inline const char *const defaultCustomBackground = "#2f5487";

// Every choosable theme, in menu order, with the name stored in settings.
// The menu puts a divider between groups.
enum class ThemeGroup { System, Dark, Medium, Light, Contrast, Custom };
struct ThemeChoice { Mode mode; const char *key; ThemeGroup group; };
inline constexpr ThemeChoice themeChoices[] = {
    {Mode::System, "system", ThemeGroup::System},
    {Mode::Dark, "dark", ThemeGroup::Dark},           {Mode::Black, "black", ThemeGroup::Dark},
    {Mode::Graphite, "graphite", ThemeGroup::Dark},   {Mode::Midnight, "midnight", ThemeGroup::Dark},
    {Mode::Ocean, "ocean", ThemeGroup::Dark},         {Mode::Forest, "forest", ThemeGroup::Dark},
    {Mode::Wine, "wine", ThemeGroup::Dark},           {Mode::Espresso, "espresso", ThemeGroup::Dark},
    {Mode::Phosphor, "phosphor", ThemeGroup::Dark},   {Mode::Amber, "amber", ThemeGroup::Dark},
    {Mode::Steel, "steel", ThemeGroup::Medium},       {Mode::Denim, "denim", ThemeGroup::Medium},
    {Mode::Moss, "moss", ThemeGroup::Medium},         {Mode::Heather, "heather", ThemeGroup::Medium},
    {Mode::Stone, "stone", ThemeGroup::Medium},       {Mode::Sage, "sage", ThemeGroup::Medium},
    {Mode::Dusk, "dusk", ThemeGroup::Medium},
    {Mode::Light, "light", ThemeGroup::Light},        {Mode::Paper, "paper", ThemeGroup::Light},
    {Mode::Sky, "sky", ThemeGroup::Light},            {Mode::Mint, "mint", ThemeGroup::Light},
    {Mode::Rose, "rose", ThemeGroup::Light},          {Mode::Lavender, "lavender", ThemeGroup::Light},
    {Mode::HighContrast, "high-contrast", ThemeGroup::Contrast},
    {Mode::Custom, "custom", ThemeGroup::Custom}};
inline const char *modeKey(Mode mode) {
    for (const auto &choice : themeChoices) if (choice.mode == mode) return choice.key;
    return "system";
}
inline Mode modeFromKey(const QString &key) {
    for (const auto &choice : themeChoices) if (key == QLatin1String(choice.key)) return choice.mode;
    return Mode::System;
}
// The palette for a theme other than System; `background` is used by Custom.
inline Palette paletteFor(Mode mode, const QColor &background = {}) {
    switch (mode) {
    case Mode::Custom: return backgroundPalette("custom", background.isValid() ? background : QColor(defaultCustomBackground));
    case Mode::Steel: return steelPalette();
    case Mode::Denim: return denimPalette();
    case Mode::Moss: return mossPalette();
    case Mode::Heather: return heatherPalette();
    case Mode::Stone: return stonePalette();
    case Mode::Sage: return sagePalette();
    case Mode::Dusk: return duskPalette();
    case Mode::Phosphor: return phosphorPalette();
    case Mode::Amber: return amberPalette();
    case Mode::Light: return lightPalette();
    case Mode::HighContrast: return highContrastPalette();
    case Mode::Black: return blackPalette();
    case Mode::Graphite: return graphitePalette();
    case Mode::Midnight: return midnightPalette();
    case Mode::Paper: return paperPalette();
    case Mode::Ocean: return oceanPalette();
    case Mode::Forest: return forestPalette();
    case Mode::Wine: return winePalette();
    case Mode::Espresso: return espressoPalette();
    case Mode::Sky: return skyPalette();
    case Mode::Mint: return mintPalette();
    case Mode::Rose: return rosePalette();
    case Mode::Lavender: return lavenderPalette();
    default: return darkPalette();
    }
}

// Replace the theme's accent, keeping every accent role readable.
inline void useAccent(Palette &p, const QColor &chosen) {
    if (!chosen.isValid()) return;
    const QColor light(Qt::white), dark(Qt::black);
    p.accent = chosen;
    p.accent.setAlpha(255);
    for (const auto &background : {p.plot, p.window})
        p.accent = withContrast(p.accent, background, 3.0, p.dark ? light : dark);
    p.onAccent = readableOn(p.accent);
    if (p.name == "high-contrast") {
        p.accentFill = p.accent;
        p.onAccentFill = p.onAccent;
    } else {
        // Selected and checked controls carry white text on a deeper accent.
        p.accentFill = withContrast(chosen, light, 4.5, dark);
        p.onAccentFill = light;
    }
    // Value text sits on both panels and the window, so it must read on each.
    p.valueText = p.dark ? mix(p.accent, p.text, 0.35) : p.accentFill;
    for (const auto &background : {p.panel, p.window})
        p.valueText = withContrast(p.valueText, background, 4.5, p.dark ? light : dark);
    if (!p.dark) p.handle = p.accentFill;
    p.accentDisabledFill = mix(p.accentFill, p.disabledControl, 0.55);
    p.accentDisabledText = withContrast(mix(p.accent, p.text, 0.5), p.accentDisabledFill, 3.0, p.dark ? light : dark);
    p.accentDisabledBorder = mix(p.accent, p.disabledBorder, 0.5);
}

// Level meters show the accent in their normal range, unless it could be read as
// a warning or clipping level (red, orange, yellow, pink and the like) or is too
// gray to read as a level; then they keep the theme's normal-level color.
inline QColor meterNormalFor(const Palette &p) {
    const QColor &accent = p.accent;
    const auto hueGap = [](int a, int b) { const int d = std::abs(a - b) % 360; return std::min(d, 360 - d); };
    if (accent.hsvHue() < 0 || accent.hsvSaturationF() < 0.35f || contrast(accent, p.track) < 2.0) return p.ok;
    for (const auto &meaning : {p.warning, p.danger})
        if (meaning.hsvHue() >= 0 && hueGap(accent.hsvHue(), meaning.hsvHue()) < 45) return p.ok;
    return accent;
}

class Manager : public QObject {
public:
    static Manager &instance() { static Manager manager; return manager; }
    const Palette &palette() const { return palette_; }
    Mode mode() const { return mode_; }
    Accent accent() const { return accent_; }
    QColor customAccent() const { return custom_; }
    QColor customBackground() const { return background_; }
    // The accent the desktop reports, captured before SoundCurrent sets its own palette.
    QColor systemAccent() const { return systemAccent_; }
    bool systemAccentAvailable() const { return systemAccent_.isValid(); }

    void load() {
        const QSettings settings;
        mode_ = modeFromKey(settings.value("appearance/theme", "system").toString());
        const auto accent = settings.value("appearance/accent", "default").toString();
        const auto saved = settings.value("appearance/customAccent").toString();
        static const QRegularExpression code(QStringLiteral("^#[0-9A-Fa-f]{6}$"));
        custom_ = code.match(saved).hasMatch() ? QColor(saved) : QColor();
        const auto background = settings.value("appearance/customBackground").toString();
        background_ = code.match(background).hasMatch() ? QColor(background) : QColor();
        if (mode_ == Mode::Custom && !background_.isValid()) mode_ = Mode::System;
        accent_ = accent == "system" && systemAccentAvailable() ? Accent::System
                : accent == "custom" && custom_.isValid() ? Accent::Custom : Accent::Default;
    }
    void set(Mode mode, Accent accent, const QColor &custom = {}) {
        mode_ = mode;
        accent_ = accent;
        if (custom.isValid()) custom_ = custom;
        QSettings settings;
        settings.setValue("appearance/theme", QString::fromLatin1(modeKey(mode)));
        settings.setValue("appearance/accent", accent == Accent::System ? "system" : accent == Accent::Custom ? "custom" : "default");
        if (custom_.isValid()) settings.setValue("appearance/customAccent", custom_.name());
        apply();
    }
    // Use a theme built around `background`.
    void setBackground(const QColor &background) {
        if (!background.isValid()) return;
        background_ = background;
        QSettings().setValue("appearance/customBackground", background_.name());
        set(Mode::Custom, accent_);
    }
    // The theme that System mode resolves to now.
    Mode effectiveMode() const {
        if (mode_ != Mode::System) return mode_;
        if (systemHighContrast()) return Mode::HighContrast;
        return systemPrefersLight() ? Mode::Light : Mode::Dark;
    }
    // Whether the system asks for a light interface. Qt 6.5 and later report the
    // system color scheme (and its changes); older Qt is judged by the palette the
    // platform gave before SoundCurrent set its own.
    bool systemPrefersLight() const {
#if QT_VERSION >= QT_VERSION_CHECK(6, 5, 0)
        const auto scheme = QGuiApplication::styleHints()->colorScheme();
        if (scheme != Qt::ColorScheme::Unknown) return scheme == Qt::ColorScheme::Light;
#endif
        return systemLightPalette_;
    }
    static bool systemHighContrast() {
#ifdef Q_OS_WIN
        HIGHCONTRASTW contrastInfo{sizeof(contrastInfo)};
        if (SystemParametersInfoW(SPI_GETHIGHCONTRAST, sizeof(contrastInfo), &contrastInfo, 0))
            return (contrastInfo.dwFlags & HCF_HIGHCONTRASTON) != 0;
#endif
#if QT_VERSION >= QT_VERSION_CHECK(6, 10, 0)
        return QGuiApplication::styleHints()->accessibility()->contrastPreference() == Qt::ContrastPreference::HighContrast;
#else
        return false;
#endif
    }
    void apply() {
        const auto effective = effectiveMode();
        palette_ = paletteFor(effective, background_);
        if (accent_ == Accent::System) useAccent(palette_, systemAccent_);
        else if (accent_ == Accent::Custom) useAccent(palette_, custom_);
        palette_.meterNormal = meterNormalFor(palette_);
        if (auto *app = qobject_cast<QApplication *>(QCoreApplication::instance())) {
            app->setPalette(qtPalette(palette_));
            app->setStyleSheet(styleSheet(palette_));
            for (auto *widget : QApplication::allWidgets()) widget->update();
        }
        for (const auto &[owner, callback] : listeners_) if (owner) callback();
    }
    // Call once, after the QApplication exists and before the first window.
    void start() {
        if (started_) return;
        started_ = true;
#if QT_VERSION >= QT_VERSION_CHECK(6, 6, 0)
        const auto accent = QGuiApplication::palette().color(QPalette::Accent);
        if (accent.isValid() && accent != QGuiApplication::palette().color(QPalette::Highlight)) systemAccent_ = accent;
#endif
        if (!systemAccent_.isValid()) systemAccent_ = windowsAccent();
        systemLightPalette_ = QGuiApplication::palette().color(QPalette::Window).lightness() > 128;
        load();
#if QT_VERSION >= QT_VERSION_CHECK(6, 5, 0)
        connect(QGuiApplication::styleHints(), &QStyleHints::colorSchemeChanged, this, [this] {
            if (mode_ == Mode::System) apply();
        });
#endif
#if QT_VERSION >= QT_VERSION_CHECK(6, 10, 0)
        connect(QGuiApplication::styleHints()->accessibility(), &QAccessibilityHints::contrastPreferenceChanged, this,
                [this] { systemChanged(); });
#endif
        // High contrast and accent changes reach widgets as theme-change events; coalesce them.
        refresh_.setSingleShot(true);
        refresh_.setInterval(200);
        connect(&refresh_, &QTimer::timeout, this, [this] {
            const auto accent = windowsAccent();
            if (accent.isValid()) systemAccent_ = accent;
            if (mode_ == Mode::System || accent_ == Accent::System) apply();
        });
        QCoreApplication::instance()->installEventFilter(this);
        apply();
    }
    void systemChanged() { refresh_.start(); }
    bool eventFilter(QObject *watched, QEvent *event) override {
        if (event->type() == QEvent::ThemeChange) systemChanged();
        return QObject::eventFilter(watched, event);
    }
    // The Windows accent color (stored as 0xAABBGGRR), or invalid elsewhere.
    static QColor windowsAccent() {
#ifdef Q_OS_WIN
        const QSettings dwm(QStringLiteral("HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\DWM"), QSettings::NativeFormat);
        bool ok = false;
        const auto value = dwm.value(QStringLiteral("AccentColor")).toUInt(&ok);
        if (ok) return QColor(int(value & 0xff), int((value >> 8) & 0xff), int((value >> 16) & 0xff));
#endif
        return {};
    }

    static QPalette qtPalette(const Palette &p) {
        QPalette q;
        q.setColor(QPalette::Window, p.window); q.setColor(QPalette::WindowText, p.text);
        q.setColor(QPalette::Base, p.panel); q.setColor(QPalette::AlternateBase, p.plotAlt);
        q.setColor(QPalette::Text, p.text); q.setColor(QPalette::Button, p.control); q.setColor(QPalette::ButtonText, p.text);
        q.setColor(QPalette::ToolTipBase, p.popup); q.setColor(QPalette::ToolTipText, p.text);
        q.setColor(QPalette::PlaceholderText, p.muted); q.setColor(QPalette::BrightText, p.strong);
        q.setColor(QPalette::Highlight, p.accentFill); q.setColor(QPalette::HighlightedText, p.onAccentFill);
        q.setColor(QPalette::Link, p.dark ? p.accent : p.accentFill);
        q.setColor(QPalette::LinkVisited, p.dark ? p.accent : p.accentFill);
        q.setColor(QPalette::Light, p.controlHover); q.setColor(QPalette::Midlight, p.control);
        q.setColor(QPalette::Mid, p.controlBorder); q.setColor(QPalette::Dark, p.border);
        q.setColor(QPalette::Shadow, p.dark ? QColor(Qt::black) : p.gridStrong);
#if QT_VERSION >= QT_VERSION_CHECK(6, 6, 0)
        q.setColor(QPalette::Accent, p.accentFill);
#endif
        for (const auto role : {QPalette::WindowText, QPalette::Text, QPalette::ButtonText})
            q.setColor(QPalette::Disabled, role, p.disabledText);
        q.setColor(QPalette::Disabled, QPalette::Button, p.disabledControl);
        return q;
    }

    static QString styleSheet(const Palette &p) {
        auto s = QStringLiteral(R"(
        QWidget { background: @window; color: @text; font-size: 13px; }
        QGroupBox { background: @panel; border: 1px solid @border; border-radius: 12px;
                    margin-top: 14px; padding: 14px; font-weight: 700; }
        QGroupBox::title { subcontrol-origin: margin; left: 14px; padding: 0 5px; }
        QLabel { background: transparent; }
        QCheckBox { background: transparent; }
        QCheckBox::indicator { width: 15px; height: 15px; border: 1px solid @controlBorder; background: @window; border-radius: 3px; }
        QCheckBox::indicator:checked { background: @accent; border-color: @accent; }
        QCheckBox::indicator:disabled { border-color: @disabledBorder; background: @disabledControl; }
        QCheckBox::indicator:checked:disabled { background: @accentDisabledFill; border-color: @accentDisabledBorder; }
        QCheckBox:disabled { color: @disabledText; }
        QCheckBox#powerToggle { background: @control; border: 1px solid @controlBorder;
                                border-radius: 7px; padding: 7px 10px; }
        QCheckBox#powerToggle:hover { background: @controlHover; }
        QCheckBox#powerToggle:checked { background: @accentFill; color: @onAccentFill; border-color: @accent; }
        QCheckBox#powerToggle::indicator { width: 16px; height: 16px; margin-right: 4px; }
        QLabel#value { color: @valueText; font-weight: 700; }
        QLabel#status { color: @valueText; }
        QLabel#peakStatus { color: @muted; }
        QLabel#peakStatus[tone="ok"] { color: @valueText; }
        QLabel#peakStatus[tone="warning"] { color: @warning; }
        QLabel#peakStatus[tone="danger"] { color: @danger; font-weight: 700; }
        QPushButton, QComboBox { background: @control; border: 1px solid @controlBorder;
                                 border-radius: 7px; padding: 7px 10px; }
        QPushButton:hover, QComboBox:hover { background: @controlHover; }
        QPushButton:checked { background: @accentFill; color: @onAccentFill; border-color: @accent; }
        QPushButton[selectedBand="true"] { background: @accentFill; color: @onAccentFill; border-color: @accent; }
        QPushButton:disabled, QComboBox:disabled { background: @disabledControl; color: @disabledText;
                                                  border-color: @disabledBorder; }
        QPushButton:checked:disabled { background: @accentDisabledFill; color: @accentDisabledText; border-color: @accentDisabledBorder; }
        QPushButton#studioLiveEditing:checked { background-color: @accent; color: @onAccent; font-weight: 700; }
        QPushButton#studioOfflineEditing:checked { background-color: @warning; color: @onWarning; font-weight: 700; }
        QPushButton#studioLiveEditing:checked:disabled { background-color: @accentDisabledFill; color: @accentDisabledText; }
        QPushButton#studioOfflineEditing:checked:disabled { background-color: @warningDisabledFill; color: @warningDisabledText; }
        QComboBox QAbstractItemView { background: @popup; color: @text; selection-background-color: @accentFill;
                                      selection-color: @onAccentFill; }
        QAbstractSpinBox, QLineEdit, QPlainTextEdit, QTextEdit { background: @panel; color: @text; border: 1px solid @controlBorder;
                                                                border-radius: 5px; selection-background-color: @accentFill;
                                                                selection-color: @onAccentFill; }
        QAbstractSpinBox:disabled, QLineEdit:disabled { color: @disabledText; border-color: @disabledBorder; background: @disabledControl; }
        QTableView, QListView, QTreeView { background: @panel; alternate-background-color: @plotAlt; gridline-color: @border;
                                           selection-background-color: @accentFill; selection-color: @onAccentFill; }
        QHeaderView::section { background: @control; color: @text; border: 1px solid @border; padding: 4px; }
        QSlider::groove:vertical { background: @groove; width: 7px; border-radius: 3px; }
        QSlider::handle:vertical { background: @handle; height: 22px; margin: 0 -4px; border-radius: 7px; }
        QSlider::groove:horizontal { background: @groove; height: 7px; border-radius: 3px; }
        QSlider::handle:horizontal { background: @handle; width: 22px; margin: -4px 0; border-radius: 7px; }
        QSlider::handle:disabled { background: @disabledText; }
        QPushButton[donate="true"] { background: transparent; border: 1px solid transparent; }
        QPushButton[donate="true"]:hover { background: @controlHover; }
        QPushButton[donate="true"]:focus { border-color: @accent; }
        QScrollArea { border: none; }
        QTabWidget::pane { border: none; }
        QTabBar::tab { background: @panel; border: 1px solid @border;
                       padding: 10px 20px; margin-right: 4px; }
        QTabBar::tab:selected { background: @accentFill; color: @onAccentFill; border-color: @accent; }
        QTabBar::tab:hover:!selected { background: @controlHover; }
        QToolTip { background: @popup; color: @text; border: 1px solid @controlBorder; }
        QMenu { background: @popup; color: @text; border: 1px solid @controlBorder; }
        QMenu::item:selected { background: @accentFill; color: @onAccentFill; }
        )");
        const std::pair<const char *, QColor> roles[] = {
            {"@window", p.window}, {"@panel", p.panel}, {"@border", p.border}, {"@controlHover", p.controlHover},
            {"@controlBorder", p.controlBorder}, {"@control", p.control}, {"@popup", p.popup}, {"@text", p.text},
            {"@muted", p.muted}, {"@disabledControl", p.disabledControl}, {"@disabledText", p.disabledText},
            {"@disabledBorder", p.disabledBorder}, {"@accentFill", p.accentFill}, {"@onAccentFill", p.onAccentFill},
            {"@accentDisabledFill", p.accentDisabledFill}, {"@accentDisabledText", p.accentDisabledText},
            {"@accentDisabledBorder", p.accentDisabledBorder}, {"@onAccent", p.onAccent}, {"@accent", p.accent},
            {"@valueText", p.valueText}, {"@plotAlt", p.plotAlt}, {"@groove", p.groove}, {"@handle", p.handle},
            {"@ok", p.ok}, {"@warningDisabledFill", p.warningDisabledFill}, {"@warningDisabledText", p.warningDisabledText},
            {"@onWarning", p.onWarning}, {"@warning", p.warning}, {"@danger", p.danger}};
        // Each name comes before any shorter name it starts with (@accentFill before @accent).
        for (const auto &[token, color] : roles) s.replace(QLatin1String(token), color.name());
        return s;
    }

    // Run callback after every theme change, while owner exists.
    void onChanged(QObject *owner, std::function<void()> callback) { listeners_.emplace_back(owner, std::move(callback)); }

private:
    Manager() = default;
    Palette palette_ = darkPalette();
    Mode mode_ = Mode::System;
    Accent accent_ = Accent::Default;
    QColor custom_, systemAccent_, background_;
    bool started_ = false;
    QTimer refresh_;
    bool systemLightPalette_ = false;
    std::vector<std::pair<QPointer<QObject>, std::function<void()>>> listeners_;
};

inline const Palette &current() { return Manager::instance().palette(); }
// Restyle a widget after changing a property its style rules depend on.
inline void repolish(QWidget *widget) {
    widget->style()->unpolish(widget);
    widget->style()->polish(widget);
    widget->update();
}

} // namespace soundcurrent::theme
