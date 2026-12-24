---
title: Unknown-module sweep ("Missing?" tile) and GitHub issue report
kind: concept
status: built
tags: github, issue, modules, probe, report, sweep, unknown
source:
- web/js/session.js#findUnknown  [ba242cc42668c77d]
- web/js/protocol.js#PROBE_ADDRESSES  [9d474623e4f6a19a]
- web/js/report.js#URL_LIMIT  [3d78a7f94145c8fa]
- web/README.md#Before anything leaves the car  [3714ab1b2747a9b5]
builds_on:
- ident-decoding
- module-list
- reply-echo-split
---
findUnknown() in web/js/session.js probes PROBE_ADDRESSES (vendor's 56 DS2 + 8 KWP lists merged, incl. 13 18 1B 1E 29 34) minus known MODULES. Each address: own connection, try DS2 0x46F1, then KWP 0x06F3 — both protocols, because DS2-only would miss KWP modules. Errors per address are swallowed so the sweep continues. CURIOSITY_ADDRESSES = {0x33} (OBD-II functional address, expected silent).
Results -> prefilled GitHub issue (web/js/report.js): URL carries only the module table (address, protocol, BMWTNR part, HW, identity hex); URL_LIMIT 6000 chars (whole log in URL was silently too long — button did nothing). Copy button carries the full log. Issue text English. Part number is the key datum (named 0x68 as radio via parts catalogue).
Consent dialog lists exactly what leaves; VIN excluded by default.
