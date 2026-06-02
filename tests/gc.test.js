const test = require("node:test");
const assert = require("node:assert/strict");

const { findMaxGCWindow } = require("../utils/maxgcwindow");

test("returns one valid GC window", () => {
  const result = findMaxGCWindow("ATGCATGC", {
    startPosition: 0,
    endPosition: 7,
    minWindow: 4,
    maxWindow: 8,
    stepWindow: 1,
    stepPosition: 1,
    minGC: 40,
    maxGC: 60
  });

  assert.deepEqual(result, {
    start: 0,
    end: 7,
    windowSize: 8,
    gcPercent: 50
  });
});

test("returns null when no window matches", () => {
  const result = findMaxGCWindow("ATATATAT", {
    startPosition: 0,
    endPosition: 7,
    minWindow: 4,
    maxWindow: 8,
    stepWindow: 1,
    stepPosition: 1,
    minGC: 80,
    maxGC: 100
  });

  assert.equal(result, null);
});

test("accepts GC exactly equal to minGC", () => {
  const result = findMaxGCWindow("ATGC", {
    minWindow: 4,
    maxWindow: 4,
    minGC: 50,
    maxGC: 100
  });

  assert.notEqual(result, null);
  assert.equal(result.gcPercent, 50);
});

test("accepts GC exactly equal to maxGC", () => {
  const result = findMaxGCWindow("ATGC", {
    minWindow: 4,
    maxWindow: 4,
    minGC: 0,
    maxGC: 50
  });

  assert.notEqual(result, null);
  assert.equal(result.gcPercent, 50);
});

test("detects 100 percent GC sequence", () => {
  const result = findMaxGCWindow("GGGGGG", {
    minWindow: 6,
    maxWindow: 6,
    minGC: 100,
    maxGC: 100
  });

  assert.equal(result.gcPercent, 100);
});

test("detects 0 percent GC sequence", () => {
  const result = findMaxGCWindow("AAAAAA", {
    minWindow: 6,
    maxWindow: 6,
    minGC: 0,
    maxGC: 0
  });

  assert.equal(result.gcPercent, 0);
});

test("returns the largest valid window", () => {
  const result = findMaxGCWindow("ATGCATGC", {
    minWindow: 4,
    maxWindow: 8,
    stepWindow: 1,
    minGC: 40,
    maxGC: 60
  });

  assert.equal(result.windowSize, 8);
});

test("respects startPosition and endPosition", () => {
  const result = findMaxGCWindow("AAAAATGCGCGAAAAA", {
    startPosition: 5,
    endPosition: 11,
    minWindow: 4,
    maxWindow: 7,
    stepWindow: 1,
    stepPosition: 1,
    minGC: 50,
    maxGC: 100
  });

  assert.notEqual(result, null);
  assert.equal(result.start, 5);
  assert.equal(result.end, 11);
});