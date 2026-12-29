---
title: Reverse-engineering tools (tools/)
kind: doc
status: built
tags: capture, ftd2xx, proxy, python, reverse-engineering, shim, tools
source:
- README.md#Tools  [5fcaa5bc74f7cf96]
- tools/ftd2xx-proxy/README.md  [9e80441c6fecf50d]
- tools/ftd2xx-shim/README.md  [f93efca70b3ca0a1]
- tools/ds2-probe-win/README.md  [a7b7dfa74d56032d]
builds_on:
- talk-to-mcu-not-car
---
Windows DLLs (32-bit, built via Dockerfile/mingw, used inside the XP VM next to BMWScan140.exe):
- tools/ftd2xx-proxy: logging pass-through FTD2XX.DLL; forwards to genuine driver renamed ftd2xx_real.dll beside it; logs every byte -> ftd2xx-proxy.log (primary evidence for the command set). 226 KB.
- tools/ftd2xx-shim: fake FTD2XX.DLL answering without a cable (73 exports), scripted replies; recovered the protocol with no hardware. 236 KB — do not confuse with proxy.
- tools/ds2-probe-win: sends our exact frames through the genuine driver to isolate our own bugs (proved the 800 ms read issue).
Python: decode_proxy.py (proxy log -> conversation, descrambles outgoing), command_atlas.py (which command to which module, meaning via echo), command_inventory.py (all 318 sendable commands from the exe), fault_text.py (fault descriptions from exe tables), form_atlas.py (104 Delphi forms and field captions), usbparse.py (VirtualBox pcapng DLT 220).
Inputs: unpacked vendor exe (build/unpacked/, gitignored, not ours to distribute).
