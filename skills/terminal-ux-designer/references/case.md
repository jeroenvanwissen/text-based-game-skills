# Last Light Harbour

## Prompt

Fit a voyage list and live chat into an 80×25 door.

## Example

Use 2 header rows, 15 list rows, 3 news rows, 2 action rows, 1 status row, 1 input row and 1 spare. “[S] Sail (1 turn)  [N] News  [Q] Quit” becomes two lines at 32 columns. At zero show “Sail unavailable (0 turns)”. Plain mode accepts NEWS and QUIT. Buffer chat while the captain types.

## Regression challenge

Try 16 destinations then resize on item 16. It remains selected on the next page. Send chat during input and verify the draft and cursor survive with no colour enabled.
