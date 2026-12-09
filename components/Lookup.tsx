"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { commonSearches, company, materials, verdictLabel, type Material, type Verdict } from "@/data/site";

const verdictStyle: Record<Verdict, { box: string; text: string; mark: string }> = {
  yes: { box: "bg-yes-bg border-yes", text: "text-yes", mark: "M5 12.5 10 17.500 19 7" },
  special: { box: "bg-special-bg border-special", text: "text-special", mark: "M12 6v8M12 17.500v.5" },
  no: { box: "bg-no-bg border-no", text: "text-no", mark: "M7 7l10 10M17 7 7 17" },
};

function normalise(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9#& ]/g, " ").replace(/\s+/g, " ").trim();
}

/** Best matches first: a name that starts with the query beats one that only contains it. */
function search(query: string): Material[] {
  const q = normalise(query);
  if (q.length < 2) return [];
  const singular = q.endsWith("s") ? q.slice(0, -1) : q;

  const scored = materials
    .map((material) => {
      const terms = [material.name, ...material.aliases].map(normalise);
      let score = 0;
      for (const term of terms) {
        if (term === q || term === singular) score = Math.max(score, 3);
        else if (term.startsWith(singular)) score = Math.max(score, 2);
        else if (term.includes(singular) || (term.length > 3 && q.includes(term))) score = Math.max(score, 1);
      }
      return { material, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 3).map((entry) => entry.material);
}

function Result({ material }: { material: Material }) {
  const style = verdictStyle[material.verdict];
  return (
    <li className={`settle border-l-4 p-5 ${style.box}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg font-semibold">{material.name}</h3>
        <p className={`flex items-center gap-1.5 font-semibold ${style.text}`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d={style.mark} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {verdictLabel[material.verdict]}
        </p>
      </div>
      <p className="mt-2 max-w-2xl leading-relaxed">{material.note}</p>
      <p className="tag mt-3 text-muted">
        {material.verdict === "no" ? "Goes to" : "Stream"}: {material.stream}
      </p>
    </li>
  );
}

export default function Lookup({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  const [query, setQuery] = useState("Pizza boxes");
  const inputId = useId();
  const results = useMemo(() => search(query), [query]);
  const hasQuery = normalise(query).length >= 2;

  return (
    <section className={page ? "pt-12 md:pt-20" : "pt-24 md:pt-32"}>
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal="">
          <H className="display text-5xl md:text-6xl">Can we take it?</H>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Most contamination comes from honest guesses. Type what you have and we will tell you
            which container it belongs in, or where else it should go.
          </p>
          {!page && (
            <p className="mt-6">
              <Link href="/accepted" className="more">
                See the full list <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          )}
        </div>

        <div className="lg:col-span-7" data-reveal="">
          <label htmlFor={inputId} className="font-semibold">
            What do you need to get rid of?
          </label>
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="For example: shrink wrap"
            autoComplete="off"
            className="field mt-2 text-lg"
          />

          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Common searches">
            {commonSearches.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => setQuery(item)}
                  aria-pressed={query === item}
                  className="border border-line bg-surface px-3 py-1.5 text-sm font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 min-h-44" aria-live="polite">
            {results.length > 0 && (
              <ul className="grid gap-3" key={results.map((item) => item.name).join("|")}>
                {results.map((material) => (
                  <Result key={material.name} material={material} />
                ))}
              </ul>
            )}

            {hasQuery && results.length === 0 && (
              <p className="settle border-l-4 border-ink bg-surface p-5 leading-relaxed">
                We don&rsquo;t have &ldquo;{query.trim()}&rdquo; on the list. Call the scale house on{" "}
                <a href={company.phoneHref} className="font-semibold underline underline-offset-4">
                  {company.phone}
                </a>{" "}
                and someone will tell you in a minute.
              </p>
            )}

            {!hasQuery && (
              <p className="text-muted">
                {materials.length} materials listed. Start typing, or pick one of the common searches.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
