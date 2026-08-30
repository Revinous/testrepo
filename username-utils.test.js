"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeUsername } = require("./username-utils");

test("removes surrounding whitespace", () => {
  assert.equal(normalizeUsername("  alice  "), "alice");
});

test("normalizes mixed case to lowercase", () => {
  assert.equal(normalizeUsername(" Alice.Example "), "alice.example");
});

test("preserves internal spacing", () => {
  assert.equal(normalizeUsername("  Alice Example  "), "alice example");
});
