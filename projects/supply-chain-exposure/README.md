# Supply Chain Exposure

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
