import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import ScaleReport from "@/components/ScaleReport";
import { method, pastReports } from "@/data/site";

export const metadata: Metadata = {
  title: "Scale report",
  description:
    "Tons received, sold and landfilled by Brackwell Recycling each month, by material and destination, and how the figures are measured.",
};

const number = (value: number) => value.toLocaleString("en-US");

export default function ScaleReportPage() {
  return (
    <>
      <ScaleReport page />

      <section className="pt-28 md:pt-40">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="display text-5xl md:text-6xl lg:col-span-4" data-reveal="">How we measure</h2>
          <div className="grid gap-8 lg:col-span-7 lg:col-start-6" data-reveal="">
            {method.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-28 md:pt-40">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4" data-reveal="">
            <h2 className="display text-5xl md:text-6xl">Earlier months</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Residue moves with the season. It climbs in summer, when more food-soiled packaging
              comes in from events and patios.
            </p>
          </div>

          <div className="min-w-0 overflow-x-auto lg:col-span-7 lg:col-start-6" data-reveal="">
            <table className="w-full min-w-[30rem] border-collapse text-left">
              <caption className="sr-only">Tons received, sold and landfilled in earlier months.</caption>
              <thead>
                <tr className="tag border-b-2 border-ink text-muted">
                  <th scope="col" className="py-3 pr-4 font-medium">Month</th>
                  <th scope="col" className="py-3 pr-4 text-right font-medium">Tons in</th>
                  <th scope="col" className="py-3 pr-4 text-right font-medium">Sold</th>
                  <th scope="col" className="py-3 pr-4 text-right font-medium">Landfilled</th>
                  <th scope="col" className="py-3 text-right font-medium">Residue rate</th>
                </tr>
              </thead>
              <tbody className="font-mono text-sm tabular-nums">
                {pastReports.map((row) => {
                  const received = row.sold + row.residue;
                  return (
                    <tr key={row.month} className="border-b border-line">
                      <th scope="row" className="py-4 pr-4 font-sans text-base font-semibold">{row.month}</th>
                      <td className="py-4 pr-4 text-right">{number(received)}</td>
                      <td className="py-4 pr-4 text-right">{number(row.sold)}</td>
                      <td className="py-4 pr-4 text-right">{number(row.residue)}</td>
                      <td className="py-4 text-right font-medium">{((row.residue / received) * 100).toFixed(1)}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CallToAction title="Want the same report for your own account?" />
    </>
  );
}
