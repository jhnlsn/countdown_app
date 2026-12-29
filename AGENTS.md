# Pull requests

Keep each PR focused. Use [Conventional Commits](CONTRIBUTING.md#pull-request-titles)
for commit subjects and PR titles, for example `fix(timer): handle past events`.
If `conventional-title` fails, edit the title without rewriting history.

Use Node 22. Run `npm ci`, `npm run lint`, `npm test`, `npm run build` and
`npm audit --audit-level=high --include=dev`.
Summarize the checks you ran and any manual PWA testing in the PR body.
When changing workflows, run actionlint as described in [CONTRIBUTING.md](CONTRIBUTING.md).

Only ready, same-repository PRs into `main` by the [allowed authors](.github/workflows/auto-merge.yml)
(`jhnlsn`, including T3, and `Copilot` with ID `198982749`) qualify for
automatic squash merging. Use a draft to hold a change for review.
Leave Dependabot, other bots, forks and outside contributors for John to
merge manually. Every PR must pass the [same gates](CONTRIBUTING.md#merging-and-deployment).
Vercel deploys `main` to [countdown.jhnlsn.com](https://countdown.jhnlsn.com).
