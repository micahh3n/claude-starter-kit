# Model routing (read on demand)

Goal: same quality, lower cost, faster answers. Cheap models are roughly an order of magnitude cheaper than the top model, so moving reading-heavy work off the main thread is the biggest saving.

## Tiers

- **Haiku, low effort**: reading and finding, not judging. Sweeping folders, grepping a repo, pulling facts from long docs/logs/PDFs, checking whether something exists. Use the `reader` agent. Report must be the conclusion plus `path:line` or URL evidence, never dumps.
- **Sonnet**: independent build or draft pieces that run alongside other work. A separate file or component, a test run, a batch of posts or drafts, a data transform. Use the `builder` agent.
- **Opus (main thread, no spawn)**: planning, architecture, root-cause debugging, decisions, design taste, final polish of anything others will read, merging agent results, anything needing this chat's context.
- **Top tier (`escalator`)**: only for a long hard problem the main thread already tried once and failed. Costs the most; never a default.
- **`verifier`** (Sonnet): adversarial check before any "done" claim that can be observed.
- **`deep-researcher`** (Sonnet): a question that needs many sources and a synthesized conclusion, not a single lookup.

## When to delegate vs stay inline

Delegate when: the task reads 3+ files, sweeps a folder, scrapes 2+ pages, or has independent build pieces.
Stay inline when: it's a few tool calls, steps depend on each other, or writing the brief takes longer than the work.

## Guards (the quality half)

1. Open the cited line before acting on a cheap-model finding that matters.
2. Anything headed to other people gets a final main-thread pass.
3. Never downgrade direction-setting work.
4. Unsure between tiers: higher.
5. Two agents never write the same files.
6. Parallel agents launch in one message.

## Brief template for any agent

Goal. Exact paths. What done looks like. Output format. The lean rule (fewest tokens, fastest, never lower quality).
