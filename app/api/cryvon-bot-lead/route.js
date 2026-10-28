import nodemailer from "nodemailer";

function text(value, max = 1000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const name = text(payload.name, 100);
  const email = text(payload.email, 254);
  const whatsapp = text(payload.whatsapp, 40);
  const brief = text(payload.brief, 4000);
  if (name.length < 2 || brief.length < 10 || (!email && !whatsapp)) {
    return Response.json({ success: false, message: "Name, project details and one contact method are required." }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ success: false, message: "Please enter a valid email." }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASS, TO_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS || !TO_EMAIL) {
    return Response.json({ success: false, message: "Email setup is pending. Please use WhatsApp: +92 304 4993095." }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });
    await transporter.sendMail({
      from: `"CryVon Bot" <${EMAIL_USER}>`,
      to: TO_EMAIL,
      replyTo: email || undefined,
      subject: `New CryVon bot lead: ${name}`,
      text: `Name: ${name}\nEmail: ${email || "Not provided"}\nWhatsApp: ${whatsapp || "Not provided"}\n\nProject brief:\n${brief}`,
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("CryVon bot lead delivery failed", error.message);
    return Response.json({ success: false, message: "We could not send this brief. Please use WhatsApp: +92 304 4993095." }, { status: 502 });
  }
}
