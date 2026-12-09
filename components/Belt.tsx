import { report } from "@/data/site";

const number = (value: number) => value.toLocaleString("en-US");

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {report.rows.map((row) => (
        <li key={row.material} className="flex items-baseline gap-4 py-5 pr-14">
          <span className="font-display text-3xl font-extrabold uppercase leading-none">{row.material}</span>
          <span className="font-mono text-sm text-hivis">{number(row.tons)} t</span>
          <span className="tag text-muted">&rarr; {row.destination}</span>
        </li>
      ))}
    </ul>
  );
}

/* Last month's material going past, the way it does on the sort line. The
   second run is a copy that makes the loop seamless; it is hidden from
   screen readers, and the full table is further down the page. */
export default function Belt() {
  return (
    <section aria-label={`Where ${report.month} material went`} className="belt mt-24 md:mt-32">
      <div className="belt-track">
        <Run />
        <Run hidden />
      </div>
    </section>
  );
}
