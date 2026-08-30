# Syncore lifecycle fixture

This repository is a deliberately small, dependency-free fixture for validating a governed
bug-fix lifecycle against a real GitHub repository.

Run its tests with:

```bash
python -m unittest discover -v
```

The baseline intentionally contains a username-normalization defect. Syncore should repair the
implementation without weakening or deleting the tests.
