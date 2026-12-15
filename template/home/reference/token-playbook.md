# Token playbook (read on demand)

Where tokens actually go, and what to do about each.

1. **Long chats.** Every message re-sends the whole history. Biggest cost by far. Fix: one batch of work per chat, then `/handoff` and start fresh. Use `/compact` mid-task if you must continue.
2. **Always-loaded text.** Your rulebook, memory index, and every installed skill/plugin description load every chat. Keep `CLAUDE.md` short, push detail into `reference/`, keep `MEMORY.md` as an index of one-liners, and disable skills/plugins/MCP servers you don't use (check monthly with `/tune-up`).
3. **Reading too much.** Grep or glob first, then read the exact lines. Never ask Claude to "read the whole repo". Have `reader` sweep and report a conclusion with evidence.
4. **Wrong model.** Using the top model for lookups. Route reading to Haiku, building to Sonnet (see `routing.md`).
5. **Chatty output.** Recaps and tours of routine steps. The answer-style rule cuts this. Reports you asked for are exempt.
6. **Repeated work.** If you do something more than twice, script it or make it a skill, so chat only pays for the result.
7. **Big pasted files.** Point Claude at a path instead of pasting content.
8. **Retries.** A vague brief causes redo loops. A good brief (goal, paths, done-definition, format) is cheaper than the rework.

Quality rule on top of all of this: never cut tokens by cutting verification or by shortening work meant for other people.
