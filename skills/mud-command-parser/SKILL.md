---
name: mud-command-parser
description: "Implement or refine a text adventure command parser, verb aliases, noun resolution, pronouns and multiplayer disambiguation."
---

# MUD Command Parser

Implement or refine a text adventure command parser, verb aliases, noun resolution, pronouns and multiplayer disambiguation.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own input grammar, visible candidate resolution and clarification up to a typed intent.

Leave mutation, charging and permission enforcement to execution. Surface missing verbs explicitly.

## Method

1. Collect real transcripts and the existing verb registry. Define verb signatures such as GIVE item TO recipient. Match complete aliases before prefixes. Preserve quoted phrases and the case of speech. Parse speech as opaque data. Never execute input as code.

2. Resolve names only among visible candidates allowed by the verb. Rank exact names above aliases and unique prefixes. Filter by possession or reach. Keep pronoun bindings per actor and expire them on loss of visibility.

3. Separate parsing from execution. Return a typed intent, a clarification with stable candidate IDs, or a recoverable error. Keep clarification local to the session, accept cancel and revalidate the selected ID against live state.

4. Generate help from the registry. Never silently choose between destructive actions. Invalid commands and clarification should consume no turn unless project rules say otherwise.

## Deliverable

Provide grammar, resolution precedence and table-driven tests with input, visible state, expected intent or message, and turn cost.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
