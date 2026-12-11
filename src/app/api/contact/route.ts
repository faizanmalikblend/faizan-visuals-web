import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  project?: string;
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check for automated spam bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Inquiry received — Faizan will get back to you within 24 hours.",
      });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const project = (body.project ?? "").trim();
    const message = (body.message ?? "").trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (project.length < 2) {
      errors.project = "Please share brief project details.";
    }
    if (message.length < 10) {
      errors.message = "Please enter at least 10 characters about your project.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please fix the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const inquiryId = `FV-${Date.now().toString(36).toUpperCase()}`;

    // Replace or extend with your preferred email/CRM integration (e.g., Resend, Nodemailer, Webhook)
    console.info("[FAIZAN VISUALS Inquiry]", {
      inquiryId,
      name,
      email,
      project,
      messageLength: message.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      inquiryId,
      message: "Inquiry received — Faizan will get back to you within 24 hours.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your inquiry right now. Please email hello@faizanvisuals.com directly.",
      },
      { status: 400 }
    );
  }
}
