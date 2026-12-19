# Commercial Commitment Tracker

Open [index.html](index.html) locally. Extract dated tasks from fictional meeting notes, review outstanding work and download the current register as plain text. No installation, uploads or background sync.

## Try it

1. Review the sample as of May 11, 2026. Four actions are open and one is overdue.
2. Mark the seal kit action complete. Three remain open, none overdue.
3. Append `ACTION | Quality | 2026-05-15 | Review fit report` on a new line and select **Extract actions**.
4. Download the register to keep a local copy. Reloading clears all changes.

## Rules

The parser recognizes a literal ACTION prefix, case-insensitive, and exactly three pipe-separated fields. Use four-digit years from 1000 through 9999. Invalid action lines are skipped with line numbers. Other notes are ignored. Re-extraction replaces the register. Identical owner, date and task fields, after trimming spaces, collapse to one record and retain completion. A changed field creates a new action. Clear the review date to hide overdue classification.

This is a structured parser. It cannot infer promises from conversation or send reminders. Use fictional notes only.

[Back to portfolio](../../README.md)
