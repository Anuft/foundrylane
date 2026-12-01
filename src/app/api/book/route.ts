import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

interface BookingPayload {
  name?: string;
  email?: string;
  company?: string;
  day?: string;
  time?: string;
  localTime?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as BookingPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const day = (body.day ?? "").trim();
    const time = (body.time ?? "").trim();
    const localTime = (body.localTime ?? "").trim();

    if (!name || !email || !day || !time) {
      return NextResponse.json(
        { ok: false, error: "Please provide your name, email, and preferred slot." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      return NextResponse.json(
        { ok: false, fallbackToFormSubmit: true },
        { status: 200 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "The Foundry Lane <onboarding@resend.dev>",
        to: [siteConfig.booking.contactEmail],
        reply_to: email,
        subject: `New Strategy Call Request: ${name} (${day} · ${time})`,
        text: [
          `Founder Name: ${name}`,
          `Email: ${email}`,
          `Company / Focus: ${company || "Not provided"}`,
          `Requested Slot: ${day} at ${time}`,
          `Visitor Local Time: ${localTime || "Not provided"}`,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, fallbackToFormSubmit: true },
        { status: 200 }
      );
    }

    return NextResponse.json({ ok: true, provider: "resend" });
  } catch {
    return NextResponse.json(
      { ok: false, fallbackToFormSubmit: true },
      { status: 200 }
    );
  }
}
