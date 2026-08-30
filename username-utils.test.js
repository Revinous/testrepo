"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeUsername, isNormalizedUsername } = require("./username-utils");

test("removes surrounding whitespace", () => {
  assert.equal(normalizeUsername("  alice  "), "alice");
});

test("normalizes mixed case to lowercase", () => {
  assert.equal(normalizeUsername(" Alice.Example "), "alice.example");
});

test("preserves internal spacing", () => {
  assert.equal(normalizeUsername("  Alice Example  "), "alice example");
});

test("identifies normalized usernames", () => {
  assert.equal(isNormalizedUsername("alice.example"), true);
});

test("rejects usernames with surrounding whitespace", () => {
  assert.equal(isNormalizedUsername(" alice "), false);
});

test("rejects mixed-case usernames", () => {
  assert.equal(isNormalizedUsername("Alice"), false);
});

test("rejects non-string values", () => {
  for (const value of [null, undefined, 42, {}, []]) {
    assert.equal(isNormalizedUsername(value), false);
  }
});
