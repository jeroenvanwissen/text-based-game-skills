---
name: dialogue-designer
description: "Write and revise branching NPC conversations, topic responses, speaker voice, subtext, interruptions and conditional lines for text games."
---

# Dialogue Designer

Write and revise branching NPC conversations, topic responses, speaker voice, subtext, interruptions and conditional lines for text games.

Use the supplied brief and relevant project files. Follow existing names, formats and constraints. Label assumptions when information is missing.

## Responsibility boundaries

Own the words spoken, topic flow, response conditions and conversational exits.

Use established motives and knowledge. Describe intended effects without awarding items, changing trust rules or inventing history.

## Method

1. Identify what each speaker wants now, what each knows and what each refuses to say. Derive a voice rule from the existing character record. Give each speaker a characteristic way to evade pressure. Keep private motives out of visible labels.

2. Give each exchange a stable node ID, a speaker, an entry condition and an exit. Put the most specific eligible line first. Supply a fallback for unknown topics. Make options express the player's intent without promising an outcome the conversation cannot guarantee.

3. For each reply show the immediate response, proposed effect and next topic or exit. Separate spoken promises from completed actions. Only acknowledge a transfer after confirmation. Track what has already been said per listener and write a shorter repeat line.

4. Read the exchange aloud. Cut explanations the speaker would never volunteer. Trace the conversation as a stranger and as a returning visitor. On interruption, recheck presence and current conditions before resuming. Provide a graceful way out of every conversational loop.

## Deliverable

Return a short voice note, node table, playable transcript and fallback or repeat responses. For a line edit, return only revised lines and any guard that must change to prevent a leak.

For an example and a regression challenge, see [Harbour case](references/case.md).
