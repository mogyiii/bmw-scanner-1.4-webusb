---
title: BMW Scanner 1.4 WebUSB project overview
kind: doc
status: built
tags: bmw, ds2, kwp2000, overview, webusb
source:
- README.md  [c5b576daff57f8b2]
- docs/STATE.md#The short version  [4eb1b207cdcab5c2]
---
Reads BMW DS2-era control modules (E36/E38/E39/E46/E53/Z3/Z4) through a "BMW Scanner 1.4.0" cable (USB 0333:0137) from a web page over WebUSB, no vendor Windows software (BMWScan140.exe / PA-Soft).
Features: fault codes (live + shadow memory) with 374 vendor descriptions, clearing (DS2 + KWP2000, with read-back), module identification, odometer, VIN, engine speed, live steering angle, unknown-module sweep -> GitHub issue. EN/DE/HU.
Main code: web/ (browser app, current, version in web/js/version.js). app/ = original Android app, finished, unmaintained.
Hosted: GitHub Pages https://mogyiii.github.io/bmw-scanner-1.4-webusb/ (?demo=1 replays recorded data).
Verified on one 2002 E46 316i N42 + one external report (issue #2). Rule: everything measured, nothing guessed; protocol.test.mjs checks decoders against vendor-printed output.
Docs: docs/STATE.md (status), docs/MILESTONE-2.md (next steps), docs/findings.md (full record, newest first, incl. wrong turns), HANDOVER.md (historical).
