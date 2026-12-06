# Signalroom methodology

## Approach

Signalroom is a review-first workspace for discovering relevant Indian startup leaders, understanding why they are ranked, preparing a personal draft, and recording a safe self-test. The product avoids invented relationships: every profile exposes its public source and every score has visible components.

## Implemented now

- Node.js HTTP server with local JSON persistence.
- Local registration, verification-code flow, login, signed eight-hour sessions, and a one-click demo workspace.
- A structured data/founders.json index with 20 public-source records across consumer, fintech, SaaS, healthtech, climate, mobility, and developer-tool contexts.
- CV upload for PDF, DOCX, and TXT files up to 5 MB; extracted text is shown for user review before it becomes profile context. The app also has deterministic weighted matching, founder profile views, editable drafts, and a pipeline.
- A safe email-client test: the draft opens as a mailto link addressed only to the signed-in user. The user then records that self-test in the pipeline. No founder email is stored or used.

## Data sourcing

Records begin with public company and investor pages. Each record retains company, role, sectors, city, source URL, source label, access date, and confidence. The application intentionally does not infer, scrape, or store personal founder email addresses. Low-confidence records should be manually verified before any production use.

## Matching and personalisation

Signalroom scores five visible dimensions:

| Dimension | Weight |
| --- | ---: |
| Sector overlap | 35 |
| Functional experience | 25 |
| Company stage | 20 |
| Location | 10 |
| Interests/narrative | 10 |

The profile view exposes each score contribution. Drafts draw only from the user’s supplied background and the displayed public company context; they do not claim a personal connection.

## Email-finding method

In production, prefer company-published contact routes or public role inboxes. Preserve a source URL, collection date, verification state, and confidence for each route. Check syntax and domain MX records before any compliant third-party mailbox verification. Suppress hard bounces immediately. A planning assumption for verified business-email lookups is US$5–15 per 1,000 lookups, plus human source-review work.

## Tools and architecture

The build uses dependency-free Node.js, vanilla JavaScript, HTML, and CSS. server.js exposes JSON endpoints; data/founders.json holds sourced seed data; signalroom.db.json persists local workspace state; mail-outbox.json records local verification and self-test events. The production path is PostgreSQL, background jobs for source freshness, secure httpOnly sessions, rate limiting, and audited delivery events.

## Costs and limits

The local demo costs nothing to run. It is not production mail infrastructure: mailto hands the final send to the user’s own email client, while the app only records completion. The current index is a demonstration sample, not a verified nationwide directory. Public source links and confidence values require periodic review.

## Beyond the product

Next steps are source freshness monitoring, contact-route verification, warm-introduction discovery, response-aware follow-ups, per-user send caps, consent controls, and a manual correction workflow. The product goal is fewer, better introductions—not high-volume outbound email.
