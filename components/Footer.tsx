import { company, footer, hours, nav } from "@/data/site";
import Link from "next/link";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-line bg-paper pt-16 pb-10 md:mt-40">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm leading-relaxed text-muted">
              Commercial recycling collection, roll-off containers and a public drop-off yard in
              North Portland. Family-owned since {company.founded}.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="tag text-muted">Pages</h2>
            <ul className="mt-3 grid gap-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="underline-offset-4 hover:underline">{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/pickup" className="underline-offset-4 hover:underline">Request a pickup</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="tag text-muted">Contact</h2>
            <address className="mt-3 grid gap-2 not-italic">
              <a href={company.phoneHref} className="underline-offset-4 hover:underline">{company.phone}</a>
              <a href={`mailto:${company.email}`} className="break-all underline-offset-4 hover:underline">{company.email}</a>
              <span>
                {company.address[0]}
                <br />
                {company.address[1]}
              </span>
            </address>
          </div>

          <div className="md:col-span-3">
            <h2 className="tag text-muted">Yard hours</h2>
            <ul className="mt-3 grid gap-2">
              {hours.map((row) => (
                <li key={row.days}>
                  {row.days}
                  <span className="block tabular-nums text-sm text-muted">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 max-w-3xl border-t border-line pt-6 text-sm leading-relaxed text-muted">
          {footer.disclaimer}
        </p>

        <p className="mt-4 text-sm text-muted">
          © 2026 Brackwell Recycling · Demonstration project · Design and build by{" "}
          <a href={footer.credit.href} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
            {footer.credit.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
