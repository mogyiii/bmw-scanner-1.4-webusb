---
title: Web app layout and responsibilities (web/)
kind: doc
status: built
tags: architecture, es-modules, files, layout, ui, web
source:
- web/README.md#Where the protocol lives  [45f827441626230a]
- README.md#Layout  [f84a952d803f4bfc]
- web/js/app.js  [32e6d199e53073f7]
builds_on:
- project-overview
---
Plain ES modules, no build step, no dependencies, no third-party USB lib.
web/index.html (markup with data-i18n keys, SVG <symbol> pictograms ic-zke/ic-dme/... at top), manifest.webmanifest (display standalone, installable), sw.js (offline cache).
js/ftdi.js FT232R over WebUSB | js/protocol.js framing, scrambling, CMD, MODULES, decoders, fault text | js/session.js conversation order per module, scan(), clearFaults(), unlockShadow(), pollSteering(), findUnknown(), idleLevel(); failure reasons are i18n keys, not sentences | js/app.js tiles, dialogs, log, report, export bar; knows nothing about USB | js/report.js issue body/URL, VIN redaction, faultsLeft() (pure, testable) | js/i18n.js EN/DE/HU strings | js/demo.js recorded replies for ?demo=1 (not precached) | js/version.js VERSION.
UI: tile per module; tap = read that module alone (~5 s, trace accumulates); Read all ~1 min; export bar (Share log / Download report) under the grid, hidden until something was read.
