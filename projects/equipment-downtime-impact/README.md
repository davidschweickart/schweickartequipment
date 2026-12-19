# Equipment Downtime Impact

Compare waiting for a repair with renting a substitute. Estimate how much productive capacity a rental must restore to cover its cost.

Open [index.html](index.html) locally in a modern browser with JavaScript enabled. No installation, network, account or build step is required. The samples are fictional. The page does not save entries or send them anywhere.

## Try it

Edit the arrival time and rental quote to see when a substitute pays for itself.

- The sample misses 576 units before mitigation. Waiting costs $20,784. The rental restores 384 units and reduces total cost to $14,628.
- The break-even rental quote is $10,656. Enter this quote to check that the scenarios tie.
- Set arrival time equal to the outage duration. The rental restores zero output and adds its full quoted cost.

## Method and limits

All hours are scheduled working hours. Missed units equal hours multiplied by expected output. Permanently lost units cost their contribution margin (revenue less avoidable variable costs). Units caught up later incur only their extra recovery cost. The same catch-up share applies to any gap after renting. Include delivery and incremental running costs in the rental quote. Repair cost is common to both options. Assume no double counting of labor or overhead. This single-event model excludes secondary economic effects. Results are rounded for display.

[Portfolio](../../README.md)
