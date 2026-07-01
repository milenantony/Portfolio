import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, subject, message } = body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  // ---------------------------------------------------------------------
  // Wire this up to a real email provider before going to production, e.g.:
  //
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "portfolio@yourdomain.com",
  //     to: process.env.CONTACT_EMAIL_TO!,
  //     subject: `[Portfolio] ${subject || "New message"} — from ${name}`,
  //     text: `${message}\n\nReply to: ${email}`,
  //   });
  //
  // For now this endpoint validates input and acknowledges receipt so the
  // form is fully functional out of the box; add credentials via
  // environment variables (e.g. RESEND_API_KEY) to actually send mail.
  // ---------------------------------------------------------------------

  console.log("New portfolio contact submission:", { name, email, subject, message });

  return NextResponse.json({ success: true }, { status: 200 });
}
