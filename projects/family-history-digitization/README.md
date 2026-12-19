# Archive Record Builder

Describe an item, separate evidence from interpretation and record its chain of custody. Save the record as a JSON file alongside the digital copy.

Open [index.html](index.html) in a modern browser after downloading the project. It runs offline with no installation.

## Try it

1. Inspect the fictional workshop print. The evidence field describes the print itself, while interpretation records the uncertain dating.
2. Edit the source reference and add one line per custody event in oldest-first order.
3. Review the JSON and select **Download record**. Keep the sidecar file beside the original digital copy.

## Scope and privacy

The record uses a simple project-specific JSON format. It captures descriptive fields, source reference, free-text custody events, digitization details and an access decision. Date estimates are preserved as text. Custody event ordering and factual accuracy are left to the reviewer.

Only metadata is handled. The tool never opens or embeds an original file. Exported JSON is unencrypted and includes all entered text. Access labels are descriptive only. Use fictional examples and keep real family records in private storage. Reloading or starting a new record discards unsaved edits.

## Quick check

The sample should export as `DEMO_012.json` with three custody events and private access pending review. Starting a blank record resets the access decision. Required fields, missing dates for estimated or documented records, and missing rights notes for items marked cleared prevent export.

[Portfolio](../../README.md)
