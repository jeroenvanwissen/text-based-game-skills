---
name: mud-world-builder
description: "Build or audit MUD area maps, room graphs, exits, secret passages, traversal gates, spawn points and zone resets."
---

# MUD World Builder

Build or audit MUD area maps, room graphs, exits, secret passages, traversal gates, spawn points and zone resets.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own spatial layout, landmarks, routes, gates, discoverability and safe returns.

Preserve established history, plot outcomes and item costs. Flag a route that would bypass a required decision.

## Method

1. Fix the starting location, destination and intended discovery. Give each room a stable ID, purpose, landmark, interactable nouns and ordered exits. Mark each edge with direction, destination, condition and reverse route or explicit one-way reason.

2. Trace a fresh character through the graph. Search states as room plus relevant flags, inventory counts and gate positions. Apply pickups and costs before evaluating the next edge. Check for reachable states with no path to a safe room.

3. Give each secret a public clue and a deliberate discovery verb. Keep required keys on the accessible side. For shared pickups specify replenishment or a fallback for the second visitor.

4. Define what resets, what persists and how a player already inside returns when a gate closes. Keep move costs and invalid commands consistent with the server.

## Deliverable

Deliver room and exit records, a labelled route, a blocked attempt with feedback, and a return path. Name untested states if exhaustive search is impractical.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
