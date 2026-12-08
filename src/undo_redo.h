// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#include <QKeySequence>
#include <QString>

namespace soundcurrent {

// The platform's main Redo key for tooltips: Ctrl+Y on Windows, Ctrl+Shift+Z
// on Linux. A QShortcut built from QKeySequence::Redo also accepts the others.
inline QString redoShortcutText() {
    const auto keys = QKeySequence::keyBindings(QKeySequence::Redo);
    return keys.isEmpty() ? QString() : keys.first().toString(QKeySequence::NativeText);
}

} // namespace soundcurrent
