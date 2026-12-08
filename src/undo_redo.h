// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#include <QKeySequence>
#include <QString>
#include <QWidget>

namespace soundcurrent {

// The platform's main Redo key for tooltips: Ctrl+Y on Windows, Ctrl+Shift+Z
// on Linux. A QShortcut built from QKeySequence::Redo also accepts the others.
inline QString redoShortcutText() {
    const auto keys = QKeySequence::keyBindings(QKeySequence::Redo);
    return keys.isEmpty() ? QString() : keys.first().toString(QKeySequence::NativeText);
}

// Qt hands the focus of a disabled button to the next control, which can scroll
// the page to a field that takes Ctrl+Z for itself. Leave it on the button's
// parent instead, where the page shortcuts still work.
inline void setHistoryButtonEnabled(QWidget *button, bool enabled) {
    if (!enabled && button->window()->focusWidget() == button && button->parentWidget())
        button->parentWidget()->setFocus(Qt::OtherFocusReason);
    button->setEnabled(enabled);
}

} // namespace soundcurrent
