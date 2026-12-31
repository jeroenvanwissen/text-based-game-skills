---
name: rpg-combat-designer
description: "Design and balance turn-based or tick-based RPG combat, equipment, abilities, enemy telegraphs, status effects and escape."
---

# RPG Combat Designer

Design and balance turn-based or tick-based RPG combat, equipment, abilities, enemy telegraphs, status effects and escape.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own encounter timing, damage, ability costs, status resolution and escape rules.

Preserve item prices, narrative outcomes and storage conventions. Identify balance changes that would affect progression.

## Method

1. Name intended encounter length, danger, escape cost and at least two viable decisions. Specify initiative, action lock, target validation, interrupts, damage, death, rewards and duration expiry in order.

2. Define hit and damage expressions with units, caps, rounding, stacking and minimums. Check whether zero damage is intentional. Calculate deterministic breakpoints first. With randomness distinguish expected damage from kill-time distribution.

3. Give strong attacks a readable warning and a counter. Define what guard, wait, flee and timeout do. Handle disconnects, simultaneous lethal actions and target loss without awarding twice.

4. Compare weak, typical and strong builds using the same seeds or explicit traces. Track rounds, HP remaining, consumables, escapes and losses. Label small samples. Investigate dominant strategies before increasing enemy health.

## Deliverable

Deliver a rule table, one complete round trace, a counterexample and reproducible test inputs. State unresolved balance assumptions.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
