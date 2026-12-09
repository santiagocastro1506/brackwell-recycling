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
| `/pickup` | A request form with validation and specific error messages, and common questions. |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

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
├── not-found.tsx
├── sitemap.ts
└── globals.css       design tokens and the few custom classes
components/           sections, shared by the home page and the inner pages
data/site.ts          every piece of copy and every figure on the site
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

## Client and server

Every page is pre-rendered to static HTML. Besides a few lines that mark
sections as visible and the current page in the navigation, three components
run in the browser: `Lookup` (search state), `PickupForm` (validation state)
and `ScaleTicket` (the ticket printer).

## Still to do for production

- The pickup form has no backend: a valid submission is only confirmed on screen.
- The lookup list would come from the facility's real acceptance policy.

## Licensing and third-party content

| | |
|---|---|
| Photographs | Unsplash License. Per-file credits are in [CREDITS.md](CREDITS.md). |
| Big Shoulders, IBM Plex | SIL Open Font License 1.1 |
