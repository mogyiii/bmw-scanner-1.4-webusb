---
title: KWP2000 modules and framing (DME, VTC1, ABS)
kind: api
status: built
tags: abs, checksum, dme, framing, kwp2000, protocol, vtc1, xor
source:
- web/js/protocol.js#splitKwpReply  [67d3d78210350107]
- web/js/session.js#readKwpModule  [962cd3c5c0ca3947]
- docs/STATE.md#The protocol  [eb179a8e15586a4c]
builds_on:
- reply-echo-split
---
DME 0x12, VTC1 0x1B and ABS 0x29 ignore DS2: 0x46F1 returns only the echo (vendor gets the same). They speak KWP2000.
Frame: [B8][target][source][len][data...][checksum], len counts data only. Checksum is XOR of all bytes (frame XOR == 0), NOT the ISO 14230 additive sum. Verified: B8^29^F1^02^1A^86 = FE.
splitKwpReply(raw, addr): walks B8 frames; answer = frame with target 0xF1 (tester) AND source == addr asked, else strayFrom.
Positive responses: 5A (1A ident), 58 (18 faults), 54 (14 clear); 7F <svc> <nrc> negative (7F 14 22 = conditions not correct).
readKwpModule() order: dead 0x46F1 (kept because vendor sends it), 0x06F3 ident, 0x0DE7 VIN, 0xC358 DTC. Optional vendor diag session 0x8378 (KWP 10 87) omitted.
