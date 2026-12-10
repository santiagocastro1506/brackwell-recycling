import { NextResponse } from "next/server";

/* Passes a pickup request to the n8n workflow that saves, qualifies and
   routes it. The form posts here, so the workflow address stays on the server. */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const failure = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  const endpoint = process.env.PICKUP_WEBHOOK_URL;
  if (!endpoint) return failure(503, "Requests are not being accepted right now.");

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return failure(400, "The request could not be read.");
  }

  const materials = Array.isArray(body.materials)
    ? body.materials.filter((item): item is string => typeof item === "string").slice(0, 8)
    : [];

  const lead = {
    business: text(body.business, 120),
    contact: text(body.contact, 120),
    email: text(body.email, 160),
    phone: text(body.phone, 40),
    address: text(body.address, 200),
    materials,
    service: text(body.service, 60),
    notes: text(body.notes, 1000),
    // A field people never see. Only scripts fill it in.
    website: text(body.website, 200),
  };

  if (!lead.business || !lead.contact || !lead.address || !emailPattern.test(lead.email) || materials.length === 0) {
    return failure(400, "Some details are missing. Check the form and send it again.");
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json().catch(() => null);

    if (response.ok && result?.ok) {
      return NextResponse.json({ ok: true, leadId: String(result.leadId ?? "") });
    }
    if (response.status === 400 || response.status === 429) {
      return failure(response.status, String(result?.error ?? "The request was not accepted."));
    }
    return failure(502, "We could not pass your request on.");
  } catch {
    return failure(502, "We could not pass your request on.");
  }
}
