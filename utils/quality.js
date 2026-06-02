function phredCharToScore(char) {
  return char.charCodeAt(0) - 33;
}

function averageQuality(qualityString) {
  if (!qualityString || qualityString.length === 0) {
    return 0;
  }

  let total = 0;

  for (const char of qualityString) {
    total += phredCharToScore(char);
  }

  return total / qualityString.length;
}

module.exports = { phredCharToScore, averageQuality };