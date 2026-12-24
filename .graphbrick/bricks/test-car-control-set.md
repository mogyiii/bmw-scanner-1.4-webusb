---
title: Test car control set: expected readings (2002 E46 316i)
kind: fact
status: built
tags: control-set, e46, expected, faults, test-car, verification
source:
- docs/STATE.md#The control set — this car, 2026-11-05  [3780dabcb245f1ac]
- docs/STATE.md#What has been done to this car  [86be94bdf4471111]
builds_on:
- module-list
related:
- tests-and-local-run | protocol.test.mjs cases come from this car
---
Vendor report 2026-11-05 plus app reads; compare any new reading against it.
0x00 ZKE none/shadow none | 0x12 DME 27C3/64 oil status sensor (live, returns after clear), VIN KP04220, ME9.2 NG | 0x1B VTC1 none (58 00, part 7.516.207, vendor never asks) | 0x29 ABS 5E1F/A0 5E16/20 5E24/A0 5E43/A0 | 0x44 EWS none, EWS3, rpm idle ~700 | 0x57 LEW 0B/AF 09/97 04/17 cleared, stayed cleared | 0x5B IHKA 1C/44 1E/42 | 0x80 IKE BE/48 cleared; odometer 321740 km (2026-11-05); service 980/365/3000 | 0xA4 SRS none / shadow 06/20 side airbag front right (MRS4) | 0xD0 LCM none.
Car history affecting readings: angel eyes fitted then removed, used third brake light, main cat reportedly gutted yet no cat faults, engine apparently tuned (rev limiter, DME fills with codes on over-rev). DME fault table selected by DI (unchanged by reflash).
