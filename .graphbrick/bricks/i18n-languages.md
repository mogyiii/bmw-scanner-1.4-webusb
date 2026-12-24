---
title: Languages: EN/DE/HU via i18n.js; fault descriptions stay English
kind: fact
status: built
tags: english, german, hungarian, i18n, language, translation
source:
- web/README.md#Language  [58d4eff5a0a41c1f]
- web/js/i18n.js  [605fa5d6c65a9125]
builds_on:
- fault-descriptions
- web-app-architecture
---
All UI strings in web/js/i18n.js; markup uses data-i18n keys. Picked in header and remembered; default = browser language if EN/DE/HU, else EN. Module labels are i18n strings keyed on the module icon id.
Fault descriptions extracted from the vendor binary are English in every language (vendor carries them in English; translating 374 unverified technical texts would invent content). The 12 hand-written FAULT_TEXT entries carry Hungarian. GitHub issue text is always English.
