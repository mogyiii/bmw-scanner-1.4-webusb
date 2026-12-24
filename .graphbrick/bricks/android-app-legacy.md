---
title: Android app (app/): finished, unmaintained reference
kind: fact
status: built
tags: android, app, gradle, kotlin, legacy, targetsdk
source:
- README.md#The Android app  [d1de9ce7e6d0a2a5]
- HANDOVER.md#Environment  [3e3996db1f5ade35]
- app/build.gradle  [2e2039dc33a1d2dc]
builds_on:
- project-overview
---
Kotlin app hu.bmwscanner, first thing to read the car; browser version overtook it, all new work goes to web/. Files: MainActivity.kt (probe UI + diagnostics, ~4700 lines), usb/FtdiDevice.kt (raw FTDI incl. CBUS GPIO, sync bitbang: clock = 4x encoded baud, stops when TX FIFO empties -> syncBitbangStream on two threads), ds2/Ds2.kt, ds2/VendorHandshake.kt, VendorProtocol.kt (KNOWN_WRITES, QUERY_ADDRESSES), VendorTransaction.kt; tests in app/src/test.
Build: ./gradlew assembleDebug (Gradle 8.11.1, AGP 8.10.1, Kotlin 2.1.0, JDK 18, compile/targetSdk 36, minSdk 21).
Gotcha: on Android 16 with targetSdk 33 every install route failed INSTALL_FAILED_VERIFICATION_FAILURE; raising targetSdk to 36 fixed it. Debug broadcast channel: adb shell am broadcast -a hu.bmwscanner.CMD --es do <cmd>.
