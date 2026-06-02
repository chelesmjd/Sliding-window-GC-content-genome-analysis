const { readSequenceFile } = require("./utils/parser");
const { slidingWindow } = require("./utils/slidingWindow");
const { findMaxGCWindow } = require("./utils/maxgcwindow");

function analyzeSequence(sequence, options = {}) {
  console.log("=== ANALYZE SEQUENCE ===");
  console.log("Sequence length:", sequence.length);
  console.log("Options inside analyzeSequence:", options);

  const {
    quality = null,
    minWindow = 4,
    maxWindow = 10,
    stepWindow = 1,
    stepPosition = 1,
    minGC = null,
    maxGC = 100
  } = options;

  console.log("VALUES SENT TO slidingWindow:");
  console.log({
    minWindow,
    maxWindow,
    stepWindow,
    stepPosition,
    minGC,
    maxGC
  });

  return slidingWindow(sequence, {
    quality,
    minWindow,
    maxWindow,
    stepWindow,
    stepPosition,
    minGC,
    maxGC
  });
}

function analyzeFile(filePath, options = {}) {
  const data = readSequenceFile(filePath);

  console.log("OPTIONS RECEIVED:");
  console.log(options);

  const analyzedRecords = data.records.map(record => {

    console.log("Processing:", record.id);

    console.log("minWindow:", options.minWindow);
    console.log("maxWindow:", options.maxWindow);
    console.log("stepWindow:", options.stepWindow);
    console.log("stepPosition:", options.stepPosition);

    const results = analyzeSequence(record.sequence, {
      ...options,
      quality: record.quality || null
    });

    console.log("RESULTS:");
    console.log(results);

    return {
      id: record.id,
      sequenceLength: record.sequence.length,
      results
    };
  });

  return {
    format: data.format,
    numberOfRecords: data.records.length,
    records: analyzedRecords
  };
}

class BioSeq {
  constructor() {
    this.sequence = null;
    this.quality = null;
    this.filePath = null;
  }

  static fromFile(filePath) {
    const instance = new BioSeq();
    instance.filePath = filePath;
    return instance;
  }

  static fromSequence(sequence, quality = null) {
    const instance = new BioSeq();
    instance.sequence = sequence;
    instance.quality = quality;
    return instance;
  }

  analyze(options = {}) {
    if (this.filePath) {
      return analyzeFile(this.filePath, options);
    }

    if (this.sequence) {
      return analyzeSequence(this.sequence, {
        ...options,
        quality: this.quality
      });
    }

    throw new Error("No file or sequence provided.");
  }

  findMaxGCWindow(options = {}) {
    if (this.filePath) {
      const data = readSequenceFile(this.filePath);

      return data.records.map(record => {
        const sequence = record.sequence.toUpperCase();

        return {
          id: record.id,
          sequenceLength: sequence.length,
          matches: findMaxGCWindow(sequence, {
            startPosition: options.startPosition ?? 0,
            endPosition: options.endPosition ?? sequence.length - 1,
            minWindow: options.minWindow,
            maxWindow: options.maxWindow,
            stepWindow: options.stepWindow,
            stepPosition: options.stepPosition,
            minGC: options.minGC,
            maxGC: options.maxGC,
            maxIntervals: options.maxIntervals ?? 1
          })
        };
      });
    }

    if (this.sequence) {
      const sequence = this.sequence.toUpperCase();

      return findMaxGCWindow(sequence, {
        startPosition: options.startPosition ?? 0,
        endPosition: options.endPosition ?? sequence.length - 1,

        minWindow: options.minWindow,
        maxWindow: options.maxWindow,
        stepWindow: options.stepWindow,
        stepPosition: options.stepPosition,

        minGC: options.minGC,
        maxGC: options.maxGC,
        maxIntervals: options.maxIntervals ?? 1
      });
    }

    throw new Error("No file or sequence provided.");
  }
}

module.exports = {
  BioSeq,
  analyzeSequence,
  analyzeFile,
  findMaxGCWindow
};