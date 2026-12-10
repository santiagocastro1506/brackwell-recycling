"use client";

import { useRef, useState, type FormEvent } from "react";
import { company, formMaterials, formServices } from "@/data/site";

type Errors = Partial<Record<"business" | "contact" | "email" | "address" | "materials" | "otherMaterial", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const text = (name: string) => String(data.get(name) ?? "").trim();

  if (!text("business")) errors.business = "Enter the name of your business.";
  if (!text("contact")) errors.contact = "Enter the name of the person we should ask for.";
  if (!emailPattern.test(text("email"))) errors.email = "Enter an email address, like name@company.com.";
  if (!text("address")) errors.address = "Enter the address where we would collect.";
  const other = data.has("other");
  if (data.getAll("materials").length === 0 && !other) errors.materials = "Choose at least one material.";
  if (other && !text("otherMaterial")) errors.otherMaterial = "Tell us what the other material is.";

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
  const [sent, setSent] = useState<{ business: string; leadId: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [other, setOther] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  /* The request goes to /api/pickup, which hands it to the n8n workflow that
     saves it, qualifies it and emails the customer and the team. */
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    setFailure(null);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const field = (name: string) => String(data.get(name) ?? "").trim();
    setSending(true);
    try {
      const response = await fetch("/api/pickup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          business: field("business"),
          contact: field("contact"),
          email: field("email"),
          phone: field("phone"),
          address: field("address"),
          // A material that is not on the list travels with the rest, labelled as such.
          materials: [
            ...data.getAll("materials").map(String),
            ...(data.has("other") ? [`Other: ${field("otherMaterial")}`] : []),
          ],
          service: field("service"),
          notes: field("notes"),
          website: field("website"),
        }),
      });
      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok) {
        setSent({ business: field("business"), leadId: String(result.leadId ?? "") });
      } else if (response.status === 429) {
        setFailure(`We already have several requests from you today. If it is urgent, call dispatch on ${company.phone}.`);
      } else {
        setFailure(`Your request was not sent. Try again, or call dispatch on ${company.phone}.`);
      }
    } catch {
      setFailure(`Your request was not sent. Check your connection and try again, or call dispatch on ${company.phone}.`);
    } finally {
      setSending(false);
    }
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
          {sent ? (
            <div className="settle border-l-4 border-hivis bg-steel-soft p-6 md:p-8" role="status">
              <h3 className="text-2xl font-semibold">Request received</h3>
              <p className="mt-3 leading-relaxed text-ink/85">
                Thanks. We have the details for {sent.business}, and a route planner will call within
                one working day. A confirmation is on its way to your inbox. If it is urgent, call
                dispatch on {company.phone}.
              </p>
              {sent.leadId && (
                <p className="mt-4">
                  <span className="tag text-ink/60">Reference</span>
                  <span className="mt-1 block font-mono text-lg font-medium">{sent.leadId}</span>
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setSent(null);
                  setOther(false);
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
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="other"
                      checked={other}
                      onChange={(event) => setOther(event.target.checked)}
                      className="h-5 w-5 accent-hivis"
                    />
                    Something else
                  </label>
                </div>
                <FieldError id="materials-error" message={errors.materials} />
                {other && (
                  <div className="mt-4">
                    <label htmlFor="otherMaterial" className="font-semibold">What is it?</label>
                    <input
                      id="otherMaterial"
                      name="otherMaterial"
                      maxLength={80}
                      className="field mt-1.5"
                      placeholder="Wood pallets, polystyrene, textiles"
                      aria-invalid={!!errors.otherMaterial}
                      aria-describedby={describe("otherMaterial")}
                    />
                    <FieldError id="otherMaterial-error" message={errors.otherMaterial} />
                  </div>
                )}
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

              {/* Hidden from people and from assistive technology; only scripts fill it in. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              {failure && (
                <p role="alert" className="border-l-4 border-[#ffb4a8] bg-steel-soft p-4 font-medium">
                  {failure}
                </p>
              )}

              <button type="submit" disabled={sending} className="btn btn-primary justify-self-start disabled:cursor-wait disabled:opacity-70">
                {sending ? "Sending request…" : "Send request"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
