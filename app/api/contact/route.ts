
// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_BODY_BYTES = 10_000; // ~10 KB max payload
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5_000;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  // Allow requests without an Origin header (e.g., server-to-server or curl tests)
  if (!origin || !host) return true;

  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    // 1. Basic same-origin check
    if (!isSameOrigin(request)) {
      return NextResponse.json(
        { success: false, message: "Invalid request origin." },
        { status: 403 }
      );
    }

    // 2. Enforce request body size limit before parsing
    const contentLength = request.headers.get("content-length");
    if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: "Request payload is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: "Request payload is too large." },
        { status: 413 }
      );
    }

    // 3. Parse JSON safely
    let body: ContactPayload;
    try {
      body = JSON.parse(rawBody) as ContactPayload;
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, message: "Invalid request format." },
        { status: 400 }
      );
    }

    // 4. Honeypot check (if filled by a bot, silently pretend success without sending)
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          success: true,
          message:
            "Your message has been sent successfully. I'll get back to you soon.",
        },
        { status: 200 }
      );
    }

    // 5. Strict server-side field validation
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const errors: FieldErrors = {};

    if (!name) {
      errors.name = "Please enter your name.";
    } else if (name.length > MAX_NAME_LENGTH) {
      errors.name = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
    }

    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (email.length > MAX_EMAIL_LENGTH) {
      errors.email = "Email address is too long.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!message) {
      errors.message = "Please enter your message.";
    } else if (message.length > MAX_MESSAGE_LENGTH) {
      errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fix the highlighted errors and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    // 6. Verify server-side environment variables
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!resendApiKey || !toEmail || !fromEmail) {
      console.error(
        "[Contact API] Missing required email environment variables."
      );
      return NextResponse.json(
        {
          success: false,
          message: "Sorry, your message couldn't be sent. Please try again later.",
        },
        { status: 500 }
      );
    }

    // 7. Format and send email via Resend
    const resend = new Resend(resendApiKey);
    const receivedAt = new Date().toUTCString();

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: "New Portfolio Enquiry — BuildWithEmma",
      text: [
        "New Portfolio Enquiry — BuildWithEmma",
        "----------------------------------------",
        `Name: ${name}`,
        `Email: ${email}`,
        `Received: ${receivedAt}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; color: #1f2937; max-width: 600px; line-height: 1.6;">
          <h2 style="color: #167C80; border-bottom: 2px solid #167C80; padding-bottom: 8px;">
            New Portfolio Enquiry — BuildWithEmma
          </h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <p><strong>Received:</strong> ${receivedAt}</p>
          <div style="margin-top: 16px; padding: 16px; background-color: #f4f8f8; border-left: 4px solid #177E89; border-radius: 4px;">
            <p style="margin: 0 0 8px 0;"><strong>Message:</strong></p>
            <p style="margin: 0;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[Contact API] Resend delivery error:", error.name);
      return NextResponse.json(
        {
          success: false,
          message: "Sorry, your message couldn't be sent. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Your message has been sent successfully. I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(
      "[Contact API] Unexpected error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        success: false,
        message: "Sorry, your message couldn't be sent. Please try again later.",
      },
      { status: 500 }
    );
  }
}
