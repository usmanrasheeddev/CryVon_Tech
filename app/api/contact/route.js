import nodemailer from "nodemailer";

const field = (value, limit) => typeof value === "string" && value.trim().length <= limit ? value.trim() : "";

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid contact request." }, { status: 400 });
  }
  const name = field(input?.name, 120);
  const email = field(input?.email, 254);
  const subject = field(input?.subject, 150);
  const message = field(input?.message, 5000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message) {
    return Response.json({ success: false, message: "Please provide your name, email and message." }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASS, TO_EMAIL } = process.env;
  const unavailable = () => Response.json({ success: false, message: "Your message was not sent. Please contact us on WhatsApp or try again." }, { status: 503 });
  if (!EMAIL_USER || !EMAIL_PASS || !TO_EMAIL) {
    console.error("CryVon contact email environment is not configured");
    return unavailable();
  }

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user: EMAIL_USER, pass: EMAIL_PASS } });
    const result = await transporter.sendMail({
      from: { name: "CryVon Tech website", address: EMAIL_USER },
      to: TO_EMAIL,
      replyTo: email,
      subject: "CryVon website inquiry" + (subject ? ": " + subject.replace(/[\r\n]+/g, " ") : ""),
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (!Array.isArray(result?.accepted) || result.accepted.length === 0) return unavailable();
    return Response.json({ success: true, message: "Message submitted." });
  } catch (error) {
    console.error("CryVon contact delivery failed", { code: error?.code });
    return unavailable();
  }
}
