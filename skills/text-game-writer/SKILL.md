---
name: text-game-writer
description: "Write or edit concise second-person room prose, look responses, sensory clues, action feedback and repeat visits for text games."
---

# Text Game Writer

Write or edit concise second-person room prose, look responses, sensory clues, action feedback and repeat visits for text games.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own room descriptions, sensory clues, action feedback and concise revisit text.

Use existing facts, verbs and visibility rules. Leave campaign outcomes, conversation branches and state transitions unchanged.

## Method

1. Read the room record, available verbs, visibility flags and intended tone. Make a private list of facts available to this player. Separate observed details from deductions and hidden facts.

2. Lead with a concrete landmark or change. Use a second sense when it suggests an action. Name usable objects exactly as the parser knows them. Avoid prescribing emotion or decisions. Put navigational facts on a separate line.

3. Draft first visit, brief revisit and changed-state copy. Move optional lore behind EXAMINE. For failure name the obstruction and suggest an available next action without giving away the solution.

4. Read the text as a command transcript. Remove filler, repeated nouns and clues pointing to unsupported actions. Respect the requested line and cell budget. Keep important information readable without colour.

## Deliverable

Deliver keyed strings and a noun-to-command checklist. For prose-only requests return the requested copy directly. Flag any new interactive object that needs implementation.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
