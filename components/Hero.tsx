import Image from "next/image";
import Link from "next/link";
import ScaleTicket from "@/components/ScaleTicket";
import { company } from "@/data/site";

/* The tag wired to a bale before it leaves the building. Every figure in the
   scale report further down is a sum of tags like this one. */
const baleTag = [
  { label: "Grade", value: "OCC 11" },
  { label: "Bale", value: "1014-117" },
  { label: "Net", value: "1,486 lb" },
  { label: "Ships to", value: "Longview, WA" },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section className="overflow-x-clip pt-10 md:pt-16">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7">
          <p className="tag fade-up text-muted">
            Commercial recycling · Portland metro · Since {company.founded}
          </p>

          <h1 className="display mt-5 text-[clamp(3.25rem,10vw,8rem)]">
            <span className="rise" style={delay(80)}>
              <span>Every load weighed.</span>
            </span>
            <span className="rise" style={delay(220)}>
              <span>Every ton traced.</span>
            </span>
          </h1>

          <div className="fade-up mt-8 max-w-xl" style={delay(420)}>
            <p className="text-lg leading-relaxed text-muted">
              We collect cardboard, paper, plastics, metal and glass from 640 businesses between
              Hillsboro and Gresham. Each load crosses our scale, and each month we publish where
              the material went, including the part we had to landfill.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pickup" className="btn btn-primary">
                Request a pickup
              </Link>
              <Link href="/accepted" className="btn btn-outline">
                Check what we accept
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <ScaleTicket />
        </div>
      </div>

      <div className="wrap mt-14 md:mt-20">
        <figure className="relative" data-reveal="">
          <Image
            src="/images/bales-on-pallets.jpg"
            alt="Three bales of flattened cardboard on pallets, lined up on a loading dock painted with yellow and black hazard stripes."
            width={2200}
            height={1375}
            priority
            sizes="(min-width: 1280px) 1136px, 100vw"
            className="aspect-[4/3] w-full object-cover object-bottom sm:aspect-[16/9] lg:aspect-[2/1]"
          />

          <figcaption className="bg-surface p-4 sm:absolute sm:bottom-0 sm:left-0 sm:w-auto sm:p-5 md:left-8 md:translate-y-1/3 md:shadow-[6px_6px_0_var(--color-hivis)]">
            <p className="tag border-b border-line pb-2 text-muted">Bale tag</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-4 md:gap-x-10">
              {baleTag.map((row) => (
                <div key={row.label}>
                  <dt className="tag text-muted">{row.label}</dt>
                  <dd className="mt-0.5 font-mono text-[0.9375rem] font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
