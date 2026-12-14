// Public, deterministic help only. No customer data or model calls are needed.
const CONTACT = "https://getcryvon.tech/contact";
const SERVICES = "https://getcryvon.tech/services";
const COACHING = "https://getcryvon.tech/online-coaching";
const PROJECTS = "https://getcryvon.tech/projects";
const WHATSAPP = "https://wa.me/923044993095";

export function fallbackReply(message, { storageUnavailable = false } = {}) {
  const value = message.toLowerCase();
  const urdu = /[\u0600-\u06ff]/.test(value);
  const roman = !urdu && /\b(assalam|salam|kia|kya|mujhe|muje|chahiye|kaise|kes[ae]|kese|krdo|karna|aap|apka|qeemat|kitna|kitni|kon|tum|koi|banwa|karwani|karwana|banwani|rabta|mainu|tainu|tusi|tuhada|kiven|kinna|chahida)\b/i.test(value);
  const speak = (en, romanUrdu, urduScript) => urdu ? urduScript : roman ? romanUrdu : en;
  const greeting = /^(?:hi+|hello+|hey+|salam|assalam(?:u|o)?[ -]?alaikum|سلام|السلام علیکم)[\s!?.,]*$/i.test(value);
  const notice = storageUnavailable ? speak(
    "Chat history is temporarily unavailable, so this reply couldn't be saved.",
    "Chat history abhi unavailable hai, is liye yeh jawab saved chat mein nahi aayega.",
    "چیٹ کی ہسٹری عارضی طور پر دستیاب نہیں، اس لیے یہ جواب محفوظ چیٹ میں نظر نہیں آئے گا."
  ) : "";
  let answer;
  if (greeting) answer = speak(
    "Hi! I can share CryVon's services, coaching, portfolio or contact details. What are you looking for?",
    "Salam! Main CryVon ki services, coaching, projects ya contact details bata sakta hoon. Aap kya dhoond rahe hain?",
    "سلام! میں کرائی وون کی سروسز، کوچنگ، پروجیکٹس یا رابطے کی معلومات دے سکتا ہوں۔ آپ کیا جاننا چاہتے ہیں؟"
  );
  else if (/(?:\busman\s+rasheed\b|\bfounder\b|\bceo\b|بانی)/i.test(value)) answer = speak(
    "Usman Rasheed is the Founder and CEO of CryVon Tech.",
    "Usman Rasheed CryVon Tech ke Founder aur CEO hain.",
    "عثمان رشید کرائی وون ٹیک کے بانی اور سی ای او ہیں۔"
  );
  else if (/(?:\b(?:who are you|your name|apka naam|aapka naam|tum kon|tum kaun)\b|آپ کون|آپ کا نام)/i.test(value)) answer = speak(
    "I'm Mian g, CryVon Tech's assistant.",
    "Main Mian g hoon, CryVon Tech ka assistant.",
    "میں میاں جی ہوں، کرائی وون ٹیک کا اسسٹنٹ۔"
  );
  else if (/(?:\b(?:contact|email|whatsapp|rabta|speak to|book a call)\b|رابط)/i.test(value)) answer = speak(
    `You can reach the CryVon team on WhatsApp at ${WHATSAPP} or use ${CONTACT}.`,
    `CryVon team se WhatsApp ${WHATSAPP} ya contact form ${CONTACT} par rabta kar sakte hain.`,
    `کرائی وون ٹیم سے واٹس ایپ ${WHATSAPP} یا رابطہ فارم ${CONTACT} کے ذریعے بات کریں۔`
  );
  else if (/(?:\b(?:coaching|course|courses|training|enrol\w*|admission\w*)\b|کورس|کوچنگ)/i.test(value)) answer = speak(
    `CryVon offers online coaching with self-paced recorded lessons and weekly live Q&A. Browse programs at ${COACHING}. Confirm current fees and cohort dates with the team at ${CONTACT}.`,
    `CryVon ki online coaching mein recorded lessons aur weekly live Q&A hain. Programs ${COACHING} par dekhein. Current fees aur batch ki date ke liye ${CONTACT} par team se confirm karein.`,
    `کرائی وون کی آن لائن کوچنگ میں ریکارڈ شدہ اسباق اور ہفتہ وار لائیو سوال و جواب شامل ہیں۔ پروگرام ${COACHING} پر دیکھیں۔ فیس اور اگلے بیچ کی تاریخ ${CONTACT} سے معلوم کریں۔`
  );
  else if (/(?:\b(?:quote|price|cost|budget|estimate|qeemat|deadline|timeline)\b|قیمت|بجٹ)/i.test(value)) answer = speak(
    `The CryVon team reviews scope before confirming price or timing. Share your project goal and must-have features at ${CONTACT} for a tailored quote. Requested dates are targets until the team confirms them.`,
    `CryVon team scope dekh kar price aur timing confirm karti hai. Apna project goal aur zaroori features ${CONTACT} par share karein. Aapki di hui date team ki tasdeeq tak sirf target hai.`,
    `کرائی وون ٹیم کام کی تفصیل دیکھ کر قیمت اور مدت بتاتی ہے۔ اپنی ضرورت اور اہم فیچرز ${CONTACT} پر بتائیں۔ مطلوبہ تاریخ ٹیم کی تصدیق تک صرف ہدف ہے۔`
  );
  else if (/(?:\b(?:portfolio|case stud(?:y|ies)|examples|past projects)\b|پورٹ فولیو)/i.test(value)) answer = speak(
    `Browse CryVon's published portfolio at ${PROJECTS}. The examples show past work and don't establish the cost or timing of a new project.`,
    `CryVon ke published projects ${PROJECTS} par hain. Purane projects se naye project ki price ya timing fix nahi hoti.`,
    `کرائی وون کے پروجیکٹس ${PROJECTS} پر دیکھیں۔ ان مثالوں سے نئے پروجیکٹ کی قیمت یا مدت طے نہیں ہوتی۔`
  );
  else if (/(?:\b(?:services?|website|ecommerce|e-commerce|shop|dashboard|backend|automation|software|apps?|integration)\b|ویب سائٹ|سروس)/i.test(value)) answer = speak(
    `CryVon builds business websites, online stores, mobile apps, dashboards, backend integrations and AI automations. See ${SERVICES}. For a tailored recommendation, tell the team what problem you want to solve at ${CONTACT}.`,
    `CryVon business websites, online stores, mobile apps, dashboards, integrations aur AI automation banati hai. Services ${SERVICES} par dekhein. Apna business goal ${CONTACT} par share karein.`,
    `کرائی وون کاروباری ویب سائٹس، آن لائن دکانیں، موبائل ایپس، ڈیش بورڈز اور اے آئی آٹومیشن بناتی ہے۔ تفصیل ${SERVICES} پر دیکھیں اور اپنی ضرورت ${CONTACT} پر بتائیں۔`
  );
  else answer = speak(
    `Only basic CryVon help is available right now. For a specific question, reach the team at ${CONTACT}.`,
    `Abhi sirf CryVon ki basic info de sakta hoon. Apna specific sawaal team ko ${CONTACT} par bhej sakte hain.`,
    `اس وقت صرف بنیادی معلومات دستیاب ہیں۔ اپنے مخصوص سوال کے لیے ٹیم سے ${CONTACT} پر رابطہ کریں۔`
  );
  return [answer, notice].filter(Boolean).join(" ");
}
