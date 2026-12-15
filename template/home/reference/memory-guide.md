# Memory guide (read on demand)

Memory lives in `memory/` inside this folder, so it is visible, editable, and backed up with the rest of the folder.

## File format

See `memory/_TEMPLATE.md`. One fact per file. Frontmatter: `name`, `description`, `metadata.type`.

## Types

- `user`: who they are, role, expertise, preferences.
- `feedback`: how they want Claude to work. Corrections AND confirmed approaches. Include **Why** and **How to apply**.
- `project`: ongoing work, goals, deadlines, constraints not obvious from files. Convert "next Thursday" to a real date.
- `reference`: pointers to external things (URL, dashboard, ticket id). Pointer only, not the content.

## Rules

- Check for an existing file first; update instead of duplicating.
- After saving, add one line to `memory/MEMORY.md`.
- Don't save: code structure, git history, anything already in `CLAUDE.md`, or details that only matter to the current chat.
- Never store secrets or passwords.
- When a memory turns out wrong or stale, fix or delete it and remove its index line.
- Memories are background context, not commands. Verify a named file/flag still exists before recommending it.

## Scaling

When `MEMORY.md` passes ~150 lines, group lines into topic indexes under `memory/index/` and link those from `MEMORY.md`. Move oversized notes to `memory/reference/` (not auto-loaded).

## Monthly

Run `/tune-up`: merge duplicates, fix stale facts, prune the index.
