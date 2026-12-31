# Text-Based Game Skills

Twelve independent skills for Claude Code and Codex. Design an original text adventure, build a persistent multiplayer world or test a short BBS door session. The examples share a setting called Last Light Harbour. Each skill works on its own.

## Install into a game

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

Identical files are skipped. A conflicting file stops preflight before writing. To update, review differences and move conflicting folders to a backup outside the discovery directories before reinstalling. To uninstall, remove only the copied folders after checking for local edits.

## Try it

Start a fresh session in your game project. Use a slash in [Claude Code](https://code.claude.com/docs/en/skills) or a dollar sign in [Codex](https://developers.openai.com/codex/skills). In Codex, check discovery with `/skills`. Use these prompts inside the agent, not a shell.

```text
/mud-world-builder Design a three-room port where the tide cuts off a shortcut. Show how a new player gets home.
$game-playtester Test the port at both tides. Start inside the tower without the ladder flag. Show the shortest route back or report a trap.
```

For a first design session, use the map from the first prompt as input to the second. Ask the writer to describe the shed, then ask the parser to resolve every actionable noun. Keep the same IDs and flags across turns. Use the door designer for daily action budgets and the event designer for the storm table.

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

## Verify and adapt

Run `npm test` from the collection root. Tests check the catalogue, metadata, examples, copies, repeated installs, selection and conflicts. They do not measure model output.

To evaluate behaviour, start a clean session for each entry in [prompts.json](prompts.json). Give the prompt with the skill selected. Compare the result to the corresponding example in `references/case.md`, then send its regression challenge. Accept alternate designs when they preserve the relevant constraints. Record the model, input, observed result and remaining risks. Treat proposed simulations separately from tests that actually ran.

Edit the canonical files in `skills/`. Keep directory names and metadata aligned with the [Agent Skills specification](https://agentskills.io/specification). When changing a prompt, update both its case and catalogue entry.

## Git history in the ZIP distribution

The extracted source works directly. To restore the repository with its main branch and v1.0.0 tag, run these commands from the extracted directory. Choose an unused destination.

```sh
git clone text-based-game-skills.bundle ../game-skills-repo
cd ../game-skills-repo
git remote remove origin
npm test
```

The bundle is included only in the ZIP distribution. Removing the local bundle remote leaves the checkout ready for your own remote.
