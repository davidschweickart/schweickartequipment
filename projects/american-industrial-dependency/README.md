# American Industrial Dependency

Compare foreign ownership and overseas production across a fictional U.S. purchasing portfolio.

[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/american-industrial-dependency/) or download [index.html](index.html) and open offline. Replace the fictional rows with synthetic examples, one per line. Use plain comma-separated values without headers or embedded commas. Select Calculate.

## Columns

Part, supplier, parent country, factory country, annual USD

## How to interpret the result

Enter two uppercase country codes per row. US represents domestic. Spend in both categories counts once in the combined share. The example yields 40% foreign ownership and 20% overseas production. These shares describe only the entered purchases. They do not estimate national dependence or the likelihood of disruption.

## Verification

Run `node tests/check.mjs` at the portfolio root. Input stays in memory until reset or reload. No accounts, network requests or persistence.
