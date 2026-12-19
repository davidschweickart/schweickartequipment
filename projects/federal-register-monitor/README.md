# Federal Register Monitor

Find recent notices, proposed rules and final rules that mention an industry or part. Search on demand, then narrow the returned titles for review.

Download [index.html](index.html) and open it in a modern browser. No build or installation is required.

## Use

The three fictional documents demonstrate local title and type filters. For a live search, enter public keywords, check the consent box, then select **Search live documents**. Follow a document link to examine its source.

The app queries the [Federal Register API](https://www.federalregister.gov/developers/documentation/api/v1) using `GET /api/v1/documents.json` with `conditions[term]`, `order=newest` and `per_page=20`. Source matches reflect the full query. Local filters apply only to the newest 20 returned records.

## Limits and privacy

A live search sends public query terms and ordinary connection metadata to FederalRegister.gov. No automatic requests, API keys, local database or background alerts. If a network or cross-origin restriction prevents live results, the app offers the same query as a direct link. A failed search never substitutes fictional documents for real results.

This is a discovery tool. Verify the official edition before relying on a publication.

[Portfolio](../../README.md)
