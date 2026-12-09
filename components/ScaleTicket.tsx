"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/data/site";

/* Four loads from one morning. Net is always gross minus tare. */
const loads = [
  { ticket: 48213, time: "07:42", account: "Grocery distributor", material: "Cardboard, OCC 11", gross: 41260, tare: 27840, to: "Longview, WA" },
  { ticket: 48214, time: "08:05", account: "Machine shop", material: "Scrap steel, HMS", gross: 52180, tare: 28300, to: "Steel mill, OR" },
  { ticket: 48215, time: "08:31", account: "Brewery and taproom", material: "Glass, 3-mix cullet", gross: 34900, tare: 27640, to: "Bottle plant, Portland" },
  { ticket: 48216, time: "09:12", account: "Office tower, downtown", material: "Mixed paper, MP 54", gross: 31120, tare: 27840, to: "Tissue mill, WA" },
];

const HOLD = 7200; // ms a finished ticket stays before it is torn off
const TEAR = 520;

const lb = (value: number) => `${value.toLocaleString("en-US")} lb`;

/* The printer in the scale house. A ticket feeds out for each load, stays long
   enough to read, is torn off, and the next one prints. */
export default function ScaleTicket() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"print" | "ready" | "tear">("ready");
  const root = useRef<HTMLDivElement>(null);
  const load = loads[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;

    let timers: number[] = [];
    const clear = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };
    const cycle = () => {
      clear();
      setPhase("print");
      timers.push(window.setTimeout(() => setPhase("ready"), 2600));
      timers.push(window.setTimeout(() => setPhase("tear"), 2600 + HOLD));
      timers.push(
        window.setTimeout(() => {
          setIndex((current) => (current + 1) % loads.length);
          cycle();
        }, 2600 + HOLD + TEAR),
      );
    };

    // Only run while the printer is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) cycle();
      else clear();
    });
    observer.observe(el);

    return () => {
      clear();
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="fade-up" style={{ "--d": "350ms" } as React.CSSProperties}>
      <div className="printer" data-phase={phase}>
        <div className="printer-slot">
          <span className="tag text-muted">Scale house · Printer 01</span>
          <span className="printer-led" aria-hidden="true" />
        </div>

        <div className="printer-feed">
          <article key={`${index}-${phase === "tear" ? "t" : "p"}`} className="ticket" data-torn={phase === "tear"} aria-label="Example scale ticket">
            <p className="text-[0.9375rem] font-medium tracking-wide">BRACKWELL RECYCLING</p>
            <p className="text-[#5e645f]">{company.address[0]}</p>
            <hr className="ticket-rule" />
            <dl>
              <div className="ticket-row"><dt>Ticket</dt><dd>{load.ticket}</dd></div>
              <div className="ticket-row"><dt>Date</dt><dd>10/14/2026 {load.time}</dd></div>
              <div className="ticket-row"><dt>Account</dt><dd>{load.account}</dd></div>
              <div className="ticket-row"><dt>Material</dt><dd>{load.material}</dd></div>
            </dl>
            <hr className="ticket-rule" />
            <dl>
              <div className="ticket-row"><dt>Gross</dt><dd className="text-right">{lb(load.gross)}</dd></div>
              <div className="ticket-row"><dt>Tare</dt><dd className="text-right">{lb(load.tare)}</dd></div>
              <div className="ticket-row mt-2 items-baseline border-t border-[#1b1f1d] pt-2">
                <dt className="font-medium text-[#1b1f1d]!">Net</dt>
                <dd className="text-right text-2xl leading-tight font-medium">{lb(load.gross - load.tare)}</dd>
              </div>
            </dl>
            <hr className="ticket-rule" />
            <dl>
              <div className="ticket-row"><dt>Ships to</dt><dd>{load.to}</dd></div>
            </dl>
            <div className="ticket-barcode mt-4" aria-hidden="true" />
            <p className="mt-2 text-center text-[0.6875rem] tracking-widest text-[#5e645f]">
              CERTIFIED TRUCK SCALE · KEEP THIS TICKET
            </p>
          </article>
        </div>
      </div>
      <p className="tag mt-3 text-center text-muted">Example tickets · You get one for every load</p>
    </div>
  );
}
