import { company, faqs } from "@/data/site";

/* Native <details>: opens without JavaScript and is searchable with find-in-page. */
export default function Faq() {
  return (
    <section className="pt-28 md:pt-40">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal="">
          <h2 className="display text-5xl md:text-6xl">Questions we get every week</h2>
          <p className="mt-5 leading-relaxed text-muted">
            Not on the list? The scale house picks up on{" "}
            <a href={company.phoneHref} className="tabular-nums font-medium text-ink underline underline-offset-4">
              {company.phone}
            </a>
            .
          </p>
        </div>

        <div className="border-b border-line lg:col-span-7 lg:col-start-6" data-reveal="">
          {faqs.map((item) => (
            <details key={item.q} className="group border-t border-line">
              <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold transition-colors hover:text-hivis">
                {item.q}
                <svg
                  viewBox="0 0 24 24"
                  className="faq-mark h-5 w-5 shrink-0 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" strokeLinecap="square" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
