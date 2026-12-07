// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Public half of the maintainer's offline release-signing key (ECDSA P-256,
// base64 of the raw 64-byte X||Y point). Written by
// scripts/release-signing/new-release-key.ps1. While it is empty, the app never
// offers to install an update itself; Open release downloads still works.
namespace soundcurrent::updates {
inline constexpr const char releaseSigningKey[] = "lofA5zrtAEwYEPE2JOCgfN6jJ/56+A9xtpk2eSSqK3mtkEduO5VbdLK+bbPS0U6pNdgfVtZTzSeeYMmAVogaCQ==";
}
