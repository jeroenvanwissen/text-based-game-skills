# Last Light Harbour

## Prompt

Support GIVE and two similarly named keys.

## Example

With brass key k1 and iron key k2 in your bag, “give key to Nel” asks “Which key? 1 brass, 2 iron, or cancel.” Reply 2 yields Give(k2, nel) only if both are still present. “say give key to Nel” yields Say("give key to Nel") with no transfer.

## Regression challenge

Remove k2 while the question is open. Reply 2 must report the missing item, never substitute k1. A hidden third key must not affect the prompt.
