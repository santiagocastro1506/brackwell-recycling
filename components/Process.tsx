import Image from "next/image";
import { steps } from "@/data/site";

/* The steps are numbered because the order is the point: this is the route a
   load takes from a customer's dock to a mill. */
export default function Process() {
  return (
    <section className="on-dark mt-28 bg-steel text-ink md:mt-40">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal="">
          <h2 className="display text-5xl md:text-6xl">From your dock to a mill in about nine days</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">
            Recycling only counts when someone buys the material and makes something out of it.
            This is what happens between the pickup and the sale.
          </p>

          <Image
            src="/images/bales-mixed-paper.jpg"
            alt="Close view of compressed bales of mixed paper and cardboard, stacked edge to edge."
            width={2200}
            height={1650}
            sizes="(min-width: 1024px) 440px, 100vw"
            className="mt-10 aspect-[4/3] w-full object-cover"
          />
        </div>

        <ol className="route lg:col-span-6 lg:col-start-7">
          {steps.map((step, index) => (
            <li key={step.title} data-reveal="" className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-ink/20 py-6 first:border-t-0 first:pt-0">
              <span className="font-display text-5xl font-extrabold leading-none text-hivis">{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
