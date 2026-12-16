# commitlint-config

my shared [commitlint config](index.js) for Conventional Commits

## setup

with Node.js 22.12.0 or later, install directly from GitHub

```sh
npm install -D @commitlint/cli@21 'github:lewxdev/commitlint-config'
```

to pin a revision, append `#<commit-sha>` or `#<tag>` to the GitHub specifier

in your commitlint config

```json
{
  "extends": ["@lewxdev"]
}
```

## usage

check the latest commit

```sh
npx commitlint --from HEAD~1
```

for automatic checks, wire commitlint into a Git hook or CI

## release

```sh
npm version patch
git push --follow-tags
```

use `minor` or `major` for other version bumps

pushing the tag publishes to npm and creates a GitHub Release
