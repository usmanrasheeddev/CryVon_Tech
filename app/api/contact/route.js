import nodemailer from "nodemailer";
import { validateContact } from "../../lib/contactValidation.mjs";
export const runtime = "nodejs";
export async function POST(request) {
  let raw;
  try {
    raw = await request.text();
  } catch {
    return Response.json(
      { success: false, message: "Unable to read your request." },
      { status: 400 },
    );
  }
  if (raw.length > 12000)
    return Response.json(
      { success: false, message: "Your inquiry is too long." },
      { status: 413 },
    );
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return Response.json(
      { success: false, message: "Invalid request." },
      { status: 400 },
    );
  }
  const { data, error } = validateContact(input);
  if (error)
    return Response.json({ success: false, message: error }, { status: 400 });
  const { EMAIL_USER, EMAIL_PASS, TO_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS || !TO_EMAIL)
    return Response.json(
      {
        success: false,
        message:
          "Email is temporarily unavailable. Please contact us on WhatsApp or by email.",
      },
      { status: 503 },
    );
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
      connectionTimeout: 10000,
      socketTimeout: 15000,
    });
    await transporter.sendMail({
      from: `"CryVon Tech website" <${EMAIL_USER}>`,
      to: TO_EMAIL,
      replyTo: data.email,
      subject: `Project inquiry: ${data.subject || data.service || "New project"}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service || "Not specified"}\nBudget: ${data.budget || "To discuss"}\nTimeline: ${data.timeline || "Flexible"}\n\n${data.message}`,
    });
    return Response.json({
      success: true,
      message: "Your inquiry has been sent.",
    });
  } catch {
    console.error("Contact email delivery failed");
    return Response.json(
      {
        success: false,
        message:
          "We could not send your inquiry. Your details are still here; please try again or contact us on WhatsApp.",
      },
      { status: 502 },
    );
  }
}
