## Code

How to run, test and organize the code is in `README.md`. Use pnpm, never npm or npx. Business rules go in store operations (`src/store`), written test-first.

This Next.js version may differ from what you know. Before using one of its APIs, read the relevant guide in `node_modules/next/dist/docs/`.

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues (`anfelipeloal/paradox-site`), managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
