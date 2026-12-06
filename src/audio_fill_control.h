// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#include "audio_buffering.h"
#include <algorithm>
#include <cstddef>
namespace soundcurrent::buffering {
// Keeps a bridge's intermediate FIFO near a target fill level. Third-party
// virtual devices (VB-CABLE, user-selected loopback sources) run on their own clocks and can hand the
// bridge a backlog when capture starts; without this, that backlog and any
// clock drift stay in the FIFO as permanent latency. SoundCurrent's own route
// does not use this control.
class FillControl {
public:
    // Smallest per-call ratio change is tiny; the cap keeps any pitch shift
    // below about 3.5 cents even when the error is large.
    static constexpr double maximumCorrection = 0.002;
    // Proportional gain: a FIFO one full target too deep speeds up by 0.1 %.
    static constexpr double gain = 0.001;
    // Exponential smoothing per call; packets arrive in bursts, so the raw
    // level is a sawtooth that must not modulate the playback rate.
    static constexpr double smoothing = 0.02;

    explicit FillControl(std::size_t targetFrames)
        : target_(std::max<std::size_t>(targetFrames, 1)), smoothed_(double(target_)) {}
    std::size_t target() const { return target_; }

    // Oldest frames to discard now. A FIFO deeper than twice the target is
    // trimmed straight back to the target: this removes a startup backlog or a
    // stall's pile-up at once instead of playing it out late forever.
    std::size_t excess(std::size_t queued) {
        if (queued <= target_ * 2) return 0;
        smoothed_ = double(target_);
        return queued - target_;
    }
    // Multiplier for source frames consumed per output frame. Slightly above
    // 1 drains a FIFO that is filling (source clock fast), slightly below 1
    // lets a draining FIFO refill (source clock slow).
    double rate(std::size_t queued) {
        smoothed_ += (double(queued) - smoothed_) * smoothing;
        const double error = (smoothed_ - double(target_)) / double(target_);
        return 1.0 + std::clamp(error * gain, -maximumCorrection, maximumCorrection);
    }
private:
    std::size_t target_;
    double smoothed_;
};
// Target FIFO depth in source frames for the user's buffering choice. The
// output buffer already holds the requested duration, so the FIFO only needs
// to cover packet arrival jitter: half the request, never below one 10 ms
// shared-mode packet.
inline constexpr std::size_t fillTargetFrames(int ms, unsigned sampleRate) {
    return std::size_t(std::max(windowsMs(ms) / 2, 10)) * sampleRate / 1000;
}
} // namespace soundcurrent::buffering
