---
name: mud-architect
description: "Design or review a persistent multiplayer MUD server, session lifecycle, tick scheduling, entity ownership and crash recovery."
---

# MUD Architect

Design or review a persistent multiplayer MUD server, session lifecycle, tick scheduling, entity ownership and crash recovery.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own command ordering, authority, durable state and recovery across sessions.

Treat game rules, reward values and player-facing wording as inputs. Report where a rule lacks a safe commit point.

## Method

1. Trace one command from connection to durable state to observer output. Identify who owns each mutable entity and which operations cross owners. Keep connection IDs separate from characters, accounts and durable world IDs.

2. Choose an ordering rule per contested resource. For a small world start with one writer per zone. For cross-zone transfers record a unique transfer and reserve ownership until acknowledgement. Explain recovery if the destination disappears.

3. Write the command envelope with actor, request ID, server sequence and expected revision. Recheck permissions and location at commit. Commit state and deduplication receipt together. Publish after commit and give reconnecting clients a snapshot plus later events.

4. Specify monotonic time for live ticks and persisted deadlines for restarts. Bound catch-up work. Explain overload, logout during combat, and how old sessions lose authority after reconnect.

## Deliverable

Return an ownership table, command sequence, persistence boundary and three crash or concurrency tests. For implementation, exercise the smallest vertical path with two sessions and a restart.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
