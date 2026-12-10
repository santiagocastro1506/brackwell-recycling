# Brackwell Recycling

> **Portfolio piece.** Brackwell Recycling is a fictional company, invented as a
> design and front-end exercise. The figures, customers, prices, permits and
> contact details are made up and do not describe any real business.

A seven-page site for a commercial recycler with a public drop-off yard. Built
with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

Live: https://brackwell-recycling.vercel.app

## Pages

| Route | What it does |
|---|---|
| `/` | Home. States the claim (every load is weighed and traced) beside a scale-house printer that feeds out example tickets, then gives a short version of each other page. |
| `/accepted` | A lookup over 27 materials that answers yes, yes with conditions, or no, followed by the full list grouped by answer. |
| `/services` | Roll-off containers with a to-scale diagram, sizes and terms; scheduled collection, shredding and special loads; the five steps from dock to mill; common questions. |
| `/scale-report` | One month of tonnage by material and destination, how the figures are measured, and earlier months. Totals and rates are computed from the rows. |
| `/yard` | Opening hours, fees, rules and directions for the public yard. |
| `/about` | The company's history, basic facts and two customer cases. |
| `/pickup` | A request form with validation and specific error messages, connected to an automation that saves, qualifies and routes each request. Common questions. |

## Getting started

```bash
npm install
cp .env.example .env.local   # then set PICKUP_WEBHOOK_URL, or leave it empty
npm run dev                  # http://localhost:3000
```

Without `PICKUP_WEBHOOK_URL` the site runs normally and the form reports that
requests are not being accepted.

```bash
npm run build    # production build
npm start        # serve the build
```

## Structure

```
app/
├── layout.tsx        fonts, metadata, shared header and footer
├── page.tsx          home
├── accepted/ services/ scale-report/ yard/ about/ pickup/
├── api/pickup/       server route that forwards requests to n8n
├── not-found.tsx
├── sitemap.ts
└── globals.css       design tokens and the few custom classes
components/           sections, shared by the home page and the inner pages
data/site.ts          every piece of copy and every figure on the site
n8n/                  the workflow behind the pickup form
public/images/        photographs
```

All content lives in [`data/site.ts`](data/site.ts). Adding a material to the
lookup, a row to the scale report or a question to the list is a change to that
file only.

Sections such as the lookup or the scale report take a `page` prop. On the home
page they render with an `h2` and a link to the full page; on their own page
they carry the `h1`.

## Design decisions

- **Direction.** The look comes from the yard after dark rather than from
  "green" clichés: near-black green, container paint, and hazard yellow kept
  for the primary action, the stripe and a few data marks. Printed matter (the
  scale ticket and the scale report) sits on paper.
- **Type.** Big Shoulders for headings, a condensed face in the tradition of
  lettering painted on industrial equipment. IBM Plex Sans for reading, and
  IBM Plex Mono for weights, grades and hours, the way they appear on a scale
  ticket. All three are self-hosted through `next/font`.
- **Numbering.** Numbers appear only where order carries meaning: the steps a
  load goes through, the directions to the yard and the company timeline.
- **Motion.** Each moving part shows something the yard does. The printer in
  the hero feeds out a scale ticket, holds it, tears it off and prints the
  next, and stops while it is off screen. Roll-off containers arrive one after
  another, the scale report bars fill, and a line follows the reader down the
  numbered steps. Sections ease in once as they enter the viewport. With
  `prefers-reduced-motion` everything is shown still.
- **Accessibility.** Skip link, visible focus ring, the current page marked in
  the navigation, labelled form fields with errors tied to their inputs, real
  table markup for tabular data, and text contrast at WCAG AA.

## The pickup form and its automation

The form posts to `app/api/pickup/route.ts`, which validates the request again
on the server and passes it to an n8n workflow. The workflow saves the lead,
asks Gemini to rate its urgency and recommend a service and price, emails a
confirmation to the customer and a briefing with a draft reply to the team,
and reminds the team if nobody has answered after 24 hours. If the AI step
fails, fixed rules take over and the lead still goes through.

The stages, the lead record and the prompt are described in
[n8n/README.md](n8n/README.md).

## Client and server

Every page is pre-rendered to static HTML; the only server code is the pickup
route. Besides a few lines that mark
sections as visible and the current page in the navigation, three components
run in the browser: `Lookup` (search state), `PickupForm` (validation state)
and `ScaleTicket` (the ticket printer).

## Still to do for production

- The confirmation email says the company is fictional. A real deployment would drop that notice and send from the company's domain.
- The lookup list would come from the facility's real acceptance policy.

## Licensing and third-party content

| | |
|---|---|
| Photographs | Unsplash License. Per-file credits are in [CREDITS.md](CREDITS.md). |
| Big Shoulders, IBM Plex | SIL Open Font License 1.1 |
