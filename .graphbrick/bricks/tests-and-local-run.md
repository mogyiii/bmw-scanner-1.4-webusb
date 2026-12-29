---
title: Run locally, tests, and demo mode
kind: howto
status: built
tags: demo, localhost, node, run, testing, tests
source:
- README.md#Running it  [c4fd81ee6b6ba03f]
- web/README.md#Tests  [3644c7d70447606d]
- web/js/protocol.test.mjs  [7064bac3203fca2f]
- web/js/report.test.mjs  [a1bfba3869239d44]
- web/js/demo.js  [89197995acbd858d]
builds_on:
- research-method-rules
- web-app-architecture
---
Serve: cd web && python -m http.server 8000 -> http://localhost:8000 (file:// will not work: WebUSB needs secure context).
Tests (Node, no framework):
- node web/js/protocol.test.mjs — decoders vs vendor-printed text on bytes copied verbatim from captures (all modules, rpm frames, clear outcomes). Add a case for every new decoder.
- node web/js/report.test.mjs — issue body, URL round-trip and URL_LIMIT, VIN redaction (ASCII + packed BCD), faultsLeft after a clear, reason keys translated in EN/DE/HU, version.js == sw.js cache name.
Demo: ?demo=1 runs the 2026-11-05 test-car replies (web/js/demo.js) through the live decoders; page labels itself a replay. Use it to check UI/decoder changes without a car.
Android (legacy): ./gradlew assembleDebug; unit tests app/src/test/.
