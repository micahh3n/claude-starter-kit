# SETUP: guided install (Claude, follow this)

You are installing the starter kit for the user, **with them in control**. Your job is to lead, explain, and wait.

## Ground rules (apply to every stage)

1. **One stage at a time.** Say what the stage does in 1-3 plain lines, do it, show the result, then ask before moving on.
2. **Every install step gets a gate.** Offer three choices: **Install**, **Tweak first** (they tell you what to change), **Skip**. Use AskUserQuestion when available, otherwise a short numbered list.
3. **Never overwrite.** If a target file exists, copy it to `<name>.bak-YYYY-MM-DD` first, then show a short diff or summary and ask. Never replace `settings.json`; merge only the keys in `template/config/settings.snippet.json`, after showing the exact result.
4. **Log everything** in `<HOME>/CHANGELOG.md`: date, file path, created/modified, backup path. This powers "undo".
5. **Explain the why in one line per piece**, not a lecture. Keep each message short; the user can ask for more.
6. **No secrets.** Never read `.env` files, tokens, or credential stores. Never ask the user to paste a key.
7. If anything looks off (unexpected folder, permission error, existing custom setup), stop and ask.

Paths: `~` means the user's home folder. Use forward slashes inside file contents. Use your own file tools to copy; do not run installer scripts.

## Stage 1: Look around (read-only, no gate needed)

Check and report in a few bullets:

- OS and Claude surface (desktop app or CLI).
- Does `~/.claude/` exist? List `CLAUDE.md`, `settings.json`, `agents/`, `skills/` if present (names only). Existing custom setups are kept; you add to them.
- Is Node.js installed (`node --version`)? Only the optional routing hook needs it.
- Is `~/Claude` already there?

Then ask: **Where should the home folder live?** Default `~/Claude`. Note: a cloud-synced folder (OneDrive, iCloud, Dropbox) backs it up automatically but can occasionally cause sync conflicts. Their call. Call the chosen absolute path `<HOME>` below.

## Stage 2: Short interview (max 8 questions, ask in one batch of up to 4, then the rest)

Goal: fill the placeholders and pick good defaults. Offer sensible options, plus "Other".

1. What should I call you? -> `{{NAME}}`
2. What do you mostly use Claude for? (coding, school, business/content, creative, mixed) -> picks the example skills list and project folders.
3. Answer length: terse bullets / balanced / detailed. -> `{{ANSWER_STYLE}}`
4. Which models can you use? (run `/model` to see). Need to know if Haiku, Sonnet, Opus and a top "escalation" tier are all available. If a tier is missing, map it to the nearest one in the agent files. -> agent `model:` lines
5. How should Claude treat memory? **Auto-save and tell me in one line** (recommended) / **Ask first every time** / **Only when I say "remember"**. -> `{{MEMORY_MODE}}`
6. Autonomy: may Claude run read-only commands and edit files in your projects without asking each time, or ask before every edit? -> settings allow-list
7. What kind of output must never be rushed or shortened? (client copy, school answers, code that ships, etc.) -> `{{QUALITY_CRITICAL}}`
8. Any hard "never do this" rules? (e.g. never submit schoolwork, never send emails, never touch a certain folder) -> `{{HARD_NOS}}`

Summarize the answers back in 5 lines and ask "right?" before continuing.

## Stage 3: Show the plan and let them pick

Show this table (adjust to what exists), with a one-line benefit each, and ask which parts to install. Default is all.

| # | Part | Goes to | Why it helps |
|---|---|---|---|
| A | Home folder + `CLAUDE.md` (lean rules, routing, answer style) | `<HOME>/` | The brain. Token savings start here. |
| B | Memory system (index, topic files, templates) | `<HOME>/memory/` | Claude remembers you and grows from the same folder. |
| C | Reference docs (routing, token playbook, memory guide) | `<HOME>/reference/` | Detail Claude reads only when needed, so the brain stays small. |
| D | Handoffs + projects folders | `<HOME>/handoffs/`, `<HOME>/projects/` | Fresh-chat briefs and per-project notes. |
| E | 5 agents | `~/.claude/agents/` | Cheap models do the reading, mid model builds, a checker verifies. |
| F | 2 skills (`handoff`, `tune-up`) | `~/.claude/skills/` | Fresh-chat briefs; monthly self-review. |
| G | Global link: one line in `~/.claude/CLAUDE.md` | `~/.claude/CLAUDE.md` | Makes every Claude chat, in any folder, load your home rules and memory. |
| H | Routing hook (optional, needs Node) | `~/.claude/hooks/` + `settings.json` | Per-prompt nudge to delegate to the right model. |
| I | Read-only permissions + secret-file deny rules | `~/.claude/settings.json` | Fewer permission prompts, secrets stay unreadable. |

## Stage 4: Install, one part at a time

For each approved part, in order A to I:

1. Say what you're about to create (paths).
2. Copy from `template/` (relative to this folder), replacing placeholders:
   `{{NAME}}`, `{{HOME}}` (absolute `<HOME>` with forward slashes), `{{ANSWER_STYLE}}`, `{{MEMORY_MODE}}`, `{{QUALITY_CRITICAL}}`, `{{HARD_NOS}}`, `{{USE_CASE}}`, `{{ABS_HOME_DIR}}` (the user's home folder, absolute, forward slashes), `{{DATE}}` (today). Replace them in every copied file, including `template/config/`. Also fill `memory/index/me.md` with what the interview told you.
3. Show a 3-5 line preview of the result (or the diff if it changed an existing file).
4. Ask Install / Tweak / Skip. Apply tweaks, re-preview.
5. Write the CHANGELOG entry.

Part notes:

- **A**: source `template/home/CLAUDE.md` and `README.md`. After install tell them: "this file is your rulebook; edit it any time, or just tell me 'change rule X'."
- **E**: source `template/config/agents/*.md`. Edit each `model:` line to match question 4. If no top tier is available, change `escalator` to `model: opus` or skip it. Tell them each agent is a plain text file they can edit.
- **G**: if `~/.claude/CLAUDE.md` exists, **append** a block `# Starter kit home` plus the line `@<HOME>/CLAUDE.md`. If not, create it with that line. Absolute path with forward slashes.
- **H**: first run `node <hook> --test`. If Node is missing, say the rest still works (the same rules live in `CLAUDE.md`) and skip. Hook command in settings: `node "<ABS_HOME_DIR>/.claude/hooks/route-reminder.js"` with an absolute path.
- **I**: merge `permissions.allow`/`deny` arrays (union, no duplicates) and the hook entry into the existing `~/.claude/settings.json`. Show the final JSON before writing. If the file doesn't parse, stop and ask.

## Stage 5: Prove it works

Run these and show real output:

1. `node ~/.claude/hooks/route-reminder.js --test` (if H installed).
2. List `~/.claude/agents/` and confirm the 5 files exist.
3. Write one test memory (`memory/_test.md`), confirm `MEMORY.md` links to it, then delete both entries and tell the user you did.
4. Tell the user to open a **new** chat in `<HOME>` (or any folder) and try: "find where X is mentioned in this folder". Claude should say it is delegating to `reader`.

Note: agents, hooks and the global link load on the next new chat, not the current one.

## Stage 6: Hand over the controls

Give this cheat sheet (short):

- **Change a rule**: "change my rule about X" or edit `<HOME>/CLAUDE.md`.
- **Change a model per task type**: edit the `model:` line in the agent file.
- **Teach it something**: just say it; it saves to memory (per their `{{MEMORY_MODE}}`). See what it knows: open `<HOME>/memory/MEMORY.md`.
- **Fresh chat when a chat gets long**: say `/handoff`, paste the brief into a new chat.
- **Monthly**: say `/tune-up` and Claude reviews what is working and proposes changes (nothing applied without a yes).
- **Undo**: "undo the starter kit setup".

Finish by asking if they want to change anything now. Do not recap what you just did beyond that cheat sheet.
