---
title: Outgoing frame format and rolling-XOR scrambling
kind: api
status: built
tags: 0x4b, checksum, framing, protocol, scrambling, xor
source:
- web/js/protocol.js#buildFrame  [e6c68446370e9b5f]
- web/js/protocol.js#scramble  [0a1a5e6c4ee6976f]
- tools/decode_proxy.py  [a585a0e1e9bf8319]
builds_on:
- talk-to-mcu-not-car
- vendor-handshake
---
Frame to cable: [len][cmd hi][cmd lo][param][payload...][checksum]. len = frame length - 2 (excludes itself and checksum). Checksum = additive sum of all previous bytes & 0xFF. buildFrame() in web/js/protocol.js.
Scrambling: each outgoing byte XOR key; key starts at announcement byte 0 and advances +0x4B (KEY_STEP) per byte, mod 256, NEVER reset within a session (key carries across frames). scramble() returns {wire, nextKey}.
Replies are not descrambled (they arrive as DS2/KWP frames).
Vendor writes one byte per FT_Write call; frames must be accumulated when decoding proxy logs (tools/decode_proxy.py).
