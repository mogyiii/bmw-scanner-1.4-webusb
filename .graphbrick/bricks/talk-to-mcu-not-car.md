---
title: We talk to the cable MCU, not the car: 16-bit vendor commands
kind: concept
status: built
tags: commands, echo, firmware, limits, protocol
source:
- README.md#What this cable can and cannot be made to do  [295b9ff44b16f22e]
- docs/MILESTONE-2.md#What this cable can and cannot be made to do  [4977b4076ad05c8f]
- tools/command_inventory.py  [213c0272df9869cd]
builds_on:
- cable-hardware
---
Every request is a 16-bit command the cable firmware knows + parameter + payload. The firmware prepends a fixed service prefix not visible in the executable: 0x4769 + payload 00 10 20 -> DS2 06 08 00 | 00 10 20 on the wire. So: no arbitrary K-line frames, nothing the vendor never wrote a command for.
Ceiling: tools/command_inventory.py finds 318 commands the software can send (MOV ECX,imm before the two transaction routines); 61 seen on the wire.
Meaning of a command is learned from the K-line echo (single wire hears itself): reply starts with our request in native DS2/KWP framing — tools/command_atlas.py.
Never send an unknown command speculatively (unknown prefix could be a write).
