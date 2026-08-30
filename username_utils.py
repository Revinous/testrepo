"""Username normalization used by the lifecycle fixture."""


def normalize_username(value: str) -> str:
    """Remove surrounding whitespace and normalize a username for comparison."""

    return value.strip()
