// SPDX-License-Identifier: GPL-3.0-only
#include "automatic_output.h"
#include <iostream>
#include <string>
#include <vector>

struct Device { std::string name; int priority = 0; bool software = false; };

int main() {
    using soundcurrent::automaticEligible;
    int failures = 0;
    const auto require = [&](bool ok, const char *why) { if (!ok) { std::cerr << why << '\n'; ++failures; } };
    const auto best = [](const std::vector<Device> &d) {
        return std::max_element(d.begin(), d.end(), soundcurrent::lessPreferredOutput<Device>)->name;
    };
    // Windows' default output is a virtual device (priority 100).
    const std::vector<Device> mixed{{"virtual default", 100, true}, {"speakers", 0, false}, {"headphones", 0, false}};
    require(!automaticEligible(mixed, mixed[0]), "virtual default accepted although hardware is present");
    require(automaticEligible(mixed, mixed[1]), "hardware rejected");
    require(best(mixed) != "virtual default", "virtual default preferred over hardware");
    const std::vector<Device> hardware{{"speakers", 0, false}, {"hardware default", 100, false}};
    require(best(hardware) == "hardware default", "default hardware output not preferred");
    const std::vector<Device> onlyVirtual{{"first", 0, true}, {"default", 100, true}};
    require(automaticEligible(onlyVirtual, onlyVirtual[0]), "no output left when all are virtual");
    require(best(onlyVirtual) == "default", "priority ignored among virtual outputs");
    using soundcurrent::mostRecentOutput;
    const std::vector<Device> connected{{"built-in", 0, false}, {"first usb", 0, false}, {"virtual", 0, true}};
    const auto recent = [&](const std::vector<std::string> &names) { return mostRecentOutput<Device>(connected, names).name; };
    require(recent({"unplugged", "first usb", "built-in"}) == "first usb", "did not return to the last used device");
    require(recent({"virtual", "built-in"}) == "built-in", "fell back to a virtual device");
    require(recent({"unplugged"}).empty() && recent({}).empty(), "invented a device with no history");
    if (!failures) std::cout << "PASS: automatic output prefers hardware over virtual devices\n";
    return failures ? 1 : 0;
}
