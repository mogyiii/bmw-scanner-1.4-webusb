---
title: Engine speed comes from the immobiliser (EWS 0x44), not the DME
kind: fact
status: built
tags: 0x5132, engine-speed, ews, immobiliser, live-data, rpm
source:
- web/js/protocol.js#decodeEwsLive  [52d6d80e645b043f]
- docs/MILESTONE-2.md#2. Engine live values — solved 2026-11-06  [0df66f9e56d75d34]
- docs/findings.md#📖 The form resources name every field the vendor displays — 2026-11-09  [ab3945c0e87d7c45]
builds_on:
- command-map
- module-list
---
0x5132 (DS2 6B) on 0x44: answer[5] * 100 = rpm (decodeEwsLive). Resolution 100 rpm is the car's, nothing else moves. Evidence: owner's deliberate throttle blip at 1.3 s poll: 0F=1500, 07=700, 14=2000, 08, 07; idle 06/07 in an earlier capture.
Why not the DME: it refuses A2 and 22 20 00; vendor's DME live screen targets MS43.0, this car has ME9.2 NG. Vendor live-data set is DME MS43.0, EWS3, SRS MRS2/MRS4.
Read once per scan (snapshot, shown in header), not polled.
The rest of the 0x5132 reply is undecoded: the vendor's EWS form names ~22 fields (terminal R, clutch/selector, starter-enable conditions, key status...), mostly booleans; layout is EWS-version-dependent.
