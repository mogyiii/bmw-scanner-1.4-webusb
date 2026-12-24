---
title: Module identification decoding (part number, HW, CI/DI/BI, date, SW)
kind: api
status: built
tags: bcd, di, identification, mileage, odometer, part-number, vin
source:
- web/js/protocol.js#decodeIdent  [4374efafbf3d90e1]
- web/js/protocol.js#decodeMileage  [cc13a6e17e25bd02]
- web/js/protocol.js#decodeIkeVin  [6b9467a6cb0ffc6b]
builds_on:
- command-map
- module-list
---
decodeIdent(mod) in web/js/protocol.js. Start offset: DS2 identity [addr][len][A0]... -> 3; KWP 5A 80 00 00 ... data block -> 4.
Part number = 4 bytes BCD, first nibble is filler (F, 8 or 0 — dropped by position, not value): A0 F6 91 12 86 12 -> 6.911.286, HW 12. Then DS2 only: CI (coding index) at+5, DI (diagnosis index) at+6, BI (bus index) at+7, build date at+8/at+9 (week/year), SW at+11. All checked against vendor report on all modules.
DI selects the vendor's fault-table variant (fault-descriptions). Other reads: IKE odometer 0x8DE3 BCD (A0 01 32 17 40 -> 321740 km, decodeMileage); IKE VIN 0xC6E1 = 2 ASCII + BCD, 7 chars (decodeIkeVin -> KP04220); KWP VIN 0x0DE7 ASCII; ADFG 0x71A0 raw 3 bytes.
