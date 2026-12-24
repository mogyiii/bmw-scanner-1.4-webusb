---
title: Modules need ignition position 2; idle-level check; battery sag
kind: rule
status: built
tags: battery, field, gotcha, idle, ignition, kline, voltage
source:
- web/js/session.js#idleLevel  [10597c911aca9c45]
- HANDOVER.md#Read this before trusting any result about the car  [9ce8b641e3646005]
builds_on:
- cable-hardware
---
Cable works on OBD pin 16 regardless of ignition, but modules are on ignition-switched supply and pull the K-line up. Ignition off -> modules asleep -> looks exactly like a protocol fault (cost 2 runs).
idleLevel() in web/js/session.js samples the line via FTDI request 0x0C (bit 0x02), 60 samples, % high; app warns before scanning if the line floats.
Low battery: modules stop answering on K-line when supply sags, and the cable's line driver runs off pin 16 too. 2026-10-29 the car would not start after days of ignition-on testing. Results taken on a weak battery are suspect; prefer engine running or a charged battery for long sessions.
KWP clear needs ignition 2, engine off (ABS 7F 14 22 otherwise).
