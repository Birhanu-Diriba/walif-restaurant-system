import nodemailer from 'nodemailer'

// True only when every setting exists, so features can say honestly
// whether email is available.
export function mailConfigured() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env
  return Boolean(SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS && MAIL_FROM)
}

let transporter

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false, // port 587 upgrades to TLS automatically
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  }
  return transporter
}

// Sends one plain-text email. Throws if sending fails.
export async function sendMail({ to, subject, text, replyTo }) {
  if (!mailConfigured()) throw new Error('Email is not configured in backend/.env')
  return getTransporter().sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject,
    text,
    replyTo,
  })
}