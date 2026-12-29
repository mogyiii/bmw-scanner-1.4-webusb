---
title: No vendor binaries in the repo; licence exclusions
kind: rule
status: built
tags: copyright, gitignore, legal, licence, mit, vendor
source:
- README.md#Nothing here is a modified copy of anything  [979260de95080c0b]
- README.md#Licence  [aa97789795cb4688]
- LICENSE  [f1f0d29661bbc9a4]
- .gitignore#unpacked  [71cbba3fd58899c0]
- .gitignore#epb  [0a70cfbb00b2d167]
builds_on:
- project-overview
---
Vendor program and cable firmware were never patched, cracked or redistributed; work is observation (proxy wiretap, memory dump of packed exe for reading tables). Repo must contain no vendor binary: unpacked exe (build/unpacked/) and module .bin/.epb dumps under log/ are git-ignored; FTDI's genuine DLL and VM images are not covered by .gitignore, keep them outside the repo by hand. Only compiled files committed: our proxy DLL, ds2probe.exe and the Gradle wrapper jar.
MIT covers our code and docs. Excluded (LICENSE "NOT COVERED BY THE LICENCE ABOVE"): the 374 vendor fault descriptions in protocol.js FAULT_TEXT_EXTRACTED, and anything else of the vendor's. tools/fault_text.py regenerates them from a user's own copy.
Credit PA-Soft; the project is not a replacement for their software. Don't publish pages impersonating PA-Soft/BMW.
