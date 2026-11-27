import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, 2000) : "");
  const type = str("type") === "booking" ? "booking" : "contact";
  const lead = {
    type,
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    service: str("service"),
    mode: str("mode"),
    date: str("date"),
    time: str("time"),
    message: str("message"),
    receivedAt: new Date().toISOString(),
  };

  if (!lead.name || !EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: "Please provide your name and a valid email." }, { status: 400 });
  }
  if (type === "contact" && !lead.message) {
    return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
  }
  if (type === "booking" && (!lead.phone || !lead.service || !lead.date || !lead.time)) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  // TODO: send email (e.g. Resend / Nodemailer) and/or save to a database / CRM.
  console.log("[lead]", lead);

  return NextResponse.json({ ok: true });
}
