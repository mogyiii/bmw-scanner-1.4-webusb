---
title: scan(): what is read per module
kind: api
status: built
tags: flow, modules, read-all, scan, session
source:
- web/js/session.js#scan  [7f9bcffc3e312401]
- web/js/session.js#readDs2Module  [e545cb21e5317519]
- web/js/session.js#readKwpModule  [962cd3c5c0ca3947]
builds_on:
- ds2-fault-memory
- ident-decoding
- kwp2000-framing
- module-list
- session-sequence
---
scan(ftdi, {onModule, onTrace, shouldStop, only}) in web/js/session.js walks MODULES (only = address list for single-tile re-read); errors become present:false with reason.
readDs2Module: connect -> 0x46F1 ident (no A0 -> present:false) -> 0x71A0 ADFG -> 0xC731 faults -> 0x9E56 shadow -> IKE 0x80 extras: 0x8DE3 odometer, 0xC6E1 VIN, 0xA358 service counters -> EWS 0x44: 0x5132 rpm -> LCM 0xD0: 0x79DE pages 0-3 (raw, log only).
readKwpModule: connect -> dead 0x46F1 -> 0x06F3 ident -> 0x0DE7 VIN -> 0xC358 DTC; shadow null.
Result object: {...mod, present, ident, adfg, faults, shadow, mileage, vin, live, service, pages}. faults/shadow: null = no answer, {locked}, or {count, entries}.
Not part of scan: clearFaults, unlockShadow (button only), pollSteering, findUnknown.
