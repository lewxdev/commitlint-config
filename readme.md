# commitlint-config

my shared [commitlint](https://commitlint.js.org/) config for Conventional Commits

leave out the scope: use `fix: ...`, not `fix(cli): ...`

the entire first line has a 50-character limit, including the type and punctuation

body lines can be up to 72 characters, with commitlint's usual exception for URLs

footers and trailers have no line-length limit

leave a blank line before the body or footer if you include one

commitlint still skips its usual generated messages, including merge and revert messages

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
