const path = require("path");
const { analyzeFile } = require("./index");

const fileName = "sequence.fasta";
// const fileName = "reads.fastq";

const filePath = path.join(__dirname, "data", fileName);

const options = {
  minWindow: 10,
  maxWindow: 100,
  stepWindow: 2,
  stepPosition: 50,
  minGC: 50,
  maxGC: 50
};

const analysis = analyzeFile(filePath, options);


console.log(`Detected format: ${analysis.format}`);
console.log(`Number of records: ${analysis.numberOfRecords}`);

for (const record of analysis.records) {
  console.log(`\n==============================`);
  console.log(`Record: ${record.id}`);
  console.log(`Sequence length: ${record.sequenceLength}`);

  for (const group of record.results) {
    console.log(`\n=== Window size: ${group.windowSize} ===`);

    if (group.results.length === 0) {
      console.log("No fragments meet the current GC threshold.");
      continue;
    }

    for (const item of group.results) {
      const qualityText =
        analysis.format === "FASTQ"
          ? ` | AvgQ=${item.avgQuality !== undefined ? item.avgQuality.toFixed(2) : "N/A"}`
          : "";

      console.log(
        `Pos ${item.start}-${item.end} | W=${item.windowSize} | GC=${item.gcPercent.toFixed(2)}%${qualityText} | ${item.fragment}`
      );
    }
  }
}
