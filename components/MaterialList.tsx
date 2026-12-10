import { materials, verdictLabel, type Verdict } from "@/data/site";

const order: Verdict[] = ["yes", "special", "no"];
const tone: Record<Verdict, string> = { yes: "text-yes", special: "text-special", no: "text-no" };

/* Every material in the lookup, grouped by answer, for people who would
   rather read the list than search it. */
export default function MaterialList() {
  return (
    <section className="pt-28 md:pt-40">
      <div className="wrap">
        <h2 className="display text-5xl md:text-6xl" data-reveal="">The full list</h2>

        {order.map((verdict) => {
          const rows = materials.filter((material) => material.verdict === verdict);
          return (
            <div key={verdict} className="mt-12 grid gap-x-8 gap-y-4 lg:grid-cols-12" data-reveal="">
              <h3 className={`text-xl font-semibold lg:col-span-3 ${tone[verdict]}`}>
                {verdictLabel[verdict]}
                <span className="ml-2 tabular-nums text-sm font-normal text-muted">{rows.length}</span>
              </h3>
              <dl className="border-b border-line lg:col-span-9">
                {rows.map((material) => (
                  <div key={material.name} className="grid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[14rem_1fr]">
                    <dt className="font-semibold">{material.name}</dt>
                    <dd>
                      <p className="leading-relaxed text-muted">{material.note}</p>
                      <p className="tag mt-2 text-muted">
                        {verdict === "no" ? "Goes to" : "Stream"}: {material.stream}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
}
