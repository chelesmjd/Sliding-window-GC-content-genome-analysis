const path = require("path");
const { analyzeFile } = require("./index");

const filePath = path.join(__dirname, "external_data", "dataset.fasta");

const options = {
  minWindowSize: 1000,
  maxWindowSize: 1000,
  windowSizeStep: 1,
  positionStep: 1000,
  minGC: 50,
  maxGC: 100
};

console.log("OPTIONS USED:", options);

const analysis = analyzeFile(filePath, options);

console.log("External data test");
console.log(`Format: ${analysis.format}`);
console.log(`Number of sequences: ${analysis.numberOfRecords}`);

for (const record of analysis.records) {
  console.log("\n=======================");
  console.log(`Sequence: ${record.id}`);
  console.log(`Length: ${record.sequenceLength}`);

  for (const group of record.results) {
    console.log(`\nWindow size: ${group.windowSize}`);

    if (group.results.length === 0) {
      console.log(`No fragments found with GC >= ${options.minGC}\n`);
      continue;
    }

    for (const item of group.results.slice(0, 10)) {
      console.log(
        `Pos ${item.start}-${item.end} | GC=${item.gcPercent.toFixed(2)}% | ${item.fragment}`
      );
    }

    if (group.results.length > 10) {
      console.log(`... ${group.results.length - 10} more results`);
    }
  }
}
