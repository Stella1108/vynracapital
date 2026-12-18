// app/api/submit-deal/route.ts
import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();

  const {
    name,
    company,
    role,
    email,
    phone,
    propertyState,
    dealType,
    dealTypeLabel,
    loanAmount,
    loanSizeBand,
    summary,
    clientPermission,
    sourcePage,
    // SBA-only
    useOfProceeds,
    ownership,
    operatingHistory,
    propertyOccupancy,
  } = body;

  // Basic validation
  const required = [
    "name",
    "company",
    "role",
    "email",
    "phone",
    "propertyState",
    "dealType",
    "summary",
  ];
  for (const f of required) {
    if (!body?.[f]) {
      return NextResponse.json({ error: `Missing ${f}` }, { status: 400 });
    }
  }

  // Privacy rule (guide Page 8): reject sensitive fields
  const forbidden = ["ssn", "bankStatement", "bankStatements", "financialDocuments"];
  for (const f of forbidden) {
    if (body?.[f]) {
      return NextResponse.json(
        { error: "Sensitive documents are not accepted in the public form." },
        { status: 400 }
      );
    }
  }

  const isSba = dealType === "sba";

  try {
    await resend.emails.send({
      from: "Vynra Capital Form <onboarding@resend.dev>", // change after domain verification
      to: "jason@vynracapital.com",
      replyTo: email,
      subject: `New Deal Submission — ${name} | ${dealTypeLabel || dealType} | ${
        loanAmount || loanSizeBand || "Amount N/A"
      }`,
      html: `
        <div style="font-family: sans-serif; max-width: 640px; margin: 0 auto;">
          <div style="background: #111727; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h2 style="color: #f59e0b; margin: 0; font-size: 20px;">New Deal Submission</h2>
            <p style="color: rgba(255,255,255,0.5); margin: 4px 0 0; font-size: 13px;">Submitted via Vynra Capital website</p>
          </div>
          <div style="border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; padding: 24px 32px;">

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Contact</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 160px;">Name</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${name}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Company</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${company}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Role</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${role}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Phone</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${phone}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Email</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;"><a href="mailto:${email}" style="color: #d97706;">${email}</a></td></tr>
            </table>

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Deal</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 160px;">Financing Solution</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${dealTypeLabel || dealType}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Property State</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${propertyState}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Loan Amount</td><td style="padding: 6px 0; color: #d97706; font-size: 13px; font-weight: 700;">${loanAmount || "Not provided"}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Loan Size Band</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${loanSizeBand || "Not provided"}</td></tr>
            </table>

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Opportunity Summary</h3>
            <p style="color: #111727; font-size: 13px; line-height: 1.6; white-space: pre-wrap; margin-bottom: 24px;">${summary}</p>

            ${
              isSba
                ? `
            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">SBA Dedicated Intake</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 160px;">Use of Proceeds</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${useOfProceeds || "Not provided"}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Ownership</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${ownership || "Not provided"}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Operating History</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${operatingHistory || "Not provided"}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Property Occupancy</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${propertyOccupancy || "Not provided"}</td></tr>
            </table>
            `
                : ""
            }

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Tracking</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 160px;">Source Page</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${sourcePage || "N/A"}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Client Permission to Contact</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${clientPermission ? "Yes" : "No"}</td></tr>
            </table>

            <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 16px;">
              <p style="margin: 0; color: #92400e; font-size: 12px;">Reply directly to this email to contact <strong>${name}</strong> at ${email}</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[submit-deal] Resend error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}