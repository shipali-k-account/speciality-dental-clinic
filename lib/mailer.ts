import "server-only";
import nodemailer from "nodemailer";

interface EnquiryEmail {
  name: string;
  phone: string;
  message: string;
}

function getTransportConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT ?? 587);
  return {
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  };
}

export function isEmailConfigured() {
  return getTransportConfig() !== null;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendEnquiryEmail(enquiry: EnquiryEmail) {
  const config = getTransportConfig();
  if (!config) return false;

  const to = process.env.CONTACT_EMAIL_TO ?? config.auth.user;
  const from = process.env.CONTACT_EMAIL_FROM ?? config.auth.user;

  const rows = [
    ["Name", enquiry.name],
    ["Phone", enquiry.phone],
    ["Message", enquiry.message],
  ];

  const transporter = nodemailer.createTransport(config);

  await transporter.sendMail({
    from,
    to,
    subject: `New enquiry from ${enquiry.name}`,
    text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    html: `
      <h2>New enquiry from the website</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`,
          )
          .join("")}
      </table>
    `,
  });

  return true;
}

export async function sendPasswordResetEmail(to: string, resetUrl: string) {
  const config = getTransportConfig();
  if (!config) return false;

  const from = process.env.CONTACT_EMAIL_FROM ?? config.auth.user;

  const transporter = nodemailer.createTransport(config);

  await transporter.sendMail({
    from,
    to,
    subject: "Reset your password",
    text: [
      "We received a request to reset your password.",
      "",
      "Open this link to choose a new password (valid for 30 minutes):",
      resetUrl,
      "",
      "If you didn't ask for this, you can ignore this email.",
    ].join("\n"),
    html: `
      <h2>Reset your password</h2>
      <p>We received a request to reset your password. This link is valid for 30 minutes.</p>
      <p><a href="${escapeHtml(resetUrl)}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#1786bd;color:#fff;text-decoration:none;font-weight:600">Choose a new password</a></p>
      <p style="color:#64748b;font-size:13px">If the button doesn't work, paste this link into your browser:<br>${escapeHtml(resetUrl)}</p>
      <p style="color:#64748b;font-size:13px">If you didn't ask for this, you can ignore this email.</p>
    `,
  });

  return true;
}
