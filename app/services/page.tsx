import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import Process from "@/components/Process";
import Services from "@/components/Services";
import { rollOffs, rollOffTerms } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Roll-off containers from 10 to 40 yards, scheduled collection, confidential shredding and special loads for businesses in the Portland metro.",
};

export default function ServicesPage() {
  return (
    <>
      <Services page />

      <section className="pt-28 md:pt-40">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4" data-reveal="">
            <h2 className="display text-5xl md:text-6xl">Picking a roll-off</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Volume is only half of it. Heavy material fills the weight limit long before it fills
              the box, which is why concrete goes in the small ones.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:col-start-6" data-reveal="">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-left">
                <caption className="sr-only">Roll-off container sizes, capacity and included weight.</caption>
                <thead>
                  <tr className="tag border-b-2 border-ink text-muted">
                    <th scope="col" className="py-3 pr-4 font-medium">Size</th>
                    <th scope="col" className="py-3 pr-4 font-medium">Length × height</th>
                    <th scope="col" className="py-3 pr-4 font-medium">Holds</th>
                    <th scope="col" className="py-3 text-right font-medium">Weight included</th>
                  </tr>
                </thead>
                <tbody>
                  {rollOffs.map((box) => (
                    <tr key={box.yards} className="border-b border-line">
                      <th scope="row" className="py-4 pr-4 tabular-nums font-medium whitespace-nowrap">{box.yards} yd</th>
                      <td className="py-4 pr-4 tabular-nums text-sm text-muted whitespace-nowrap">
                        {box.length} × {box.height} ft
                      </td>
                      <td className="py-4 pr-4">{box.holds}</td>
                      <td className="py-4 text-right tabular-nums text-sm font-medium whitespace-nowrap">{box.included}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 text-xl font-semibold">What the price covers</h3>
            <ul className="mt-3 grid gap-2.5">
              {rollOffTerms.map((term) => (
                <li key={term} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden="true" />
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Process />
      <Faq />
      <CallToAction />
    </>
  );
}
