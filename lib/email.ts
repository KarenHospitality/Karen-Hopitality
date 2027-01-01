import nodemailer from "nodemailer";

export type LeadEmailPayload = {
  source: "Homepage Consultation Form" | "Contact Us Page Form";
  name: string;
  email: string;
  phone: string;
  location: string;
  message: string;
  restaurantName?: string;
  targetDate?: string;
  stage?: string;
  services?: string[];
};

const DEFAULT_RECIPIENTS = [
  "namekumarshambhu@gmail.com",
  "karenhospitality96@gmail.com",
  "info@karenhospitality.com",
  "karen@karenhospitality.com",
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getRecipients(): string[] {
  const raw = process.env.CONTACT_TO_EMAIL;
  if (!raw || raw.trim().length === 0) return DEFAULT_RECIPIENTS;
  const list = raw
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);
  return list.length > 0 ? list : DEFAULT_RECIPIENTS;
}

export async function sendLeadNotificationEmail(
  lead: LeadEmailPayload,
): Promise<void> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");

  if (!user || !pass) {
    console.warn(
      "[email] SMTP_USER or SMTP_PASS is not configured; skipping email delivery.",
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });

  const recipients = getRecipients();
  const rows: Array<[string, string]> = [
    ["Source", lead.source],
    ["Full Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["City & State", lead.location],
  ];

  if (lead.restaurantName) rows.push(["Restaurant Name", lead.restaurantName]);
  if (lead.stage) rows.push(["Restaurant Stage", lead.stage]);
  if (lead.targetDate) rows.push(["Target Opening Date", lead.targetDate]);
  if (lead.services && lead.services.length > 0) {
    rows.push(["Services Interested In", lead.services.join(", ")]);
  }
  rows.push(["Message", lead.message]);

  const textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #EDE5D3;background:#FBF8F1;font-weight:700;color:#0E3B2A;vertical-align:top;width:180px;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #EDE5D3;color:#1F2E27;white-space:pre-wrap;">${escapeHtml(v)}</td></tr>`,
    )
    .join("");

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#1F2E27;">
      <h2 style="margin:0 0 12px;color:#0E3B2A;">New Consultation Lead — Karen Hospitality</h2>
      <p style="margin:0 0 16px;color:#45524B;">A new inquiry was submitted via <strong>${escapeHtml(lead.source)}</strong>.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${htmlRows}
      </table>
    </div>
  `;

  await transporter.sendMail({
    from: `"Karen Hospitality Website" <${user}>`,
    to: recipients.join(", "),
    replyTo: lead.email,
    subject: `New Consultation Request — ${lead.name} (${lead.location})`,
    text: textBody,
    html: htmlBody,
  });
}

export async function sendPasswordResetEmail(options: {
  to: string;
  fullName: string;
  resetUrl: string;
}): Promise<void> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");

  if (!user || !pass) {
    throw new Error("SMTP credentials are not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#FBF8F1;border:1px solid #EDE5D3;border-radius:16px;padding:28px;color:#1F2E27;">
      <h2 style="margin:0 0 12px;color:#0E3B2A;">Reset Your Karen Hospitality CMS Password</h2>
      <p style="margin:0 0 16px;line-height:1.6;">Hello ${escapeHtml(options.fullName)},</p>
      <p style="margin:0 0 20px;line-height:1.6;">We received a request to reset your admin console password. Click the button below to choose a new password (valid for 1 hour):</p>
      <p style="margin:0 0 24px;">
        <a href="${escapeHtml(options.resetUrl)}" style="display:inline-block;background:#8E1B2A;color:#FFFFFF;text-decoration:none;font-weight:700;padding:12px 24px;border-radius:999px;">Reset Password</a>
      </p>
      <p style="margin:0;font-size:12px;color:#5E6A63;">If you did not request this, you can safely ignore this email.</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Karen Hospitality CMS" <${user}>`,
    to: options.to,
    subject: "Reset Your Karen Hospitality Admin Password",
    text: `Hello ${options.fullName},\n\nReset your Karen Hospitality CMS password using this link (valid for 1 hour):\n${options.resetUrl}\n\nIf you did not request this, you can ignore this email.`,
    html,
  });
}
