---
title: Capturing the vendor software at the car with the proxy
kind: howto
status: built
tags: capture, field, howto, proxy, vendor, vm, xp
source:
- docs/outside-the-repo.md#The one thing that was genuinely undocumented  [c2cf6457419a5a26]
- HANDOVER.md#Environment  [3e3996db1f5ade35]
- docs/MILESTONE-2.md#On capturing more  [3868aaa36fdab026]
builds_on:
- re-tooling
- research-method-rules
---
Environment: VirtualBox XP VM "BMWScanXP" (no network, clipboard or shared folders; software mounted read-only via .viso — forward slashes in host paths; VBoxSup and VBoxUSBMon services running). Lives outside the repo (D:\VMs).
1. Baseline first: run BMWScan140.exe unmodified and read one fault. If it fails, stop.
2. In C:\BMWScan140: rename FTD2XX.DLL -> ftd2xx_real.dll; copy proxy in as FTD2XX.DLL (80 KB original, 226 KB proxy, 236 KB shim = wrong one).
3. Capture ONE thing at a time (one screen per capture). Do not clear remaining faults — they are the control set.
4. Bring back ftd2xx-proxy.log (\\vboxsvr\xfer or C:\BMWScan140). Analyse with tools/decode_proxy.py and command_atlas.py.
Rollback: rename ftd2xx_real.dll back to FTD2XX.DLL.
Capture traffic, not module memory dumps (.bin/.epb are EEPROM images, unused, kept out of repo — odometer data, write images).
