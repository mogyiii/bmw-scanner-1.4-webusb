---
title: Project history and withdrawn conclusions (timeline)
kind: fact
status: built
tags: findings, history, runs, timeline, withdrawn
source:
- docs/findings.md  [ee91aeca5290e7c1]
- HANDOVER.md  [2619f4e5f2cc228f]
- docs/STATE.md  [ba6a0cca1a3005a6]
part_of:
- project-overview
---
2026-10-18..27 (runs 1-16): cable treated as transparent FTDI K-line adapter; raw DS2 frames got nothing; wrongly concluded "K-line stage broken" (commit f8cab36, docs/fault-report.md — withdrawn). Run 13/14: cable opened, MCU found -> premise wrong.
Runs 19-23 (10-28): unpacked exe, rolling XOR, handshake completes on car. Runs 32-49: sign-on, B318/83F0, link decay, misreads; run 49 blamed cable again — wrong.
2026-11-03: vendor software reads car through proxy -> cable fine. 11-04: ds2-probe-win shows 800 ms read fix; DS2 + KWP read from phone.
11-05: browser version reads car; full capture -> command atlas, ABS at 0x29, shadow memory. 11-06: rpm on EWS; steering measured. 11-09: 374 fault texts; SRS unlock; stray-reply fix. 11-10: cable likely clone. 11-23: 0x68 = radio (v0.82); Pages CI split.
HANDOVER.md is mostly historical; docs/STATE.md is current. findings.md: newest first.
