---
title: Per-module session sequence and line settings
kind: howto
status: built
tags: 0x83f0, 0xb318, 8e1, 9600, baud, connect, protocol, reconnect, sequence, session
source:
- web/js/session.js#connect  [55251784082ea1d4]
- docs/STATE.md#The protocol  [eb179a8e15586a4c]
builds_on:
- frame-format-scrambling
- ftdi-webusb-driver
- read-until-quiet-800ms
- sign-on-replay
- vendor-handshake
---
connect(ftdi, addr) in web/js/session.js, the vendor's order matched byte for byte:
1. 19200 8N1, purge, DTR pulse 150 ms, readExactly(27) announcement, check sign-on preconditions.
2. -> 0xA77A sign-on (param 'V').
3. -> 0xB318 param=addr payload [01]: open connection (NOT a module query; run 35 misread it).
4. -> 0x83F0 param=addr payload E5 50 47 66 28 14 (TIMING_PAYLOAD; last two = Delay2, Delay): K-line timing. Its reply is read at 19200.
5. Switch line to 9600 8E1 and stay there.
6. Queries: 0x46F1 identify, 0xC731 faults, etc.
Each send(): purge, scramble with running key, write, readUntilQuiet(800).
Rebuild the whole connection for EVERY address: reusing one across addresses works 2-3 frames then rots (runs 34/37 blamed 0x83F0 wrongly; run 38: 63/63 with per-address reconnect). Same-module reuse is OK (steering poll).
Full scan of 11 addresses ~1 min; one tile ~5 s.
