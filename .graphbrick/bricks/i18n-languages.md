---
title: Languages: EN/DE/HU via i18n.js; fault descriptions stay English
kind: fact
status: built
tags: english, german, hungarian, i18n, language, translation
source:
- web/README.md#Language  [6d36db8372db3b51]
- web/js/i18n.js  [5b54f266c0bd0b7a]
builds_on:
- fault-descriptions
- web-app-architecture
---
All UI strings in web/js/i18n.js; markup uses data-i18n keys. Picked in header and remembered; default = browser language if EN/DE/HU, else EN. Module labels are i18n strings keyed on the module icon id.
session.js/demo.js return failure reasons (and the thrown cable-mismatch message) as i18n KEYS (reason.*, clear.*) + optional reasonVars; app.js reasonOf() translates at display time, so a language switch relabels them. report.test.mjs fails on a key missing in any language.
Fault descriptions extracted from the vendor binary are English in every language (vendor carries them in English; translating 374 unverified technical texts would invent content). The 12 hand-written FAULT_TEXT entries carry Hungarian. GitHub issue text is always English.
