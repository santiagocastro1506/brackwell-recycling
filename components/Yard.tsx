import Image from "next/image";
import { company, fees, hours, yardRules } from "@/data/site";

export default function Yard({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  return (
    <section className={page ? "pt-12 md:pt-20" : "pt-28 md:pt-40"}>
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal="">
          <H className="display text-5xl md:text-6xl lg:col-span-7">The drop-off yard is open to everyone</H>
          <p className="text-lg leading-relaxed text-muted lg:col-span-5">
            Bring a trunk full of cardboard or a trailer of scrap. You don&rsquo;t need an account,
            and most materials are free to leave.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal="">
            <Image
              src="/images/scrap-metal-detail.jpg"
              alt="A pile of rusted steel pipes, elbows and plumbing fittings waiting to be sorted."
              width={2200}
              height={1467}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/6]"
            />

            <address className="mt-6 not-italic">
              <p className="tag text-muted">Gate 1, public entrance</p>
              <p className="mt-2 text-xl font-semibold">
                {company.address[0]}
                <br />
                {company.address[1]}
              </p>
              <p className="mt-2">
                Scale house:{" "}
                <a href={company.phoneHref} className="tabular-nums font-medium underline underline-offset-4">
                  {company.phone}
                </a>
              </p>
            </address>
          </div>

          <div className="grid gap-10 lg:col-span-6 lg:col-start-7" data-reveal="">
            <div>
              <h3 className="text-xl font-semibold">Opening hours</h3>
              <table className="mt-3 w-full border-collapse">
                <tbody>
                  {hours.map((row) => (
                    <tr key={row.days} className="border-t border-line">
                      <th scope="row" className="py-3 pr-4 text-left font-normal">{row.days}</th>
                      <td className="py-3 text-right tabular-nums text-sm font-medium">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Fees</h3>
              <table className="mt-3 w-full border-collapse">
                <tbody>
                  {fees.map((row) => (
                    <tr key={row.item} className="border-t border-line">
                      <th scope="row" className="py-3 pr-4 text-left font-normal">{row.item}</th>
                      <td className="py-3 text-right tabular-nums text-sm font-medium whitespace-nowrap">{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Before you come</h3>
              <ul className="mt-3 grid gap-2.5">
                {yardRules.map((rule) => (
                  <li key={rule} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden="true" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
