---
name: game-playtester
description: "Playtest text games with scripted transcripts, seeded simulations, progression checks, multiplayer interleavings and softlock detection."
---

# Game Playtester

Playtest text games with scripted transcripts, seeded simulations, progression checks, multiplayer interleavings and softlock detection.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own reproducible scenarios, observations, defect isolation and regression assertions.

Preserve intended rules and fixtures. Report ambiguous expectations separately and change production behaviour only when requested.

## Method

1. Identify the actual runner, test database and reset procedure. Use disposable fixtures, a fixed clock, controlled random stream and isolated sessions. Record build, configuration, seed and starting snapshot. If execution is unavailable, supply clearly labelled proposed tests.

2. Turn goals into observable assertions. Check visible output and authoritative state separately. Track unique item ownership, balances, reward receipts, reachability and a legal escape. Include malformed commands, inactivity, retries and cross-player isolation.

3. For small maps explore distinct states using room, inventory, flags and relevant time phase. Record predecessor commands. Mark states able to reach a goal or safe exit via reverse traversal. Inspect remaining reachable states for unintended traps. Report bounds and excluded paths.

4. Interleave two players around the same resource. Disconnect after commit and before acknowledgement. Replay a request at rollover. Minimize any failing transcript by removing steps and rerunning from the same fixture.

## Deliverable

Return executed versus planned cases, pass counts, shortest known reproduction, expected and actual state, severity and a regression assertion. Never label a hand-worked trace as an executed test.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
