---
title: Fault descriptions: vendor tables, key is exclusive upper bound
kind: concept
status: built
tags: delphi, descriptions, faults, licence, lookup, text, vendor-binary
source:
- web/js/protocol.js#faultText  [95741e13dd8c5343]
- web/js/protocol.js#FAULT_TEXT_EXTRACTED  [de2a053c7c184001]
- tools/fault_text.py  [4eb19d567a4d9276]
- docs/MILESTONE-2.md#1. Fault descriptions — solved 2026-11-09  [46f7eb8678e58d7f]
- LICENSE  [f1f0d29661bbc9a4]
builds_on:
- ds2-fault-memory
related:
- no-vendor-code-licence | vendor wording excluded from MIT
---
faultText(addr, code, lang) in web/js/protocol.js: first FAULT_TEXT (12 hand entries, EN+HU, from vendor report), then FAULT_TEXT_EXTRACTED (374 English, 5 modules: DME 181, ABS 115, LEW 15, IHKA 23, IKE 40).
Lookup rule: entries are [key, text]; a code selects the FIRST key STRICTLY GREATER than it (keys = range bounds). Proof: DME key 0x27C3 = "Output A/C-compressor control", but vendor prints "Failure oil status sensor" for code 0x27C3, stored under key 0x27C6. key > code reproduces all 11 known codes. Codes in gaps get their range's text (vendor behaviour) -> raw bytes always shown.
Binary format: Delphi const string [refcount -1][len:4], records [key:2 BE][code:2 BE][00], then length-prefixed strings. Variant table chosen by module DI field via comparison chain (0x499000-0x4A2000); 136 tables. Extractor tools/fault_text.py (walk starts prev=-1, else tables numbering from 0 are lost).
A module ships only if its table reproduces every vendor-printed code. SRS not shipped (text composed at runtime from two tables; location table keys repeat DE/EN/empty; param->key lookup unknown).
Vendor wording, not MIT-licensed (LICENSE exclusion). Descriptions stay English in all UI languages.
