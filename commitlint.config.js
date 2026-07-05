/**
 * Enforces Conventional Commits (feat:, fix:, chore:, docs:, refactor:, test:, etc.)
 * so release notes and changelogs can be generated automatically.
 */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'body-max-line-length': [0, 'always'],
  },
};
