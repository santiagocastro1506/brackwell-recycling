/**
 * All of the site’s content lives here. Components only present it.
 *
 * Brackwell Recycling is a fictional company: the figures, customers, permits
 * and contact details below are invented for a portfolio piece.
 */

export const company = {
  name: "Brackwell Recycling",
  phone: "(503) 555-0142",
  phoneHref: "tel:+15035550142",
  email: "dispatch@brackwell.example",
  address: ["2180 N Harbor Gate Road", "Portland, OR 97203"],
  founded: 1994,
};

export const nav = [
  { href: "/accepted", label: "What we accept" },
  { href: "/services", label: "Services" },
  { href: "/scale-report", label: "Scale report" },
  { href: "/yard", label: "Drop-off yard" },
  { href: "/about", label: "About" },
];

/* ------------------------------------------------------------------ */
/* "Can we take it?" lookup                                            */
/* ------------------------------------------------------------------ */

export type Verdict = "yes" | "special" | "no";

export type Material = {
  name: string;
  /** Other words people type for the same thing. */
  aliases: string[];
  verdict: Verdict;
  stream: string;
  note: string;
};

export const verdictLabel: Record<Verdict, string> = {
  yes: "Yes, we take it",
  special: "Yes, with conditions",
  no: "No, we can’t take it",
};

export const materials: Material[] = [
  {
    name: "Corrugated cardboard",
    aliases: ["cardboard", "boxes", "occ", "shipping boxes", "cartons"],
    verdict: "yes",
    stream: "Cardboard (OCC)",
    note: "Flatten boxes and keep them dry. Tape and labels can stay on; foam and plastic wrap come out.",
  },
  {
    name: "Waxed cardboard",
    aliases: ["produce boxes", "wax boxes", "waxed boxes"],
    verdict: "no",
    stream: "Landfill or compost",
    note: "The wax coating can’t be pulped. Ask your produce supplier about reusable crates instead.",
  },
  {
    name: "Pizza boxes",
    aliases: ["pizza box", "greasy cardboard"],
    verdict: "special",
    stream: "Cardboard (OCC)",
    note: "Clean lids go with cardboard. Tear off anything soaked in grease and put that part in compost or trash.",
  },
  {
    name: "Office paper",
    aliases: ["paper", "printer paper", "white paper", "envelopes", "mail"],
    verdict: "yes",
    stream: "Mixed paper",
    note: "Staples and window envelopes are fine. Keep it loose rather than bagged.",
  },
  {
    name: "Shredded paper",
    aliases: ["shred", "shredding", "confidential documents"],
    verdict: "special",
    stream: "Mixed paper",
    note: "Loose shred jams the sort line. Bring it in clear bags, or book our on-site shredding truck.",
  },
  {
    name: "Paper cups",
    aliases: ["coffee cups", "to-go cups", "paper cup"],
    verdict: "no",
    stream: "Trash",
    note: "The plastic lining keeps mills from accepting them. Lids and sleeves are a separate question: sleeves yes, lids no.",
  },
  {
    name: "Plastic bottles and jugs",
    aliases: ["bottles", "jugs", "pet", "hdpe", "milk jugs", "water bottles", "detergent bottles"],
    verdict: "yes",
    stream: "Plastics #1 and #2",
    note: "Empty them and put the caps back on. Labels can stay.",
  },
  {
    name: "Plastic film and shrink wrap",
    aliases: ["film", "stretch wrap", "shrink wrap", "pallet wrap", "plastic bags", "bags"],
    verdict: "special",
    stream: "Film (LDPE)",
    note: "Clean, dry pallet wrap is baled separately. Never put it in a mixed container, because it wraps around the sorting screens.",
  },
  {
    name: "Styrofoam",
    aliases: ["foam", "eps", "polystyrene", "packing peanuts", "foam coolers"],
    verdict: "special",
    stream: "Expanded polystyrene",
    note: "Clean white block foam only, at the drop-off yard. No food trays, peanuts or colored foam.",
  },
  {
    name: "Plastic clamshells",
    aliases: ["clamshell", "takeout containers", "berry containers", "deli containers"],
    verdict: "no",
    stream: "Trash",
    note: "There is no steady buyer for thermoformed plastic in this region. We would rather say so than bale it and landfill it later.",
  },
  {
    name: "Aluminum cans",
    aliases: ["cans", "soda cans", "beer cans", "ubc", "aluminium"],
    verdict: "yes",
    stream: "Aluminum (UBC)",
    note: "Empty is enough. You don’t need to crush or rinse them.",
  },
  {
    name: "Steel and tin cans",
    aliases: ["tin cans", "food cans", "steel cans", "soup cans"],
    verdict: "yes",
    stream: "Steel cans",
    note: "Empty them and drop the lid inside the can.",
  },
  {
    name: "Scrap metal",
    aliases: ["metal", "steel", "copper", "brass", "pipe", "rebar", "wire", "iron", "appliances"],
    verdict: "yes",
    stream: "Ferrous and non-ferrous",
    note: "Sorted by grade at the scale. Copper, brass and aluminum are paid by weight; bring photo ID.",
  },
  {
    name: "Glass bottles and jars",
    aliases: ["glass", "bottles", "jars", "wine bottles", "beer bottles"],
    verdict: "yes",
    stream: "Container glass",
    note: "Keep glass in its own bin. Broken glass in a paper load can downgrade the whole bale.",
  },
  {
    name: "Window glass and mirrors",
    aliases: ["window", "mirror", "plate glass", "windshield", "drinking glasses", "pyrex"],
    verdict: "no",
    stream: "Trash",
    note: "It melts at a different temperature from bottle glass and ruins a furnace batch.",
  },
  {
    name: "Wood pallets",
    aliases: ["pallets", "pallet", "skids", "crates"],
    verdict: "special",
    stream: "Clean wood",
    note: "Unpainted, untreated pallets only. Good ones are repaired and resold; broken ones are ground for mulch.",
  },
  {
    name: "Computers and monitors",
    aliases: ["electronics", "e-waste", "ewaste", "laptop", "monitor", "tv", "television", "printer"],
    verdict: "special",
    stream: "Electronics",
    note: "Drop-off yard only. Computers, monitors and TVs are free under Oregon E-Cycles; other devices carry a small fee.",
  },
  {
    name: "Household batteries",
    aliases: ["batteries", "battery", "aa", "lithium", "alkaline", "rechargeable"],
    verdict: "special",
    stream: "Batteries",
    note: "Tape the terminals on lithium and 9-volt batteries and hand them to the scale house. Never put them in a bin: they start fires in the baler.",
  },
  {
    name: "Car batteries",
    aliases: ["lead acid", "car battery", "auto battery"],
    verdict: "special",
    stream: "Lead-acid batteries",
    note: "Accepted at the drop-off yard, upright and uncracked.",
  },
  {
    name: "Fluorescent tubes and bulbs",
    aliases: ["light bulbs", "tubes", "cfl", "fluorescent", "bulbs", "lamps"],
    verdict: "special",
    stream: "Mercury lamps",
    note: "Boxed and unbroken, at the yard. There is a per-tube fee that covers mercury recovery.",
  },
  {
    name: "Paint",
    aliases: ["paint cans", "latex paint", "stain", "varnish"],
    verdict: "no",
    stream: "PaintCare drop sites",
    note: "We don’t hold a permit for liquids. Most paint retailers in Oregon take leftover paint back for free.",
  },
  {
    name: "Motor oil and chemicals",
    aliases: ["oil", "solvent", "pesticide", "antifreeze", "chemicals", "hazardous waste", "propane"],
    verdict: "no",
    stream: "Metro hazardous waste facility",
    note: "These go to a licensed hazardous waste facility. We can give you the nearest address.",
  },
  {
    name: "Mattresses",
    aliases: ["mattress", "box spring", "bed"],
    verdict: "special",
    stream: "Mattress dismantling",
    note: "Dry mattresses and box springs, at the yard, for a per-piece fee. The steel, foam and wood are separated by hand.",
  },
  {
    name: "Tires",
    aliases: ["tire", "tyres", "tyre"],
    verdict: "special",
    stream: "Tire processor",
    note: "Up to eight passenger tires per visit, off the rim, for a per-tire fee.",
  },
  {
    name: "Food waste",
    aliases: ["food", "compost", "organics", "food scraps", "coffee grounds"],
    verdict: "no",
    stream: "Commercial compost hauler",
    note: "We don’t run an organics line. We can recommend two haulers who do.",
  },
  {
    name: "Construction debris",
    aliases: ["drywall", "concrete", "lumber", "demolition", "c&d", "roofing", "shingles", "brick"],
    verdict: "special",
    stream: "Construction and demolition",
    note: "By roll-off container only. Keep concrete, clean wood and metal in separate loads for the lowest rate.",
  },
  {
    name: "Textiles",
    aliases: ["clothes", "clothing", "fabric", "shoes", "linens"],
    verdict: "no",
    stream: "Donation or textile recycler",
    note: "Not something we process. Clean items do more good at a donation center.",
  },
];

/** Shown as shortcuts under the search field. */
export const commonSearches = ["Pizza boxes", "Shrink wrap", "Batteries", "Styrofoam", "Paper cups", "Pallets"];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services = [
  {
    title: "Scheduled collection",
    text: "Weekly, twice-weekly or on-call pickup for cardboard, paper, containers and film. We size the bins to what you actually throw out, and resize them when that changes.",
    detail: "2 to 8 yd containers, carts and balers",
  },
  {
    title: "Confidential shredding",
    text: "A shred truck comes to your dock and destroys documents while you watch on the monitor. You get a certificate of destruction for each visit, and the paper goes to a tissue mill.",
    detail: "On-site, with certificate",
  },
  {
    title: "Electronics and special loads",
    text: "Office clear-outs, server rooms, lamps, batteries and anything else that can’t ride in a regular container. Data-bearing devices are logged by serial number and wiped or shredded.",
    detail: "Scheduled by quote",
  },
];

/** Side elevations drawn to scale in the roll-off diagram. Dimensions in feet. */
export const rollOffs = [
  { yards: 10, length: 12, height: 3.5, use: "Garage or small office clear-out", holds: "About 4 pickup loads", included: "2 tons" },
  { yards: 20, length: 22, height: 4.5, use: "Tenant improvement, roofing tear-off", holds: "About 8 pickup loads", included: "3 tons" },
  { yards: 30, length: 22, height: 6, use: "Whole-floor demolition, new build", holds: "About 12 pickup loads", included: "4 tons" },
  { yards: 40, length: 22, height: 8, use: "Bulky, light loads: cardboard, wood, foam", holds: "About 16 pickup loads", included: "5 tons" },
];

/* ------------------------------------------------------------------ */
/* How a load moves                                                    */
/* ------------------------------------------------------------------ */

export const steps = [
  {
    title: "Collected",
    text: "A driver empties your containers on the scheduled day and notes anything that shouldn’t be in them.",
  },
  {
    title: "Weighed in",
    text: "The truck crosses the scale full and again empty. The difference is recorded against your account.",
  },
  {
    title: "Sorted",
    text: "Screens, magnets and an optical sorter split the load by material. People pull out what the machines miss.",
  },
  {
    title: "Baled",
    text: "Each material is compressed into bales of roughly 1,400 lb, tagged with its grade, weight and date.",
  },
  {
    title: "Sold to mills",
    text: "Bales ship by the truckload to paper mills, plastics reprocessors, smelters and a bottle plant.",
  },
];

/* ------------------------------------------------------------------ */
/* Scale report                                                        */
/* ------------------------------------------------------------------ */

export const report = {
  month: "October 2026",
  rows: [
    { material: "Cardboard", grade: "OCC 11", tons: 1912, destination: "Containerboard mill, Longview, WA" },
    { material: "Scrap metal", grade: "HMS, shred", tons: 1236, destination: "Steel mill and smelters, Oregon" },
    { material: "Mixed paper", grade: "MP 54", tons: 604, destination: "Paperboard and tissue mills, WA and OR" },
    { material: "Glass", grade: "3-mix cullet", tons: 402, destination: "Bottle plant, Portland, OR" },
    { material: "Plastics #1 and #2", grade: "PET, HDPE", tons: 318, destination: "Reprocessors in Oregon and British Columbia" },
    { material: "Aluminum and steel cans", grade: "UBC, steel", tons: 141, destination: "Smelter, WA; steel mill, OR" },
  ],
  residue: { tons: 388, destination: "Landfill, Arlington, OR" },
};

/* ------------------------------------------------------------------ */
/* Customers                                                           */
/* ------------------------------------------------------------------ */

export const cases = [
  {
    who: "Grocery distributor, Clackamas",
    change: "Replaced one mixed compactor with a cardboard baler and a film cage at the dock.",
    results: [
      { value: "96 tons", label: "Cardboard baled a month" },
      { value: "31% lower", label: "Hauling cost, first year" },
    ],
  },
  {
    who: "Brewery and taproom, SE Portland",
    change: "Separated glass, shrink wrap and grain bags from the trash, with pickups timed to canning days.",
    results: [
      { value: "From 2 to 1", label: "Landfill pulls a week" },
      { value: "4.2 tons", label: "Film recovered last year" },
    ],
  },
];

export const quote = {
  text: "The first month’s report showed a quarter of our cardboard was going out wet. They moved the container under the canopy and the problem went away. Nobody had told us that in eleven years with the previous hauler.",
  name: "Dana Whitlock",
  role: "Facilities manager, building supply wholesaler",
};

/* ------------------------------------------------------------------ */
/* Drop-off yard                                                       */
/* ------------------------------------------------------------------ */

export const hours = [
  { days: "Monday to Friday", time: "7:00 am to 4:30 pm" },
  { days: "Saturday", time: "8:00 am to 1:00 pm" },
  { days: "Sunday and public holidays", time: "Closed" },
];

export const fees = [
  { item: "Cardboard, paper, cans, bottles, glass", fee: "Free" },
  { item: "Scrap metal", fee: "Free, or paid by weight" },
  { item: "Computers, monitors and TVs", fee: "Free" },
  { item: "Mattress or box spring", fee: "$25 each" },
  { item: "Passenger tire, off the rim", fee: "$6 each" },
  { item: "Fluorescent tube", fee: "$1 each" },
  { item: "Refrigerator or air conditioner", fee: "$30 each" },
];

export const yardRules = [
  "Cover or tie down your load. Uncovered loads are charged a $10 fee.",
  "The last load is accepted 30 minutes before closing.",
  "Wear closed shoes. Children and pets stay in the vehicle.",
  "Loads over 500 lb go over the truck scale; follow the signs to gate 2.",
];

/* ------------------------------------------------------------------ */
/* Questions                                                           */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    q: "Do you serve households?",
    a: "Not at the curb. Home collection in Portland is handled by the city’s franchised haulers. Residents are welcome at the drop-off yard during opening hours.",
  },
  {
    q: "Is there a minimum contract?",
    a: "Scheduled collection runs on a 12-month agreement with a 60-day exit. Roll-off containers and shredding visits are booked one job at a time.",
  },
  {
    q: "What happens if the wrong things end up in our container?",
    a: "The driver photographs it and we send you the picture the same day. The first two times are a conversation. After that, loads with more than 10% contamination are billed at the landfill rate, because that is where we have to send them.",
  },
  {
    q: "Will you pay us for our material?",
    a: "For baled cardboard, sorted film and metals above a monthly volume, yes: we share revenue against the published index price. For mixed loads the value usually offsets part of the hauling cost rather than producing a check.",
  },
  {
    q: "How do we get diversion numbers for a sustainability report?",
    a: "Every account gets a monthly statement with the weight of each material collected and the share that went to landfill as residue. The figures come from scale tickets, so an auditor can trace any of them.",
  },
  {
    q: "How quickly can service start?",
    a: "Containers are usually on site within five working days of a signed agreement. Roll-offs can often be delivered the next day.",
  },
];

/* ------------------------------------------------------------------ */
/* Pickup request form                                                 */
/* ------------------------------------------------------------------ */

export const formMaterials = ["Cardboard", "Paper", "Bottles and cans", "Plastic film", "Scrap metal", "Glass", "Electronics", "Construction debris"];

export const formServices = ["Scheduled collection", "Roll-off container", "Confidential shredding", "Not sure yet"];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  disclaimer:
    "Brackwell Recycling is a fictional company, created as a design and front-end exercise. The figures, customers, prices and contact details on this site are invented. Photographs are from Unsplash, used under the Unsplash License.",
  credit: {
    label: "Santiago Castro Mouriño",
    href: "https://github.com/santiagocastro1506",
  },
};

/* ------------------------------------------------------------------ */
/* Roll-off terms (services page)                                      */
/* ------------------------------------------------------------------ */

export const rollOffTerms = [
  "All containers are 8 ft wide and need 60 ft of straight approach for the truck.",
  "The price includes delivery, pickup, seven days on site and the weight shown. Extra weight is billed per ton from the scale ticket.",
  "Concrete, dirt and roofing go in a 10 or 20 yard only; a larger box would be over the legal road weight.",
  "On a street or sidewalk you need a city permit. We can file it for you with two working days’ notice.",
];

/* ------------------------------------------------------------------ */
/* Scale report: earlier months and method                             */
/* ------------------------------------------------------------------ */

export const pastReports = [
  { month: "September 2026", sold: 4471, residue: 391 },
  { month: "August 2026", sold: 4718, residue: 422 },
  { month: "July 2026", sold: 4402, residue: 393 },
];

export const method = [
  {
    title: "Weighed twice",
    text: "Every truck crosses the scale full and again empty. The difference is the net weight on the ticket, and the tickets for a month add up to the “tons in” figure.",
  },
  {
    title: "Counted when it sells",
    text: "Material counts as recycled when a mill or reprocessor has bought it and the bill of lading is signed. Bales waiting in the warehouse are not counted yet.",
  },
  {
    title: "Residue is what is left",
    text: "Residue is everything that went to landfill: contamination pulled off the line and material no buyer would take. We weigh those loads on the same scale.",
  },
];

/* ------------------------------------------------------------------ */
/* Drop-off yard: getting there                                        */
/* ------------------------------------------------------------------ */

export const directions = [
  "From I-5, take the Marine Drive exit and head west for two miles. Turn left at Harbor Gate Road; gate 1 is the second entrance on the right.",
  "Follow the yellow line to the scale house window and tell the attendant what you have. They will point you to the right bay.",
  "TriMet line 11 stops at Marine Drive and Harbor Gate, a five-minute walk from gate 1. Walk-ins are welcome with whatever you can carry.",
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  story: [
    "Walt Brackwell started in 1994 with one flatbed and a route of print shops along the river, hauling paper trim to a mill in Longview. His customers kept asking the same thing: where does it actually go? He started handing them a copy of the mill receipt with the invoice.",
    "Thirty years later the company is run by his daughter and son-in-law, the flatbed has become 21 trucks, and the mill receipt has become the monthly scale report. The idea is the same. If we say something was recycled, there is a weight and a buyer behind it.",
    "We are not the cheapest hauler in Portland and we don’t try to be. Customers stay because the bins are the right size, the driver shows up on the day we said, and the numbers on the report hold up when their own auditors check them.",
  ],
  facts: [
    { label: "Founded", value: "1994" },
    { label: "People on the payroll", value: "58" },
    { label: "Collection trucks", value: "21" },
    { label: "Business accounts", value: "640" },
    { label: "Yard and sort building", value: "4.2 acres" },
    { label: "Service area", value: "Hillsboro to Gresham" },
  ],
  timeline: [
    { year: "1994", text: "First route: paper trim from print shops in Northwest Portland." },
    { year: "2003", text: "Moved to Harbor Gate Road and installed the first two-ram baler." },
    { year: "2011", text: "Opened the drop-off yard to the public six days a week." },
    { year: "2019", text: "Added an optical sorter for plastics and a second truck scale." },
    { year: "2024", text: "Published the first monthly scale report, residue included." },
  ],
};
