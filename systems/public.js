const portfolio = {
  "systems": [
    [
      "Coordination",
      "How does one task pick up another’s work?",
      "A scheduled task checks whether it can run. A change can prompt another review, but the reviewer must check the original source before acting.",
      "A work item moves from intake to evidence and scope checks, then to a reviewer. A failed scope check can be repeated without discarding accepted evidence.",
      "Configured workflows and a separate public simulator",
      "Document the difference between a run and a verified result.",
      [
        0,
        18,
        19
      ]
    ],
    [
      "Agent roles and review",
      "Who is responsible for the result?",
      "One role defines the question. Specialists return evidence and unresolved issues. A human decides whether the answer is ready to use.",
      "An acquisition announcement names a division. The reviewer rejects a draft that says the buyer acquired the whole parent company.",
      "Documented responsibilities",
      "Add public examples of contradictory evidence.",
      [
        1,
        17
      ]
    ],
    [
      "Industrial intelligence",
      "Who bought the business, and where did it make parts?",
      "A dated source is classified by event, company and location. Manufacturing locations and transaction records stay separate.",
      "The White Drive transaction identifies a buyer. The associated filing lists three manufacturing locations at the time. Those facts do not establish where a particular part is made today.",
      "Published data and indexed research",
      "Extend coverage beyond the current manufacturers and verify dates.",
      [
        2,
        3
      ]
    ],
    [
      "Evidence and archives",
      "Can a reader trace a claim back to its source?",
      "An index records the source, subject and review state. A reviewer checks identity and scope before a record supports a claim.",
      "Two descriptions of the same plant may refer to separate business segments. Retain the two observations and count the location once.",
      "Indexing workflow and source review",
      "Publish more examples of reconciliation across sources.",
      [
        11,
        2
      ]
    ],
    [
      "Commercial intelligence",
      "Where does a commercial record need attention?",
      "Order lines are matched to effective terms, receipts and billed quantities. Ambiguous records go to a review queue.",
      "The public purchasing example contains distinct pricing units. The review keeps those units separate and uses fictional settlements to illustrate how a deduction is checked.",
      "Local reconciliation and commercial review",
      "Document additional unit conversions and exception cases.",
      [
        4,
        5,
        6,
        7,
        8,
        9
      ]
    ],
    [
      "Media intelligence",
      "What supports the story behind an image?",
      "A recording, image or document can be linked to an event. Context, source attribution and sharing rights are checked separately.",
      "A date match suggests a possible connection. A caption stays in review until a second source confirms the event and permission is clear.",
      "Catalog and editorial workflow",
      "Expand the public rights-review checklist.",
      [
        12,
        13,
        14
      ]
    ],
    [
      "Web publishing",
      "How does a correction reach readers?",
      "A proposed change is checked against its source. A test build exposes link and layout issues before a release decision.",
      "A reviewer can compare a claim with a filing, inspect the test page and request a correction without releasing the draft.",
      "Test builds, fact checks and analytics review",
      "Compare test and live routes before each proposed release.",
      [
        15,
        16,
        17
      ]
    ],
    [
      "Strategic intelligence",
      "Which new development warrants another look?",
      "A dated change is compared with earlier records. The review distinguishes an announcement from a completed event.",
      "A new office and a manufacturing expansion have different implications. A facility event alone does not prove additional production capacity.",
      "Recurring review",
      "Track follow-up evidence from announcement to opening.",
      [
        3,
        1
      ]
    ],
    [
      "Funding intelligence",
      "Which opportunities merit preparation?",
      "Eligibility, deadline and supporting evidence are screened separately from fit. A person decides whether to pursue an opportunity.",
      "A program may fit the industry while its geographic requirement rules out a particular project. Record the disqualifying condition before drafting.",
      "Discovery and screening workflows",
      "Add public eligibility examples with dated program criteria.",
      [
        10,
        17
      ]
    ]
  ],
  "roles": [
    [
      "Agent orchestration",
      "Define the decision, choose specialists and identify dependencies.",
      "Return a brief with evidence, assumptions and unresolved questions."
    ],
    [
      "Industrial mission",
      "Policy, public records, operations, economics, network and editorial specialists examine the same industrial question.",
      "Compare what the records establish with what a supplier could deliver."
    ],
    [
      "Evidence review",
      "Check product identity, buyer documentation, public purchases, formal records and economic context.",
      "Flag mismatches and send unresolved interpretations for expert review."
    ],
    [
      "Strategic intelligence",
      "Compare new industry signals with the previous review.",
      "Prioritize changes worth investigating."
    ],
    [
      "Commercial intelligence",
      "Screen markets, potential applications and consulting opportunities.",
      "Give the commercial reviewer a reason to pursue or pass."
    ],
    [
      "Network intelligence",
      "Organize relevant expertise, event conversations and follow-ups.",
      "Give a person a proposed introduction or question to review."
    ],
    [
      "RFQ intelligence",
      "Group requests by stage and separate decided quotes from open work.",
      "Report win rates and reasons for losses."
    ],
    [
      "Revenue recovery",
      "Compare agreed unit prices with billed amounts and quantities.",
      "Route exceptions for checking dates, credits and contract terms."
    ],
    [
      "Commitment tracking",
      "Extract explicitly assigned actions and deadlines from notes.",
      "Return a follow-up list for confirmation."
    ],
    [
      "Opportunity matching",
      "Match criteria against public opportunities and identify missing requirements.",
      "Prepare a shortlist and draft materials for review."
    ],
    [
      "Grants and funding",
      "Separate eligibility and deadline checks from funding research.",
      "Bring supporting documents and missing items to a human decision."
    ],
    [
      "Records and archive",
      "Index new material, flag duplicates and preserve provenance.",
      "Supply source references to research and media work."
    ],
    [
      "Media intelligence",
      "Find story leads, compare sources and assemble draft issues.",
      "Pass claims and primary links to an editor."
    ],
    [
      "Voice and photo",
      "Pair a recording, image and caption, then check context and sharing rights.",
      "Prepare a private draft for editorial review."
    ],
    [
      "Creative production",
      "Organize visual assets, captions, video ideas and draft collections.",
      "Return a preview and open rights questions."
    ],
    [
      "Website management",
      "Stage revisions, check routes and compare claims against sources.",
      "Return a test link and correction list."
    ],
    [
      "Analytics and monitoring",
      "Review site activity, audience signals and media performance.",
      "Suggest what to investigate or improve next."
    ],
    [
      "Quality and compliance",
      "Challenge unsupported claims and flag private or restricted inputs.",
      "Hold questionable material for human review."
    ],
    [
      "Workflow continuity",
      "Track progress, prepare handoffs and isolate unfinished work.",
      "Resume from the last verified checkpoint."
    ],
    [
      "Personal planning",
      "Organize recurring household tasks, reminders and learning projects.",
      "Return a private checklist."
    ]
  ],
  "stats": {
    "edition": "2026-12-19",
    "records": 124,
    "places": 91,
    "organizations": 13,
    "documents": 20,
    "systems": 9,
    "roles": 20,
    "datasets": [
      {
        "dataset": "industrial",
        "description": "All selected observations",
        "rows": 124,
        "documents": 20
      },
      {
        "dataset": "footprint",
        "description": "Manufacturing location observations",
        "rows": 106,
        "documents": 4
      },
      {
        "dataset": "transactions",
        "description": "Historical acquisitions",
        "rows": 10,
        "documents": 10
      },
      {
        "dataset": "events",
        "description": "Facility announcements and changes",
        "rows": 3,
        "documents": 3
      },
      {
        "dataset": "trade",
        "description": "Trade and competition proceedings",
        "rows": 2,
        "documents": 2
      },
      {
        "dataset": "procurement",
        "description": "Public order references",
        "rows": 1,
        "documents": 1
      },
      {
        "dataset": "markets",
        "description": "Reported market measures",
        "rows": 1,
        "documents": 1
      },
      {
        "dataset": "competition",
        "description": "Competitive set disclosures",
        "rows": 1,
        "documents": 1
      }
    ]
  }
}
;
