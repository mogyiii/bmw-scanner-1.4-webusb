---
title: Tested platforms and browser support
kind: fact
status: built
tags: android, browser, ios, linux, macos, platform, webusb, windows, zadig
source:
- README.md#Tested on  [0c6a7765c71a3110]
- web/README.md#Running it  [5d9119418271acc9]
builds_on:
- project-overview
---
Tested with cable at the car: Android Chrome 156/157 only (USB-OTG). Desktop Chrome/Edge: UI only (demo mode), never with cable. Windows + cable: needs WinUSB via Zadig, untested. macOS: expected to work (AppleUSBFTDI binds VID 0403, cable is 0333), untested. Linux: expected, likely needs udev rule for 0333:0137, untested. iOS and Firefox: impossible (no WebUSB).
Verified car: one 2002 E46 316i N42. External: issue #2, another 2002 E46 N42B20A, different cable, found 0x50 and 0x68. Nothing outside 2002 E46 tested. Reports of untested platforms are wanted.
Android tip: OTG drains the phone and blocks charging.
