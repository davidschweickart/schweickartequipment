# Industrial Revenue Recovery

[![$105 potential shortfall alongside a $20 excess](preview.png)](https://davidschweickart.github.io/schweickartequipment/industrial-revenue-recovery/)

**[Run the example](https://davidschweickart.github.io/schweickartequipment/industrial-revenue-recovery/)** · [Watch 18 seconds](https://davidschweickart.github.io/schweickartequipment/industrial-revenue-recovery/walkthrough.mp4) · [Industrial dashboard](https://davidschweickart.github.io/schweickartequipment/intelligence/) · [David Schweickart](https://davidschweickart.com)

## Which price needs review?

Correct the pump price. The $105 shortfall disappears, but a $20 excess still needs investigation. Check dates and credits before contacting anyone.

1. Open the sample and record the baseline of **$105** (potential shortfall alongside a $20 excess).
2. Choose **Load the second scenario** and compare the result.
3. Restore the sample or reload the page to repeat the exercise.

```mermaid
flowchart TD
 A["Fictional input"] --> B["Match units to agreed prices"]
 B --> C["Keep credits and shortfalls separate"]
 C --> D{"Review result"}
 D -->|Revise| A
 D -->|Accept| E["Local decision"]
```

**Next milestone** — Reconcile split shipments against cumulative receipts.

## Method and limits

Check unit prices against an agreement and isolate overbilling from possible shortfalls.

Open [index.html](index.html) in a browser after downloading the project. Runs locally, without an account.

Enter one line per invoice item with whole units and USD prices to two decimals. The demo computes units × (agreement price − invoice price). The sample has $105 underbilled and $20 overbilled. Confirm dates, terms, credits and units before seeking an adjustment. Duplicate rows count separately.

[Return to the portfolio](../README.md)
