---
title: Live steering angle (LEW 0x57, 0xA651): relative, wraps
kind: fact
status: built
tags: 0xa651, angle, lew, live-data, poll, steering
source:
- web/js/protocol.js#decodeSteering  [d998331272141ee4]
- web/js/session.js#pollSteering  [bfe4dc1b99f89755]
- docs/MILESTONE-2.md#3. Steering angle, live — measured 2026-11-06  [fb0eefa67a2bb6f1]
builds_on:
- command-map
- session-sequence
---
0xA651 (DS2 0B 01) on 0x57. Reply body [angle][complement][0x95][noise ~0xD1]. decodeSteering(): signed angle byte; trusted = complement == (0x80 - angle) & 0xFF (holds when wheel still, drifts while moving: redundant channels sampled apart).
Angle byte wraps well short of full lock and no turn counter exists in this reply -> relative reading only. Rest reads FE 82, exactly repeatable.
Coarse/absolute field location unknown: not in 0xA651, not in 0x35CF (08 <page>, looks like calibration). Needs a vendor capture of only the steering screen, lock to lock.
pollSteering() in session.js reuses one session for the same module (OK, unlike cross-address reuse), 120 ms quiet.
Earlier "complement sums to 0x17F + flag bit" reading was wrong (fitted on 4 adjacent samples).
