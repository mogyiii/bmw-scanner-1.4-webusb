---
title: Cable hardware: FT232R + NEC MCU + Si9241A K-line driver
kind: fact
status: built
tags: ft232r, ftdi, hardware, kline, mcu, obd, usb
source:
- HANDOVER.md#The hardware, established  [4941e79d0523cde9]
- HANDOVER.md#Run 14: the premise was wrong, and the cable is probably fine  [efcbcfb6e4dc81cb]
- docs/findings.md#The cable  [424976cf1aef80c0]
part_of:
- project-overview
---
Path: USB -> FT232RL (U4) -> NEC uPD78F9234 MCU (U1, 78K0S, vendor firmware) -> Si9241A K-line IC (U3) + Q1A/Q2A -> OBD pins. Board BQ1006050 "BMW1.4-20100622B".
USB 0333:0137 (re-flashed FTDI EEPROM, not 0403), strings PASOFT / "BMW Scanner V14x", serial PA5BG64Y, bcdDevice 0x0600, one interface, 64-byte packets, every IN packet has 2 status bytes. CBUS0-3 IOMODE, CBUS4 CLK48.
MCU + Si9241A powered from OBD pin 16, not USB: on a desk the cable is dead (no announcement, vendor says "Hardware faulty"). Only FT232R is USB-powered.
Not a transparent USB-K-line adapter: raw DS2 frames never reach the bus. Many early runs (1-49) misread this as a broken cable; withdrawn.
Likely a cheap AliExpress clone (~EUR 3.50, "unlock version"); EEPROM strings prove nothing about origin.
