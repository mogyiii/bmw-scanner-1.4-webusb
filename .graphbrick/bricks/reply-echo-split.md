---
title: Replies = K-line echo of our request + module answer; DS2 split and stray-reply guard
kind: concept
status: built
tags: ds2, echo, late-reply, protocol, reply, split, stray
source:
- web/js/protocol.js#splitReply  [6148b6a5529740ae]
- web/js/protocol.js#isPositive  [017a09f385a496d6]
- docs/findings.md#🐛 The sweep reported two modules that do not exist — 2026-11-09  [fbd660417a5ee784]
builds_on:
- session-sequence
---
K-line is single-wire, so the transmitter hears itself: every reply is two frames end to end — our request echoed in the module's native framing, then the module's answer.
DS2 frame: [addr][len][data...][xor checksum], len counts the whole frame. Positive ack = byte[2] == 0xA0 (isPositive); A2 = refusal with reason.
splitReply(raw, addr) in web/js/protocol.js: echo = raw[0..raw[1]], answer = next frame. Must check answer[0] == addr asked; else returns strayFrom.
Why the guard: a slow module's late reply can land in the next command's read window. 2026-11-09 the sweep reported fake modules 0x33 and 0x6A that were the DME (0x12) answering late. Both splitters (DS2 and KWP) now reject answers from a different source.
A "no answer" (null) must never be shown as zero faults (LCM bug 2026-11-05).
