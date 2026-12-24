---
title: Planned: decode the rest of the EWS 0x5132 status block
kind: howto
status: planned
tags: ews, live-data, milestone, planned, status
source:
- docs/findings.md#📖 The form resources name every field the vendor displays — 2026-11-09  [ab3945c0e87d7c45]
builds_on:
- engine-speed-ews
---
Only engine speed (byte 5) is decoded. Vendor EWS form lists ~22 fields (terminal R wire/K-bus, clutch/selector switch, starter enabled + 3 conditions, key transmits/enabled, central locking, DME wire status...). No new command needed — reply is already read. Method: ignition on/off, clutch in/out with trace running; bits that move = named fields. Layout differs between EWS generations; confirm on this car (EWS3). Ship nothing unconfirmed.
