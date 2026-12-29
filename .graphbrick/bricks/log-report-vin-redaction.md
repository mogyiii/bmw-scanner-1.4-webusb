---
title: Share log, HTML report, and VIN redaction
kind: concept
status: built
tags: export, log, privacy, redaction, report, share, vin
source:
- web/README.md#The report  [972ff9f33b20897d]
- web/README.md#Before anything leaves the car  [f68b8ddf8bba7531]
- web/js/report.js  [668d92da5c2d33f0]
builds_on:
- web-app-architecture
---
Share log: full text, decoded results + every raw byte + version + cable USB ids/serial (for maintainers); NOT redacted, no consent step. Download report: one self-contained HTML page, no hex, faults grouped by module, clean modules collapsed to one line, print stylesheet (print to PDF via browser; no PDF library). Follows language and date format.
VIN redaction (redactVins, web/js/report.js) applies to the GitHub issue copy route, default ON in consent dialog. VIN forms in a log: decoded text; ASCII hex in DME/ABS KWP replies (4B 50 30 34 32 32 30); 2 ASCII + packed BCD in the IKE 0xC6E1 reply (4B 50 04 22 00, last nibble = padding). All redacted; hex bytes replaced by ".." so frames keep length. BCD form missed until 2026-12-29; early v0.82 builds still miss it (version not bumped).
Values: ABS long AY31060KP04220, DME/IKE short KP04220; longest first. Filler 0000000 (VTC1) left alone. app.js keeps state.vins beside the trace: a failed re-read drops the module result but not its earlier bytes.
