// SPDX-License-Identifier: GPL-3.0-only
#pragma once
#include <algorithm>

namespace soundcurrent {
// Rules for the Automatic output choice. A virtual device may play nothing
// unless the app that owns it is running, so Automatic uses one only when no
// hardware output is listed. Choosing a device by hand is not affected.
// Device needs `bool software` and `int priority`.
template<class List, class Device>
bool automaticEligible(const List &devices, const Device &device) {
    return !device.software ||
        std::none_of(devices.begin(), devices.end(), [](const auto &d) { return !d.software; });
}
// The connected device that was most recently plugged in or used; `recent` is
// newest first. A default-constructed Device when none of them is connected.
template<class Device, class List, class Names>
Device mostRecentOutput(const List &devices, const Names &recent) {
    for (const auto &name : recent)
        for (const auto &device : devices)
            if (device.name == name && automaticEligible(devices, device)) return device;
    return Device{};
}
// Hardware before virtual devices, then the higher priority.
template<class Device>
bool lessPreferredOutput(const Device &a, const Device &b) {
    if (a.software != b.software) return a.software;
    return a.priority < b.priority;
}
}
