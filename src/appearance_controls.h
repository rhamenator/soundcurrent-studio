// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Settings > Appearance: theme (follow system, dark, light, high contrast)
// and accent color. Changes apply at once and are remembered.
#include "localization_text.h"
#include "theme.h"
#include <QComboBox>
#include <QFormLayout>
#include <QGroupBox>
#include <QHBoxLayout>
#include <QLabel>
#include <QLineEdit>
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
    mode->addItem(SC_TR("Follow system"), int(Mode::System));
    mode->addItem(SC_TR("Dark"), int(Mode::Dark));
    mode->addItem(SC_TR("Light"), int(Mode::Light));
    mode->addItem(SC_TR("High contrast"), int(Mode::HighContrast));
    auto *modeLabel = new QLabel(SC_TR("Theme"));
    modeLabel->setWordWrap(true);
    form->addRow(modeLabel, mode);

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

    auto *custom = new QWidget;
    custom->setObjectName("appearanceCustomAccent");
    custom->setStyleSheet(QStringLiteral("#appearanceCustomAccent { background: transparent; }"));
    auto *customLayout = new QHBoxLayout(custom);
    customLayout->setContentsMargins(0, 0, 0, 0);
    customLayout->setSpacing(6);
    QList<QPushButton *> swatches;
    for (int i = 0; i < int(std::size(accentSwatchColors)); ++i) {
        auto *button = new QPushButton;
        button->setObjectName(QStringLiteral("accentSwatch"));
        button->setProperty("accentColor", QString::fromLatin1(accentSwatchColors[i]));
        button->setCheckable(true);
        button->setFixedSize(28, 28);
        const auto name = accentSwatchName(i);
        button->setAccessibleName(name);
        button->setToolTip(name);
        swatches.append(button);
        customLayout->addWidget(button);
    }
    auto *hex = new QLineEdit;
    hex->setObjectName("appearanceAccentHex");
    hex->setAccessibleName(SC_TR("Custom accent color, as #RRGGBB"));
    hex->setToolTip(hex->accessibleName());
    // A color code, the same in every language.
    const auto colorCodeFormat = QStringLiteral("#RRGGBB");
    hex->setPlaceholderText(colorCodeFormat);
    hex->setValidator(new QRegularExpressionValidator(QRegularExpression(QStringLiteral("#?[0-9A-Fa-f]{0,6}")), hex));
    hex->setMaximumWidth(110);
    hex->setLayoutDirection(Qt::LeftToRight);
    customLayout->addWidget(hex);
    customLayout->addStretch(1);
    form->addRow(custom);

    auto *help = new QLabel(SC_TR("Follow system switches between light and dark with your system setting, and uses high contrast when it is turned on. Accent colors are adjusted where needed so text stays readable."));
    help->setWordWrap(true);
    form->addRow(help);

    // Show the saved choice, and keep the controls in step with it.
    auto sync = [mode, accent, swatches, hex] {
        auto &m = theme::Manager::instance();
        const QSignalBlocker a(mode), b(accent), c(hex);
        mode->setCurrentIndex(mode->findData(int(m.mode())));
        accent->setCurrentIndex(accent->findData(int(m.accent())));
       const auto chosen = m.customAccent();
        for (auto *button : swatches) {
            const QColor color(button->property("accentColor").toString());
            const QSignalBlocker blocked(button);
            button->setChecked(m.accent() == Accent::Custom && chosen == color);
            const auto &p = theme::current();
            button->setStyleSheet(QStringLiteral("QPushButton { background: %1; border: %2px solid %3; border-radius: 14px; padding: 0; }"
                                                 "QPushButton:disabled { background: %4; border-color: %5; }")
                                      .arg(color.name(), button->isChecked() ? "3" : "1",
                                           button->isChecked() ? p.text.name() : p.controlBorder.name(),
                                           theme::mix(color, p.disabledControl, 0.6).name(), p.disabledBorder.name()));
        }
        if (!hex->hasFocus()) hex->setText(chosen.isValid() ? chosen.name() : QString());
    };
    sync();
    manager.onChanged(box, sync);

    QObject::connect(mode, &QComboBox::currentIndexChanged, box, [mode] {
        auto &m = theme::Manager::instance();
        m.set(Mode(mode->currentData().toInt()), m.accent());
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
            m.set(m.mode(), Accent::Custom, QColor(button->property("accentColor").toString()));
        });
    // An unfinished code is replaced by the accent in use when the field is left.
    QObject::connect(hex, &QLineEdit::editingFinished, box, [hex] {
        const auto chosen = theme::Manager::instance().customAccent();
        hex->setText(chosen.isValid() ? chosen.name() : QString());
    });
    QObject::connect(hex, &QLineEdit::textEdited, box, [hex] {
        auto text = hex->text().trimmed();
        if (!text.startsWith('#')) text.prepend('#');
        const QColor color(text);
        if (text.size() != 7 || !color.isValid()) return;
        auto &m = theme::Manager::instance();
        m.set(m.mode(), Accent::Custom, color);
    });
    return box;
}

} // namespace soundcurrent
