# Last Light Harbour

## Prompt

Test the last flare pickup under disconnect and replay.

## Example

Fixture has A and B at quay, one flare on hook and empty bags. A sends TAKE FLARE request 17. Drop the reply after commit. B sends TAKE FLARE request 42. A reconnects and repeats 17. Expected state is A owns one, B zero, hook empty and one committed pickup. A sees the prior receipt and B sees the empty hook.

## Regression challenge

If A has two flares, replay without B. If it still fails, retain the shorter retry case and a separate race test. Record the first divergent state, not just the final message.
