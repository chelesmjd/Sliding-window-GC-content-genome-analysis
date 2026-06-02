"use strict";

function isGC(base) {
  return base === "G" || base === "C";
}

function findMaxGCWindow(sequence, {
  startPosition = 0,
  endPosition = sequence.length - 1,
  minWindow = 100,
  maxWindow = 2000,
  stepWindow = 100,
  stepPosition = 50,
  minGC = 0,
  maxGC = 100
} = {}) {
  const seq = sequence.toUpperCase();
  const n = seq.length;

  const prefixGC = new Array(n + 1).fill(0);

  for (let i = 0; i < n; i++) {
    prefixGC[i + 1] = prefixGC[i] + (isGC(seq[i]) ? 1 : 0);
  }

  for (
    let windowSize = maxWindow;
    windowSize >= minWindow;
    windowSize -= stepWindow
  ) {
    for (
      let start = startPosition;
      start + windowSize - 1 <= endPosition && start + windowSize <= n;
      start += stepPosition
    ) {
      const end = start + windowSize - 1;

      const gcCount = prefixGC[start + windowSize] - prefixGC[start];
      const gcPercent = (gcCount / windowSize) * 100;

      if (gcPercent >= minGC && gcPercent <= maxGC) {
        return {
          start,
          end,
          windowSize,
          gcPercent: Number(gcPercent.toFixed(2))
        };
      }
    }
  }

  return null;
}

module.exports = { findMaxGCWindow };