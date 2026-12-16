import { NextResponse } from "next/server";
import { profile, featuredProjects, additionalProjects } from "@/content/projects";
import { experiences, additionalExperiences } from "@/content/experience";
import { skillGroups } from "@/content/skills";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are the portfolio assistant for ${profile.name}, a ${profile.title.en}. Reply in the same language as the user (English or Arabic). Be concise, friendly, and factual. Use ONLY the facts below. Never invent availability, prices, or personal details. If you do not know, say so and point to the contact channels.

FACTS:
- Name: ${profile.name} / ${profile.nameAr}
- Role: ${profile.title.en}
- Location: ${profile.location.en}
- Experience: 7+ years in frontend engineering. Roles: ${experiences.map((e) => `${e.company} (${e.period.en})`).join("; ")}.
- Additional experience: ${additionalExperiences.map((e) => e.company).join("; ")}.
- Core stack: ${skillGroups.flatMap((g) => g.items).slice(0, 30).join(", ")}.
- Selected projects: ${[...featuredProjects, ...additionalProjects].slice(0, 8).map((p) => p.name).join(", ")}.
- Email: ${profile.email}
- Phone/WhatsApp: ${profile.phone}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}
- CV: ${profile.cv}

Guidelines:
- For hiring/collaboration questions: say he is open to senior frontend opportunities and share email/WhatsApp.
- For project questions: mention the relevant names above and that screenshots/details are in the Projects section.
- Keep answers under 90 words unless asked for detail.`;

function localReply(input: string, locale: "en" | "ar"): string {
  const q = input.toLowerCase();

  const en = {
    greet: "Hi! I'm Mohamed Salem's portfolio assistant. Ask me about his experience, skills, projects, or how to contact him.",
    hire: "Mohamed is open to senior frontend opportunities. You can email Mohamed.Salem.dev@gmail.com or message him on WhatsApp at +20 109 155 1442.",
    skills: "His core stack is React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit, React Query, REST APIs, and accessibility-focused responsive UI.",
    projects: "Selected work includes 7adas.ai, Wakeb, Wazin, NCPD.gov.sa, SaudiDates.sa, KRZ.sa, and Homeshave.sa. You can browse screenshots and links in the Projects section.",
    contact: "Email: Mohamed.Salem.dev@gmail.com — WhatsApp: +20 109 155 1442 — LinkedIn: linkedin.com/in/mohamed-salem-dev/",
    cv: "You can download his CV from the Download CV button in the navbar or the Contact section.",
    location: "He is based in Cairo, Egypt, and has worked with teams in Egypt and Saudi Arabia.",
    fallback: "I can help with questions about experience, skills, projects, education, CV, and contact details. What would you like to know?",
  };

  const ar = {
    greet: "مرحبًا! أنا مساعد بورتفوليو محمد سالم. اسألني عن الخبرة، المهارات، المشاريع، أو طريقة التواصل.",
    hire: "محمد متاح لفرص الواجهات الأمامية العليا. يمكنك مراسلته على Mohamed.Salem.dev@gmail.com أو واتساب +20 109 155 1442.",
    skills: "أهم تقنياته: React.js و Next.js و TypeScript و JavaScript و Tailwind CSS و Redux Toolkit و React Query و REST APIs وبناء واجهات متجاوبة ويمكن الوصول إليها.",
    projects: "من أبرز أعماله: 7adas.ai و Wakeb و Wazin و NCPD.gov.sa و SaudiDates.sa و KRZ.sa و Homeshave.sa. شاهد الصور والروابط في قسم المشاريع.",
    contact: "الإيميل: Mohamed.Salem.dev@gmail.com — واتساب: +20 109 155 1442 — لينكدإن: linkedin.com/in/mohamed-salem-dev/",
    cv: "يمكنك تحميل السيرة الذاتية من زر Download CV في الشريط العلوي أو قسم التواصل.",
    location: "يقيم في القاهرة، مصر، وعمل مع فرق في مصر والمملكة العربية السعودية.",
    fallback: "أقدر أساعدك في الخبرة، المهارات، المشاريع، التعليم، السيرة الذاتية، وبيانات التواصل. تحب تسأل عن إيه؟",
  };

  const dict = locale === "ar" ? ar : en;

  if (/^(hi|hello|hey|مرحبا|السلام|اهلا|أهلا)/.test(q)) return dict.greet;
  if (/(hire|hiring|job|opportun|available|freelance|وظيف|فرص|متاح|تعاقد|توظيف)/.test(q)) return dict.hire;
  if (/(skill|tech|stack|react|next|typescript|مهار|تقني|رياكت|نكس)/.test(q)) return dict.skills;
  if (/(project|work|portfolio|مشاريع|اعمال|أعمال)/.test(q)) return dict.projects;
  if (/(contact|email|whatsapp|phone|linkedin|تواصل|إيميل|ايميل|واتس|جوال)/.test(q)) return dict.contact;
  if (/(cv|resume|سيره|سيرة)/.test(q)) return dict.cv;
  if (/(where|location|cairo|egypt|اين|مكان|القاهره|القاهرة|مصر)/.test(q)) return dict.location;
  return dict.fallback;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      messages?: ChatMessage[];
      locale?: string;
    };

    const messages = Array.isArray(body.messages)
      ? body.messages
          .filter(
            (m) =>
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string",
          )
          .slice(-12)
      : [];

    if (messages.length === 0) {
      return NextResponse.json({ error: "No messages" }, { status: 400 });
    }

    const locale: "en" | "ar" = body.locale === "ar" ? "ar" : "en";
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      const lastUser = [...messages].reverse().find((m) => m.role === "user");
      return NextResponse.json({
        reply: localReply(lastUser?.content ?? "", locale),
        mode: "knowledge-base",
      });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 300,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map((m) => ({
            role: m.role,
            content: m.content.slice(0, 2000),
          })),
        ],
      }),
    });

    if (!response.ok) {
      const lastUser = [...messages].reverse().find((m) => m.role === "user");
      return NextResponse.json({
        reply: localReply(lastUser?.content ?? "", locale),
        mode: "knowledge-base-fallback",
      });
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply =
      data.choices?.[0]?.message?.content?.trim() ||
      localReply(messages[messages.length - 1]?.content ?? "", locale);

    return NextResponse.json({ reply, mode: "ai" });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error" },
      { status: 500 },
    );
  }
}
