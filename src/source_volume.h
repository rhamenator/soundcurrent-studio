// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// Volume of a third-party playback source captured with WASAPI loopback.
// When the source's driver applies volume itself (hardware volume), Windows
// hands the loopback capture full-level audio, so the bridge applies the
// user's level. With software volume, as on SoundCurrent Audio, Windows has
// already applied it and the bridge must not apply it again.
#include <cmath>
#include <cstddef>

namespace soundcurrent::loopback {

// Linear gain for an endpoint at `scalar` (0..1, the Windows slider) and
// `decibels` (the level the driver applies for that slider position).
inline float sourceVolumeGain(float scalar, float decibels) {
    if (!(scalar > 0.0f)) return 0.0f;
    if (!(decibels < 0.0f)) return 1.0f;
    return std::pow(10.0f, decibels / 20.0f);
}

// Multiplies interleaved samples by a gain moving linearly from `from` to `to`
// across the block, so a volume change doesn't click.
inline void rampGain(float *samples, std::size_t frames, std::size_t channels, float from, float to) {
    if (from == 1.0f && to == 1.0f) return;
    for (std::size_t frame = 0; frame < frames; ++frame) {
        const float gain = from + (to - from) * float(frame + 1) / float(frames);
        for (std::size_t channel = 0; channel < channels; ++channel) samples[frame * channels + channel] *= gain;
    }
}

} // namespace soundcurrent::loopback
