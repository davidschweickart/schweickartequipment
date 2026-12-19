# American Industrial Dependency

[![60% of sample spend exposed](preview.png)](https://davidschweickart.github.io/schweickartequipment/projects/american-industrial-dependency/)

**[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/american-industrial-dependency/)** · [Watch 18 seconds](https://davidschweickart.github.io/schweickartequipment/projects/american-industrial-dependency/walkthrough.mp4) · [Industrial dashboard](https://davidschweickart.github.io/schweickartequipment/intelligence/) · [David Schweickart](https://davidschweickart.com)

## Where is the part made?

Move valve production abroad. Ownership stays at 40% while the overseas share rises from 20% to 60%. Combined exposure stays at 60%.

1. Open the sample and record the baseline of **60%** (of sample spend exposed).
2. Choose **Load the second scenario** and compare the result.
3. Restore the sample or reload the page to repeat the exercise.

```mermaid
flowchart TD
 A["Fictional input"] --> B["Group purchases by owner and factory"]
 B --> C["Count overlapping dollars once"]
 C --> D{"Review result"}
 D -->|Revise| A
 D -->|Accept| E["Local decision"]
```

**Next milestone** — Show overlapping exposure by supplier country.

## Method and limits

Compare foreign ownership and overseas production across a fictional U.S. purchasing portfolio.

[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/american-industrial-dependency/) or download [index.html](index.html) and open offline. Replace the fictional rows with synthetic examples, one per line. Use plain comma-separated values without headers or embedded commas. Select Calculate.

## Columns

Part, supplier, parent country, factory country, annual USD

## How to interpret the result

Enter two uppercase country codes per row. US represents domestic. Spend in both categories counts once in the combined share. The example yields 40% foreign ownership and 20% overseas production. These shares describe only the entered purchases. They do not estimate national dependence or the likelihood of disruption.

## Verification

Run `node tests/check.mjs` at the portfolio root. Input stays in memory until reset or reload. No accounts, network requests or persistence.
