# Industrial Economic Impact

[![$10,000 illustrative cost across two sectors](preview.png)](https://davidschweickart.github.io/schweickartequipment/projects/industrial-economic-impact/)

**[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/industrial-economic-impact/)** · [Watch 18 seconds](https://davidschweickart.github.io/schweickartequipment/projects/industrial-economic-impact/walkthrough.mp4) · [Industrial dashboard](https://davidschweickart.github.io/schweickartequipment/intelligence/) · [David Schweickart](https://davidschweickart.com)

## What does a disruption cost?

Recover the lost agricultural output. The estimate falls to $9,000 because $1,000 of lost contribution is avoided. Idle expense and price changes remain.

1. Open the sample and record the baseline of **$10,000** (illustrative cost across two sectors).
2. Choose **Load the second scenario** and compare the result.
3. Restore the sample or reload the page to repeat the exercise.

```mermaid
flowchart TD
 A["Fictional input"] --> B["Separate idle expenses from lost output"]
 B --> C["Sum non-overlapping costs"]
 C --> D{"Review result"}
 D -->|Revise| A
 D -->|Accept| E["Local decision"]
```

**Next milestone** — Compare a range of recovery assumptions.

## Method and limits

Estimate sector costs from price changes, idle equipment and unrecovered production.

[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/industrial-economic-impact/) or download [index.html](index.html) and open offline. Replace the fictional rows with synthetic examples, one per line. Use plain comma-separated values without headers or embedded commas. Select Calculate.

## Columns

Sector, purchases USD, price increase %, idle hours, idle cost per hour, lost units, contribution per unit

## How to interpret the result

Use the same period for each sector. Enter 5 for a 5% increase. Include only additional idle expenses and permanently lost output. Exclude costs already counted in lost contribution. Agriculture adds $5,000 in purchases, $1,000 in idle costs and $1,000 in lost contribution. The two sectors total $10,000. This scenario excludes multipliers and makes no causal or national claims.

## Verification

Run `node tests/check.mjs` at the portfolio root. Input stays in memory until reset or reload. No accounts, network requests or persistence.
