---
title: Share log, HTML report, and VIN redaction
kind: concept
status: built
tags: export, log, privacy, redaction, report, share, vin
source:
- web/README.md#The report  [972ff9f33b20897d]
- web/README.md#Before anything leaves the car  [3714ab1b2747a9b5]
- web/js/report.js  [43d16cff543c31dd]
builds_on:
- web-app-architecture
---
Share log: full text, decoded results + every raw byte + version + cable USB ids/serial (for maintainers). Download report: one self-contained HTML page, no hex, faults grouped by module, clean modules collapsed to one line, print stylesheet (print to PDF via browser; no PDF library). Follows language and date format.
VIN redaction (web/js/report.js), default ON in consent dialog: VIN appears decoded AND as ASCII hex inside the IKE reply (4B 50 30 34 32 32 30). Both are redacted; hex bytes replaced by ".." so frames keep length. Forms: full AY31060KP04220, 7-char short (DME/ABS), redacted longest-first. Filler 0000000 (VTC1) left alone.
