import type { Metadata } from "next";
import Image from "next/image";
import CallToAction from "@/components/CallToAction";
import Customers from "@/components/Customers";
import { about } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Brackwell Recycling has collected and sorted commercial recycling from the same yard in North Portland since 1994.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-12 md:pt-20">
        <div className="wrap">
          <h1 className="display max-w-4xl text-5xl md:text-7xl">
            One family, one yard, thirty years of receipts
          </h1>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="grid content-start gap-5 text-lg leading-relaxed lg:col-span-6" data-reveal="">
              {about.story.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "" : "text-muted"}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 lg:col-start-8" data-reveal="">
              <Image
                src="/images/bales-mixed-paper.jpg"
                alt="Close view of compressed bales of mixed paper and cardboard, stacked edge to edge."
                width={2200}
                height={1650}
                priority
                sizes="(min-width: 1024px) 440px, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <dl className="mt-8 border-b border-line">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-6 border-t border-line py-3">
                    <dt className="text-muted">{fact.label}</dt>
                    <dd className="tabular-nums text-sm font-medium whitespace-nowrap">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-28 md:pt-40">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="display text-5xl md:text-6xl lg:col-span-4" data-reveal="">How we got here</h2>
          <ol className="route lg:col-span-7 lg:col-start-6">
            {about.timeline.map((item) => (
              <li key={item.year} data-reveal="" className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 border-t border-line py-5 first:border-t-0 first:pt-0">
                <span className="font-display text-4xl font-extrabold leading-none text-hivis">{item.year}</span>
                <p className="leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Customers />
      <CallToAction />
    </>
  );
}
