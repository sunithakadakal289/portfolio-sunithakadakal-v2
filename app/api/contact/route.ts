import { NextRequest, NextResponse } from "next/server";
import { profile } from "@/lib/data";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
    }
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Invalid email address." }, { status: 400 });
    }

    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "portfolio@resend.dev",
          to: profile.email,
          reply_to: email,
          subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] New message from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend error:", detail);
        return NextResponse.json({ ok: false, error: "Email service failed." }, { status: 502 });
      }

      return NextResponse.json({ ok: true, delivered: true });
    }

    // No email provider configured — log server-side so the message isn't silently lost.
    console.log("[contact] new message (no RESEND_API_KEY configured):", {
      name,
      email,
      subject,
      message,
      at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, delivered: false });
  } catch {
    return NextResponse.json({ ok: false, error: "Unexpected server error." }, { status: 500 });
  }
}
