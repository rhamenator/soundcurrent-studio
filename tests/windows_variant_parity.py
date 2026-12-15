#!/usr/bin/env python3
from __future__ import annotations

import importlib.util
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("variant_parity", ROOT / "scripts/verify-windows-variant-parity.py")
module = importlib.util.module_from_spec(spec)
assert spec.loader
spec.loader.exec_module(module)

common = {"soundcurrent.exe": "1" * 64, "Qt6Core.dll": "2" * 64}
base = {"schema": 1, "product": "SoundCurrent", "version": "1.3.0", "sourceCommit": "a" * 40, "commonPayload": common}
standard = {**base, "audioRoute": "Standard", "installer": "standard.exe", "installerSha256": "3" * 64, "routePayload": {}}
native = {**base, "audioRoute": "Native", "installer": "native.exe", "installerSha256": "4" * 64, "routePayload": {"driver.sys": "6" * 64}}
assert module.verify(standard, native)["commonPayloadFiles"] == 2

for field in ("version", "sourceCommit", "commonPayload"):
    changed = dict(native)
    changed[field] = "wrong" if field != "commonPayload" else {"soundcurrent.exe": "5" * 64}
    try:
        module.verify(standard, changed)
    except SystemExit:
        pass
    else:
        raise AssertionError(f"mismatched {field} was accepted")

colliding = dict(native); colliding["installer"] = standard["installer"]
try:
    module.verify(standard, colliding)
except SystemExit:
    pass
else:
    raise AssertionError("colliding variant names were accepted")

print("PASS: Windows standard/native version, source, payload and distinct-name parity")
