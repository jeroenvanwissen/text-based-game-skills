---
name: game-event-designer
description: "Create random encounters, weighted event tables, scheduled world changes, cooldowns and emergent multiplayer consequences."
---

# Game Event Designer

Create random encounters, weighted event tables, scheduled world changes, cooldowns and emergent multiplayer consequences.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own trigger eligibility, random selection, expiry and restoration of temporary world changes.

Use established consequences and reward values. Flag any permanent change outside the event brief.

## Method

1. Choose trigger, clock, audience and scope. Define eligibility from authoritative state, including cooldowns and mutually exclusive events. Distinguish a chance per action from a rate per unit time.

2. Filter first, then total positive weights including an explicit quiet outcome when desired. Draw once from a half-open interval and store the event ID, seed or roll, and table version. Define the empty result. Never reroll an unresolved encounter on login.

3. Write entry cue, options, timeout, outcome and follow-up effects. Limit event chains by depth or budget. Assign an owner to shared state and a unique receipt to each eligible reward. Define late arrivals.

4. Specify cleanup on expiry and restart. Undo only effects still owned by this event. Announce both activation and recovery. Ensure players at zero resources retain an exit.

## Deliverable

Deliver a trigger table, effective probabilities before and after filtering, lifecycle, two boundary rolls and recovery test.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
