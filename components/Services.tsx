import Link from "next/link";
import { rollOffs, services } from "@/data/site";

/* Side elevations of the four container sizes, drawn to one scale so the
   difference is visible at a glance. The figure is 5 ft 9 in tall. */
const FT = 9; // pixels per foot
const GROUND = 100;
const GAP = 26;

function RollOffDiagram() {
  let x = 34;
  const boxes = rollOffs.map((box) => {
    const placed = { ...box, x, w: box.length * FT, h: box.height * FT };
    x += placed.w + GAP;
    return placed;
  });
  const width = x - GAP + 8;

  return (
    <svg
      viewBox={`0 0 ${width} 130`}
      className="h-auto w-full min-w-[44rem] lg:min-w-0"
      role="img"
      aria-label="Side view of 10, 20, 30 and 40 cubic yard roll-off containers drawn to scale beside a person."
    >
      {/* person, for scale */}
      <g className="fill-muted">
        <circle cx="14" cy={GROUND - 47} r="4.500" />
        <path d={`M9 ${GROUND - 41}h10v21h-3v20h-4v-20H9z`} />
      </g>

      <line x1="0" x2={width} y1={GROUND} y2={GROUND} className="stroke-ink" strokeWidth="1.500" />

      {boxes.map((box, index) => (
        <g key={box.yards} className="box" style={{ "--d": `${200 + index * 160}ms` } as React.CSSProperties}>
          <path
            d={`M${box.x} ${GROUND - box.h}h${box.w}v${box.h - 4}h-${box.w - 10}l-10 -8z`}
            className="fill-plate"
          />
          {/* ribs */}
          {Array.from({ length: Math.floor(box.w / 22) }, (_, i) => (
            <line
              key={i}
              x1={box.x + 16 + i * 22}
              x2={box.x + 16 + i * 22}
              y1={GROUND - box.h + 3}
              y2={GROUND - 7}
              className="stroke-plate-soft"
              strokeWidth="2"
            />
          ))}
          <circle cx={box.x + box.w - 12} cy={GROUND - 3} r="3" className="fill-paper stroke-ink" strokeWidth="1" />
          <text x={box.x} y={GROUND + 18} className="fill-ink tabular-nums text-[11px] font-medium">
            {box.yards} YD
          </text>
          <text x={box.x + 44} y={GROUND + 18} className="fill-muted tabular-nums text-[9px]">
            {box.length}&prime; &times; {box.height}&prime;
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function Services({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  return (
    <section className={page ? "pt-12 md:pt-20" : "pt-28 md:pt-40"}>
      <div className="wrap">
        <H className="display max-w-3xl text-5xl md:text-6xl" data-reveal="">Four ways we take material off your hands</H>

        {/* Roll-offs get the wide slot because choosing a size is the one decision customers get wrong. */}
        <article className="mt-12 border-t-2 border-ink pt-8" data-reveal="">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <h3 className="text-2xl font-semibold">Roll-off containers</h3>
              <p className="mt-3 leading-relaxed text-muted">
                For construction, demolition and clear-outs. Order a size too small and you pay for
                a second haul; too large and you pay for air. Tell us the job and we will pick it
                with you.
              </p>
              <p className="tag mt-4 text-muted">Delivered next day in most of the metro</p>
            </div>

            <div className="min-w-0 lg:col-span-8">
              <div className="overflow-x-auto pb-2" tabIndex={0} role="group" aria-label="Container sizes, scrollable">
                <RollOffDiagram />
              </div>
              <p className="tag mt-1 text-muted lg:hidden">Swipe to compare all four sizes</p>
              <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                {rollOffs.map((box) => (
                  <li key={box.yards} className="flex gap-3">
                    <span className="w-12 shrink-0 tabular-nums font-medium">{box.yards} yd</span>
                    <span className="text-muted">{box.use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-line pt-8 md:grid-cols-3" data-reveal="">
          {services.map((service) => (
            <article key={service.title}>
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{service.text}</p>
              <p className="tag mt-4 text-muted">{service.detail}</p>
            </article>
          ))}
        </div>
        {!page && (
          <p className="mt-10">
            <Link href="/services" className="more">
              Container sizes, prices and terms <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
