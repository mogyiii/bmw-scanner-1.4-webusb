---
title: DS2 fault memory read and entry decoding
kind: api
status: built
tags: decode, ds2, dtc, fault-memory, faults, kwp2000, paging
source:
- web/js/session.js#readFaultStore  [cfb10ea39ebd6ca0]
- web/js/protocol.js#decodeFaults  [b89f4cc4fd5f7f3d]
- web/js/protocol.js#decodeKwpFaults  [ae10ac8944f4f6dd]
builds_on:
- command-map
- reply-echo-split
---
readFaultStore() in web/js/session.js: page 0 (payload [0]) -> answer[3] = count; if count > 0, page 1 -> all entries. Two reads suffice; later pages are other views of the same data.
decodeFaults(frame) in web/js/protocol.js: count = frame[3]; strip trailing zero padding; entry size = data length / count — NOT fixed: LEW 0x57 = 3 bytes, IHKA 0x5B = 10, IKE 0x80 = 14. code = entry[0], param = first non-zero byte after it (0B 00 AF -> 0B/AF). Rule fitted on 5 modules, so raw bytes always stay on screen.
Return values: null = store did not answer; {locked:true} = A2 refusal (e.g. SRS shadow before unlock); {count:0} = genuinely clean. Never collapse null into zero (LCM bug, 2026-11-05).
KWP faults: decodeKwpFaults(): 58 <count> then 3 bytes per code (code hi, code lo, param), e.g. ABS 58 04 5E1F A0 5E16 20 5E24 A0 5E43 A0.
