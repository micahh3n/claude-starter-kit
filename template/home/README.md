# {{NAME}}'s Claude home

Start here. This folder is the one place Claude reads from and writes to, so it grows with you.

| Folder / file | What it is |
|---|---|
| `CLAUDE.md` | Rulebook. Loaded every chat. Keep it small. |
| `memory/` | What Claude knows about you. `MEMORY.md` is the index. |
| `reference/` | Long docs, read only when needed. |
| `handoffs/` | Briefs to start a fresh chat without losing context. |
| `projects/` | One short note per project. |
| `CHANGELOG.md` | What the setup changed, for undo. |

Open Claude in this folder for general work. In any other folder, the global link still loads the rulebook and memory.

Find something: ask Claude "search memory and projects for X". It greps first, then reads the exact file.
