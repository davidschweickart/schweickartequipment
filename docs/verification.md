# Verification

Run `python3 scripts/catalog.py --check` to verify the public exports. Open examples.html for the interactive project directory.

From the repository root run `node tests/check.mjs` using Node.js 18 or newer. No dependencies need to be installed. The script checks catalog membership, local links, JavaScript syntax, selected network patterns, pricing, RFQs and transaction records. These checks supplement manual review.

## Browser checks

1. Open Commercial Revenue Recovery. Load the public order. Confirm $100 underbilled, $25 overbilled and $100 disputed. Clear the workspace.
2. Expand the supporting catalog. Select Media and search for “Atlas”. Open the only result. “Eaton” should return one transaction.
3. In Supply Chain Exposure, select **Try full backup**. The shortage falls from 80 to zero assemblies.
4. In AI Agent Orchestration, advance three times. Return the draft, rerun two stages and approve. Approval stays local.
5. Test Federal Register Monitor offline first. A live search requires the checkbox and a deliberate search action. The results should identify their source or clearly show that the search failed.
6. Use the separate guides for domain-specific checks. Review any exported records before sharing.
