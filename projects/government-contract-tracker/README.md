# Government Contract Tracker

Sort opportunities by deadline, mark bid decisions and see how much open work needs attention in the next 72 hours.

Download [index.html](index.html) and open it in a modern browser. No build or installation is required.

## How the queue works

Enter a unique reference, scope, estimated total, local deadline and next action. The four fictional records start relative to your current clock. At launch, two opportunities total $102,500 in open value. One is due within 72 hours and one other record is past due.

- Review and Bid planned are unresolved decisions.
- Open value includes unresolved work before its deadline. Past due items are counted separately.
- Submitted and No bid close an item locally. No decision transmits a bid.
- The dashboard refreshes once per minute unless a decision control has focus. Filtering changes the list only.

## Boundaries

This demo makes no network calls. All changes disappear on reload. **Export snapshot** saves a JSON file with UTC timestamps and the browser time zone. It is a point-in-time record, with no reimport feature. Use fictional data for testing. Convert source time zones carefully and confirm the solicitation and any amendments before relying on a deadline.

[Portfolio](../../README.md)
