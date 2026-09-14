# Genomic Sequence Analysis Tool

A JavaScript/Node.js tool for identifying the longest genomic region whose GC content falls within a specified range.

The project uses a sliding-window approach combined with prefix sums to efficiently analyze large DNA sequences containing millions of base pairs.

## Overview

GC content represents the percentage of guanine (G) and cytosine (C) bases within a DNA sequence.

This tool searches genomic sequences for the longest window whose GC content falls within a configurable range. The analysis can be customized using different window sizes, position steps, GC-content limits and sequence boundaries.

## How It Works

The analysis follows four main steps:

1. Parse the genomic sequence from the input data.
2. Build a prefix-sum array containing cumulative GC counts.
3. Evaluate candidate regions using a sliding-window approach.
4. Return the longest valid region satisfying the specified GC-content constraints.

Prefix sums allow the GC count of each candidate region to be calculated without recounting all bases from scratch, improving performance when analyzing large sequences.

## Configuration

The analysis supports parameters such as:

- `minWindow` — minimum window size
- `maxWindow` — maximum window size
- `stepWindow` — increment between tested window sizes
- `stepPosition` — distance between evaluated starting positions
- `minGC` — minimum accepted GC percentage
- `maxGC` — maximum accepted GC percentage
- `startPosition` — beginning of the region to analyze
- `endPosition` — end of the region to analyze

These parameters allow a trade-off between search precision and computational cost.

## Example

Given the DNA sequence:

```text
TTAGCTAATCG
```

the algorithm searches for the longest region satisfying the selected GC-content constraints.

Example output:

```text
[3, 10]
```

The result represents the start and end indices of one optimal window.

## Performance

The tool was tested on bacterial genomes containing millions of base pairs, including sequences larger than 8 million bp.

The use of prefix sums reduces repeated GC-count calculations, making the analysis more efficient for large genomic sequences.

## Technologies

- JavaScript
- Node.js
- Sliding-window algorithms
- Prefix sums
- Automated testing

## Project Structure

```text
├── data/              # Input genomic sequence data
├── external_data/     # External datasets used for testing
├── tests/             # Automated unit tests
├── utils/             # Core analysis and utility functions
├── external_test.js   # Tests with external genomic data
├── index.js           # Module entry point
├── main.js            # Main execution script
├── run_demo.bat       # Demo launcher for Windows
└── testFluent.js      # Additional test script
```

## Testing

Automated tests are included in the `tests/` directory to validate the main genomic analysis functionality.

The algorithm was also tested with external bacterial genome datasets to evaluate its behavior on larger real-world sequences.

## What I Learned

This project gave me practical experience in:

- Designing algorithms for large datasets
- Optimizing repeated computations using prefix sums
- Processing genomic sequence data
- Building configurable analysis tools
- Writing and running automated tests

## Future Improvements

Possible extensions include:

- Improved FASTQ support
- Performance benchmarking
- GC-content visualization
- Additional genomic sequence statistics
- Support for additional biological sequence formats
