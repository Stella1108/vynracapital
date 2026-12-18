import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();

  const {
    fullName,
    phone,
    email,
    businessName,
    loanAmount,
    loanPurpose,
    timeInBusiness,
    annualRevenue,
    creditScore,
  } = body;

  try {
    await resend.emails.send({
      from: "Vynra Capital Form <onboarding@resend.dev>", // change after domain verification
      to: "jason@vynracapital.com",          // ← your email here
      replyTo: email,
      subject: `New Funding Request — ${fullName} | ${loanAmount}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #111727; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h2 style="color: #f59e0b; margin: 0; font-size: 20px;">New Funding Request</h2>
            <p style="color: rgba(255,255,255,0.5); margin: 4px 0 0; font-size: 13px;">Submitted via Vynra Capital website</p>
          </div>
          <div style="border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; padding: 24px 32px;">

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Contact</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 140px;">Full Name</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${fullName}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Phone</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${phone}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Email</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;"><a href="mailto:${email}" style="color: #d97706;">${email}</a></td></tr>
            </table>

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Business & Funding</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 140px;">Business Name</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${businessName}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Loan Amount</td><td style="padding: 6px 0; color: #d97706; font-size: 13px; font-weight: 700;">${loanAmount}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Loan Purpose</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${loanPurpose}</td></tr>
            </table>

            <h3 style="color: #111727; font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Financial Profile</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 140px;">Time in Business</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${timeInBusiness}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Annual Revenue</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${annualRevenue}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Credit Score</td><td style="padding: 6px 0; color: #111727; font-size: 13px; font-weight: 600;">${creditScore || "Not provided"}</td></tr>
            </table>

            <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 16px;">
              <p style="margin: 0; color: #92400e; font-size: 12px;">Reply directly to this email to contact <strong>${fullName}</strong> at ${email}</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
