import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface BookRequestBody {
  name?: string;
  phone?: string;
  email?: string;
  helpWith?: string;
  requirement?: string;
  calendlyScheduled?: boolean;
  calendlyEventUri?: string;
  calendlyInviteeUri?: string;
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { ok: false, error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as BookRequestBody;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const helpWith = (body.helpWith || "EXIM Health Check").trim();
    const requirement = (body.requirement || "").trim();
    const calendlyScheduled = Boolean(body.calendlyScheduled);
    const calendlyEventUri = (body.calendlyEventUri || "").trim();
    const calendlyUrl =
      process.env.NEXT_PUBLIC_CALENDLY_URL ||
      "https://calendly.com/vidhaiexim-info";

    if (!name || !phone || !email) {
      return NextResponse.json(
        { ok: false, error: "Name, phone number, and email are required." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "info@vidhaiexim.com";
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || "info@vidhaiexim.com";

    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email);
    const safeHelpWith = escapeHtml(helpWith);
    const safeRequirement = requirement
      ? escapeHtml(requirement)
      : "Not provided";

    const calendlyStatusHtml = calendlyScheduled
      ? `<p style="margin:0;color:#2A3E72;font-weight:600;">Calendly Slot Scheduled</p>${
          calendlyEventUri
            ? `<p style="margin:4px 0 0;font-size:12px;color:#475569;">Event Reference: ${escapeHtml(calendlyEventUri)}</p>`
            : ""
        }`
      : `<p style="margin:0;color:#475569;">Submitted via website enquiry form</p>`;

    const detailsTableHtml = `
      <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:14px;">
        <tr>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;width:36%;color:#2A3E72;">Name / Company</td>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#2A3E72;">Phone Number</td>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${safePhone}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#2A3E72;">Email</td>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${safeEmail}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#2A3E72;">Service Required</td>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${safeHelpWith}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#2A3E72;">Requirement</td>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;color:#0f172a;">${safeRequirement}</td>
        </tr>
        <tr>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#2A3E72;">Booking Status</td>
          <td style="padding:10px 12px;border:1px solid #e2e8f0;">${calendlyStatusHtml}</td>
        </tr>
      </table>
    `;

    // 1. Send notification to Vidhai EXIM
    const adminResult = await resend.emails.send({
      from: `Vidhai EXIM Website <${fromEmail}>`,
      to: [receiverEmail],
      replyTo: email,
      subject: `New EXIM Discussion Request — ${name} (${helpWith})`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
          <div style="background:#2A3E72;padding:20px 24px;color:#ffffff;">
            <h2 style="margin:0;font-size:18px;letter-spacing:0.5px;">VIDHAI EXIM CONSULTING LLP</h2>
            <p style="margin:4px 0 0;font-size:13px;color:#cbd5e1;">New 30-Minute EXIM Discussion Request</p>
          </div>
          <div style="padding:24px;border:1px solid #e2e8f0;border-top:none;">
            <p style="margin:0;font-size:14px;line-height:1.6;">You have received a new enquiry from the website:</p>
            ${detailsTableHtml}
          </div>
        </div>
      `,
    });

    // 2. Send confirmation copy to the client
    const clientResult = await resend.emails.send({
      from: `Vidhai EXIM Consulting LLP <${fromEmail}>`,
      to: [email],
      replyTo: receiverEmail,
      subject:
        "Your 30-Minute EXIM Discussion Request — Vidhai EXIM Consulting LLP",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
          <div style="background:#2A3E72;padding:20px 24px;color:#ffffff;">
            <h2 style="margin:0;font-size:18px;letter-spacing:0.5px;">VIDHAI EXIM CONSULTING LLP</h2>
            <p style="margin:4px 0 0;font-size:13px;color:#cbd5e1;">30-Minute EXIM Discussion Confirmation</p>
          </div>
          <div style="padding:24px;border:1px solid #e2e8f0;border-top:none;">
            <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">Dear ${safeName},</p>
            <p style="margin:0 0 12px;font-size:14px;line-height:1.6;">
              Thank you for reaching out to <strong>Vidhai Exim Consulting LLP</strong>.
              ${
                calendlyScheduled
                  ? "Your 30-minute EXIM discussion slot has been scheduled via Calendly, and we have recorded your enquiry details below."
                  : "We have received your enquiry details below and will follow up shortly."
              }
            </p>
            ${detailsTableHtml}
            <p style="margin:20px 0 0;font-size:13px;color:#475569;line-height:1.6;">
              Need to pick or update your slot? <a href="${escapeHtml(calendlyUrl)}" style="color:#72B840;font-weight:700;">Open Calendly Scheduling</a>
            </p>
            <p style="margin:16px 0 0;font-size:12px;color:#64748b;">
              Vidhai Exim Consulting LLP · Sree Narayana Complex, 29, Velachery Main Rd, Chennai 600042 · ${escapeHtml(receiverEmail)}
            </p>
          </div>
        </div>
      `,
    });

    if (adminResult.error && clientResult.error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            adminResult.error.message ||
            "Unable to send email. Please check domain verification in Resend.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      adminEmailSent: !adminResult.error,
      clientEmailSent: !clientResult.error,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error while processing your request." },
      { status: 500 }
    );
  }
}
