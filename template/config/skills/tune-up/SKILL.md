---
name: tune-up
description: Monthly self-review of the Claude setup. Merges duplicate memories, fixes stale facts, prunes the index, and proposes rule changes based on what the user corrected. Use when the user says "tune-up", "clean up memory", or "how is my setup doing".
---

# Tune-up

Review, then propose. Apply nothing without the user's yes.

1. **Memory**: read `memory/MEMORY.md` and the files it links. Find duplicates, stale or wrong facts, orphan files (not in the index), and index lines pointing to missing files. List proposed merges/deletes.
2. **Corrections**: list the `feedback` memories from the last month. For any that repeats, propose promoting it into the rulebook (`CLAUDE.md`) as a one-line rule.
3. **Rulebook size**: if `CLAUDE.md` is over ~120 lines, propose moving detail into `reference/`.
4. **Load check**: list installed skills, plugins and MCP servers; ask which the user has not used lately and offer to disable them (each one costs tokens every chat).
5. **Agents**: check each agent's `model:` line is still right for what it does.

Output: a short table of proposed changes (file, change, why). Ask which to apply, apply those, and log them in `CHANGELOG.md`.
