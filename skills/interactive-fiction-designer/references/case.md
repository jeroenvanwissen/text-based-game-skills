# Last Light Harbour

## Prompt

Rejoin two routes at the tower when only one sailor has read the keeper’s ledger.

## Example

Start at quay with readLedger false. Take the short stairs to tower, or visit shed and read the ledger before climbing. Reading sets readLedger true. Both routes reach tower. A line saying “You recognise the collectors from the ledger” fails on the stairs route.

At tower, everyone reads “A launch cuts across the fog.” With readLedger, append “The ledger named that red pennant. Collectors.” Otherwise append “A red pennant snaps above its bow.” Both may light the beacon and reach fleet. Only a reader knows the private code and may signal the pilots to reach refuge. A reader who returns to quay keeps that knowledge.

## Regression challenge

Trace quay → tower → fleet and quay → shed → tower → refuge. Then take the stairs after reading and returning. The guarded line must follow knowledge, not the most recent exit. Verify the return loop has an exit to an ending.
