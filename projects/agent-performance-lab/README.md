# Agent Performance Lab

Compare task accuracy, completion reliability, elapsed time and cost across agent runs.

[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/agent-performance-lab/) or download [index.html](index.html) and open offline. Replace the fictional rows with synthetic examples, one per line. Use plain comma-separated values without headers or embedded commas. Select Calculate.

## Columns

Run ID, agent, outcome (pass/fail/error), seconds, USD

## How to interpret the result

Score comparable tasks against a fixed answer key before entry. A fail is a completed wrong answer. An error is an incomplete run. Accuracy excludes errors. Reliability is the completed share. All attempts contribute to elapsed time and cost. Reviewer completes half its tasks and answers its one completed task correctly. This tool evaluates entered results and never calls a model.

## Verification

Run `node tests/check.mjs` at the portfolio root. Input stays in memory until reset or reload. No accounts, network requests or persistence.
