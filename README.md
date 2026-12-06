# Signalroom

Signalroom is a review-first workspace for exploring public-source Indian startup profiles, preparing thoughtful outreach, and testing the final email in the user’s own mail client.

## Run locally

Requires Node.js 18+.

~~~powershell
npm start
~~~

Open http://localhost:3000. Do not open index.html directly.

## Demo path

Click **Enter demo workspace** to use a preloaded, verified local account and source-attributed founder sample. Use a real account only if you want to test local registration and verification.

## Workflow

1. Upload a PDF, DOCX, or TXT CV (up to 5 MB), review the extracted text, then add or confirm interests, companies, and location.
2. Browse 20 public-source startup-leader records.
3. Open a profile to inspect public facts, source, confidence, and score breakdown.
4. Prepare and edit a personalised draft.
5. Open the draft in your own email client through a self-addressed mailto test.
6. Mark the self-test complete and inspect the pipeline.

No founder email is stored, inferred, or contacted.

## Local data

- data/founders.json: source-attributed sample records.
- signalroom.db.json: local users, profiles, drafts, and pipeline state.
- mail-outbox.json: local verification and self-test audit entries.

These are demo files; do not use them as production storage.

## Testing

~~~powershell
node --test
~~~

## Production direction

Use a real database, HTTPS, secure httpOnly session cookies, rate limits, CSRF controls, input validation, background jobs, and a compliant mail provider only after contact-route and consent safeguards are in place. Never commit secrets.
