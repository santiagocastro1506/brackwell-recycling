import { cases, quote } from "@/data/site";

export default function Customers() {
  return (
    <section className="pt-28 md:pt-40">
      <div className="wrap">
        <h2 className="display max-w-3xl text-5xl md:text-6xl" data-reveal="">What changed for two customers</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {cases.map((item) => (
            <article key={item.who} data-reveal="" className="border-t-2 border-ink pt-6">
              <p className="tag text-muted">{item.who}</p>
              <p className="mt-3 text-xl leading-snug font-medium">{item.change}</p>
              <dl className="mt-6">
                {item.results.map((result) => (
                  <div key={result.label} className="flex items-baseline justify-between gap-6 border-t border-line py-3">
                    <dt className="text-muted">{result.label}</dt>
                    <dd className="tabular-nums text-sm font-medium whitespace-nowrap">{result.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <figure className="mt-20 lg:ml-[calc(50%+1.25rem)]" data-reveal="">
          <blockquote className="text-xl leading-snug font-medium md:text-2xl">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-muted">
            <span className="font-semibold text-ink">{quote.name}</span>, {quote.role}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
