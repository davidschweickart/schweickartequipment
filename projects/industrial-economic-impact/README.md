# Industrial Economic Impact

Estimate sector costs from price changes, idle equipment and unrecovered production.

[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/industrial-economic-impact/) or download [index.html](index.html) and open offline. Replace the fictional rows with synthetic examples, one per line. Use plain comma-separated values without headers or embedded commas. Select Calculate.

## Columns

Sector, purchases USD, price increase %, idle hours, idle cost per hour, lost units, contribution per unit

## How to interpret the result

Use the same period for each sector. Enter 5 for a 5% increase. Include only additional idle expenses and permanently lost output. Exclude costs already counted in lost contribution. Agriculture adds $5,000 in purchases, $1,000 in idle costs and $1,000 in lost contribution. The two sectors total $10,000. This scenario excludes multipliers and makes no causal or national claims.

## Verification

Run `node tests/check.mjs` at the portfolio root. Input stays in memory until reset or reload. No accounts, network requests or persistence.
