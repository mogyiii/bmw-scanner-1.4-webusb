---
title: Fault clearing: ack means accepted, not clean; always read back
kind: rule
status: built
tags: 0x1bcf, 0x41ac, clear, dtc, faults, read-back
source:
- web/js/session.js#clearFaults  [ba52215498e64633]
- web/js/report.js#faultsLeft  [15737c3b1d86a5af]
- docs/STATE.md#The full command map  [90af9399b9519d4a]
builds_on:
- ds2-fault-memory
- kwp2000-framing
related:
- scope-read-and-clear-only | clearing is the one write-like action in scope
---
clearFaults() in web/js/session.js. DS2: 0x1BCF (05) -> A0 ok, else refusal code. KWP: 0x41AC (14 FF FF) -> 54 ok; 7F 14 22 = refused, conditions not correct (ABS did this; needs ignition pos 2, engine off).
A positive ack means accepted, not clean: DME accepts and reports the same live fault (27C3 oil sensor) on the next read. So the UI always re-reads the module after a clear and reports what it got; a read-back that returned nothing must not be shown as "memory empty".
Read-back total = faultsLeft() in web/js/report.js -> {count, locked}. Locked shadow store has no count: say locked/unknown, never add it (gave "NaN faults") and never call it empty.
Clearing destroys evidence a mechanic may want; README warns. Owner's memory that ABS lost 3 codes was wrong — capture shows ABS refused, the 3 were LEW's.
