function getGCPercent(item) {
  if (typeof item.gcPercent === "number") {
    return item.gcPercent;
  }

  if (typeof item.gc === "number") {
    return item.gc;
  }

  return null;
}

function filterByGC(results, minGC) {
  return results.filter(item => {
    const gcPercent = getGCPercent(item);
    return gcPercent !== null && gcPercent >= minGC;
  });
}

module.exports = { filterByGC, getGCPercent };
