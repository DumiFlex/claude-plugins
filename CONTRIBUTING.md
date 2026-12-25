# Working on this list

This repository only lists plugins, so Claude can find them. The plugins themselves live in their own repositories. The pixel mascots, for example, are in [`claude/` of pixel-mascots](https://github.com/DumiFlex/pixel-mascots/tree/main/claude), and changes to them belong there.

| Branch | What it is |
| --- | --- |
| `dev` | Where work goes, by pull request |
| `main` | What Claude reads: a merge into it is live at once |

Nobody pushes to either of them, and neither is ever deleted.

## A change

1. Branch off `dev`: `feat/…`, `fix/…`, `docs/…` or `chore/…`.
2. The list is `.claude-plugin/marketplace.json`. A new plugin also gets its lines in the README.
3. `node scripts/check.mjs`, then a pull request into `dev`. Its title is a [Conventional Commit](https://www.conventionalcommits.org) (`feat: …`, `fix: …`), because it becomes the commit.
4. When `check` and `pr-title` are green, squash-merge it.

## Going live

When the maintainer says so, `dev` goes into `main` with a merge commit.

[docs/RELEASING.md](docs/RELEASING.md) is the same in all DumiFlex repositories. Here only its parts about branches, pull requests, settings and Dependabot count: there are no versions, tags, release notes or npm packages, so there is no release workflow, no `CHANGELOG.md` and no `RELEASE_TOKEN`.
