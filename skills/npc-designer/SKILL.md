---
name: npc-designer
description: "Create persistent NPCs with distinct voices, daily routines, faction loyalties, per-player memories and conditional dialogue."
---

# NPC Designer

Create persistent NPCs with distinct voices, daily routines, faction loyalties, per-player memories and conditional dialogue.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own character motives, habits, schedules, relationships and the scope of remembered facts.

Use brief lines to demonstrate voice. Preserve established conversation paths, historical facts and reward conditions.

## Method

1. Give the NPC a job, immediate want, private fear, refusal boundary and a small verbal habit. Define where they are during each time window and how a player finds them after hours.

2. Separate world facts, personal observations, rumours and guesses. Record each memory with subject, source, timestamp, expiry and scope. Decide which observations can spread and by what event.

3. Write a dialogue table with topic, guard, priority, line, effect and repeat response. Resolve specific conditions before generic ones. Give unknown topics a useful fallback. Change trust only on a committed action.

4. Model absence, interruption and simultaneous visitors. Make essential information recoverable through another source. If narration is generated, restrict it to known facts and validated actions.

## Deliverable

Deliver a character card, schedule, memory example and short transcripts before and after a consequential action. Include another player who did not take that action.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
