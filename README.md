# Text-Based Game Skills · v1.1.0

Sixteen independent skills for Claude Code and Codex. Design an original text adventure, build a persistent multiplayer world or test a short BBS door session. The examples share a setting called Last Light Harbour. Each skill works on its own.

## Install into a game

```sh
git clone https://github.com/jeroenvanwissen/text-based-game-skills.git
cd text-based-game-skills
```

From this directory, pass an existing game directory. Node.js 20+ is enough. No package installation, network access or administrator rights are needed.

```sh
node install.mjs ../my-game
```

The installer copies the skills into both project directories. To select a tool or a subset, use one of these alternatives.

```sh
node install.mjs ../my-game codex mud-architect game-playtester
node install.mjs ../my-game claude quest-designer npc-designer
node install.mjs ../my-game both terminal-ux-designer
```

Pass your home directory instead of the game directory for a user-wide installation. For a manual install, copy each chosen folder under `skills/` into `.claude/skills/` or `.agents/skills/`, including its references. The collection itself has no runtime dependency on Node.js.

Identical files are skipped. A conflicting file stops preflight before writing. To uninstall, remove only the installed folders after checking for local edits.

## Upgrading from 1.0.0

All twelve original instruction files now include responsibility boundaries. Run `git pull --ff-only` in a clean clone. To refresh existing copies, use the upgrade option.

```sh
node install.mjs ../my-game --upgrade
```

This updates only unchanged 1.0.0 instructions and adds missing files. If you have local edits, the installer stops before making changes. Back up and reconcile those edits before retrying. To keep a partial installation, pass the target and the names you want, for example `node install.mjs ../my-game codex quest-designer --upgrade`.

## Try it

Start a fresh session in your game project. Use a slash in [Claude Code](https://code.claude.com/docs/en/skills) or a dollar sign in [Codex](https://developers.openai.com/codex/skills). In Codex, check discovery with `/skills`. Use these prompts inside the agent, not a shell.

```text
/mud-world-builder Design a three-room port where the tide cuts off a shortcut. Show how a new player gets home.
$game-playtester Test the port at both tides. Start inside the tower without the ladder flag. Show the shortest route back or report a trap.
```

For a first design session, use the map from the first prompt as input to the second. Ask the writer to describe the shed, then ask the parser to resolve every actionable noun. Keep the same IDs and flags across turns. Use the door designer for daily action budgets and the event designer for the storm table.

## Writing a campaign

Each folder stands alone. Pick the question you need answered. The boundary section spells out what to preserve when editing existing material.

| Question | Example prompt |
| --- | --- |
| What makes the final decision difficult? | `/game-narrative-designer Give the player two defensible reasons to keep the beacon dark and a cost for each ending.` |
| Which account can the player trust? | `$game-lore-designer Reconcile the keeper’s invoice with the council’s claim of storm damage. Separate evidence from rumour.` |
| What does the player know at the tower? | `/interactive-fiction-designer Merge the stairs and shed routes. Only readers of the ledger know the private signal. Trace each ending.` |
| What will the keeper admit? | `$dialogue-designer Write Nel’s evasive answers with and without the invoice. Include a repeat visit and an exit.` |

## Catalogue

| Skill | Try asking |
| --- | --- |
| [mud-architect](skills/mud-architect/SKILL.md) | Two sailors take the last flare simultaneously. Who gets it? |
| [mud-world-builder](skills/mud-world-builder/SKILL.md) | Build a tidal signal tower with a shortcut and no stranded players. |
| [mud-command-parser](skills/mud-command-parser/SKILL.md) | Support GIVE and two similarly named keys. |
| [bbs-door-game-designer](skills/bbs-door-game-designer/SKILL.md) | Design a five-minute harbour dispatch door with six daily voyages. |
| [text-game-writer](skills/text-game-writer/SKILL.md) | Write a two-line clue for a hidden ladder in the rope shed. |
| [npc-designer](skills/npc-designer/SKILL.md) | Create Nel, a keeper who remembers sailors who returned borrowed oil. |
| [quest-designer](skills/quest-designer/SKILL.md) | Let a sailor light the public beacon or keep a private signal. |
| [rpg-economy-designer](skills/rpg-economy-designer/SKILL.md) | Can 100 sailors afford a 30-coin compass in three days? |
| [rpg-combat-designer](skills/rpg-combat-designer/SKILL.md) | Make a dock crab that rewards guarding on its heavy strike. |
| [terminal-ux-designer](skills/terminal-ux-designer/SKILL.md) | Fit a voyage list and live chat into an 80×25 door. |
| [game-event-designer](skills/game-event-designer/SKILL.md) | Design a storm that diverts harbour traffic without trapping players. |
| [game-playtester](skills/game-playtester/SKILL.md) | Test the last flare pickup under disconnect and replay. |
| [game-narrative-designer](skills/game-narrative-designer/SKILL.md) | Build a harbour campaign where lighting the beacon can save a fleet and expose a refuge. |
| [interactive-fiction-designer](skills/interactive-fiction-designer/SKILL.md) | Rejoin two routes at the tower when only one sailor has read the keeper’s ledger. |
| [game-lore-designer](skills/game-lore-designer/SKILL.md) | Explain why the harbour records call a deliberate blackout an accident. |
| [dialogue-designer](skills/dialogue-designer/SKILL.md) | Write Nel’s answer about the shutter for a stranger and for someone carrying evidence. |

## Verify and adapt

Run `npm test` from the collection root. Tests check the catalogue, metadata, examples, responsibility boundaries, standalone use, upgrades, copies, repeated installs, selection and conflicts. They do not measure model output.

To evaluate behaviour, start a clean session for each entry in [prompts.json](prompts.json). Give the prompt with the skill selected. Compare the result to the corresponding example in `references/case.md`, then send its regression challenge. Accept alternate designs when they preserve the relevant constraints. Record the model, input, observed result and remaining risks. Treat proposed simulations separately from tests that actually ran.

Edit the canonical files in `skills/`. Keep directory names and metadata aligned with the [Agent Skills specification](https://agentskills.io/specification). When changing a prompt, update both its case and catalogue entry.
