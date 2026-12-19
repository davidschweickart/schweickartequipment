# Purchase Order Auditor

Reconcile invoice lines against ordered quantities, receipts and agreed prices.

[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/purchase-order-auditor/) or download [index.html](index.html) and open offline. Replace the fictional rows with synthetic examples, one per line. Use plain comma-separated values without headers or embedded commas. Select Calculate.

## Columns

PO line ID, ordered units, received units, invoiced units, PO price, invoice price

## How to interpret the result

Use cumulative quantities per unique line and prices with at most two decimals. Matched value equals the smallest of ordered, received and billed units times the PO price. A-1 bills $1,100 against $900 matched. A-3 is $30 below. Review flags separately before acting. Freight, taxes, credits and currency conversion are excluded.

## Verification

Run `node tests/check.mjs` at the portfolio root. Input stays in memory until reset or reload. No accounts, network requests or persistence.
