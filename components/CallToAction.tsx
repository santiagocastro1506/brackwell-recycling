import Link from "next/link";
import { company } from "@/data/site";

/* Closing block for pages that don't end with the form itself. */
export default function CallToAction({
  title = "Tell us what you have. We will size it and price it.",
}: {
  title?: string;
}) {
  return (
    <section className="pt-28 md:pt-40">
      <div className="wrap" data-reveal="">
        <div className="grid gap-8 border-y-2 border-ink py-12 md:py-16 lg:grid-cols-12 lg:items-center">
          <h2 className="display text-4xl md:text-5xl lg:col-span-7">{title}</h2>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/pickup" className="btn btn-primary">
                Request a pickup
              </Link>
              <a href={company.phoneHref} className="tabular-nums font-medium underline underline-offset-4">
                {company.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">A route planner calls back within one working day.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
