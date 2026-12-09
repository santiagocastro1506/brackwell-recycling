import type { Metadata } from "next";
import Link from "next/link";
import Yard from "@/components/Yard";
import { directions } from "@/data/site";

export const metadata: Metadata = {
  title: "Drop-off yard",
  description:
    "Opening hours, fees, rules and directions for the public recycling drop-off yard at 2180 N Harbor Gate Road, Portland.",
};

export default function YardPage() {
  return (
    <>
      <Yard page />

      <section className="pt-28 md:pt-40">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal="">
            <h2 className="display text-5xl md:text-6xl">Getting here</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Not sure whether we take what you are bringing?
            </p>
            <p className="mt-4">
              <Link href="/accepted" className="more">
                Check before you load <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </div>

          <ol className="route lg:col-span-7 lg:col-start-6">
            {directions.map((step, index) => (
              <li key={step} data-reveal="" className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-line py-6 first:border-t-0 first:pt-0">
                <span className="font-display text-5xl font-extrabold leading-none text-hivis">{index + 1}</span>
                <p className="leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
