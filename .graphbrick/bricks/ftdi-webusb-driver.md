---
title: FT232R driver over WebUSB (web/js/ftdi.js)
kind: api
status: built
tags: baud, control-transfer, driver, dtr, ftdi, usb, webusb
source:
- web/js/ftdi.js  [6766516efd9a345d]
builds_on:
- cable-hardware
- read-until-quiet-800ms
---
Own driver via FTDI vendor control requests; no third-party USB/serial library (non-standard VID 0333, need raw line-status byte). Requests: RESET 0x00 (value 1 purge RX, 2 purge TX), MODEM_CTRL 0x01 (DTR bit0 + enable bit8: 0x0101/0x0100), FLOW 0x02, BAUD 0x03, DATA 0x04 (bits | parity<<8; PARITY NONE 0/ODD 1/EVEN 2), LATENCY 0x09, 0x0C = read pins (used by idleLevel).
encodeBaudDivisor(): libftdi algorithm, 19200 -> 0x809C, 9600 -> 0x4138 (checked vs 15 libftdi reference values).
Ftdi.request() filters 0333:0137 (needs user gesture); reopenKnown() reuses granted device. pump() strips 2 status bytes per 64-byte packet. readExactly(n, timeout), readUntilQuiet().
Android equivalent: app/.../usb/FtdiDevice.kt (also bitbang; bitbang clock = 4x baud).
