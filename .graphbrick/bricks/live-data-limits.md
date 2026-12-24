---
title: Live data that is not available on the test car, and why
kind: fact
status: built
tags: abs, airbag, dme, lcm, lighting, limits, live-data, ruled-out
source:
- docs/MILESTONE-2.md#5. Lighting module, live — not available, and the experiment was mine to get wrong  [656fcf134c7de5da]
- docs/MILESTONE-2.md#Ruled out, with the evidence  [3c1a088dc89e66af]
- docs/MILESTONE-2.md#What this cable can and cannot be made to do  [4977b4076ad05c8f]
builds_on:
- command-map
- talk-to-mcu-not-car
related:
- vendor-capture-procedure | new live values need a per-screen vendor capture
---
- LCM lighting 0x79DE (15 <page>, 4 pages x 16 bytes): static coding data. 8 readings in different light/switch states byte-identical; no LCM command ever varied across both vendor captures. Not live. Still read into the log as raw pages.
- Airbag 0x99C7 (DS2 0B): FF FF FF FF FF FD FF FF FF FF on all 23 reads, though SRS is MRS4 (in vendor live set). Empty.
- 0x4F29 / 0x9398: two "Reading live data" commands never captured; they are if/else arms in a loop gated by 0x99C7 having a channel list, so this car never triggers them. Do not send speculatively.
- DME live: vendor screen built for MS43.0; this car is ME9.2 -> use EWS for rpm.
- ABS live 0x413C/0x49C8 (KWP 22 10 00 / 22 30 00): bytes seen, scaling unknown, not implemented.
Next step for any new live value: proxy capture of only that vendor screen, not car experiments.
