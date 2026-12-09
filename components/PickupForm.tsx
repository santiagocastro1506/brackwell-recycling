"use client";

import { useRef, useState, type FormEvent } from "react";
import { company, formMaterials, formServices } from "@/data/site";

type Errors = Partial<Record<"business" | "contact" | "email" | "address" | "materials", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const text = (name: string) => String(data.get(name) ?? "").trim();

  if (!text("business")) errors.business = "Enter the name of your business.";
  if (!text("contact")) errors.contact = "Enter the name of the person we should ask for.";
  if (!emailPattern.test(text("email"))) errors.email = "Enter an email address, like name@company.com.";
  if (!text("address")) errors.address = "Enter the address where we would collect.";
  if (data.getAll("materials").length === 0) errors.materials = "Choose at least one material.";

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-no">
      {message}
    </p>
  );
}

export default function PickupForm({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  const [errors, setErrors] = useState<Errors>({});
  const [sentFor, setSentFor] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  /* There is no backend behind this demo: a valid form is confirmed on screen. */
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      const field = event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      field?.focus();
      return;
    }

    setSentFor(String(data.get("business")).trim());
  }

  const describe = (name: keyof Errors) => (errors[name] ? `${name}-error` : undefined);

  return (
    <section className={`on-dark bg-steel text-ink ${page ? "" : "mt-28 md:mt-40"}`}>
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal="">
          <H className="display text-5xl md:text-6xl">Request a pickup</H>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">
            Tell us what you have and where. A route planner will call within one working day with
            a container recommendation and a price.
          </p>

          <dl className="mt-10 grid gap-5">
            <div>
              <dt className="tag text-ink/60">Dispatch</dt>
              <dd className="mt-1">
                <a href={company.phoneHref} className="font-mono text-xl font-medium underline-offset-4 hover:underline">
                  {company.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="tag text-ink/60">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${company.email}`} className="font-mono text-lg underline-offset-4 hover:underline">
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="tag text-ink/60">Phones answered</dt>
              <dd className="mt-1">Monday to Friday, 6:30 am to 5:00 pm</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7" data-reveal="">
          {sentFor ? (
            <div className="settle border-l-4 border-hivis bg-steel-soft p-6 md:p-8" role="status">
              <h3 className="text-2xl font-semibold">Request received</h3>
              <p className="mt-3 leading-relaxed text-ink/85">
                Thanks. We have the details for {sentFor}, and a route planner will call within one
                working day. If it is urgent, call dispatch on {company.phone}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSentFor(null);
                  formRef.current?.reset();
                }}
                className="mt-6 font-semibold underline underline-offset-4"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 [&_.text-no]:text-[#ffb4a8]">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="business" className="font-semibold">Business name</label>
                  <input id="business" name="business" autoComplete="organization" className="field mt-1.5" aria-invalid={!!errors.business} aria-describedby={describe("business")} />
                  <FieldError id="business-error" message={errors.business} />
                </div>
                <div>
                  <label htmlFor="contact" className="font-semibold">Your name</label>
                  <input id="contact" name="contact" autoComplete="name" className="field mt-1.5" aria-invalid={!!errors.contact} aria-describedby={describe("contact")} />
                  <FieldError id="contact-error" message={errors.contact} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="font-semibold">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" className="field mt-1.5" aria-invalid={!!errors.email} aria-describedby={describe("email")} />
                  <FieldError id="email-error" message={errors.email} />
                </div>
                <div>
                  <label htmlFor="phone" className="font-semibold">
                    Phone <span className="font-normal text-ink/60">(optional)</span>
                  </label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" className="field mt-1.5" />
                </div>
              </div>

              <div>
                <label htmlFor="address" className="font-semibold">Collection address</label>
                <input id="address" name="address" autoComplete="street-address" className="field mt-1.5" aria-invalid={!!errors.address} aria-describedby={describe("address")} />
                <FieldError id="address-error" message={errors.address} />
              </div>

              <fieldset aria-describedby={describe("materials")}>
                <legend className="font-semibold">What do you need collected?</legend>
                <div className="mt-2.5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {formMaterials.map((material) => (
                    <label key={material} className="flex items-center gap-3">
                      <input type="checkbox" name="materials" value={material} className="h-5 w-5 accent-hivis" />
                      {material}
                    </label>
                  ))}
                </div>
                <FieldError id="materials-error" message={errors.materials} />
              </fieldset>

              <div>
                <label htmlFor="service" className="font-semibold">Service</label>
                <select id="service" name="service" className="field mt-1.5" defaultValue={formServices[0]}>
                  {formServices.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="notes" className="font-semibold">
                  Anything we should know? <span className="font-normal text-ink/60">(optional)</span>
                </label>
                <textarea id="notes" name="notes" rows={3} className="field mt-1.5" placeholder="Dock height, gate codes, how often the current container fills" />
              </div>

              <button type="submit" className="btn btn-primary justify-self-start">
                Send request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
