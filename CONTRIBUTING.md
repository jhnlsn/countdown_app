# Contributing to Countdown

Keep each pull request focused on one change. Explain why it is needed
and how you tested it. GitHub uses the PR title and body for the squash
commit on `main`.

## Pull request titles

Use a [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
title such as `fix(timer): handle past events` or `docs: explain offline use`.
The `conventional-title` check runs when you open, edit, reopen or push to
a PR targeting `main`. Edit the title to fix a failed check.

- Choose a lowercase type from `feat`, `fix`, `docs`, `style`, `refactor`,
  `perf`, `test`, `build`, `ci`, `chore` or `revert`.
- An optional scope in parentheses can contain letters, digits, dots,
  underscores, slashes and hyphens.
- For breaking changes, put `!` before the colon and describe the migration
  in the PR body.
- Follow the colon with one space and a short description.

## Testing

Use Node 22 and the checked-in lockfile.

```sh
npm ci
npm run lint
npm test
npm run build
npm audit --audit-level=high --include=dev
```

Use `npm run preview` to check the production build locally. When changing
storage or offline behavior, verify that saved countdowns survive a reload
and the installed app still works offline. For workflow changes, run
`go run github.com/rhysd/actionlint/cmd/actionlint@v1.7.12`.

## Merging and deployment

Every change to `main` requires a PR. No approving review is required.
Keep a PR in draft to hold it for review. Once ready, a PR from a branch
in this repository qualifies for automatic squash merging only if its
author is on the [allowlist](.github/workflows/auto-merge.yml). The workflow
checks both login and ID for `jhnlsn` (including T3) and `Copilot` (198982749).
If GitHub gives Copilot a read-only token, John must merge manually.
John can also enable auto-merge on his own PRs with `gh pr merge --auto --squash`.

Forks, outside contributors, Dependabot and all other bots wait for a
manual merge by John or another maintainer with write access. Dependabot
checks npm and GitHub Actions weekly, groups version updates by ecosystem
and groups security fixes separately. GitHub deletes merged PR branches
automatically.

All PRs must pass the same checks.

- `lint`, `test` and `build` run on Node 22 after a clean install.
- `audit` checks the full npm dependency tree, including development packages.
  `dependency-review` checks dependency changes against GitHub's dependency
  graph. Both block high and critical vulnerabilities.
- `codeql` runs the extended JavaScript security queries and fails on any
  finding or missing results. `secrets` uses Gitleaks to scan the PR commits.
  CI also scans `main` on pushes and weekly.
- `actionlint` validates workflows, `conventional-title` checks the PR title,
  and `Vercel` confirms the preview deployment.
- `pr-checks` requires all applicable CI jobs to succeed, including every
  matrix entry. Include new CI jobs in that check or require them separately
  in the ruleset. Avoid workflow path filters that leave checks pending.

Vercel continuously deploys `main` to [countdown.jhnlsn.com](https://countdown.jhnlsn.com).
If a merge by GitHub Actions produces no push run, you can run the `ci`
workflow on `main` from the Actions tab.
