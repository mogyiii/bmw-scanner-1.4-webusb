---
title: Shadow fault memory (0x9E56) and the SRS unlock
kind: api
status: built
tags: 0x9e56, 0xc751, airbag, fault-memory, shadow, srs, unlock
source:
- web/js/protocol.js#SHADOW_UNLOCK  [f463660cb3fe3fab]
- web/js/session.js#unlockShadow  [88d123a010ca4278]
- docs/findings.md#✅ The ABS reads, and the shadow memory has a lock — 2026-11-05  [3e40654a48c2a0a2]
builds_on:
- ds2-fault-memory
- scope-read-and-clear-only
---
Shadow memory = DS2 14 <page>, cmd 0x9E56, paged exactly like 0xC731 — the vendor report's second error column. Read on every DS2 module; ~3 answer, others refuse.
SRS (0xA4) answers A2 until unlocked: 0x44DB (DS2 90 FF FF), then 0xC751 (DS2 95 + 4 bytes taken from the module's own identity reply = ident.slice(-5,-1), e.g. 16 02 08 32). Both return bare ack. Then shadow reads A0; test car shows 06/20 (side airbag front right).
SHADOW_UNLOCK + shadowUnlockArgument() in protocol.js; unlockShadow() in session.js.
Rule: 0xC751 is in Android KNOWN_WRITES; behaves like an unlock but not proven, so it is NEVER sent by a scan — only when the owner presses the button for that module.
