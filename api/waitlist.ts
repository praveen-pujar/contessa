// api/waitlist.ts
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || "Builder").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const country = String(body?.country || "Global").trim();
    const isSolo = Boolean(body?.isSolo);
    const isEnterprise = Boolean(body?.isEnterprise);
    const wantsUpdates = Boolean(body?.wantsUpdates);
    const plan = String(body?.plan || "Solo").trim();
    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    if (!email || !email.includes("@")) {
      return Response.json({ error: "Valid email address is required." }, { status: 400 });
    }

    const accountType = isEnterprise && isSolo
      ? "Solo & Enterprise"
      : isEnterprise
      ? "Enterprise"
      : "Solo Builder";

    // 1. Dispatch Priority Alert to Boss on Telegram
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_BOSS_CHAT_ID || process.env.TELEGRAM_CHAT_ID;

    if (tgToken && tgChatId) {
      const text = [
        "🚀 NEW CONTESSA WAITLIST SUBMISSION",
        `👤 Name: ${name}`,
        `🏷️ Type: ${accountType}`,
        `🌍 Country: ${country}`,
        `📧 Email: ${email}`,
        `🎯 Plan: ${plan}`,
        `📬 Updates Opt-In: ${wantsUpdates ? "Yes" : "No"}`,
        `⏰ Time: ${timestamp} IST`
      ].join("\n");

      await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text }),
        signal: AbortSignal.timeout(5000)
      }).catch((err) => console.error("Telegram error:", err));
    }

    // 2. Send Editorial Thank-You Email via Personal Gmail + App Password
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (gmailUser && gmailPass) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass }
      });

      const htmlBody = `
        <div style="background-color:#f7f9fb;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#191c1e;">
          <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #c3c6d7;border-radius:12px;padding:32px;">
            <p style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#2563eb;text-transform:uppercase;margin:0 0 12px 0;">
              CONTESSA COUNCIL • WAVE 1 CONFIRMATION
            </p>
            <h1 style="font-family:Georgia,serif;font-size:26px;font-weight:500;margin:0 0 16px 0;color:#191c1e;">
              Welcome to Contessa, ${name}.
            </h1>
            <p style="font-size:14px;line-height:1.6;color:#434655;margin:0 0 16px 0;">
              Thank you for reserving your spot on the Wave 1 waitlist for the <strong>${plan}</strong> plan (${accountType} · ${country}).
            </p>
            <div style="background:#f2f4f6;border-radius:8px;padding:16px;margin:20px 0;">
              <p style="font-size:12px;font-weight:700;color:#191c1e;margin:0 0 8px 0;">OUR LAUNCH TIMELINE &amp; NEXT STEPS</p>
              <p style="font-size:13px;line-height:1.6;color:#434655;margin:0;">
                • <strong>Jan 2027 (Closed Alpha):</strong> Private VIP Alpha Keys rolling out first to engineering leads &amp; design partners.<br/>
                • <strong>Feb 2027 (Public v1.0.0):</strong> Native Windows 11 &amp; macOS Apple Silicon workstation installers (&lt;15MB) with full 10-agent pod &amp; 1080p Playwright verification.<br/>
                • <strong>What we will forward you:</strong> Your private installer link, setup guide, and release updates${wantsUpdates ? " (opted in)" : ""}.
              </p>
            </div>
            <p style="font-size:13px;line-height:1.6;color:#434655;margin:0 0 20px 0;">
              Want priority Closed Alpha access for your team right away? Simply reply directly to this email with your OS (Windows/macOS) and team size.
            </p>
            <p style="font-size:12px;color:#737686;margin:0;border-top:1px solid #e0e3e5;padding-top:16px;">
              Contessa AI • Local-First Sovereign Engineering Workstation • 0.00 B Cloud Telemetry
            </p>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: `"Contessa Council" <${gmailUser}>`,
        to: email,
        subject: `You're on the Contessa Wave 1 Waitlist (${plan})`,
        html: htmlBody
      });
    }

    return Response.json({ ok: true, email, plan });
  } catch (err: any) {
    console.error("Waitlist API error:", err);
    return Response.json({ error: err.message || "Server error" }, { status: 500 });
  }
}