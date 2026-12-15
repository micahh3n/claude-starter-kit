# Claude Starter Kit

A lean, fast, memory-backed setup for Claude Code. Works on Mac, Windows and Linux, in the desktop app or the CLI.

**What you get**

- **Token efficiency**: short-answer rules, a fresh-chat habit with a handoff skill, and a small always-loaded brain with the detail kept on disk and read only when needed.
- **Speed and model orchestration**: cheap fast models read and search, a mid model builds, the top model plans and judges. A hook reminds Claude of this on every prompt.
- **Quality guards**: a verifier agent checks "done" claims, high-stakes output gets a top-model pass, and the routing never trades quality for tokens.
- **One home folder** (`~/Claude`) holding memory, rules, handoffs and project notes. Claude reads it every session and writes what it learns back into it, so it gets better the longer you use it.

**You stay in control.** Claude walks you through each piece, explains what it does, and waits for your yes, tweak or skip. Nothing is installed silently. Every change is logged and undoable.

## Install (2 minutes of your time)

1. Download this repo (green **Code** button, then **Download ZIP**) and unzip it anywhere.
2. Open Claude Code **in that unzipped folder** (desktop app: pick the folder; CLI: `cd` into it and run `claude`).
3. Type: `set me up`

Claude reads `CLAUDE.md` here, follows `SETUP.md`, asks you a few questions about how you work, shows you the full plan, then installs one piece at a time.

## What's inside

| Path | What it is |
|---|---|
| `SETUP.md` | The guided walkthrough Claude follows |
| `CLAUDE.md` | Tells Claude to run the setup when you open this folder |
| `template/home/` | Becomes your `~/Claude` folder: rules, memory, handoffs, reference |
| `template/config/agents/` | 5 subagents: reader, builder, verifier, deep-researcher, escalator |
| `template/config/skills/` | 2 skills: `handoff` (fresh-chat briefs), `tune-up` (monthly self-review) |
| `template/config/hooks/` | `route-reminder.js`, the per-prompt routing nudge (needs Node.js, optional) |
| `template/config/settings.snippet.json` | Safe read-only permissions plus the hook, merged into your settings only with your OK |

## Undo

Say `undo the starter kit setup`. Claude uses `~/Claude/CHANGELOG.md` to remove exactly what it added and restore any backups.
