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
```

Use `npm run preview` to check the production build locally. When changing
storage or offline behavior, verify that saved countdowns survive a reload
and the installed app still works offline. For workflow changes, run
`go run github.com/rhysd/actionlint/cmd/actionlint@v1.7.12`.

## Merging and deployment

Every change to `main` requires a PR. No approving review is required.
Keep a PR in draft if you want someone to review it before it lands.
GitHub automatically squash-merges ready PRs opened by `jhnlsn` from this
repository once checks pass. A maintainer merges Dependabot, fork and
other contributors' PRs after the same checks pass.

The required checks are `lint`, `test`, `build`, `actionlint`, `pr-checks`,
`conventional-title` and the `Vercel` preview status. The `pr-checks` job
requires every app job and actionlint to succeed. Include new CI jobs in
that check or require them separately in the `main` ruleset. Avoid workflow
path filters that leave required checks pending.

Vercel continuously deploys `main` to [countdown.jhnlsn.com](https://countdown.jhnlsn.com).
If a merge by GitHub Actions produces no push run, you can run the `ci`
workflow on `main` from the Actions tab.
