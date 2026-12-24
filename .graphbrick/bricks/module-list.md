---
title: Module addresses and protocols (MODULES)
kind: fact
status: built
tags: abs, addresses, dme, ecu, ews, ike, lcm, modules, radio, srs, zke
source:
- web/js/protocol.js#MODULES  [fc5ab97b5ae6328e]
- README.md#The ten modules on the test car  [fc07855d97a991c1]
builds_on:
- kwp2000-framing
---
MODULES in web/js/protocol.js (addr, name, icon = SVG symbol id, kwp flag):
0x00 ZKE body DS2 | 0x12 DME engine KWP | 0x1B VTC1 Valvetronic KWP | 0x29 ABS/DSC KWP | 0x44 EWS immobiliser DS2 | 0x57 LEW steering angle DS2 | 0x5B IHKA climate DS2 | 0x80 IKE cluster DS2 | 0xA4 SRS airbag DS2 | 0xD0 LCM lighting DS2 | 0x68 RAD radio DS2 (from issue #2, part 6 919 072 = E46 Business CD; tile dark on cars without it).
Gotchas: ABS is 0x29, never 0x56 (0x56 = 'V', sign-on parameter, misread for weeks). 0x1B missed for 2 weeks: only in vendor's 8-address KWP probe list, not its 56-address DS2 list.
0x50 (issue #2) is NOT added: best candidate MFL (multifunction wheel) but blank part number 0.000.000, nothing to verify. Candidate != finding.
Labels are i18n strings keyed on icon; to add a module: entry here + <symbol id="ic-..."> in index.html + i18n label.
