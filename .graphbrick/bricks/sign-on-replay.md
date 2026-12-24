---
title: Sign-on 0xA77A is a replayed challenge response, valid only for the recorded announcement
kind: rule
status: built
tags: 0xa77a, challenge, limitation, protocol, replay, response, sign-on
source:
- web/js/protocol.js#SIGN_ON_FRAME  [a203d01d5ee1df1d]
- web/js/protocol.js#matchesRecordedCable  [8a127061344dff63]
- web/js/session.js#connect  [435d41a8f849d722]
- docs/findings.md#Run 32: the cable issues a challenge, and the software answers it  [41d542418fb56236]
builds_on:
- frame-format-scrambling
- vendor-handshake
---
After the announcement the host must send 0xA77A, param 'V' (0x56), payload = identity "144Bn9" + 25 computed bytes. How the 25 bytes are derived is UNKNOWN. The app replays SIGN_ON_FRAME (36 bytes, captured when the vendor software answered our cable's real announcement via the shim, run 32).
Rule: only send it if the live announcement equals RECORDED_ANNOUNCEMENT byte for byte (matchesRecordedCable); otherwise connect() throws and refuses — a response to a different challenge is unobserved bytes.
Implication: a cable announcing differently cannot be used until the response algorithm is found. (Issue #2 read with another cable; why its announcement matched is not documented.)
Gotcha: 0x56 in command tallies is this parameter ('V'), not a module address (caused the ABS@0x56 mistake).
