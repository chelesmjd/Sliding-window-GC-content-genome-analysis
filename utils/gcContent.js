function gcContent(seq) {
  if (!seq || seq.length === 0) {
    return 0;
  }

  let gc = 0;

  for (const char of seq.toUpperCase()) {
    if (char === "G" || char === "C") {
      gc++;
    }
  }

  return (gc / seq.length) * 100;
}

module.exports = { gcContent };