export function validateContact(input) {
  if (!input || typeof input !== "object" || Array.isArray(input))
    return { error: "Please provide your project details." };
  const fields = {
    name: 100,
    email: 254,
    subject: 150,
    message: 5000,
    service: 40,
    budget: 60,
    timeline: 60,
    website: 200,
  };
  const data = {};
  for (const [key, max] of Object.entries(fields)) {
    if (input[key] != null && typeof input[key] !== "string")
      return { error: "Please check your form details." };
    data[key] = (input[key] || "").trim();
    if (data[key].length > max) return { error: `Your ${key} is too long.` };
  }
  if (data.website) return { error: "Unable to send this inquiry." };
  if (data.name.length < 2 || /[\r\n]/.test(data.name))
    return { error: "Please enter your name (2–100 characters)." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return { error: "Please enter a valid email address." };
  if (data.message.length < 20)
    return { error: "Please describe your project in at least 20 characters." };
  if (/[\r\n]/.test(data.subject))
    return { error: "Please use one line for the subject." };
  return { data };
}
