# Pickup request intake (n8n)

The workflow behind the form on `/pickup`. It runs on a self-hosted n8n
instance and is called by the site's own API route, so the webhook address
never reaches the browser.

## What happens to a request

1. **Intake.** The webhook checks the required fields and a hidden spam-trap
   field. Anything invalid gets a 400.
2. **Save and limit.** The lead is written to an n8n data table before anything
   else, so it survives a failure further down. It is then counted against two
   limits: 3 requests per email address and 30 in total per 24 hours.
3. **Answer the website.** The form gets its answer here, with a reference
   such as `BR-261209-HA3Y`. The customer waits about a second, not for the AI.
4. **Qualify with AI.** Gemini reads the request against the price list and
   returns urgency, a recommended service and container, an indicative price, a
   two-sentence briefing and a draft reply. The prompt is in
   [qualify-prompt.txt](qualify-prompt.txt). The model is called over HTTP
   with a 20 second timeout and two tries, because a slow model once held a
   lead for five minutes. If Gemini fails or runs out of time, fixed rules
   fill the same fields and the lead is marked as qualified by rules.
5. **Notify.** The customer receives a confirmation with what they sent. The
   team receives the briefing, the draft reply as a one-click `mailto:` link,
   and a "Mark as contacted" link. Both emails use the website's colours and
   typefaces; mail apps that block web fonts, Gmail among them, show the
   fallback faces instead.
6. **Mark as contacted.** That link carries a per-lead token. It sets the lead
   to `contacted` and shows a small confirmation page.
7. **24-hour reminder.** Every hour, leads that are still `new` after a day are
   sent to the team in one email, once.

Failures in any step go to a separate error workflow that emails the
maintainer.

## Lead record

| Column | Meaning |
|---|---|
| `lead_id`, `token` | Reference shown to the customer; secret for the contacted link |
| `status` | `received` on arrival, `new` once qualified, `contacted` when the team has replied |
| `reminded` | Whether the 24-hour reminder has gone out |
| `business`, `contact`, `email`, `phone`, `address`, `materials`, `service`, `notes` | What the customer sent |
| `urgency`, `recommendation`, `price_estimate`, `summary` | The qualification |
| `qualified_by` | `ai` or `rules` |

## Running your own copy

1. In n8n, create a data table named `brackwell_leads` with the columns above
   (`reminded` is a boolean; the rest are strings).
2. Import the workflow, point its data table nodes at your table, and attach an
   SMTP credential and a Google Gemini credential.
3. Change the sender and team addresses in the three email nodes, and the
   `BASE_URL` constant in the two Code nodes to your n8n address.
4. Publish the workflow and set `PICKUP_WEBHOOK_URL` in the site's environment
   to the production URL of the "Pickup request" webhook.

## Notes for production

- The emails state that the company is fictional, because this is a demo that
  anyone can submit.
- "Mark as contacted" is a GET link so it works from any mail client. A mail
  scanner that follows links could trigger it; a real deployment would use a
  confirmation button on that page or a CRM status instead.
- A data table keeps the demo self-contained. The same two nodes could write
  to a CRM or a spreadsheet.
