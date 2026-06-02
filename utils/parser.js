const fs = require("fs");

function readSequenceFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8").trim();
  const lines = content.split(/\r?\n/).map(line => line.trim()).filter(Boolean);

  if (lines[0].startsWith(">")) {
    return parseFASTA(lines);
  }

  if (lines[0].startsWith("@")) {
    return parseFASTQ(lines);
  }

  throw new Error("Unknown file format. Expected FASTA or FASTQ.");
}

function parseFASTA(lines) {
  const records = [];
  let currentId = null;
  let currentSeq = "";

  for (const line of lines) {
    if (line.startsWith(">")) {
      if (currentId !== null) {
        records.push({ id: currentId, sequence: currentSeq });
      }

      currentId = line.slice(1).trim();
      currentSeq = "";
    } else {
      currentSeq += line;
    }
  }

  if (currentId !== null) {
    records.push({ id: currentId, sequence: currentSeq });
  }

  return {
    format: "FASTA",
    records
  };
}

function parseFASTQ(lines) {
  if (lines.length % 4 !== 0) {
    throw new Error("Invalid FASTQ file: each record must have 4 lines.");
  }

  const records = [];

  for (let i = 0; i < lines.length; i += 4) {
    const idLine = lines[i];
    const sequence = lines[i + 1];
    const plusLine = lines[i + 2];
    const quality = lines[i + 3];

    if (!idLine.startsWith("@")) {
      throw new Error(`Invalid FASTQ record at line ${i + 1}.`);
    }

    if (!plusLine.startsWith("+")) {
      throw new Error(`Invalid FASTQ record at line ${i + 3}.`);
    }

    records.push({
      id: idLine.slice(1).trim(),
      sequence,
      quality
    });
  }

  return {
    format: "FASTQ",
    records
  };
}

module.exports = { readSequenceFile };