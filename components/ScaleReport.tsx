import Link from "next/link";
import { report } from "@/data/site";

const number = (value: number) => value.toLocaleString("en-US");

export default function ScaleReport({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  const sold = report.rows.reduce((sum, row) => sum + row.tons, 0);
  const received = sold + report.residue.tons;
  const residueRate = ((report.residue.tons / received) * 100).toFixed(1);
  const largest = Math.max(...report.rows.map((row) => row.tons));

  return (
    <section className={page ? "pt-12 md:pt-20" : "pt-28 md:pt-40"}>
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal="">
          <div className="lg:col-span-7">
            <H className="display text-5xl md:text-6xl">
              {number(received)} tons in. {number(sold)} sold. {number(report.residue.tons)} landfilled.
            </H>
          </div>
          <p className="text-lg leading-relaxed text-muted lg:col-span-5">
            Every recycler sends something to landfill. Ours was {residueRate}% of what came through
            the gate last month, mostly food-soiled paper and plastics nobody buys. We publish the
            number so you can hold us to it.
          </p>
        </div>

        <div className="sheet mt-12 p-5 md:p-10" data-reveal="">
        <p className="tag flex flex-wrap justify-between gap-x-6 gap-y-1 pb-6 text-muted">
          <span>Brackwell Recycling · Scale report</span>
          <span>{report.month}</span>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <caption className="sr-only">
              Tons of each material received in {report.month} and where it was sent.
            </caption>
            <thead>
              <tr className="tag border-b-2 border-ink text-muted">
                <th scope="col" className="py-3 pr-4 font-medium">Material</th>
                <th scope="col" className="py-3 pr-4 font-medium">Grade</th>
                <th scope="col" className="w-[30%] py-3 pr-4 font-medium">Short tons</th>
                <th scope="col" className="py-3 font-medium">Sent to</th>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((row, index) => (
                <tr key={row.material} className="border-b border-line align-middle transition-colors hover:bg-surface">
                  <th scope="row" className="py-4 pr-4 font-semibold">{row.material}</th>
                  <td className="py-4 pr-4 font-mono text-sm text-muted">{row.grade}</td>
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="w-14 shrink-0 text-right font-mono font-medium tabular-nums">{number(row.tons)}</span>
                      <span className="bar h-3 bg-plate" style={{ width: `${(row.tons / largest) * 100}%`, "--d": `${250 + index * 90}ms` } as React.CSSProperties} aria-hidden="true" />
                    </div>
                  </td>
                  <td className="py-4 text-muted">{row.destination}</td>
                </tr>
              ))}
              <tr className="border-b-2 border-ink align-middle">
                <th scope="row" className="py-4 pr-4 font-semibold text-no">Residue</th>
                <td className="py-4 pr-4 font-mono text-sm text-muted">Not recyclable</td>
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-3">
                    <span className="w-14 shrink-0 text-right font-mono font-medium tabular-nums">{number(report.residue.tons)}</span>
                    <span className="bar h-3 bg-no" style={{ width: `${(report.residue.tons / largest) * 100}%`, "--d": `${250 + report.rows.length * 90}ms` } as React.CSSProperties} aria-hidden="true" />
                  </div>
                </td>
                <td className="py-4 text-muted">{report.residue.destination}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-muted">
          Weights are net, from certified truck scales, in short tons (2,000 lb). Customers receive the same breakdown for their own account each month.
        </p>
        </div>
        {!page && (
          <p className="mt-10">
            <Link href="/scale-report" className="more">
              Earlier months and how we measure <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
