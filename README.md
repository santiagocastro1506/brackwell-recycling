# Brackwell Recycling

> **Portfolio piece.** Brackwell Recycling is a fictional company, invented as a
> design and front-end exercise. The figures, customers, prices, permits and
> contact details are made up and do not describe any real business.

A one-page site for a commercial recycler with a public drop-off yard. Built
with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## What is on the page

| Section | What it does |
|---|---|
| Hero | States the company's claim: every load is weighed and traced. Beside the headline, the scale-house printer feeds out an example ticket for one load after another: gross, tare, net and where it ships. A bale tag sits on the photo below. |
| Belt | Last month's materials, tonnage and destinations moving past in a loop. It pauses on hover. |
| Can we take it? | A lookup over 27 materials. Type an item and it answers yes, yes with conditions, or no, with how to prepare it or where else it goes. |
| Services | Roll-off containers with a to-scale diagram of the four sizes, plus scheduled collection, shredding and special loads. |
| How a load moves | The five steps from a customer's dock to a mill. |
| Scale report | One month of tonnage by material and destination, including the share sent to landfill. The totals are computed from the rows. |
| Customers | Two short cases and a quote. |
| Drop-off yard | Opening hours, fees, address and site rules. |
| Questions | Six common questions in native `<details>` elements. |
| Request a pickup | A form with validation and specific error messages. |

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
├── layout.tsx      fonts and metadata
├── page.tsx        section order
├── globals.css     design tokens and the few custom classes
└── icon.svg
components/         one file per section
data/site.ts        every piece of copy and every figure on the page
public/images/      photographs
```

All content lives in [`data/site.ts`](data/site.ts). Adding a material to the
lookup, a row to the scale report or a question to the list is a change to that
file only.

## Design decisions

- **Direction.** The look comes from the yard after dark rather than from
  "green" clichés: near-black green, container paint, kraft cardboard, and
  hazard yellow kept for the primary action, the stripe and a few data marks.
- **Type.** Big Shoulders for headings, a condensed face in the tradition of
  lettering painted on industrial equipment. IBM Plex Sans for reading, and
  IBM Plex Mono for weights, grades and hours, the way they appear on a scale
  ticket. All three are self-hosted through `next/font`.
- **Numbering.** Only the "How a load moves" steps are numbered, because that
  is the one place where order carries meaning.
- **Motion.** Each moving part shows something the yard does. The printer in
  the hero feeds out a scale ticket, holds it, tears it off and prints the next,
  and stops while it is off screen. Roll-off
  containers arrive one after another, the scale report bars fill, and a line
  follows the reader down the five steps. Sections ease in once as they enter
  the viewport. With `prefers-reduced-motion` everything is shown still.
- **Accessibility.** Skip link, visible focus ring, labelled form fields with
  errors tied to their inputs, real table markup for tabular data, text
  contrast at WCAG AA, and `prefers-reduced-motion` respected.

## Client and server

The page is pre-rendered to static HTML. Three components run in the
browser besides a few lines that mark sections as visible: `Lookup` (search
state), `PickupForm` (validation state) and `ScaleTicket` (the ticket printer).

## Still to do for production

- The pickup form has no backend: a valid submission is only confirmed on screen.
- The lookup list would come from the facility's real acceptance policy.
- Set `metadataBase` in `app/layout.tsx` once the site has a domain.

## Licensing and third-party content

| | |
|---|---|
| Photographs | Unsplash License. Per-file credits are in [CREDITS.md](CREDITS.md). |
| Big Shoulders, IBM Plex | SIL Open Font License 1.1 |
