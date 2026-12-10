// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Shared by Studio and EQ (keep identical). A test helper: finds visible text that
// its control cannot show in full, so long translations (French and German labels
// run up to 40% longer than English) are caught by the test suite, not by eye.
#include <QAbstractButton>
#include <QComboBox>
#include <QCoreApplication>
#include <QDialog>
#include <QLabel>
#include <QScrollArea>
#include <QScrollBar>
#include <QTabBar>
#include <QStringList>
#include <QTabWidget>
#include <QWidget>

namespace soundcurrent::ui {

inline void settleLayouts() {
    for (int i = 0; i < 4; ++i) {
        QCoreApplication::sendPostedEvents(nullptr, QEvent::LayoutRequest);
        QCoreApplication::processEvents();
    }
}

// Each visible label, button, check box and content-sized drop-down under `root`
// whose width is less than its text needs. Word-wrapping labels, rich text and
// labels that deliberately ignore their width (status lines) are left out.
inline QStringList unfittedText(QWidget *root, const QString &where) {
    QStringList problems;
    for (auto *w : root->findChildren<QWidget *>()) {
        if (!w->isVisible() || w->width() <= 0 || w->window() != root->window()) continue;
        QString text;
        int needed = 0;
        if (auto *label = qobject_cast<QLabel *>(w)) {
            if (label->wordWrap() || label->text().isEmpty() || label->textFormat() == Qt::RichText ||
                Qt::mightBeRichText(label->text()) || label->sizePolicy().horizontalPolicy() == QSizePolicy::Ignored)
                continue;
            text = label->text();
            needed = label->sizeHint().width();
        } else if (auto *button = qobject_cast<QAbstractButton *>(w)) {
            if (button->text().isEmpty()) continue;
            text = button->text();
            needed = button->sizeHint().width();
        } else if (auto *combo = qobject_cast<QComboBox *>(w)) {
            if (combo->sizeAdjustPolicy() != QComboBox::AdjustToContents) continue;
            text = combo->currentText();
            needed = combo->sizeHint().width();
        } else {
            continue;
        }
        if (w->width() < needed)
            problems << QStringLiteral("%1: %2 \"%3\" is %4 px wide but needs %5 px")
                            .arg(where, QString::fromLatin1(w->metaObject()->className()), text)
                            .arg(w->width()).arg(needed);
    }
    // Qt rarely squeezes text; long text shows up instead as a page that scrolls
    // sideways or as a tab title cut short with an ellipsis.
    for (auto *area : root->findChildren<QScrollArea *>()) {
        if (!area->isVisible() || area->window() != root->window() || area->property("scrollsSideways").toBool()) continue;
        if (area->horizontalScrollBar()->maximum() > 0)
            problems << QStringLiteral("%1: %2 scrolls sideways by %3 px")
                            .arg(where, area->objectName().isEmpty() ? QStringLiteral("a scroll area") : area->objectName())
                            .arg(area->horizontalScrollBar()->maximum());
    }
    for (auto *bar : root->findChildren<QTabBar *>()) {
        if (!bar->isVisible() || bar->window() != root->window()) continue;
        for (int i = 0; i < bar->count(); ++i) {
            // "&&" shows one ampersand; a single "&" marks the shortcut letter and is not shown.
            QString shown = bar->tabText(i);
            shown.replace(QStringLiteral("&&"), QString(QChar(0x1))).remove(QLatin1Char('&')).replace(QChar(0x1), QLatin1Char('&'));
            const int textWidth = bar->fontMetrics().horizontalAdvance(shown);
            if (bar->tabRect(i).width() < textWidth + 16)
                problems << QStringLiteral("%1: tab \"%2\" is cut short").arg(where, bar->tabText(i));
        }
    }
    return problems;
}

// Visits every page of the main window's tabs (with any collapsible analysis
// settings open) and the Settings dialog at a typical size, collecting text
// that does not fit. Restores the page and panel state afterwards.
// SOUNDCURRENT_LABEL_FIT_SIZE=WIDTHxHEIGHT tries another window size.
inline QStringList unfittedTextInApplication(QWidget *window, QSize size = {1050, 800}) {
    QStringList problems;
    if (const auto custom = qEnvironmentVariable("SOUNDCURRENT_LABEL_FIT_SIZE").split(QLatin1Char('x')); custom.size() == 2)
        size = QSize(custom[0].toInt(), custom[1].toInt());
    const QSize oldSize = window->size();
    window->resize(size);
    window->show();
    settleLayouts();
    // A window that cannot be made this small is held wider by text that does not fit.
    if (window->width() > size.width())
        problems << QStringLiteral("window: cannot be %1 px wide; its contents need %2 px").arg(size.width()).arg(window->width());
    auto *settingsPanel = window->findChild<QWidget *>("analysisSettingsPanel");
    const bool panelWasVisible = settingsPanel && settingsPanel->isVisibleTo(settingsPanel->parentWidget());
    if (settingsPanel) settingsPanel->setVisible(true);
    if (auto *tabs = window->findChild<QTabWidget *>("mainPages")) {
        const int oldTab = tabs->currentIndex();
        for (int page = 0; page < tabs->count(); ++page) {
            tabs->setCurrentIndex(page);
            settleLayouts();
            problems << unfittedText(window, tabs->tabText(page));
        }
        tabs->setCurrentIndex(oldTab);
    } else {
        problems << unfittedText(window, QStringLiteral("window"));
    }
    if (settingsPanel) settingsPanel->setVisible(panelWasVisible);
    if (auto *dialog = window->findChild<QDialog *>("applicationSettings")) {
        dialog->resize(820, 760);
        dialog->show();
        settleLayouts();
        problems << unfittedText(dialog, QStringLiteral("Settings"));
        dialog->hide();
    }
    problems.removeDuplicates();
    window->resize(oldSize);
    settleLayouts();
    return problems;
}

} // namespace soundcurrent::ui
