const { averageQuality } = require("./quality");

function buildGCPrefix(sequence) {
  const prefix = new Array(sequence.length + 1).fill(0);

  for (let i = 0; i < sequence.length; i++) {
    if (start % 100000 === 0) {
    console.log("Checking start position:", start);
    }
    const base = sequence[i].toUpperCase();
    prefix[i + 1] = prefix[i] + (base === "G" || base === "C" ? 1 : 0);
  }

  return prefix;
}

function slidingWindowForOneSize(sequence, quality, windowSize, stepPosition = 1, minGC = null, gcPrefix = null) {
  const results = [];

  if (!sequence || windowSize <= 0 || stepPosition <= 0) {
    return results;
  }

  const prefix = gcPrefix || buildGCPrefix(sequence);

  for (let i = 0; i <= sequence.length - windowSize; i += stepPosition) {
    const end = i + windowSize;
    const gcCount = prefix[end] - prefix[i];
    const gcPercent = (gcCount / windowSize) * 100;

    if (minGC !== null && gcPercent < minGC) {
      continue;
    }

    const item = {
      windowSize,
      start: i,
      end: end - 1,
      fragment: sequence.slice(i, end),
      gcPercent
    };

    if (quality) {
      const qualityFragment = quality.slice(i, end);
      item.avgQuality = averageQuality(qualityFragment);
    }

    results.push(item);
  }

  return results;
}

function slidingWindow(sequence, options = {}) {
  const {
    quality = null,
    minWindow = 4,
    maxWindow = 10,
    stepWindow = 1,
    stepPosition = 1,
    minGC = null,
    maxGC = null
  } = options;
  
  console.log("=== SLIDING WINDOW ===");
  console.log({
    minWindow,
    maxWindow,
    stepWindow,
    stepPosition,
    minGC,
    maxGC
  });

  if (typeof sequence !== "string" || sequence.length === 0) {
    throw new Error("Sequence must be a non-empty string.");
  }

  if (minWindow <= 0 || maxWindow < minWindow || stepWindow <= 0 || stepPosition <= 0) {
    throw new Error("Invalid sliding window parameters.");
  }

  if (quality && quality.length !== sequence.length) {
    throw new Error("Sequence and quality length must match.");
  }

  const allResults = [];
  const gcPrefix = buildGCPrefix(sequence);

  for (let windowSize = minWindow; windowSize <= maxWindow; windowSize += stepWindow) {
    const resultsForSize = slidingWindowForOneSize(
      sequence,
      quality,
      windowSize,
      stepPosition,
      minGC,
      gcPrefix
    );

    allResults.push({
      windowSize,
      results: resultsForSize
    });
  }

  return allResults;
}

module.exports = { slidingWindow };
