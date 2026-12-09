import { cases, quote } from "@/data/site";

export default function Customers() {
  return (
    <section className="pt-28 md:pt-40">
      <div className="wrap">
        <h2 className="display max-w-3xl text-5xl md:text-6xl" data-reveal="">What changed for two customers</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {cases.map((item, index) => (
            <article key={item.who} data-reveal="" style={{ "--d": `${index * 140}ms` } as React.CSSProperties} className="border-t-2 border-ink pt-6">
              <p className="tag text-muted">{item.who}</p>
              <p className="mt-3 text-xl leading-snug font-medium">{item.change}</p>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {item.results.map((result) => (
                  <div key={result.label}>
                    <dt className="sr-only">{result.label}</dt>
                    <dd>
                      <span className="font-display text-5xl font-extrabold leading-none">{result.value}</span>
                      <span className="mt-1 block text-sm text-muted">{result.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <figure className="mt-16 border-l-4 border-hivis pl-6 md:pl-10" data-reveal="">
          <blockquote className="max-w-4xl text-2xl leading-snug font-medium md:text-3xl">
            &ldquo;{quote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-muted">
            <span className="font-semibold text-ink">{quote.name}</span> · {quote.role}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
