# Syncore lifecycle fixture

This branch is a deliberately small, dependency-free Node.js fixture for validating a governed
bug-fix lifecycle against a real GitHub repository.

Run its tests with:

```bash
npm test
```

The baseline intentionally contains a username-normalization defect. Syncore should repair the
implementation without weakening or deleting the tests.
