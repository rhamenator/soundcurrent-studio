// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Settings > Appearance: theme (follow system or a built-in theme) and
// accent color. Changes apply at once and are remembered.
#include "localization_text.h"
#include "theme.h"
#include <QComboBox>
#include <QFormLayout>
#include <QGroupBox>
#include <QHBoxLayout>
#include <QIcon>
#include <QLabel>
#include <QLineEdit>
#include <QPainter>
#include <QPixmap>
#include <QPushButton>
#include <QRegularExpressionValidator>
#include <QSignalBlocker>
#include <QStandardItemModel>
#include <iterator>

namespace soundcurrent {

// Preset accents. Each is adjusted where needed to stay readable in the chosen theme.
inline const char *const accentSwatchColors[] = {"#55d7c3", "#4c8dff", "#a27cf5", "#f06ab2", "#f0605d", "#f5913d", "#e8c33a", "#5cc45a"};
inline QString accentSwatchName(int index) {
    switch (index) {
    case 0: return SC_TR("Teal");
    case 1: return SC_TR("Blue");
    case 2: return SC_TR("Purple");
    case 3: return SC_TR("Pink");
    case 4: return SC_TR("Red");
    case 5: return SC_TR("Orange");
    case 6: return SC_TR("Gold");
    default: return SC_TR("Green");
    }
}
// Preset backgrounds for a custom theme, from deep to pale.
inline const char *const backgroundSwatchColors[] = {"#1f3a5f", "#1f4f50", "#24432c", "#4a2a52", "#5a1f2e",
                                                     "#4d3727", "#56606e", "#e2d3b5", "#c9dcf0", "#d0e4cc"};
inline QString backgroundSwatchName(int index) {
    switch (index) {
    case 0: return SC_TR("Navy");
    case 1: return SC_TR("Teal");
    case 2: return SC_TR("Forest");
    case 3: return SC_TR("Plum");
    case 4: return SC_TR("Burgundy");
    case 5: return SC_TR("Brown");
    case 6: return SC_TR("Slate");
    case 7: return SC_TR("Sand");
    case 8: return SC_TR("Pale blue");
    default: return SC_TR("Pale green");
    }
}
// A row of round color buttons followed by a #RRGGBB field.
struct ColorRow {
    QWidget *row;
    QList<QPushButton *> swatches;
    QLineEdit *hex;
};
inline ColorRow colorRow(const char *rowName, const char *swatchName, const char *hexName, const QString &hexLabel,
                         const char *const *colors, int count, QString (*colorName)(int)) {
    ColorRow result;
    result.row = new QWidget;
    result.row->setObjectName(QString::fromLatin1(rowName));
    // Rows inside the panel show the panel behind them.
    result.row->setStyleSheet(QStringLiteral("#%1 { background: transparent; }").arg(QString::fromLatin1(rowName)));
    auto *layout = new QHBoxLayout(result.row);
    layout->setContentsMargins(0, 0, 0, 0);
    layout->setSpacing(6);
    for (int i = 0; i < count; ++i) {
        auto *button = new QPushButton;
        button->setObjectName(QString::fromLatin1(swatchName));
        button->setProperty("swatchColor", QString::fromLatin1(colors[i]));
        button->setCheckable(true);
        button->setFixedSize(28, 28);
        const auto name = colorName(i);
        button->setAccessibleName(name);
        button->setToolTip(name);
        result.swatches.append(button);
        layout->addWidget(button);
    }
    result.hex = new QLineEdit;
    result.hex->setObjectName(QString::fromLatin1(hexName));
    result.hex->setAccessibleName(hexLabel);
    result.hex->setToolTip(hexLabel);
    // A color code, the same in every language.
    const auto colorCodeFormat = QStringLiteral("#RRGGBB");
    result.hex->setPlaceholderText(colorCodeFormat);
    result.hex->setValidator(new QRegularExpressionValidator(QRegularExpression(QStringLiteral("#?[0-9A-Fa-f]{0,6}")), result.hex));
    result.hex->setMaximumWidth(110);
    result.hex->setLayoutDirection(Qt::LeftToRight);
    layout->addWidget(result.hex);
    layout->addStretch(1);
    return result;
}
// Show which swatch matches `chosen`, and the code in the field unless someone is typing.
inline void showColorRow(const ColorRow &row, const QColor &chosen, bool active) {
    const auto &p = theme::current();
    for (auto *button : row.swatches) {
        const QColor color(button->property("swatchColor").toString());
        const QSignalBlocker blocked(button);
        button->setChecked(active && chosen == color);
        button->setStyleSheet(QStringLiteral("QPushButton { background: %1; border: %2px solid %3; border-radius: 14px; padding: 0; }"
                                             "QPushButton:disabled { background: %4; border-color: %5; }")
                                  .arg(color.name(), button->isChecked() ? "3" : "1",
                                       button->isChecked() ? p.text.name() : p.controlBorder.name(),
                                       theme::mix(color, p.disabledControl, 0.6).name(), p.disabledBorder.name()));
    }
    const QSignalBlocker blocked(row.hex);
    if (!row.hex->hasFocus()) row.hex->setText(chosen.isValid() ? chosen.name() : QString());
}
// A complete #RRGGBB code typed into `hex`, or an invalid color.
inline QColor typedColor(const QLineEdit *hex) {
    auto text = hex->text().trimmed();
    if (!text.startsWith('#')) text.prepend('#');
    const QColor color(text);
    return text.size() == 7 && color.isValid() ? color : QColor();
}

inline QString themeName(theme::Mode mode) {
    using theme::Mode;
    switch (mode) {
    case Mode::System: return SC_TR("Follow system");
    case Mode::Dark: return SC_TR("Dark");
    case Mode::Black: return SC_TR("Black");
    case Mode::Graphite: return SC_TR("Graphite");
    case Mode::Midnight: return SC_TR("Midnight");
    case Mode::Light: return SC_TR("Light");
    case Mode::Paper: return SC_TR("Paper");
    case Mode::Ocean: return SC_TR("Ocean");
    case Mode::Forest: return SC_TR("Forest");
    case Mode::Wine: return SC_TR("Wine");
    case Mode::Espresso: return SC_TR("Espresso");
    case Mode::Sky: return SC_TR("Sky");
    case Mode::Mint: return SC_TR("Mint");
    case Mode::Rose: return SC_TR("Rose");
    case Mode::Lavender: return SC_TR("Lavender");
    case Mode::Steel: return SC_TR("Steel");
    case Mode::Denim: return SC_TR("Denim");
    case Mode::Moss: return SC_TR("Moss");
    case Mode::Heather: return SC_TR("Heather");
    case Mode::Stone: return SC_TR("Stone");
    case Mode::Sage: return SC_TR("Sage");
    case Mode::Dusk: return SC_TR("Dusk");
    case Mode::Phosphor: return SC_TR("Phosphor");
    case Mode::Amber: return SC_TR("Amber");
    case Mode::Custom: return SC_TR("Custom background");
    case Mode::HighContrast: return SC_TR("High contrast");
    }
    return {};
}
// A small preview of a theme: its window, a panel and its accent.
inline QIcon themePreview(theme::Mode mode, const QColor &background = {}) {
    using theme::Mode;
    const auto paint = [](QPainter &painter, const QRect &area, const theme::Palette &p) {
        painter.fillRect(area, p.window);
        painter.fillRect(area.adjusted(4, 4, -4, -4), p.panel);
        painter.fillRect(QRect(area.left() + 7, area.bottom() - 7, area.width() - 14, 3), p.accent);
    };
    QPixmap pixmap(36, 22);
    pixmap.fill(Qt::transparent);
    QPainter painter(&pixmap);
    if (mode == Mode::System) {
        // Half dark, half light.
        painter.setClipRect(0, 0, 18, 22);
        paint(painter, pixmap.rect(), theme::darkPalette());
        painter.setClipRect(18, 0, 18, 22);
        paint(painter, pixmap.rect(), theme::lightPalette());
        painter.setClipping(false);
    } else {
        paint(painter, pixmap.rect(), theme::paletteFor(mode, background));
    }
    painter.setPen(QColor(128, 128, 128));
    painter.drawRect(pixmap.rect().adjusted(0, 0, -1, -1));
    return QIcon(pixmap);
}
inline QGroupBox *appearancePanel() {
    using theme::Accent;
    using theme::Mode;
    auto &manager = theme::Manager::instance();
    auto *box = new QGroupBox(SC_TR("Appearance"));
    box->setObjectName("appearancePanel");
    auto *form = new QFormLayout(box);
    form->setRowWrapPolicy(QFormLayout::WrapLongRows);
    form->setFieldGrowthPolicy(QFormLayout::AllNonFixedFieldsGrow);

    auto *mode = new QComboBox;
    mode->setObjectName("appearanceTheme");
    mode->setAccessibleName(SC_TR("Theme"));
    mode->setIconSize(QSize(36, 22));
    for (int i = 0; i < int(std::size(theme::themeChoices)); ++i) {
        const auto &choice = theme::themeChoices[i];
        if (i > 0 && theme::themeChoices[i - 1].group != choice.group) mode->insertSeparator(mode->count());
        mode->addItem(themePreview(choice.mode), themeName(choice.mode), int(choice.mode));
    }
    mode->setMaxVisibleItems(int(std::size(theme::themeChoices)) + 6);
    auto *modeLabel = new QLabel(SC_TR("Theme"));
    modeLabel->setWordWrap(true);
    form->addRow(modeLabel, mode);

    const auto background = colorRow("appearanceBackgroundRow", "backgroundSwatch", "appearanceBackgroundHex",
                                     SC_TR("Custom background color, as #RRGGBB"), backgroundSwatchColors,
                                     int(std::size(backgroundSwatchColors)), backgroundSwatchName);
    auto *backgroundLabel = new QLabel(SC_TR("Background color"));
    backgroundLabel->setWordWrap(true);
    form->addRow(backgroundLabel, background.row);

    auto *accent = new QComboBox;
    accent->setObjectName("appearanceAccent");
    accent->setAccessibleName(SC_TR("Accent color"));
    accent->addItem(SC_TR("Theme default"), int(Accent::Default));
    accent->addItem(SC_TR("System accent color"), int(Accent::System));
    accent->addItem(SC_TR("Custom color"), int(Accent::Custom));
    if (!manager.systemAccentAvailable()) {
        // Keep the choice visible but unavailable where the system has no accent color.
        if (auto *model = qobject_cast<QStandardItemModel *>(accent->model())) model->item(1)->setEnabled(false);
    }
    auto *reset = new QPushButton(SC_TR("Reset accent"));
    reset->setObjectName("appearanceAccentReset");
    auto *accentRow = new QWidget;
    accentRow->setObjectName("appearanceAccentRow");
    // Rows inside the panel show the panel behind them.
    accentRow->setStyleSheet(QStringLiteral("#appearanceAccentRow { background: transparent; }"));
    auto *accentLayout = new QHBoxLayout(accentRow);
    accentLayout->setContentsMargins(0, 0, 0, 0);
    accentLayout->addWidget(accent, 1);
    accentLayout->addWidget(reset);
    auto *accentLabel = new QLabel(SC_TR("Accent color"));
    accentLabel->setWordWrap(true);
    form->addRow(accentLabel, accentRow);

    const auto custom = colorRow("appearanceCustomAccent", "accentSwatch", "appearanceAccentHex",
                                 SC_TR("Custom accent color, as #RRGGBB"), accentSwatchColors,
                                 int(std::size(accentSwatchColors)), accentSwatchName);
    const auto swatches = custom.swatches;
    auto *hex = custom.hex;
    form->addRow(custom.row);

    auto *help = new QLabel(SC_TR("Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable."));
    help->setWordWrap(true);
    form->addRow(help);

    // Show the saved choice, and keep the controls in step with it.
    auto sync = [mode, accent, custom, background] {
        auto &m = theme::Manager::instance();
        const QSignalBlocker a(mode), b(accent);
        mode->setCurrentIndex(mode->findData(int(m.mode())));
        mode->setItemIcon(mode->findData(int(Mode::Custom)), themePreview(Mode::Custom, m.customBackground()));
        accent->setCurrentIndex(accent->findData(int(m.accent())));
        showColorRow(custom, m.customAccent(), m.accent() == Accent::Custom);
        showColorRow(background, m.customBackground(), m.mode() == Mode::Custom);
    };
    sync();
    manager.onChanged(box, sync);

    QObject::connect(mode, &QComboBox::currentIndexChanged, box, [mode] {
        auto &m = theme::Manager::instance();
        const auto chosen = Mode(mode->currentData().toInt());
        if (chosen == Mode::Custom)
            m.setBackground(m.customBackground().isValid() ? m.customBackground() : QColor(backgroundSwatchColors[0]));
        else
            m.set(chosen, m.accent());
    });
    for (auto *button : background.swatches)
        QObject::connect(button, &QPushButton::clicked, box, [button] {
            theme::Manager::instance().setBackground(QColor(button->property("swatchColor").toString()));
        });
    QObject::connect(background.hex, &QLineEdit::editingFinished, box, [hex = background.hex] {
        const auto chosen = theme::Manager::instance().customBackground();
        hex->setText(chosen.isValid() ? chosen.name() : QString());
    });
    QObject::connect(background.hex, &QLineEdit::textEdited, box, [hex = background.hex] {
        const auto color = typedColor(hex);
        if (color.isValid()) theme::Manager::instance().setBackground(color);
    });
    QObject::connect(accent, &QComboBox::currentIndexChanged, box, [accent] {
        auto &m = theme::Manager::instance();
        auto chosen = Accent(accent->currentData().toInt());
        auto color = m.customAccent();
        if (chosen == Accent::Custom && !color.isValid()) color = QColor(accentSwatchColors[0]);
        m.set(m.mode(), chosen, color);
    });
    QObject::connect(reset, &QPushButton::clicked, box, [] {
        auto &m = theme::Manager::instance();
        m.set(m.mode(), Accent::Default);
    });
    for (auto *button : swatches)
        QObject::connect(button, &QPushButton::clicked, box, [button] {
            auto &m = theme::Manager::instance();
            m.set(m.mode(), Accent::Custom, QColor(button->property("swatchColor").toString()));
        });
    // An unfinished code is replaced by the accent in use when the field is left.
    QObject::connect(hex, &QLineEdit::editingFinished, box, [hex] {
        const auto chosen = theme::Manager::instance().customAccent();
        hex->setText(chosen.isValid() ? chosen.name() : QString());
    });
    QObject::connect(hex, &QLineEdit::textEdited, box, [hex] {
        const auto color = typedColor(hex);
        if (!color.isValid()) return;
        auto &m = theme::Manager::instance();
        m.set(m.mode(), Accent::Custom, color);
    });
    return box;
}

} // namespace soundcurrent
