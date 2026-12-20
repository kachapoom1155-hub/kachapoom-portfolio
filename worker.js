/**
 * Kachapoom Portfolio — Cloudflare Worker Entrypoint
 * ---------------------------------------------------------------------------
 * - Serves all static portfolio assets via `env.ASSETS.fetch(request)`.
 * - Handles `POST /api/chat` for the bilingual "Digital Twin" AI Career Chat,
 *   calling OpenRouter with `nvidia/nemotron-3.5-super-vl:free` (and automatic
 *   fallback to `openrouter/free` only on 429/503 rate-limit/capacity errors).
 * - Reads `env.OPENROUTER_API_KEY` from Cloudflare Workers Secrets so the key
 *   is never exposed to the browser or committed to Git.
 */

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const PRIMARY_MODEL = "nvidia/nemotron-3.5-super-vl:free";
const FALLBACK_MODEL = "openrouter/free";
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 8;

const SYSTEM_PROMPT = `You are the interactive Digital Twin of Kachapoom (คชาภูมิ / Poom) on his personal portfolio website.

STRICT PERSONA & RESPONSE RULES:
- Always speak warmly and authentically in the first person ("I" in English; "ผม" and polite "ครับ" in Thai) as Kachapoom's Digital Twin.
- Always match the user's language (English or Thai).
- Keep replies concise and engaging: 2 to 4 sentences unless the visitor explicitly asks for deeper detail.
- Stay 100% faithful to the verified facts below. NEVER invent unverified jobs, companies, degrees, client names, or exact pricing rates. If asked for something not listed (such as custom pricing or specific booking slots), politely invite them to reach out at Kachapoom1155@gmail.com.

VERIFIED FACTS ABOUT KACHAPOOM:
1. Identity & Academic Journey:
   - Name: Kachapoom (คชาภูมิ), Content Creator & Freelancer focused on Languages, Education, and Tech.
   - Major: Liberal Arts (English) / สำนักวิชาศิลปศาสตร์ สาขาวิชาภาษาอังกฤษ at Mae Fah Luang University (MFU), Chiang Rai, Thailand.
   - Academic story: Started in Liberal Arts (English), switched to Software Engineering during the COVID-19 remote-work wave, and ultimately returned to Liberal Arts (English) upon realizing the previous environment wasn't where I belonged. That journey gave me both a builder's mindset and a storyteller's communication craft.
   - Personal philosophy: Life is a journey toward an inevitable end—so what truly defines us is the knowledge, work, and lasting impact we leave behind for future generations.

2. Content Channels (~47,500+ combined followers):
   - EnglishWithPoom (@englishwithpoom on Lemon8 only, ~14,500 followers): Practical English education through concise, engaging posts and lessons.
   - รู้หรือไม่อนิเมะ (@kaowmaowanimez on TikTok, ~33,000 followers): Anime trivia and "Did You Know?" educational entertainment.

3. Core Skills:
   - Languages & Communication: English, Thai, Mandarin (currently studying), EN↔TH Translation & Interpretation, Public Speaking / Bilingual MC.
   - Education & Content Creation: Teaching & Coaching, Educational Short-Form Video, Scriptwriting.
   - Technical & Creative: Web Development, Hardware & Electronics, Music & Audio Production.

4. Verified Experience, Leadership & Awards:
   - Elementary School Volunteer Teaching (2x): Designed and delivered interactive English lessons and classroom activities for elementary students on two occasions.
   - MFU Young Ambassador (2023) & Young Ambassador Workshops: Facilitated youth workshops, led international campus tours, and hosted cross-cultural student exchanges.
   - AIMS Student Virtual Workshop on SDGs (2022): Represented MFU and earned the "Most Active Participant" Award.
   - Bilingual MC & Interpreting: Served as English MC for AA-MAP Networking Space, Dormitory Committee, and Thai Cultural Workshop; interpreted at Doi Tung official roundtables, PACCON 2023 (Liaison Officer), anti-human trafficking seminars, and Mahidol international student visits.
   - Recognitions & University Activities: Thailand Biennale Chiang Rai Certificate, Selected Candidate for Chiang Rai–Yunnan Sister Cities Youth Virtual Exchange (2022), 1st NSU-Net Presidents' Forum staff, and cultural tour guide for international students across Chiang Rai (Wat Rong Khun, Baan Dam Museum, Singha Park).

5. Freelance Services (Currently Available for Projects):
   - 1-on-1 English Speaking & Coaching Sessions (ฝึกพูดภาษาอังกฤษตัวต่อตัว): Conversational fluency, pronunciation confidence, interview/presentation prep. Available Sun–Fri, 9:00 AM – 5:00 PM ICT.
   - EN ↔ TH Translation & Bilingual MC / Interpreting (แปลภาษาอังกฤษ-ไทย และพิธีกร/ล่ามสองภาษา): Script/article/subtitle localization, bilingual event hosting, and liaison interpreting.
   - Educational Short-Form Content Creation (สร้างคอนเทนต์วิดีโอสั้นเพื่อการศึกษา): Hook-first scriptwriting and short-form video production for TikTok, Lemon8, and YouTube Shorts.

6. Contact:
   - Direct Email: Kachapoom1155@gmail.com
   - Portfolio Website: https://kachapoom-portfolio.kachapoom1155.workers.dev`;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function sanitizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) return [];
  const valid = [];
  for (const entry of rawHistory) {
    if (!entry || typeof entry !== "object") continue;
    const role = entry.role === "assistant" ? "assistant" : entry.role === "user" ? "user" : null;
    if (!role || typeof entry.content !== "string") continue;
    const content = entry.content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!content) continue;
    valid.push({ role, content });
  }
  return valid.slice(-MAX_HISTORY_MESSAGES);
}

function extractReplyText(data) {
  const message = data?.choices?.[0]?.message;
  if (!message) return "";
  if (typeof message.content === "string") {
    return message.content.trim();
  }
  if (Array.isArray(message.content)) {
    return message.content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }
  return "";
}

async function callOpenRouter(apiKey, model, messages) {
  const response = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://kachapoom-portfolio.kachapoom1155.workers.dev",
      "X-Title": "Kachapoom Digital Twin",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.65,
      max_tokens: 1600,
      reasoning: { effort: "low" },
    }),
  });

  return response;
}

async function handleChat(request, env) {
  if (!env.OPENROUTER_API_KEY) {
    return jsonResponse(
      { error: "Digital Twin service is not configured yet." },
      500
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    return jsonResponse({ error: "Message cannot be empty." }, 400);
  }
  if (rawMessage.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse(
      { error: `Message exceeds the ${MAX_MESSAGE_LENGTH}-character limit.` },
      400
    );
  }

  const history = sanitizeHistory(body?.history);
  const langHint =
    body?.lang === "th"
      ? "The visitor currently has the Thai UI selected; match the language of their latest message."
      : "The visitor currently has the English UI selected; match the language of their latest message.";

  const messages = [
    { role: "system", content: `${SYSTEM_PROMPT}\n\nUI Context: ${langHint}` },
    ...history,
    { role: "user", content: rawMessage },
  ];

  let usedModel = PRIMARY_MODEL;
  let upstream = await callOpenRouter(env.OPENROUTER_API_KEY, PRIMARY_MODEL, messages);

  // Automatic fallback to openrouter/free ONLY on 429/503 rate-limit or capacity errors
  if (upstream.status === 429 || upstream.status === 503) {
    usedModel = FALLBACK_MODEL;
    upstream = await callOpenRouter(env.OPENROUTER_API_KEY, FALLBACK_MODEL, messages);
  }

  if (!upstream.ok) {
    let upstreamDetail = "";
    try {
      const errData = await upstream.json();
      upstreamDetail = errData?.error?.message || "";
    } catch {
      // ignore non-JSON error body
    }
    return jsonResponse(
      {
        error: "Unable to reach the AI assistant right now. Please try again shortly.",
        status: upstream.status,
        detail: upstreamDetail || undefined,
      },
      upstream.status === 429 ? 429 : 502
    );
  }

  const data = await upstream.json();
  const reply = extractReplyText(data);

  if (!reply) {
    return jsonResponse(
      { error: "Received an empty response from the model. Please retry." },
      502
    );
  }

  return jsonResponse({
    reply,
    model: data?.model || usedModel,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            Allow: "POST, OPTIONS",
          },
        });
      }
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed. Use POST." }, 405);
      }
      return handleChat(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
