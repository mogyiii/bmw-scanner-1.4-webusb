---
title: Handshake: DTR pulse, 27-byte announcement, scrambling key
kind: api
status: built
tags: announcement, dtr, handshake, key, protocol, v144bn9
source:
- web/js/protocol.js#decodeAnnouncement  [fb9f4ce5ab62f8f0]
- web/js/session.js#connect  [435d41a8f849d722]
- HANDOVER.md#Run 23: the cable works. Proven on the car, by our own software.  [b410c0621e706c1d]
builds_on:
- cable-hardware
---
Start at 19200 8N1, purge, DTR asserted ~150 ms then released. Cable (MCU) sends a 27-byte announcement: XOR of all 27 bytes must be 0; byte 0 = scrambling key; bytes 1-7 XOR key = hardware identity "V144Bn9" (same string as in vendor's 2009 log).
Recorded announcement for our cable: 9B CD AA AF AF D9 F5 A2 9B 17 28 FE 72 D1 17 4C 5E 80 38 09 ED 2E B5 CF AA 07 2B (key 0x9B).
Code: decodeAnnouncement(), ANNOUNCE_LEN, IDENTITY in web/js/protocol.js; connect() in web/js/session.js. Transcribed from the vendor executable, not guessed.
History: same 27 bytes were seen in runs 7/16 and misread as an analogue transient (run 9) — withdrawn in run 22/23.
