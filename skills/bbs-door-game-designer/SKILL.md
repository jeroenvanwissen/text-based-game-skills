---
name: bbs-door-game-designer
description: "Design classic BBS door games with short sessions, daily turns, asynchronous player rivalry, offline outcomes and reset rules."
---

# BBS Door Game Designer

Design classic BBS door games with short sessions, daily turns, asynchronous player rivalry, offline outcomes and reset rules.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own the session loop, action budget, rollover policy and asynchronous rivalry.

Preserve established prices, combat formulas and transport contracts. Record the assumptions used for timing.

## Method

1. Set a target session length and budget. Divide available seconds by typical decision time, reserving room for news and exit. Give the first login a useful choice and returning players a short digest of changes since their last visit.

2. List keys, costs and outcomes before commitment. Keep help, reading news and quitting available at zero turns. State whether refused actions cost time. Save a pending encounter before revealing it so reconnecting cannot reroll it.

3. Define day ID, timezone, rollover, carry cap and missed days. Apply grants atomically once per account and period. Specify whether a pending turn belongs to yesterday or today.

4. For offline competition, snapshot defenders, cap losses, offer recovery and record an outcome visible to both players. Distinguish shared rankings from private rewards. Define ties and season boundaries.

## Deliverable

Deliver the login loop, budget calculation, menu keys, two-day ledger and reconnect transcript. If integrating a real door, document drop file, node identity, carrier loss and return to the host.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
