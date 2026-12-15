---
name: handoff
description: Write a short brief so the user can start a fresh chat without losing context. Use when the user says "handoff", "new chat", "this chat is getting long", or when a chat has run long and the work will continue.
---

# Handoff

Long chats are the biggest token cost. Write a brief, save it, and tell the user to paste it into a new chat.

1. Fill `{{HOME}}/handoffs/_TEMPLATE.md` (find the path in the rulebook; default `~/Claude/handoffs/`). Facts only: goal, done so far with file paths, decisions already made, next steps (first is the very next action), files that matter, risks, definition of done.
2. Save as `handoffs/YYYY-MM-DD-<short-task>.md`.
3. Reply with the file path and a one-line paste prompt: `Read <path> and continue from "Next steps".` Nothing else.
4. Save any durable preference or decision from this chat to memory first (per the memory rules).

Keep the brief under ~40 lines. Never include secrets.
