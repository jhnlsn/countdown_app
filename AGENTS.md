# Pull requests

Keep each PR focused. Use [Conventional Commits](CONTRIBUTING.md#pull-request-titles)
for commit subjects and PR titles, for example `fix(timer): handle past events`.
If `conventional-title` fails, edit the title without rewriting history.

Use Node 22. Run `npm ci`, `npm run lint`, `npm test` and `npm run build`.
Summarize the checks you ran and any manual PWA testing in the PR body.
When changing workflows, run actionlint as described in [CONTRIBUTING.md](CONTRIBUTING.md).

Ready PRs by `jhnlsn` from this repository into `main` automatically
squash-merge when the required checks pass. Open a draft to hold a change
for review. Vercel deploys `main` to [countdown.jhnlsn.com](https://countdown.jhnlsn.com).
