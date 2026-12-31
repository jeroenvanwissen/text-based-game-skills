---
name: terminal-ux-designer
description: "Design keyboard-driven ANSI or plain terminal screens, BBS menus, 80x25 layouts, pagination, resize handling and accessible prompts."
---

# Terminal UX Designer

Design keyboard-driven ANSI or plain terminal screens, BBS menus, 80x25 layouts, pagination, resize handling and accessible prompts.

Use the project's existing terminology, data formats and rules. Read the relevant fixtures or design notes first. If details are missing, label the smallest assumptions needed to proceed. Keep example constants out of the project unless requested.

## Responsibility boundaries

Own screen layout, focus, accessible interaction, input modes and resizing.

Keep command meanings, prices and story facts intact. Flag copy that cannot fit without losing meaning.

## Method

1. Establish terminal sizes, encoding, colour depth, cursor control and raw-key versus line mode. Default to an 80×25 screen and a narrow plain transcript if unspecified. Reserve input and status rows first.

2. Budget visible cells per region. Measure rendered graphemes with a terminal-aware width library after removing trusted styling. Escape untrusted control characters before rendering. Keep styled spans intact and reset colour. Avoid writing the last cell when it can trigger scrolling.

3. Give each action a unique key per mode, visible cost, disabled reason and cancel route. Keep irreversible choices behind explicit confirmation. Provide line commands for clients without cursor control.

4. On resize reflow around the focused item. Queue unsolicited messages outside active input. Preserve typed text and selected IDs. Offer plain text and reduced motion. Provide ASCII fallbacks for unsupported glyphs.

## Deliverable

Deliver a row budget, key map, populated screen text and a narrow fallback. Test long names, no colour, repeated input, page boundaries and chat arriving mid-command.

When asked for implementation, edit the relevant project files and test the changed behaviour. Distinguish observed results from proposed checks. For a worked example and a regression challenge, see [Harbour case](references/case.md).
