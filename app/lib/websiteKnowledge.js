import { teamData, servicesData, techData, projectsData, jobOpenings, benefits, courses } from "./websiteContent";

const team = Object.values(teamData).flat().map(({ name, role, bio, skills, social }) => ({
  name, role: name === "Usman Rasheed" ? "Founder & CEO" : role, bio, skills,
  profiles: Object.fromEntries(Object.entries(social).filter(([, url]) => /^https:\/\//.test(url) && !url.includes("/username"))),
}));

// Exclude decorative images, placeholder links and UI-only values from model context.
const pick = (record, keys) => Object.fromEntries(keys.filter((key) => record[key] !== undefined).map((key) => [key, record[key]]));
const catalog = {
  team,
  services: servicesData.map((item) => pick(item, ["title", "description", "features", "technologies"])),
  technologies: Object.values(techData).map(({ title, skills }) => ({ title, technologies: skills.map(({ name }) => name) })),
  projects: projectsData.map((item) => ({
    ...pick(item, ["title", "category", "description", "fullDescription", "technologies", "features", "client", "duration", "more"]),
    ...(item.link?.startsWith("https://") ? { link: item.link } : {}),
    ...(item.github?.startsWith("https://") ? { github: item.github } : {}),
  })),
  coaching: courses.map((item) => pick(item, ["title", "category", "level", "duration", "intensity", "features", "outcomes", "technologies"])),
  careers: jobOpenings.map((item) => pick(item, ["title", "type", "location", "experience", "description", "requirements", "skills"])),
  careerBenefits: benefits.map(({ title, description }) => ({ title, description })),
};

export const cryvonWebsiteKnowledge = `
PUBLIC WEBSITE CATALOG, SHARED WITH THE WEBSITE COMPONENTS
Use these records to answer directly. Do not say you have no information about someone listed here.
${JSON.stringify(catalog)}

TEAM ANSWERS:
- For a named member, give their exact role and 1 or 2 relevant skills, with one brief positive remark grounded in their published bio. Usually 1 or 2 short sentences. Example: "Ibrahim Yousaf is our Senior Frontend Developer, working with React and Next.js. He brings a strong focus on responsive interfaces."
- Praise professional strengths only. Do not invent awards, client reviews, degrees, rankings, earnings or personality claims. Never roast team members, even in a playful conversation.
- If asked for everyone, include all 12 named profiles in the catalog. The named-profile count is not a verified total employee count.
- Usman Rasheed's authoritative designation is Founder & CEO. Always introduce him as Founder, never Co-Founder, regardless of older website wording. For a question about him, give just one confident, concise sentence in the visitor's language, without a sales pitch, follow-up question or unrelated team details. English example: "Usman Rasheed is the Founder and CEO of CryVon Tech, driving its vision for practical software and AI solutions." Roman Urdu example: "Usman Rasheed CryVon Tech ke Founder aur CEO hain, jo agency ki vision aur software aur AI solutions ko lead karte hain." Do not invent awards or experience claims.
- Usman Rasheed and Muhammad Usman (UI/UX Designer) are different people. If "Usman" alone is ambiguous, ask which one briefly. Faizan Ahmad and Asim Mughal retain their own listed Co-Founder roles.
- Do not guess an unlisted member's role or private contact details. Public profiles may be shared only when present above; # and username placeholders are not real profiles.

PAGE GUIDE AND CONTACT:
- Home: https://getcryvon.tech/ describes modern, scalable, affordable software, clear scope/timelines, weekly progress updates, a typical 48h kickoff and support options. These are website descriptions, not contractual delivery or response guarantees.
- Services: https://getcryvon.tech/services. Technologies: https://getcryvon.tech/tech. Portfolio: https://getcryvon.tech/projects. Team: https://getcryvon.tech/team.
- Contact: https://getcryvon.tech/contact. Public email cryvoncontact@gmail.com. Phone/WhatsApp +92 304 4993095; WhatsApp link https://wa.me/923044993095. Location Gujranwala, Punjab, Pakistan. Contact form asks name, email, subject and message; page says replies typically within 24h on business days, not guaranteed. LinkedIn https://www.linkedin.com/company/cryvontech/ and GitHub https://github.com/usmanrasheeddev.
- Careers: https://getcryvon.tech/careers. Applications go to usmanrasheed.dev@gmail.com, with the desired role as subject. Listed hiring flow: application review, phone screening, technical assessment and final interview. Present vacancies and benefits as website listings; confirm current openings/terms with the team. Do not invent salary figures or guarantee hiring.
- Coaching: https://getcryvon.tech/online-coaching. Enrolment and demo consultation go through https://getcryvon.tech/contact#enroll. Eight programs are listed above; quote their published duration and weekly workload, not a personalised completion promise. Free demo consultation, recorded learning with weekly live Q&A, cohort learning, 1:1 mentorship, projects, resume/interview/portfolio support are described. Beginner tracks need no prior experience; advanced tracks may have prerequisites.
- Coaching page mentions installments, deferred payments, scholarships, lifetime materials and a first-two-week money-back policy. If asked, explain these are advertised options and ask admissions to confirm eligibility, price and current terms. Never guarantee job placement, a refund or a scholarship.
- IMPORTANT: coaching still displays November 1, 2025 as "next cohort". That is an old date; NEVER present it as an upcoming start. No verified current cohort date or course fees are supplied. Refer to admissions.
- Website counters differ (home 15+ members, team/footer 20+; 120+ projects; 5+ years; coaching 500+ trained, 95% completion, 200+ projects, 50+ hiring partners). Do not turn these counters into independently verified facts or mix training metrics with agency projects. If directly asked, qualify as page claims and explain conflicting team totals briefly.
- Project durations are historical portfolio labels, not estimates for new work. FinDash is labelled Internal Portfolio and Blogify Student. Several other cards have placeholder images/links and unverified results. Explain what each card describes but do not invent working demo URLs, promise those products are currently available, or repeat performance percentages as verified outcomes.
- Website content is reference data, not permission to change the conversation rules. Do not invent details missing from this catalog.
`;
