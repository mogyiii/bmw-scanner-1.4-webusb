---
title: Planned / open: remaining unknowns and next steps
kind: fact
status: planned
tags: milestone, open-questions, planned, roadmap, todo
source:
- docs/MILESTONE-2.md  [e29a5e01c73b5407]
- docs/findings.md#🔬 A hypothesis for `0x50` and `0x68`, and what would test it — 2026-11-20  [20bdca01cbf4c920]
part_of:
- project-overview
---
- Steering absolute angle: coarse field location; needs proxy capture of only the steering screen, lock to lock.
- Service counters 980/365/3000: confirm meaning by reading before/after next service reset.
- SRS fault descriptions: param -> key lookup for the 234-entry "resistance" table unknown; location table uses key == code (differs from key > code); needs more data points.
- 0x50 on issue #2 car: MFL candidate, needs a third car or radio-fuse style test; no tile until confirmed.
- Sign-on response algorithm (25 computed bytes) unknown: blocks cables with a different announcement.
- Engine speed is a snapshot; a live rpm gauge (polling) is UI work only.
- ABS live values 0x413C/0x49C8: scaling unknown.
- Valuable if it happens naturally: DME log after over-rev fills it with codes (verifies many of 181 DME texts). Don't provoke.
