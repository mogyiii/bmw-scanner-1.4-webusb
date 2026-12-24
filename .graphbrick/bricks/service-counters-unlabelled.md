---
title: Service-interval counters shown raw, meaning unconfirmed
kind: fact
status: built
tags: 0xa358, cluster, ike, interval, oil, service, unconfirmed
source:
- web/js/protocol.js#decodeService  [2007fe33deb7f953]
- docs/MILESTONE-2.md#4. Service interval — the app now reads it, the meaning is yours to confirm  [732e6408dbc2951d]
builds_on:
- command-map
- research-method-rules
---
0xA358 (DS2 02 03) on IKE 0x80 -> A0 03 00 03 D4 01 6D 0B B8 ...: three BE 16-bit values, test car 980 / 365 / 3000. decodeService() returns the numbers; UI/log label them "meaning not yet confirmed".
365 looks like days and 3000 like km, but "looks like" is not a decoding and this sits next to "oil", so no labels.
Dashboard comparison impossible: basic E46 cluster shows service interval as LEDs, not numbers. To settle: read before and after the next service-interval reset; the changing value is the remaining one.
Oil service RESET (0x3AED, 0C 12 01) is a write -> out of scope; cluster refuses with A2 even for the vendor.
