---
title: Fault clearing: ack means accepted, not clean; always read back
kind: rule
status: built
tags: 0x1bcf, 0x41ac, clear, dtc, faults, read-back
source:
- web/js/session.js#clearFaults  [ba1aea8e689495ed]
- docs/STATE.md#The full command map  [f5fe940036a42a96]
builds_on:
- ds2-fault-memory
- kwp2000-framing
related:
- scope-read-and-clear-only | clearing is the one write-like action in scope
---
clearFaults() in web/js/session.js. DS2: 0x1BCF (05) -> A0 ok, else refusal code. KWP: 0x41AC (14 FF FF) -> 54 ok; 7F 14 22 = refused, conditions not correct (ABS did this; needs ignition pos 2, engine off).
A positive ack means accepted, not clean: DME accepts and reports the same live fault (27C3 oil sensor) on the next read. So the UI always re-reads the module after a clear and reports what it got; a read-back that returned nothing must not be shown as "memory empty".
Clearing destroys evidence a mechanic may want; README warns. Owner's memory that ABS lost 3 codes was wrong — capture shows ABS refused, the 3 were LEW's.
