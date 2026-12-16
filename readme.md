# commitlint-config

my shared [commitlint config](commitlint-config.json) for Conventional Commits

## setup

with Node.js 22.12.0 or later, install directly from GitHub

```sh
npm install -D @commitlint/cli@21 'github:lewxdev/commitlint-config'
```

without a ref, npm uses the default branch on first install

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
