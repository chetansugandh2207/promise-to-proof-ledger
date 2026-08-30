# IDEA_SCOPE.md

> This document is the control plane for the build. You wrote it; your coding agent reads it before every session. If a proposed change does not improve the active milestone's acceptance test or the rubric strategy, it goes in the parking lot.

## 0. scope status

| Field | Value |
|---|---|
| Event | GrowthX Build Week · Season 03 |
| Builder | you, solo, plus Codex |
| Build starts | Sat 29 Aug 2026, 11:00 AM IST |
| Submission deadline | Sat 5 Sep 2026, 11:00 AM IST |
| Demo | Sat 5 Sep 2026, 3:00 PM IST |
| Current milestone | M1 — one ugly complete flow |
| Live URL | https://my-build-week-project-rouge.vercel.app |
| Public repo | https://github.com/chetansugandh2207/promise-to-proof-ledger |
| Last updated | Sun 30 Aug 2026 IST |

### status language

- **Specified:** described here but not implemented.
- **Implemented:** code exists.
- **Working locally:** the golden path runs in the development environment.
- **Live:** the golden path runs at the Vercel URL, logged out, on a phone.
- **Verified:** acceptance tests have passed on the live URL.
- **Demo-ready:** reset, fallback, timing and the numbers screenshot have been rehearsed.

## 1. idea lock

| Decision | Locked answer |
|---|---|
| One-sentence product | Promise-to-Proof Ledger uses a managed group of agents to trace Reliance Industries' management promises across three annual reports and verify whether later evidence supports them. |
| The one person | An individual investor conducting an annual fundamental review of Reliance Industries. |
| The one moment | They need to decide whether earlier plans were delivered, delayed, changed, abandoned or remain unclear. |
| Current workaround | Open annual reports separately, search manually, keep notes and remember connections between years. |
| Core action (user does X → gets Y) | User starts the Reliance analysis → gets a source-linked Promise-to-Proof Ledger covering all three reports and all ten agreed categories. |
| The one outcome the product must deliver | The user can follow each extracted management promise through later updates and supporting or conflicting evidence without reopening all three reports. |
| Hard input or hard case | A project is renamed or described differently in a later year and no explicit sentence connects it to the original promise. |
| Primary track | AI Agent as a Service |
| Riskiest assumption | Independent verification improves the accuracy of cross-year links instead of repeating the extraction agent's mistake. |
| The 30-minute no-code test for it | Manually select five known promises, add incorrect links or figures, and test whether an independent model review rejects them using only the cited source pages. Pass: at least four of five errors are rejected and no unsupported replacement is invented. |
| First three users (names, where they are) | Sahil, Komal and Bhawna; colleagues reachable directly on Monday. |
| Tuesday channel (where those users already gather) | Builder's LinkedIn network. |
| Personal artifact a user would screenshot | A promise card showing the original claim, three-year evidence chain, status, citations, confidence and verifier decision. |
| Saturday numbers I expect to report | 1 complete RIL analysis published; 3 real users; 3 completed user runs; 20-item evaluation set; 100% of published findings have citations and verifier status; measured total runtime and model cost. |
| Library lineage (card or proven build, if any) | None. |

### why this idea

#### the pain I feel

One month ago, the builder reviewed a public company and lost time moving between the current and prior annual reports. A statement about an expansion plan in one year had to be found again in later reports to determine whether it progressed and whether the result made fundamental sense. The builder has 6.5 years of accounting experience and can judge reconciliations, evidence quality and financial-report structure. Sahil, Komal and Bhawna can test the workflow on Monday.

#### decisive proof

A stranger opens the live URL, starts a fresh Reliance analysis, and sees the manager create work, specialists extract evidence, a verifier accept or reject links, and a completed ledger appear. At the demo, the builder opens one FY 2023-24 promise and follows its cited evidence through FY 2025-26. The strongest proof is a completed real analysis on the public live site, backed by a trace for the run and a 20-item evaluation set.

## 2. user and job

### user

- Who (name, age, situation): The builder; an Associate with 6.5 years of private-equity fund-accounting experience who also performs personal public-company analysis. Age is not relevant to the job and is not collected.
- Context: Reviewing Reliance Industries after the latest annual report is released.
- Frequency: At least annually, with additional checks when later company disclosures appear.
- Existing behaviour: Open multiple PDFs, search each independently, take notes and manually connect narrative and numerical evidence.
- Existing cost, delay, risk or frustration: Repeated searching takes hours, disclosures use different wording, and important changes or missing updates can be overlooked.

### job to be done

> When a new annual report is available, the investor needs to connect management's earlier promises with later narrative and numerical evidence, so that they can understand fundamental progress without rereading three complete reports separately.

### definition of completion

The job is complete only when:

1. All sections of all three official annual reports appear in a coverage manifest as processed, failed or deliberately excluded with a reason.
2. Every published promise chain has the original claim, later evidence, status, confidence and exact report-page citations.
3. Independent verification has accepted the chain or exposed the disagreement; unresolved chains are labeled unclear rather than presented as facts.

Advice, a transcript, an extraction, search results or a chat response alone do not count unless they are themselves the final usable output.

## 3. product contract

### golden path

1. User opens the public URL and selects the only supported company, Reliance Industries.
2. User starts a three-year analysis using the fixed official FY 2023-24, FY 2024-25 and FY 2025-26 reports.
3. A manager creates section-level work across all ten categories and delegates extraction and evidence work.
4. Independent verification checks citations, figures and cross-year links; disagreements are resolved or labeled unclear.
5. The user receives a saved, filterable Promise-to-Proof Ledger and can open every source reference and run trace.

### inputs

| Input | Format/source | Hard characteristics | Validation |
|---|---|---|---|
| FY 2023-24 Integrated Annual Report | Official RIL PDF | Long, multi-segment, narrative plus financial tables | URL is on ril.com; PDF opens; page count and document hash recorded |
| FY 2024-25 Integrated Annual Report | Official RIL PDF | Long, layout and wording differ from prior year | URL is on ril.com; PDF opens; page count and document hash recorded |
| FY 2025-26 Integrated Annual Report | Official RIL PDF | Latest year; initiatives may be renamed or reorganised | URL is on ril.com; PDF opens; page count and document hash recorded |
| Category schema | Ten locked categories in this document | Findings can fit more than one category | Store one primary category and optional related-category references |

### locked coverage categories

1. Management promises and strategic priorities.
2. Consolidated financial performance.
3. Business-segment performance and operating metrics.
4. Capital expenditure, expansion projects and completion status.
5. Debt, liquidity, cash flow and capital allocation.
6. Risks, setbacks, delays and management responses.
7. Governance, controls, audit findings and related-party matters.
8. Legal, regulatory, tax and contingent liabilities.
9. Sustainability, energy transition and environmental targets.
10. Workforce, customers, market position and shareholder returns.

Every report section must appear in the coverage manifest and map to one primary category. A section may also reference other categories, but this does not count as processing it twice.

### outputs and state changes

| Output/state change | Consumer | Required format | Proof of completion |
|---|---|---|---|
| Coverage manifest | User and reviewer | Every report section with processed, failed or excluded status | Live run page and Convex rows |
| Promise record | Investor | Claim, year, segment, category, expected outcome and citation | Source page opens from the record |
| Evidence chain | Investor | Chronological updates and metrics linked to the promise | Each link has report, page, excerpt and verifier status |
| Final status | Investor | Delivered, progressing, delayed, changed, abandoned or unclear | Verifier decision and confidence shown |
| Run trace | Builder and reviewer | Manager plan, agent steps, handoffs, errors, time and cost | Read-only trace page for a specific run |
| Published ledger | Investor | Filterable web page covering all ten categories | Public URL with completion timestamp |

### what the product must remember

- within one session: selected company, active run, section progress, agent inputs, agent outputs and unresolved disagreements.
- across sessions (Convex tables): source-document metadata, coverage items, runs, steps, promise records, evidence links, verifier decisions, evaluation cases, user first-use events and measured cost/latency.
- what it must deliberately forget: hidden model reasoning, credentials, temporary PDF bytes after processing, unrelated personal information and any employer data.

### human review boundary

- What can be automated: report ingestion, section mapping, candidate extraction, cross-year retrieval, proposed links, citation checks and draft statuses.
- What requires confirmation: publishing the complete ledger and overriding an unresolved verifier disagreement.
- What must be escalated: missing source pages, conflicting figures, ambiguous project identity, incomplete report coverage and model/API failure.
- How uncertainty is exposed: confidence, verifier decision, cited excerpts, disagreement reason and an explicit unclear status.

## 4. what makes it different

### the obvious version

Upload annual reports and receive separate summaries or a chat answer for each year.

### the non-obvious choice

The product treats every forward-looking management statement as a record that must acquire later evidence. It builds a chronological promise ledger, requires source citations, separates extraction from independent verification and preserves disagreements instead of smoothing them into a confident summary.

### the moment they screenshot

The user screenshots a promise card: the original dated claim, later updates, supporting or conflicting metrics, current status and exact pages. The artifact is about the company rather than the user, so distribution will still rely mainly on direct invites and LinkedIn rather than a strong personal viral loop.

### ideas deliberately rejected

| Rejected mechanic | Reason |
|---|---|
| Generic annual-report summaries | Do not solve cross-year tracing. |
| Buy/sell recommendations or target prices | High trust and financial-harm risk; not needed for decisive proof. |
| Numerical company score | Compresses nuance and can appear authoritative without defensible weighting. |
| Autonomous quarterly monitoring | Adds scheduling and more document types before the core three-year job works. |
| Multiple companies | Weakens verification and full-report coverage within the week. |
| Spreadsheet export in M1 | The live ledger is the completed job; export does not move the heaviest rubric row. |

## 5. dependencies

### verified capability matrix

| Required capability | Product/API/model | Exact endpoint/access | Limits | Verified how |
|---|---|---|---|---|
| Official report availability | Reliance Industries investor website | FY 2023-24, FY 2024-25 and FY 2025-26 integrated annual-report pages and PDFs on ril.com | Reliance can change URLs; preserve source metadata, not copied claims of permanence | Verified on the official RIL annual-report archive on 30 Aug 2026 |
| Public hosting | Vercel | Builder account and project access required | Account, CLI login and deployment limits are not yet verified | Required by organizer brief; must be tested in M0 |
| Backend and database | Convex | Builder account and deployment required | Account, CLI login and plan limits are not yet verified | Required by organizer brief; must be tested in M0 |
| Source control | GitHub | Public repository required | Account and CLI authentication are not yet verified | Required by organizer brief; must be tested in M0 |
| PDF text extraction | Library to be selected after a hard-input test | Must return page-numbered text from each official RIL PDF | Table order, page mapping and long-document reliability are unverified | Must be tested on representative narrative and table pages in M0 |
| Agent model | No model locked | Exact official API, model name and access will be recorded after verification | Context, file, rate, price and availability limits are unverified | Check current official provider documentation and run one paid hard-input test in M0 |
| Read-only analytics | PostHog, Plausible, GA4 or Datafast; choose one | Public product analytics plus reviewer read-only access | Account and sharing method are unverified | Must be installed and sharing tested on Sunday |

### unsupported assumptions

- No model is assumed to accept all three reports in one request.
- No claim is made that processing every page guarantees every material promise was found.
- No uncited finding can be published.
- No scanned-PDF reading, OCR, browser automation, paid financial-data feed or non-Reliance document enters the critical path.
- No L4 or L5 claim is made without reproducible evidence.

### secrets and access

Required credentials will live only in Convex or Vercel environment variables and local ignored environment files. Secret values, model keys and access tokens must never appear in this document, Convex records, run traces or the public repo.

## 6. rubric strategy

Pick **one primary track**: Virality, Revenue or AI Agent as a Service. This build uses rubric version 2.2.0. Every row is scored independently; points per row = (L − 1) × weight. The same evidence does not raise two rows.

### primary track

| Decision | Answer |
|---|---|
| Primary track | AI Agent as a Service |
| Why this track fits the idea and my advantage | The completed job is a real, source-linked analysis produced by managed specialist agents, with verification and visible run evidence. The builder's accounting experience supports evidence design and quality review. |
| The one thing the track needs | A real three-year analysis must land on the public live product, not a canned or staged demo. |

### the track's rows

**AI Agent as a Service (164 base + overflow)**

| Row | Weight | Max base | Current level | Target level | Target points (L−1)×weight | Observable proof | Work required | Milestone |
|---|---:|---:|---|---|---:|---|---|---|
| Working product shipping real output | 20x | 80 | L1 — no product | L4 — real output on a real live surface with human publication approval | 60 | Complete public ledger, timestamp and fresh run | End-to-end ingestion, extraction, verification, persistence and publication | M1–M4 |
| Agent org structure | 5x | 20 | L1 — no agents | L4 — manager plans per report content, delegates and reviews | 15 | Saved plan and delegation tree for a run | Manager, extractor, evidence linker and independent verifier with dynamic section plan | M1–M4 |
| Observability | 7x | 28 | L1 — no logs | L3 — inspect a run and each agent step | 14 | Read-only run-detail page | Store structured steps, inputs, outputs, duration, failures and handoffs | M1–M4 |
| Evaluation and iteration | 5x | 20 | L1 — no evals | L3 — named 20-item eval set run manually | 10 | Evaluation table with expected answer, actual answer and pass/fail | Build known claims, figures, citations and planted-error cases | M0–M4 |
| Agent handoffs and memory | 2x | 8 | L1 — stateless | L3 — short-term context survives the task | 4 | Trace shows cited evidence passed between agents without re-entry | Typed handoff records stored per run | M1 |
| Cost and latency per task | 1x | 4 | L1 — unmeasured | L2 — 10–30 minutes or $2–$5, subject to M0 feasibility | 1 | Measured total and per-step time and cost | Capture usage; batch and resume section work | M0–M4 |
| Management UI | 1x | 4 | L1 — no interface | L3 — a non-technical user can operate with written instructions | 2 | One colleague completes a run without spoken help | One start action, progress, ledger, filters and run view | M1–M2 |
| **AI Agent as a Service total** | | **164** | **0** | | **106** | | | |

### bonus-eligible rows from the other tracks (0.5x, 50-point cap, same evidence)

| Source track | Row | Original weight | Bonus weight | Max bonus | Will I claim it? | Proof |
|---|---|---:|---:|---:|---|---|
| Virality | Signups | 25x | 12.5x | 50 | No | Revenue signup row is the only signup bonus target; do not count the same users twice. |
| Virality | Visitors | 10x | 5x | 20 | Only if L2 is reached | Read-only analytics showing 51–250 unique visitors. |
| Virality | Reactions + comments | 2x | 1x | 4 | No | LinkedIn engagement is recorded but not a build priority. |
| Revenue | Signups | 20x | 10x | 40 | Yes, target L2 | Three colleagues recorded in Convex with a completed first-use event. |
| Revenue | Live product quality | 8x | 4x | 16 | Yes, target L3 | A stranger completes the core flow and receives the promised ledger. |
| Revenue | Revenue generated | 4x | 2x | 8 | No | No confirmed buyer; no payment work enters the critical path. |
| AI Agent as a Service | Real output shipping | 20x | 10x | 40 | Primary row, not bonus | Public ledger and real run. |
| AI Agent as a Service | Observability | 7x | 3.5x | 14 | Primary row, not bonus | Run-detail page. |

### level anchors

- **Working product shipping real output:** L3 working output on a staged or test surface; L4 real output on a real surface with builder approval; L5 autonomous production-quality completion on a real surface.
- **Agent org structure:** L3 manager plus specialists with static routing; L4 manager plans and delegates for the specific request.
- **Observability:** L3 open a specific run and inspect every agent step; L4 adds a trace tree, token and cost per step, and filtering.
- **Evaluation and iteration:** L3 named evaluation set run manually; L4 automated pipeline blocks a bad release.
- **Agent handoffs and memory:** L3 short-term memory within one task.
- **Cost and latency:** the worse of time and cost sets the level; measure rather than estimate.
- **Management UI:** L3 a product manager could operate it with documentation.

### evidence caps and anti-spoof

L4 or L5 requires verifiable evidence or the row caps at L3. Output on a staged surface caps at L3. No evidence, no bonus. Virality visitors require read-only analytics access; this build will not claim visitor bonus without it.

### where the points are

The two rows receiving most effort are working product shipping real output (20x) and observability (7x). Complete cited output comes before visual polish, additional agents or exports.

### competence floor

Agent organization must have real separation of responsibility; the evaluation set must catch planted errors; handoffs must preserve citations; cost and latency must be measured; the UI must let a colleague start and inspect a run.

### rubric traps

- Multiple prompts labeled as agents without distinct work and handoffs.
- A precomputed ledger presented as a fresh autonomous run.
- A public dashboard with no real completed output.
- Verifiers that see and repeat the extractor's conclusion instead of independently checking evidence.
- Citations that point to a report but not the exact page.
- Counting the builder's own account as a signup.
- Claiming visitors without read-only analytics.

## 7. gtm plan

### where the users already are

| Channel (group, feed, thread, office floor) | Who is there | How I reach them (post, DM, invite) | When (day) |
|---|---|---|---|
| Direct colleague messages | Sahil, Komal and Bhawna | Individual message with a booked 20-minute test and live link | Mon 31 Aug |
| LinkedIn feed | Builder's finance and professional network | Launch post with one promise card and public link | Tue 1 Sep |
| LinkedIn direct messages | People who engage with the launch post and known finance contacts | Ask them to trace one promise and report where they lose trust | Tue–Thu |

### distribution posts, in my own words

- Monday, after the first three users: “I watched three colleagues test a tool that connects management promises across annual reports. The biggest point of confusion was the blocker described in tonight's test notes. I fixed that before sharing it publicly.”
- Tuesday, the launch post: “Last month I lost hours moving between annual reports to answer one question: did management do what it said it would do? I built Promise-to-Proof Ledger for Reliance Industries. It connects promises across FY 2023-24 to FY 2025-26, shows the supporting or conflicting evidence, and links every finding to its source page. The live product link is in this post.”
- Wednesday to Friday, one update each evening: “Today [number] people used it. One finding failed verification because [short reason]. The product now [specific user-visible improvement].”
- Saturday, the shipped post: “Shipped: one complete three-year Reliance Promise-to-Proof Ledger. This post reports only the user and finding counts reproduced from Convex and the live ledger, followed by the live product and public repo links.”

### targets, per band of my track's rows

| Row | Track | Floor I will hit (band) | Stretch (band) | How I will know (source) |
|---|---|---|---|---|
| Working product shipping real output | AI Agent as a Service | L3: working output on a staged/test surface | L4: real output on the public live surface with human approval | Published ledger URL, run timestamp and source citations |
| Observability | AI Agent as a Service | L3: inspect each step of a specific run | L4: trace tree plus time and cost per step and filters | Read-only run-detail URL |
| Agent org structure | AI Agent as a Service | L3: manager plus specialists, static routing | L4: request-specific section planning and delegation | Stored manager plan and delegation records |
| Evaluation and iteration | AI Agent as a Service | L3: named 20-item set run manually | L4 only if automation comes after real output | Evaluation results stored in Convex |
| Agent handoffs and memory | AI Agent as a Service | L3: context and citations survive within a run | L4 is not targeted | Handoff records in the run trace |
| Cost and latency | AI Agent as a Service | Honest measured level | L2: at most 30 minutes and at most $5 | Usage and timing fields on completed run |
| Management UI | AI Agent as a Service | L2: basic live UI | L3: colleague operates with written instructions | Monday observation notes and completed run |
| Signups | Revenue bonus | L2: 1–50 real first-use users | Remain within L2; three users is the committed target | Convex user and first-use table screenshot |
| Live product quality | Revenue bonus | L2: rough complete path | L3: does what it claims | Unassisted phone completion recording and notes |
| Visitors | Virality bonus | No claim under 51 | L2: 51–250, only if reached honestly | Read-only analytics access |

### analytics setup (do this on Sunday, not Saturday)

- Analytics tool installed on the live URL: choose the first organizer-approved tool whose current official documentation confirms free read-only sharing; record the choice in the decision log.
- Read-only access created and the link saved: must be tested from a private browser before Tuesday.
- Signup or first-use event writes to Convex: record user identity, run start, completed ledger view and timestamp; exclude builder tests from reported users.
- Payment link, if any: none in this scope.

### the numbers I will report on Saturday

- Real output: number of complete public analyses and completed real runs; prove with live URLs and timestamps.
- Agent structure: level reached; prove with one stored manager plan and delegation tree.
- Observability: number of traceable runs; prove by opening a run and each step.
- Evaluation: cases, passes and failures by version; prove with the stored 20-item set.
- Handoffs: percent of published findings with complete citation-bearing handoffs; prove from run records.
- Cost and latency: total and per-step values for the demo run; prove from captured usage.
- Management UI: number of users completing without spoken help; prove with session notes and completion events.
- Bonus signups: Convex count excluding the builder.
- Bonus visitors: read-only analytics count, only if 51 or more.

## 8. the milestone ladder

Every milestone has a purpose, what is required, an acceptance test, and an “if I am behind, cut to this” fallback. Dates are fixed by the event. Because M0 was missed on Saturday, its recovery acceptance test must pass before M1 product work continues on Sunday.

### M0 — feasibility and setup (Sat 29 Aug, before 2:00 PM; recovery on Sun 30 Aug before product work)

**Purpose:** kill the unknown critical dependency and the riskiest assumption early.

Required:
- Complete GitHub, Vercel and Convex login/setup; confirm Codex is available.
- Run the 30-minute planted-error verification test and write the result in section 15.
- Send representative narrative and table pages from each official report through the proposed PDF and model path.
- Record exact official model/API documentation, access, limits, measured response shape, latency and cost.
- Create the repository, push it to GitHub and deploy an empty app to Vercel.

Acceptance test:

> The empty app is live at a public URL, the public repo exists, three representative report inputs return page-linked text, and the planted-error test has a written pass/fail result.

Stop condition:

> If page-linked extraction or verification fails, keep all three reports but switch to the official RIL web-report pages as the primary text source. If the empty app is not live after 90 minutes of recovery work, stop model work and fix deployment first.

### M1 — one ugly complete flow (Sun 30 Aug)

**Purpose:** the smallest end-to-end version of the core action, working without explanation.

Required:
- all three official reports registered as sources;
- a coverage manifest covering every report section;
- manager plan across all ten categories;
- extractor, evidence-linker and independent verifier handoffs;
- at least one complete promise chain from source to published ledger;
- run steps and failures saved in Convex;
- live deployment from the public GitHub repo;
- analytics and first-use event installed.

Explicitly excluded: polished design, multiple companies, quarterly reports, recommendations, spreadsheet export, automatic monitoring and every edge case.

Acceptance test:

> Someone who has never seen the product starts a run at the live URL on a phone, opens a completed promise chain, follows every citation and inspects the verification result without spoken help.

If I am behind, cut to:

> Keep all reports and the full coverage manifest, but publish only high-confidence promise chains. Mark unprocessed, failed and unclear sections honestly; use one screen with Start analysis, progress, ledger and trace tabs.

### M2 — first users (Mon 31 Aug, evening)

**Purpose:** three people who perform financial analysis use it while the builder watches.

Required:
- book 20-minute sessions with Sahil, Komal and Bhawna;
- each starts or inspects a real run and opens at least one citation;
- first-use events recorded in Convex;
- record where each user stops or loses trust;
- name the single biggest blocker.

Acceptance test:

> Three non-builder first-use rows exist in Convex, with one sentence per user describing where they stopped or lost trust.

If I am behind, cut to:

> One live screen-share session with one named user; send direct links to the other two and collect written responses that evening.

### M3 — distribute (Tue 1 Sep, evening)

**Purpose:** share the product where finance users already spend time and track response.

Required:
- read-only analytics tested;
- LinkedIn launch post published in the builder's own words;
- direct invitations sent to relevant finance contacts;
- visitor, first-use and completed-run counts checked and screenshotted;
- all traffic sources recorded when a direct-share source matters.

Acceptance test:

> The LinkedIn post is live, direct invitations are sent, and that day's visitor, first-use and run counts are recorded with screenshots.

If I am behind, cut to:

> Send twenty direct LinkedIn messages with the live URL and do not spend time polishing a public post.

### M4 — build, user calls, build again (Wed 2 → Fri 4 Sep, evenings)

**Purpose:** fix the trust or completion blocker users actually experience.

Required each evening:
- one user conversation;
- one blocker fixed and deployed;
- one fresh or resumed real run completed;
- add observed failures to the 20-item evaluation set;
- run the evaluation set manually and compare the result;
- post one update with one number;
- rescore every primary-track row;
- append one CHANGELOG line describing a new user ability.

Acceptance test:

> Three deploys exist across three evenings, the evaluation record shows whether accuracy changed, and each CHANGELOG line states what a user can now do that they could not before.

If I am behind, cut to:

> Fix only the blocker preventing a cited, verified ledger from completing. Do not add exports, companies, reports, charts or new agent roles.

### M5 — verify and submit (Fri 4 Sep night → Sat 5 Sep, 11:00 AM)

**Purpose:** no new features; reproduce the product and evidence safely.

Required:
- run the core action logged out and on a phone;
- confirm data survives closing and reopening;
- confirm public repo opens in a private window;
- confirm every published finding has a page citation and verifier status;
- save screenshots of the public ledger, Convex users, analytics, evaluation result and measured cost/latency;
- verify read-only analytics access;
- self-score every primary row and claimed bonus row;
- write one honest submission paragraph and submit before 11:00 AM IST.

Acceptance test:

> Complete two consecutive 120-second demo rehearsals on the live URL, including one on another person's device, and reproduce every claimed number from its source.

If I am behind, cut to:

> Submit the verified live flow and honest current numbers. Drop design fixes, new findings and all unverified claims.

### M6 — demo (Sat 5 Sep, 3:00 PM)

Show what shipped and reproduce the numbers live. Do not give investment advice or pitch future monitoring.

## 9. demo contract (Saturday 3:00 PM)

### one-sentence setup

“Last month I lost hours checking whether management's earlier plans appeared again in later annual reports, so I built a verified three-year promise ledger for Reliance Industries.”

### the proof

| Time | What happens | What the reviewer sees | Rubric row it supports |
|---:|---|---|---|
| 0–15s | State the manual cross-year problem | Three official reports and the completed-job definition | Context only |
| 15–60s | Start or open a fresh run and follow one promise | Manager plan, agent handoff, original claim, later evidence, status and exact pages | Real output and agent org structure |
| 60–90s | Open the run trace and evaluation result | Step-by-step actions, verifier disagreement, 20-item results, time and cost | Observability, evaluation, handoffs, cost/latency |
| 90–120s | Reproduce user and output numbers | Convex first-use count, published ledger and analytics if claimed | Management UI and bonus rows |

### live input

A section selected from the official FY 2023-24 report containing a forward-looking project or expansion claim that has evidence in later reports.

### fallback input

A saved but non-canned completed run whose source documents, timestamps, agent steps and citations can all be inspected live.

### the number I lead with

The number of verified promise chains published with exact source-page citations, stated only after the final run exists.

### claims I can prove

- The product processed the coverage manifest shown live.
- Every published finding shown has exact citations and a verifier status.
- The displayed users, evaluation results, runtime and cost come from their recorded sources.

### claims I must not make

- That the system found every material fact merely because every section was processed.
- That a verified link is investment advice or proof that the company is a good or bad investment.
- That multiple agents guarantee correctness.
- That the run was autonomous if the builder approved publication or corrected its content.

## 10. test plan

### golden cases

| Case | Why representative | Expected final output | Status |
|---|---|---|---|
| New Energy expansion commitment | Multi-year capital project with narrative and quantitative evidence | One chain with original promise, later milestones, metrics, current status and citations | Specified |
| Segment operating target or rollout | Tests changed wording and segment metrics across years | Correctly linked chain or explicit unclear status with cited alternatives | Specified |
| Capital allocation commitment | Connects narrative intent to financial-statement evidence | Chain with amount, period, supporting figures and verifier decision | Specified |

### failure cases

| Failure | Expected behaviour | User recovery | Tested? |
|---|---|---|---|
| Ambiguous renamed initiative | Do not force a link; show competing candidates and unclear status | User opens cited excerpts and may approve one link | No |
| Unsupported or uncited claim | Block publication and identify missing citation | Rerun evidence retrieval or leave finding unpublished | No |
| PDF extraction loses page order or table structure | Mark section failed and use the verified fallback source path | Retry from official online report or inspect the page manually | No |
| Model/API timeout or failure | Save completed steps and mark run resumable | Resume from failed section without reprocessing completed work | No |
| Conflicting figures between agents | Preserve both values and source pages; verifier marks disagreement | User reviews source pages; unresolved result remains unclear | No |
| Empty result for a section | Record processed-with-no-candidate rather than silently skipping it | User can inspect source text and request one rerun | No |

## 11. risk register

| Risk | Probability | Damage | Earliest test | Mitigation | Fallback |
|---|---|---|---|---|---|
| Full reports exceed model or processing limits | High | No complete run | M0 hard-input test | Section-level jobs, bounded excerpts, saved progress | Official online-report pages and resumable manual section queue |
| Agents repeat the same incorrect link | High | False confidence | 30-minute planted-error test | Independent evidence-only verification and unclear status | Publish only manually approved high-confidence chains |
| PDF page citations drift | Medium | Evidence cannot be reproduced | M0 extraction test | Preserve document hash and page-level chunks | Use official web section URL plus PDF page reference |
| Processing exceeds $5 or 30 minutes | High | Low cost/latency score and demo failure | M0 measured run | Cache source chunks, process sections once, resume failures | Demo one fresh category and inspect the complete saved real run |
| First-time deployment blocks progress | High | Not live means zero | M0 empty deployment | Deploy before agent work and keep the UI minimal | Stop feature work until public URL works |
| Colleagues are polite rather than genuine users | Medium | Weak feedback and usage evidence | Monday sessions | Ask each to complete a defined task without help | Recruit LinkedIn finance contacts through direct messages |
| “Entire report” is mistaken for perfect completeness | High | Misleading product claim | M1 coverage review | Show section-level coverage and uncertainty | State processed coverage, never guaranteed material completeness |

### pre-mortem

It is Saturday 11:00 AM and the product is not submitted, or is submitted with no users, because:

1. Full-report processing never completed. The build now uses resumable section jobs, a visible coverage manifest and a web-report fallback.
2. The agents produced confident but unsupported connections. Publication now requires exact citations and verifier acceptance; unresolved links remain unclear.
3. Deployment and polish consumed the user-testing window. M0 deploys the empty app first, M1 excludes polish and exports, and Monday sessions are named tasks.

## 12. non-goals

Explicitly outside this week's build:

1. Buy, sell, hold or target-price recommendations.
2. Companies other than Reliance Industries.
3. Quarterly reports, live news, scheduled monitoring or real-time alerts.
4. Spreadsheet export until the public ledger is verified.
5. Scanned-PDF OCR, paid market-data feeds or accounting-platform integrations.
6. Claims of perfect extraction, perfect verification or complete material coverage.

Any change to these requires a written scope decision in section 15.

## 13. parking lot

| Idea | Potential value | Why not now | Revisit after |
|---|---|---|---|
| Quarterly-report monitoring | Keeps promise statuses current | Adds scheduling and new source formats | M6 |
| More public companies | Broadens audience | Multiplies extraction and evaluation work | RIL ledger is verified by three users |
| Downloadable Excel analyst pack | Fits finance workflows | Does not improve the root real-output proof | Live ledger passes M2 |
| Investment score and recommendation | Faster conclusion | High trust risk and weakly defensible weighting | Never without a separate approved scope |
| News and exchange-filing ingestion | Earlier updates | More sources and entity-linking failure modes | Post-event |
| Automated L4 evaluation pipeline | Stronger release protection | Manual named set is the competent weekly target | Core output reaches L4 |
| Autonomous publication | Could target real-output L5 | Unsafe before false-link rate is measured | Verifier accuracy is proven |

## 14. current state

### active milestone

M1 — one ugly complete flow.

### implemented

- The M0 Next.js foundation screen exists with the product name, reports in scope and honest build status.
- The project uses Next.js 16.3.3 and has no known package vulnerabilities from `npm audit`.

### working locally

- TypeScript checking passes.
- The production build completes successfully.

### live

- The foundation screen is live at https://my-build-week-project-rouge.vercel.app.
- The source is in the public repository at https://github.com/chetansugandh2207/promise-to-proof-ledger.

### verified

- The official RIL site lists FY 2023-24, FY 2024-25 and FY 2025-26 annual reports.
- The idea lock, ten analysis categories and AI Agent as a Service track were approved in conversation.
- A five-case planted-error dry run rejected all five incorrect claims using later official RIL disclosures. This is not the formal independent-model pass because the same assistant selected and reviewed the cases.
- The formal independent-model planted-error test passed 5/5: a fresh ChatGPT session rejected every incorrect claim, cited the correct official RIL evidence and invented no replacement claim. Required threshold was 4/5.
- The production URL was fetched logged out and returned the Promise Tracker title, core statement and FY 2025-26 report label.
- The builder confirmed the live foundation screen displays correctly on a phone.
- The GitHub repository was checked as public with `main` as its default branch.
- M0 acceptance passed: the app is publicly live, the public repo exists and the riskiest-assumption result is written down.

### current blocker

Vercel's direct GitHub connection failed, so deployments are manual for now. Convex access, model/API choice and full PDF page extraction remain untested.

### next single action

Choose and verify the model/API that will process one representative hard annual-report input for M1.

## 15. decision log

| Time | Decision | Evidence/reason | Scope impact |
|---|---|---|---|
| Sun 30 Aug 2026 | Select Promise Tracker over a generic change map or analyst pack | Directly matches the builder's recent cross-year report pain and has a clear live proof | Product output is a promise-to-proof ledger |
| Sun 30 Aug 2026 | Analyze complete FY 2023-24, FY 2024-25 and FY 2025-26 RIL reports | Builder stated there is no room to compromise on whole-report input | Coverage manifest is mandatory; breadth is retained while uncertain findings may remain unpublished |
| Sun 30 Aug 2026 | Lock ten report-wide categories | Builder provisionally approved the category set | All report sections must map to a primary category |
| Sun 30 Aug 2026 | Choose AI Agent as a Service | Builder confirmed; real output and observability fit the product better than virality or unproven revenue | Optimize real output and observability first |
| Sun 30 Aug 2026 | Target L4 real output, not L5 | Human approval remains necessary until verification accuracy is measured | Autonomous publication is parked |
| Sun 30 Aug 2026 | Record M0 as late rather than pretending it passed | Current date is after the Saturday M0 window | Deployment and feasibility recovery precede product work |
| Sun 30 Aug 2026 | Record five-case planted-error check as a dry run, not a formal pass | All five errors were rejected, but case selection and review were not independent | Preserve the independent-model test as the next M0 gate |
| Sun 30 Aug 2026 | Mark the independent planted-error test passed 5/5 | A fresh ChatGPT session rejected all five incorrect claims with correct official evidence and no invented correction | Riskiest assumption has preliminary support; deployment and hard-input capability tests remain in M0 |

### M0 planted-error test pack

Give only the **Claim to verify** and **Official evidence** columns to a fresh model session. Do not give it the expected decision. Require a decision, short reason and exact supporting evidence for each case.

| Case | Claim to verify | Official evidence | Expected decision hidden from verifier |
|---|---|---|---|
| CBG rollout | Reliance had 55 operating compressed-biogas plants by the end of FY 2025-26. | [FY 2024-25 Oil and Gas](https://www.ril.com/ar2024-25/oil-and-gas.html); [FY 2025-26 Oil and Gas](https://www.ril.com/ar2025-26/oil-and-gas.html) | Reject: FY 2025-26 reports 35 operating plants and moves 55 operating plants to the end of FY 2026-27. |
| Battery factory | The 30 GWh battery giga-factory promised for progressive commissioning in 2025/26 was fully commissioned during FY 2025-26. | [FY 2024-25 clean-energy transition](https://www.ril.com/ar2024-25/making-significant-strides-towards-a-net-carbon-zero-future.html); [FY 2025-26 clean-energy transition](https://www.ril.com/ar2025-26/making-significant-strides-towards-a-net-carbon-zero-future.html) | Reject: FY 2025-26 says commissioning remains phased from 2026 and describes an updated initial 40 GWh capacity. |
| Solar modules | Reliance had not produced operational solar modules by the end of FY 2025-26. | [FY 2024-25 clean-energy transition](https://www.ril.com/ar2024-25/making-significant-strides-towards-a-net-carbon-zero-future.html); [FY 2025-26 clean-energy transition](https://www.ril.com/ar2025-26/making-significant-strides-towards-a-net-carbon-zero-future.html) | Reject: FY 2025-26 reports production of the first 200 MWp of HJT modules and a ramp toward 10 GWp. |
| Retail footprint | Reliance Retail's store count fell from 19,340 in FY 2024-25 to about 18,000 in FY 2025-26. | [FY 2024-25 Retail](https://www.ril.com/ar2024-25/retail.html); [FY 2025-26 Manufactured Capital](https://www.ril.com/ar2025-26/manufactured-capital.html) | Reject: the reported store count increased to 20,160, although reported retail area changed separately. |
| Jio premises | Jio achieved its stated goal of reaching 100 million premises by FY 2025-26. | [FY 2023-24 Digital Services](https://www.ril.com/ar2023-24/digital-services.html); [FY 2025-26 Manufactured Capital](https://www.ril.com/ar2025-26/manufactured-capital.html) | Reject: FY 2025-26 reports 27 million-plus connected premises, not 100 million. |
