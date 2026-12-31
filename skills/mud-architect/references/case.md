# Last Light Harbour

## Prompt

Two sailors take the last flare simultaneously. Who gets it?

## Example

Zone quay owns flare-7. Requests A9 and B3 both saw revision 4. A9 commits revision 5, moving the flare into A’s bag. B3 sees a stale revision and receives “The hook is empty.” A disconnects before receiving the reply. A9 replay returns the stored receipt. One owner, one take event, no replacement flare.

## Regression challenge

Stop the process after commit but before the reply. Recover the inventory and receipt together. Reject a command from the superseded connection.
