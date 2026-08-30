import unittest

from username_utils import normalize_username


class NormalizeUsernameTests(unittest.TestCase):
    def test_removes_surrounding_whitespace(self) -> None:
        self.assertEqual(normalize_username("  alice  "), "alice")

    def test_normalizes_mixed_case_to_lowercase(self) -> None:
        self.assertEqual(normalize_username("  Alice.Example  "), "alice.example")

    def test_preserves_internal_spacing(self) -> None:
        self.assertEqual(normalize_username("  team member  "), "team member")


if __name__ == "__main__":
    unittest.main()
