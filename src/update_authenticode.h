// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Windows only: Authenticode state of a downloaded installer. Releases are not
// signed today, so "unsigned" is accepted after the checksum checks; a file
// that carries a signature must verify, or it is rejected.
// Implemented in update_authenticode.cpp so <windows.h> stays out of headers.
#include <QString>

namespace soundcurrent::updates {

enum class Signature { Unsigned, Valid, Invalid };

Signature authenticode(const QString &path);

} // namespace soundcurrent::updates
