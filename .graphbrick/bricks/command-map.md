---
title: Command map: vendor 16-bit command -> DS2/KWP service
kind: api
status: built
tags: 0x46f1, 0x9e56, 0xc731, commands, ds2, kwp2000, map, service
source:
- web/js/protocol.js#CMD  [f50a4a8436c104b3]
- docs/STATE.md#The full command map  [f5fe940036a42a96]
- tools/command_atlas.py  [dc608e5b4680d8c9]
builds_on:
- kwp2000-framing
- reply-echo-split
- talk-to-mcu-not-car
---
CMD in web/js/protocol.js. Session: A77A sign-on, B318 open, 83F0 timing.
DS2: 46F1 = 00 identify; C731 = 04 <page> fault memory; 9E56 = 14 <page> shadow faults; 1BCF = 05 clear; 71A0 = 0E assembly release (ADFG); 8DE3 = 02 01 odometer (IKE); C6E1 = 02 02 IKE VIN; A358 = 02 03 service counters (IKE); 79DE = 15 <page> LCM pages; A651 = 0B 01 steering live (LEW); 5132 = 6B EWS status (engine speed); 44DB = 90 FF FF and C751 = 95 <4 ident bytes> shadow unlock (SRS); 99C7 = 0B SRS live (empty); 35CF = 08 <page> LEW calibration-like.
KWP: 06F3 = 1A 80 ident; 0DE7 = 1A 90 VIN; C358 = 18 02 FF FF faults; 41AC = 14 FF FF clear; 413C/49C8 = 22 10 00/22 30 00 ABS live (unscaled); 8378 = 10 87 session.
Out of scope: 3AED = 0C 12 01 oil service reset (write). Never-captured live cmds: 4F29, 9398.
Derived from the K-line echo with tools/command_atlas.py over the 4.1 MB proxy capture (2026-11-05).
