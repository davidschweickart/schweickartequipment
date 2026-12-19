# Supply Chain Exposure

[![80 assemblies short over ten days](preview.png)](https://davidschweickart.github.io/schweickartequipment/projects/supply-chain-exposure/)

**[Run the example](https://davidschweickart.github.io/schweickartequipment/projects/supply-chain-exposure/)** · [Watch 18 seconds](https://davidschweickart.github.io/schweickartequipment/projects/supply-chain-exposure/walkthrough.mp4) · [Industrial dashboard](https://davidschweickart.github.io/schweickartequipment/intelligence/) · [David Schweickart](https://davidschweickart.com)

## When does the line stop?

Increase the emergency source from 40 to 60 valves per day after three days. The shortage falls from 80 to zero and 60 valves remain in stock.

1. Open the sample and record the baseline of **80** (assemblies short over ten days).
2. Choose **Load the second scenario** and compare the result.
3. Restore the sample or reload the page to repeat the exercise.

```mermaid
flowchart TD
 A["Fictional input"] --> B["Cover demand with backup and stock"]
 B --> C["Locate the first uncovered day"]
 C --> D{"Review result"}
 D -->|Revise| A
 D -->|Accept| E["Local decision"]
```

**Next milestone** — Add a second backup with a later start date.

## Method and limits

If one supplier stops shipping, how far will stock and an emergency source stretch? Model a plant that uses one valve per assembly.

Open [index.html](index.html) in a modern browser with JavaScript enabled. From GitHub, use **Download raw file** first. The demo runs offline without dependencies or an account.

## Try it

1. Inspect the default ten-day outage. Mill A misses 600 valves, emergency deliveries replace 280 and opening stock covers 240. The remaining 80 assemblies fall short from day 7.
2. Select **Try full backup**. After three days with no replacement supply, backup matches the lost daily volume. All demand is covered with 60 valves left.
3. Change the supplier, interruption length or stock level to test another case.

## Calculation

Normal daily demand equals the sum of the three suppliers’ daily deliveries. For each operating day, the model subtracts any available replacement deliveries from the offline supplier's usual volume, draws down inventory, then counts unfilled units. Emergency deliveries cannot exceed the lost daily rate. Supplier shares are displayed to one decimal place.

The exercise assumes one interchangeable part per assembly, constant demand, no late recovery of shortages and no other bottlenecks. It estimates a quantity at risk under stated inputs. It does not predict interruption probabilities or financial losses.

## Data handling

All examples are fictional. The demo runs in memory and sends no inputs to a server. Reload to restore the sample. Keep commercial records and confidential information out of public repositories and issues.

[Portfolio](../../README.md)
