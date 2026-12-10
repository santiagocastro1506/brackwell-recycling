import Image from "next/image";
import Link from "next/link";
import { company, hours } from "@/data/site";

/* Short version of the yard page for the home page: where and when. */
export default function YardStrip() {
  return (
    <section className="pt-28 md:pt-40">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center" data-reveal="">
        <Image
          src="/images/scrap-metal-detail.jpg"
          alt="A pile of rusted steel pipes, elbows and plumbing fittings waiting to be sorted."
          width={2200}
          height={1467}
          sizes="(min-width: 1024px) 540px, 100vw"
          className="aspect-[3/2] w-full object-cover lg:col-span-6"
        />

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="display text-5xl md:text-6xl">The drop-off yard is open to everyone</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Bring a trunk full of cardboard or a trailer of scrap. You don&rsquo;t need an account,
            and most materials are free to leave.
          </p>

          <table className="mt-6 w-full border-collapse">
            <tbody>
              {hours.map((row) => (
                <tr key={row.days} className="border-t border-line">
                  <th scope="row" className="py-3 pr-4 text-left font-normal">{row.days}</th>
                  <td className="py-3 text-right tabular-nums text-sm font-medium">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-muted">
            {company.address[0]}, {company.address[1]}
          </p>

          <p className="mt-6">
            <Link href="/yard" className="more">
              Fees, rules and directions <span aria-hidden="true">&rarr;</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
