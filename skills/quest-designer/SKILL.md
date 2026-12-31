---
name: quest-designer
description: "Design branching quests, prerequisites, objective tracking, alternate endings, failure recovery and one-time rewards in persistent games."
---

# Quest Designer

Design branching quests, prerequisites, objective tracking, alternate endings, failure recovery and one-time rewards in persistent games.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own objective states, eligibility, completion, recovery, journal hints and reward delivery.

Use the supplied story outcomes and reward amounts. Flag missing choices or contradictions before revising them.

## Method

1. Start with a player-facing promise and the choice that changes the outcome. Define owner scope per fact, separating personal progress, party credit and public changes. List required items and where they come from.

2. Give each transition a source state, event, guard, atomic effects, destination and journal hint. Keep irreversible choices explicit. At branch merges retain the facts needed for later dialogue and rewards.

3. Walk backwards from each ending to check prerequisite availability. Handle loss of a required item, absent NPCs, late party members and a changed world. Give each nonterminal state a next step, recovery path or intentional abandonment.

4. Use a unique claim per owner and quest instance. Commit reward and completion together. Define repeat and cooldown policy. Prevent a second route from paying again.

## Deliverable

Deliver a transition table, journal text, one walkthrough per ending and regression cases for abandonment, rejoin and duplicate claims.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
