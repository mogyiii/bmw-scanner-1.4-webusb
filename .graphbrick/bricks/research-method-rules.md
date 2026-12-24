---
title: Method rules: measure, never guess; check against data already in hand
kind: rule
status: built
tags: lessons, method, rules, testing, verification
source:
- docs/STATE.md#Mistakes worth not repeating  [9d22c0a3247ed9d2]
- README.md#Documentation  [8b620da040f8f960]
part_of:
- project-overview
---
House rules from weeks of confident error (see docs/STATE.md "Mistakes worth not repeating"):
- Ship nothing guessed. Unknown fault code -> no description; unconfirmed value -> raw numbers, no label; candidate module (0x50) -> no tile.
- Every decoder is tested against real captured bytes paired with vendor-printed text (web/js/protocol.test.mjs). A decoder agreeing with its author proves nothing.
- Before designing an experiment or choosing a constant, re-read existing logs/analysis (300 ms window vs a logged 306 ms reply; LCM experiment already answered; 0x68 part number was in the report).
- Don't conclude from an uncontrolled variable (ignition, battery voltage, connection reuse).
- Diagnostics must print failures with evidence, not only the expected outcome.
- Don't trim vendor steps that look pointless (e.g. dead 0x46F1 before KWP).
- Capture one thing at a time.
- findings.md keeps mistakes on the page deliberately.
