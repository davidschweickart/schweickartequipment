# Public data catalog

Edition of December 19, 2026. [Download all observations](industrial.csv) or [read JSON](industrial.json). Each subject below is a subset of the same file. Document counts overlap across subjects.

| Subject | Rows | Formats |
| --- | ---: | --- |
| All selected observations | 124 | [CSV](industrial.csv) · [JSON](industrial.json) |
| Manufacturing location observations | 106 | [CSV](footprint.csv) · [JSON](footprint.json) |
| Historical acquisitions | 10 | [CSV](transactions.csv) · [JSON](transactions.json) |
| Facility announcements and changes | 3 | [CSV](events.csv) · [JSON](events.json) |
| Trade and competition proceedings | 2 | [CSV](trade.csv) · [JSON](trade.json) |
| Public order references | 1 | [CSV](procurement.csv) · [JSON](procurement.json) |
| Reported market measures | 1 | [CSV](markets.csv) · [JSON](markets.json) |
| Competitive set disclosures | 1 | [CSV](competition.csv) · [JSON](competition.json) |

[Source index](sources.csv) · [Source JSON](sources.json) · [Agent responsibilities](responsibilities.csv) · [Role JSON](responsibilities.json) · [Edition totals](manifest.json)

## Reading a record

Use record_id to identify an exact row. A correction changes its ID. Organization names are published labels. Kind classifies the observation. Period and location preserve the stated time and geography. Finding carries the claim and any reported units. Citation links to the evidence. Join source_id to the source index for the document URL and number of associated rows. URL fragments are ignored when grouping citations.

For example, the Deere announcement covers planned production and distribution. It does not establish opening dates. Check the cited announcement before inferring capacity. The 106 manufacturing observations contain 91 distinct location labels. Several facilities can share a label, and repeated disclosures can describe the same site. These counts cannot establish the number of operating plants.

## Updates and limits

This is a curated selection. Coverage varies by company and period. Verify current ownership and facility status independently. The role table describes work and handoffs without execution logs. No customer records are required.

Review changes to [the source records](../apps/records.js), roles.json and [the systems register](../systems/register.json). Update the edition in scripts/catalog.py and regenerate from the repository root with `python3 scripts/catalog.py`. Run `python3 scripts/catalog.py --check` and `node tests/check.mjs` before release. These checks verify consistency without checking external sites.
