---
title: Scope: reads and fault clearing only, no writes
kind: decision
status: built
tags: coding, odometer, safety, scope, writes
source:
- README.md#Scope  [e4baa31d18f9fb15]
- docs/STATE.md#What is explicitly out of scope  [56a856993d566899]
- app/src/main/java/hu/bmwscanner/ds2/VendorProtocol.kt#KNOWN_WRITES  [ba47df631410ab21]
part_of:
- project-overview
---
Settled with owner 2026-11-03. IN: reading faults (incl. airbag), clearing fault memory, live values, identification. OUT: any write — module coding (comfort closing, retrofit), EEPROM/backup/restore, key/EWS programming, service reset (0x3AED = DS2 0C 12 01, actuator call; cluster refuses with A2 anyway; was in the original ask, dropped). Odometer writing excluded from day one; no code can do it.
Why: risk asymmetric — bad read returns nothing, bad coding block can kill a module function; recovery needs backup the app lacks. Vendor software (ButtonLBackup/ButtonSBackup) is the tool for coding.
Do not implement or explore write commands. VendorProtocol.KNOWN_WRITES (Android, app/.../VendorProtocol.kt) lists known writes (0xC751, 0x3AED). Never send unknown commands speculatively: service prefix of an unknown command is unknown.
