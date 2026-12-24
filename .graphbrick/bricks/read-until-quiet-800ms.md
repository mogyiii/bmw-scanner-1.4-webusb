---
title: Reads stop on 800 ms of silence, not on a fixed window
kind: rule
status: built
tags: 800ms, ftdi, gotcha, read, timeout, timing
source:
- web/js/ftdi.js#readUntilQuiet  [b34b78a6f27097fa]
- docs/STATE.md#The number that mattered  [b3bb5c475b9e068b]
builds_on:
- cable-hardware
---
Ftdi.readUntilQuiet(quietMs=800, overall=3000) in web/js/ftdi.js. Replies come in several blocks with long gaps: 0xB318 sends two 7-byte sentinels (14 bytes), 0x83F0 sends 11 bytes. With a 200-300 ms fixed window each reply was cut after its first block, the rest landed in the next read and was credited to the next command -> everything one block out of step; looked like a hardware fault for ~2 weeks. At 800 ms byte counts match the genuine Windows driver.
Do not shorten it. Exception: steering live poll uses 120 ms quiet on a reused session.
Proven by tools/ds2-probe-win (same sequence through the genuine driver worked, 2026-11-04).
