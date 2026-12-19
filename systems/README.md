# How work moves between roles

This map describes the review process. A role is a responsibility. Multiple roles can share one workflow, and a human can perform a step. Counts describe documented coverage, not execution frequency or success.

```mermaid
flowchart TD
 A[Question] --> B[Scope and permissions]
 B -->|Restricted| C[Hold for review]
 B -->|Public| D[Source collection]
 D --> E[Check dates and units]
 D --> F[Match organizations and sites]
 E --> G[Evidence review]
 F --> G
 G -->|Unresolved| C
 G -->|Supported| H[Draft record or brief]
 H --> I[Human release decision]
```

[Role and handoff table](../data/responsibilities.csv) · [Data dictionary](../data/) · [Supporting examples](../examples.html)

## Coordination

**How does one task pick up another’s work?** A scheduled task checks whether it can run. A change can prompt another review, but the reviewer must check the original source before acting.

A work item moves from intake to evidence and scope checks, then to a reviewer. A failed scope check can be repeated without discarding accepted evidence.

**Scope** — Configured workflows and a separate public simulator

**Review** — Document the difference between a run and a verified result.

**Roles** — Agent orchestration, Workflow continuity, Personal planning

## Agent roles and review

**Who is responsible for the result?** One role defines the question. Specialists return evidence and unresolved issues. A human decides whether the answer is ready to use.

An acquisition announcement names a division. The reviewer rejects a draft that says the buyer acquired the whole parent company.

**Scope** — Documented responsibilities

**Review** — Add public examples of contradictory evidence.

**Roles** — Industrial mission, Quality and compliance

## Industrial intelligence

**Who bought the business, and where did it make parts?** A dated source is classified by event, company and location. Manufacturing locations and transaction records stay separate.

The White Drive transaction identifies a buyer. The associated filing lists three manufacturing locations at the time. Those facts do not establish where a particular part is made today.

**Scope** — Published data and indexed research

**Review** — Extend coverage beyond the current manufacturers and verify dates.

**Roles** — Evidence review, Strategic intelligence

## Evidence and archives

**Can a reader trace a claim back to its source?** An index records the source, subject and review state. A reviewer checks identity and scope before a record supports a claim.

Two descriptions of the same plant may refer to separate business segments. Retain the two observations and count the location once.

**Scope** — Indexing workflow and source review

**Review** — Publish more examples of reconciliation across sources.

**Roles** — Records and archive, Evidence review

## Commercial intelligence

**Where does a commercial record need attention?** Order lines are matched to effective terms, receipts and billed quantities. Ambiguous records go to a review queue.

The public purchasing example contains distinct pricing units. The review keeps those units separate and uses fictional settlements to illustrate how a deduction is checked.

**Scope** — Local reconciliation and commercial review

**Review** — Document additional unit conversions and exception cases.

**Roles** — Commercial intelligence, Network intelligence, RFQ intelligence, Revenue recovery, Commitment tracking, Opportunity matching

## Media intelligence

**What supports the story behind an image?** A recording, image or document can be linked to an event. Context, source attribution and sharing rights are checked separately.

A date match suggests a possible connection. A caption stays in review until a second source confirms the event and permission is clear.

**Scope** — Catalog and editorial workflow

**Review** — Expand the public rights-review checklist.

**Roles** — Media intelligence, Voice and photo, Creative production

## Web publishing

**How does a correction reach readers?** A proposed change is checked against its source. A test build exposes link and layout issues before a release decision.

A reviewer can compare a claim with a filing, inspect the test page and request a correction without releasing the draft.

**Scope** — Test builds, fact checks and analytics review

**Review** — Compare test and live routes before each proposed release.

**Roles** — Website management, Analytics and monitoring, Quality and compliance

## Strategic intelligence

**Which new development warrants another look?** A dated change is compared with earlier records. The review distinguishes an announcement from a completed event.

A new office and a manufacturing expansion have different implications. A facility event alone does not prove additional production capacity.

**Scope** — Recurring review

**Review** — Track follow-up evidence from announcement to opening.

**Roles** — Strategic intelligence, Industrial mission

## Funding intelligence

**Which opportunities merit preparation?** Eligibility, deadline and supporting evidence are screened separately from fit. A person decides whether to pursue an opportunity.

A program may fit the industry while its geographic requirement rules out a particular project. Record the disqualifying condition before drafting.

**Scope** — Discovery and screening workflows

**Review** — Add public eligibility examples with dated program criteria.

**Roles** — Grants and funding, Quality and compliance
