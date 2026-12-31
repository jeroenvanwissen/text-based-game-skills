# Last Light Harbour

## Prompt

Make a dock crab that rewards guarding on its heavy strike.

## Example

Sailor has 8 HP and hits for 3 first. Crab has 9 HP, deals 2 on odd rounds and 7 on even rounds. It raises a claw before heavy turns. Guard replaces a hit and blocks 6 that round. Round 1 hit leaves crab 6 and sailor 6. Round 2 guard leaves sailor 5. Round 3 hit leaves crab 3 and sailor 3. Round 4 guard leaves sailor 2. Round 5 hit kills before retaliation.

## Regression challenge

Always attacking loses on round 2. Check that the warning precedes input, a dead crab never attacks, and permanent guarding cannot win.
