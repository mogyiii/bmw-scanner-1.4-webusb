---
title: Release: bump version.js AND sw.js cache name together
kind: rule
status: built
tags: cache, offline, pwa, release, service-worker, version
source:
- web/js/version.js  [6cab7031449769be]
- web/sw.js  [1337a68134670fcb]
- web/js/report.test.mjs  [a1bfba3869239d44]
builds_on:
- web-app-architecture
---
VERSION in web/js/version.js (currently 0.82) is shown in the footer, shared log and report. sw.js has CACHE = 'bmw-ds2-<version>' and cannot import modules (classic service worker) -> must be edited by hand in step. report.test.mjs fails if they drift; forgetting is silent otherwise (old cache name, nobody updates). Also update README "Current version".
sw.js: precaches index, manifest and js files (FILES list — add new js files there; demo.js deliberately excluded); activate deletes other caches; fetch is network-first with cache:'no-cache' (GitHub Pages serves 10 min freshness; without it a fix could arrive stale), falls back to cache, then index.html.
Users at the car may run an older cached build: always ask for the footer version in bug reports.
