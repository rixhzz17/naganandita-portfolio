import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // 1. Basic validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Name, email, subject, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // 2. Fetch secure environment variables
    const apiKey = process.env.RESEND_API_KEY || process.env.EMAIL_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL || "nagananditaarumugam@gmail.com";
    const fromEmail = process.env.EMAIL_FROM || "onboarding@resend.dev";

    if (!apiKey) {
      console.warn("Warning: RESEND_API_KEY / EMAIL_API_KEY environment variable is not defined.");
      // In development fallback, compile simulated success
      if (process.env.NODE_ENV === "development" || !process.env.VERCEL) {
        return NextResponse.json({ success: true, simulated: true });
      }
      return NextResponse.json(
        { error: "Mail server configuration is missing." },
        { status: 500 }
      );
    }

    // 3. Dispatch payload to Resend API
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: toEmail,
        subject: `Naganandita Arumugam Portfolio [${subject}]`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #111; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 4px;">
            <h2 style="font-weight: bold; color: #C25D42; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-top: 0;">New Message from Portfolio</h2>
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Subject:</strong> ${subject}</p>
            <div style="margin-top: 20px; padding: 15px; background: #FAF8F5; border: 1px solid #eee; border-radius: 4px; font-size: 13px; line-height: 1.5;">
              <p style="white-space: pre-wrap; margin: 0;">${message}</p>
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Resend API returned error:", errorText);
      return NextResponse.json(
        { error: "Transmission dispatch failed." },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Contact API Server Error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
