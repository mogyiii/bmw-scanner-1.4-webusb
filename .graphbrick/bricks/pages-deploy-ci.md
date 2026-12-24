---
title: GitHub Pages deploy: separate build and deploy jobs
kind: decision
status: built
tags: ci, deploy, github-actions, pages, workflow
source:
- .github/workflows/pages.yml  [695bf704326a485d]
builds_on:
- web-app-architecture
---
.github/workflows/pages.yml publishes web/ on push to main touching web/** or the workflow (also workflow_dispatch). WebUSB needs a secure context (https or localhost) — Pages provides it.
Two jobs on purpose: build (checkout, configure-pages@v5, upload-pages-artifact@v3 path web) and deploy (needs: build, deploy-pages@v4). Single-job version broke 2026-11-23: upload succeeded, deploy-pages saw "Found 0 artifact(s)" 0.4 s later, reproducible; coincided with actions forced from Node 20 to Node 24. Do not merge the jobs back.
