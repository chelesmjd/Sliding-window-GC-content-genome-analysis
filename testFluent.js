const { BioSeq } = require("./index");

const result = BioSeq
  .fromFile("./external_data/sequence.fasta")
  .findMaxGCWindow({
    minWindow: 100,
    maxWindow: 1000,
    stepWindow: 100,
    stepPosition: 50,
    minGC: 45.5,
    maxGC: 50.5
  });

console.log(JSON.stringify(result, null, 2));

