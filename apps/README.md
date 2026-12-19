# Industrial applications

Open [the suite](../index.html) from a full extracted copy or use the [hosted release](https://davidschweickart.github.io/schweickartequipment/). For offline use, keep the original folder structure. If a browser restricts local scripts, serve the extracted root with a local static server.

## Industrial intelligence

[Search the index](../intelligence/index.html). Each row in records.js is an organization, type, period, location, finding and primary URL. Filter before exporting. The CSV includes all matching rows. The research button passes the search words in a local URL fragment, without the geography and type filters. Do not enter confidential terms. No purchase data is passed to research.

Coverage is a curated snapshot. Manufacturing locations include selected Caterpillar segments from its 2025 annual report, selected U.S. sites from Deere’s location directory and Interpump’s 2021 acquisition footprint. Repeated city names across segments are counted once per location label. Coverage is partial and uneven, especially outside the US. No nationwide ranking, live corporate registry or estimate of facility output is implied. Directory means no assigned event year. To extend the index, cite a dated original, distinguish an announcement from completion and add a regression check.

Spend rows use supplier, common parent, two-letter parent country, two-letter production country and positive USD. Country codes are format-checked only. Normalize parent names and currencies beforehand. Joint exposure counts each dollar once. The concentration score uses parent spend shares on a 0–10,000 scale, not competitor market shares.

## Commercial recovery

[Start a reconciliation](recovery/index.html). Expand each input for its exact CSV header, file picker and editable grid text. An example uses the [City of San Diego PO](https://apps.sandiego.gov/directories/purchasing/pdf/pos/2018/4500097594.pdf) lines 21, 22 and 30 before taxes. H and D variants have separate SKUs. All other records are test data. Loading the example replaces current inputs.

- Contracts use account, sku, from, through and rate. Dates are ISO calendar dates. Through is inclusive and may be blank.
- Orders use account, po, line, sku, ordered, received and price. One row per account/order/line. Use cumulative receipts.
- Invoices use account, invoice, item, po, line, issued, due, units, price, paid, deduction and approved. One row per invoice item. Amounts are line totals except price. Paid excludes deductions. Approved must be part of deduction.
- IDs are case-sensitive. Use integer units and USD decimals without thousands separators. Contract applicability is based on invoice date. Normalize freight, unit conversions, special pricing, returns, taxes and FX separately. This is a seller-side invoice review. It does not post to an ERP.
- Review held rows before interpreting totals. Differences are not proof of an enforceable claim. Dispute and aging are subsets of the open balance. The template and report can be saved locally. Never submit production records to public issues. Clear after use. Browser extensions, downloads and device backups are outside the application.

## Research

[Build a brief](research/index.html). Search uses all words across each indexed row. Matching a target may retrieve other records of its buyer as context. Do not attribute those sites to the purchased business. The rules-based agent separates primary findings, lead searches and gaps. It does not use a hosted language model.

Live mode sends the search term to [Federal Register](https://www.federalregister.gov/developers/documentation/api/v1) and [Wikidata](https://www.wikidata.org/wiki/Wikidata:Data_access). It requests up to 20 recent federal results and six candidate entities. Choosing one fetches linked claims and follows one unambiguous parent up to four levels. No parent is inferred when absent. A missing end date is not proof of current ownership. Check the original filings. These services can rate-limit or block browser access. Index search, CSV export and report generation work independently.

## Verification

Run `node tests/check.mjs` from the repository root. Correct sample results are $100 potential shortfall, $25 possible credit and $100 disputed past due. These numbers describe hypothetical billing only.
