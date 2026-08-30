"use strict";

function normalizeUsername(value) {
  return value.trim().toLowerCase();
}

function isNormalizedUsername(value) {
  return typeof value === "string" && value === normalizeUsername(value);
}

module.exports = { normalizeUsername, isNormalizedUsername };
