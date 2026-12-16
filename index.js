export default {
  "extends": ["@commitlint/config-conventional"],
  "rules": {
    "scope-empty": [2, "always"],
    "header-max-length": [2, "always", 50],
    "body-leading-blank": [2, "always"],
    "body-max-line-length": [2, "always", 72],
    "footer-leading-blank": [2, "always"],
    "footer-max-line-length": [0],
  },
};
