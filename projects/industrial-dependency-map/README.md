# Industrial Dependency Map

Which product lines depend on the same source? Select any node to trace its required inputs and the products that rely on it.

Open [index.html](index.html) in a modern browser with JavaScript enabled. From GitHub, use **Download raw file** first. The demo runs offline without dependencies or an account.

## Try it

1. The **Foundry** reaches the loader and tipper on four distinct paths. Each product line counts once.
2. Select **Find the most shared source**. The seal plant reaches all three lines through lift cylinders and hose kits.
3. Select **Sweeper** to trace its two sources. Use Tab and Enter to operate the graph by keyboard. The route list provides a text view.

## Method

The page enumerates source → component → product routes in a fixed three-layer network. Selecting a node filters the list to routes that pass through that node. Solid paths highlight those routes. The summary counts unique endpoints, avoiding duplicate product lines.

Every depicted input is required. The graph does not model alternate qualification, inventories, time or probabilities. The example demonstrates structural dependence only.

## Data handling

All examples are fictional. The demo runs in memory and sends no inputs to a server. Reload to restore the sample. Keep commercial records and confidential information out of public repositories and issues.

[Portfolio](../../README.md)
