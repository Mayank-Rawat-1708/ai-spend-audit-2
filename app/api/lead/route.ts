import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const LeadSchema = z.object({
  auditId: z.string().min(1).max(50),
  email: z.string().email(),
  companyName: z.string().max(200).optional(),
  role: z.string().max(100).optional(),
  teamSize: z.number().int().min(1).max(100000).optional(),
  monthlySavings: z.number().optional(),
  honeypot: z.string().max(0).optional(), // must be empty
});

// In-memory rate limiting per email
const emailRateMap = new Map<string, number>();

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot check (bot protection)
  if (data.honeypot && data.honeypot.length > 0) {
    // Silently accept but don't process
    return NextResponse.json({ success: true });
  }

  // Rate limit per email: 3 submits per hour
  const emailKey = data.email.toLowerCase();
  const lastSubmit = emailRateMap.get(emailKey) ?? 0;
  if (Date.now() - lastSubmit < 3600000 / 3) {
    return NextResponse.json({ error: "Too many submissions. Try again later." }, { status: 429 });
  }
  emailRateMap.set(emailKey, Date.now());

  // Store lead in Supabase
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY) {
    try {
      const { createClient } = await import("@supabase/supabase-js");
      const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_KEY
      );
      await supabase.from("leads").insert({
        audit_id: data.auditId,
        email: data.email,
        company_name: data.companyName ?? null,
        role: data.role ?? null,
        team_size: data.teamSize ?? null,
        monthly_savings: data.monthlySavings ?? 0,
        created_at: new Date().toISOString(),
        high_savings: (data.monthlySavings ?? 0) > 500,
      });
    } catch (e) {
      console.error("Supabase lead insert failed:", e);
    }
  }

  // Send confirmation email via Resend
  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      const isHighSavings = (data.monthlySavings ?? 0) > 500;

      await resend.emails.send({
        from: "AI Spend Audit <audit@credex.rocks>",
        to: data.email,
        subject: "Your AI Spend Audit Report",
        html: `
          <div style="font-family: monospace; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0a; color: #e0e0e0;">
            <h1 style="color: #00ff88; font-size: 24px; margin-bottom: 16px;">Your AI Spend Audit is ready</h1>
            <p>Thanks for using AI Spend Audit. Your report is available at:</p>
            <p><a href="${process.env.NEXT_PUBLIC_BASE_URL}/result/${data.auditId}" style="color: #00ff88;">View your full report →</a></p>
            ${isHighSavings ? `
            <div style="border: 1px solid #00ff88; padding: 16px; margin: 24px 0; border-radius: 4px;">
              <p style="margin: 0; color: #00ff88; font-weight: bold;">💰 High-savings opportunity detected</p>
              <p style="margin: 8px 0 0;">Your audit shows significant savings potential. The Credex team will reach out within 1 business day to discuss how we can help you access discounted AI credits.</p>
            </div>` : ""}
            <p style="color: #666; font-size: 12px; margin-top: 32px;">AI Spend Audit by Credex · credex.rocks</p>
          </div>
        `,
      });
    } catch (e) {
      console.error("Email send failed:", e);
      // Non-fatal — don't fail the request
    }
  }

  return NextResponse.json({ success: true });
}
