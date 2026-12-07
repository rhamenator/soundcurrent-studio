// SPDX-License-Identifier: GPL-3.0-only
#include "../src/audio_fill_control.h"
#include "../src/source_volume.h"
#include <cmath>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace soundcurrent::buffering;
static void check(bool ok, const char *what) {
    if (!ok) { std::cerr << "FAILED: " << what << '\n'; std::abort(); }
}
static const std::size_t target = fillTargetFrames(40, 48000);
// Simulates the bridge loop: the source delivers 10 ms packets on its own
// clock, the output consumes on the device clock (writing silence when the
// FIFO is empty), and FillControl steers.
static std::size_t simulate(double sourceClock, std::size_t backlog, int seconds, double *worstRate = nullptr) {
    FillControl fill(target);
    double queued = double(backlog), phase = 0.0, produced = 0.0;
    for (int ms = 0; ms < seconds * 1000; ++ms) {
        produced += 48.0 * sourceClock;
        if (ms % 10 == 9) { queued += std::floor(produced); produced -= std::floor(produced); }
        queued -= double(fill.excess(std::size_t(queued)));
        const double rate = fill.rate(std::size_t(queued));
        if (worstRate) *worstRate = std::max(*worstRate, std::abs(rate - 1.0));
        phase += 48.0 * rate;
        const double consumed = std::min(std::floor(phase), queued);
        queued -= consumed; phase -= std::floor(phase);
    }
    return std::size_t(queued);
}
int main() {
    check(target == 960, "default target is half of 40 ms at 48 kHz");
    check(fillTargetFrames(10, 48000) == 480, "target never drops below one 10 ms packet");
    check(fillTargetFrames(200, 48000) == 4800, "target follows larger buffering requests");
    {
        FillControl fill(target);
        check(fill.excess(2 * target) == 0, "twice the target is tolerated");
        check(fill.excess(7200) == 7200 - target, "backlog is trimmed to the target");
        check(fill.rate(target) == 1.0, "at target the rate is nominal");
    }
    {
        FillControl fill(target);
        double r = 1.0;
        for (int i = 0; i < 1000; ++i) r = fill.rate(48000);
        check(r <= 1.0 + FillControl::maximumCorrection + 1e-12, "fast correction is capped");
        for (int i = 0; i < 1000; ++i) r = fill.rate(0);
        check(r >= 1.0 - FillControl::maximumCorrection - 1e-12, "slow correction is capped");
    }
    // A 150 ms startup backlog (VB-CABLE's default internal buffer) settles
    // near the target instead of persisting.
    const auto backlog = simulate(1.0, 7200, 5);
    check(backlog < 2 * target, "startup backlog is removed");
    // 200 ppm fast and slow source clocks: the FIFO must neither grow without
    // bound nor run dry over ten minutes.
    double worst = 0.0;
    const auto fast = simulate(1.0002, 0, 600, &worst);
    const auto slow = simulate(0.9998, 0, 600, &worst);
    check(fast < 2 * target, "fast source clock stays bounded");
    check(slow > target / 4 && slow < 2 * target, "slow source clock does not starve");
    check(worst <= FillControl::maximumCorrection, "rate never exceeds its cap");
    // Third-party source volume: the bridge follows the Windows level when the
    // source's driver applies volume itself.
    {
        using soundcurrent::loopback::sourceVolumeGain;
        using soundcurrent::loopback::rampGain;
        check(sourceVolumeGain(0.0f, -96.0f) == 0.0f, "volume at zero is silent");
        check(sourceVolumeGain(1.0f, 0.0f) == 1.0f, "full volume leaves audio unchanged");
        check(std::abs(sourceVolumeGain(0.5f, -6.0206f) - 0.5f) < 1e-4f, "level follows the endpoint's decibels");
        check(sourceVolumeGain(std::nanf(""), -10.0f) == 0.0f && sourceVolumeGain(0.3f, std::nanf("")) == 1.0f, "unreadable levels are safe");
        std::vector<float> unchanged(8, 0.25f);
        rampGain(unchanged.data(), 4, 2, 1.0f, 1.0f);
        check(unchanged == std::vector<float>(8, 0.25f), "unity gain leaves samples untouched");
        std::vector<float> fade(200, 1.0f);
        rampGain(fade.data(), 100, 2, 1.0f, 0.0f);
        bool smooth = fade[198] == 0.0f && fade[199] == 0.0f;
        for (std::size_t frame = 1; frame < 100; ++frame)
            smooth = smooth && fade[frame * 2] <= fade[(frame - 1) * 2] && fade[frame * 2] == fade[frame * 2 + 1] &&
                     fade[(frame - 1) * 2] - fade[frame * 2] < 0.011f;
        check(smooth, "volume changes ramp across the block on every channel");
    }
    std::cout << "Fill control: backlog " << backlog << ", fast " << fast << ", slow " << slow
              << " frames (target " << target << "); worst rate offset " << worst << '\n';
}
