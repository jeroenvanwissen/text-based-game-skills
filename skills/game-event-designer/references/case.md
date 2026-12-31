# Last Light Harbour

## Prompt

Design a storm that diverts harbour traffic without trapping players.

## Example

Per voyage use quiet 6, salvage 3, storm 1. Integer rolls 0–5 are quiet, 6–8 salvage, 9 storm. Storm closes the north ferry for 10 minutes, leaves the shed route open and suppresses further storms for 30 minutes. During cooldown salvage becomes 3/9. Persist the closing event ID and deadline. At expiry remove only that closure.

## Regression challenge

Replay roll 9 after restart. Exactly one closure exists. At minute 11 restore the route unless another cause blocks it. At minute 30 storm becomes eligible again.
