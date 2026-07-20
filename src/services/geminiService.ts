import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env.js";
import { AppError } from "../middleware/errorHandler.js";

/** Minimum gap between Gemini API calls (ms) — avoids free-tier bursts. */
const MIN_CALL_GAP_MS = 4_000;
/** Pause between SSE text chunks so replies feel typed, not dumped. */
export const STREAM_CHUNK_DELAY_MS = 35;

let lastGeminiCallAt = 0;
let geminiQueue: Promise<void> = Promise.resolve();

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Serialize Gemini calls and wait at least MIN_CALL_GAP_MS between them. */
export async function withGeminiThrottle<T>(fn: () => Promise<T>): Promise<T> {
  const run = geminiQueue.then(async () => {
    const wait = Math.max(0, MIN_CALL_GAP_MS - (Date.now() - lastGeminiCallAt));
    if (wait > 0) await sleep(wait);
    lastGeminiCallAt = Date.now();
    return fn();
  });
  // Keep the queue alive even if this call fails
  geminiQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

export function isQuotaError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { status?: number; message?: string };
  return (
    e.status === 429 ||
    /quota|rate.?limit|too many requests/i.test(e.message ?? "")
  );
}

function getClient() {
  if (!env.GEMINI_API_KEY) {
    throw new AppError(
      "GEMINI_API_KEY is not configured. Add it to the backend .env to enable AI features.",
      503
    );
  }
  return new GoogleGenerativeAI(env.GEMINI_API_KEY);
}

/** Prefer a lighter free-tier-friendly flash model. */
const MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";

export function systemPrompt(role: string) {
  return `You are SageBite's culinary AI assistant. ${role}
Be practical, encouraging, and food-safety aware. Prefer clear structure with headings and bullet lists when helpful.
Never invent real medical or allergen guarantees — suggest users verify for dietary conditions.`;
}

export async function generateText(opts: {
  system: string;
  user: string;
  history?: { role: "user" | "assistant"; content: string }[];
}) {
  return withGeminiThrottle(async () => {
    const genAI = getClient();
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: opts.system,
    });

    const chat = model.startChat({
      history: (opts.history ?? []).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
    });

    const result = await chat.sendMessage(opts.user);
    return result.response.text();
  });
}

export async function* streamText(opts: {
  system: string;
  user: string;
  history?: { role: "user" | "assistant"; content: string }[];
}) {
  const stream = await withGeminiThrottle(async () => {
    const genAI = getClient();
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: opts.system,
    });

    const chat = model.startChat({
      history: (opts.history ?? []).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
    });

    return chat.sendMessageStream(opts.user);
  });

  for await (const chunk of stream.stream) {
    const text = chunk.text();
    if (text) {
      yield text;
      await sleep(STREAM_CHUNK_DELAY_MS);
    }
  }
}

export async function* streamImageAnalysis(opts: {
  system: string;
  prompt: string;
  mimeType: string;
  data: string;
}) {
  const result = await withGeminiThrottle(async () => {
    const genAI = getClient();
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: opts.system,
    });

    return model.generateContentStream([
      { text: opts.prompt },
      {
        inlineData: {
          mimeType: opts.mimeType,
          data: opts.data,
        },
      },
    ]);
  });

  for await (const chunk of result.stream) {
    const text = chunk.text();
    if (text) {
      yield text;
      await sleep(STREAM_CHUNK_DELAY_MS);
    }
  }
}

/** Yield a full string in small pieces so demo/fallback replies feel streamed. */
export async function* trickleText(text: string, chunkSize = 24) {
  for (let i = 0; i < text.length; i += chunkSize) {
    yield text.slice(i, i + chunkSize);
    await sleep(STREAM_CHUNK_DELAY_MS);
  }
}

export function parseJsonLoose<T>(text: string): T {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  const slice = start >= 0 && end > start ? raw.slice(start, end + 1) : raw;
  return JSON.parse(slice) as T;
}

/** Offline-friendly fallback when Gemini is unavailable (demo mode). */
export function demoChatReply(message: string): string {
  return `Here's a quick SageBite tip about "${message.slice(0, 80)}":

- Start with fresh, seasonal ingredients when you can.
- Balance salt, acid, fat, and heat for better flavor.
- Taste as you cook — small adjustments beat big corrections.

Want a full recipe, a substitution idea, or a shopping list? Tell me what you're craving.

*(Gemini rate limit or offline mode — showing a local tip. Try again in about a minute.)*`;
}

export function demoMealPlan(params: {
  days: number;
  calorieTarget: number;
  dietaryRestrictions: string[];
  cuisinePrefs: string[];
  detailLevel: string;
}): string {
  const diet = params.dietaryRestrictions.join(", ") || "none";
  const cuisines = params.cuisinePrefs.join(", ") || "mixed";
  const lines = Array.from({ length: params.days }, (_, i) => {
    const day = i + 1;
    return `### Day ${day}
- **Breakfast:** Greek yogurt bowl with berries (~350 kcal)
- **Lunch:** Herb roasted chicken salad (~550 kcal)
- **Dinner:** Lemon garlic salmon with quinoa (~700 kcal)
- **Snack:** Hummus + vegetables (~200 kcal)`;
  }).join("\n\n");

  return `# ${params.days}-Day SageBite Meal Plan

**Target:** ~${params.calorieTarget} kcal/day  
**Restrictions:** ${diet}  
**Cuisine prefs:** ${cuisines}  
**Detail:** ${params.detailLevel}

${lines}

## Grocery list
- Greek yogurt, berries, mixed greens
- Chicken breast, salmon fillets
- Quinoa, olive oil, lemons, garlic
- Hummus, cucumbers, carrots
- Fresh herbs (parsley, dill)

*Gemini quota hit or offline — demo plan shown. Retry shortly for a live AI plan.*`;
}

export function demoRecommendations(titles: string[]) {
  return {
    recommendations: titles.slice(0, 6).map((title, i) => ({
      title,
      reason: `Matches your recent favorites and balances flavor variety (#${i + 1}).`,
      fitScore: 92 - i * 4,
    })),
  };
}

export function demoImageAnalysis(): string {
  return `# Image analysis (demo)

I spotted what looks like **fresh vegetables and pantry staples**.

## Likely ingredients
- Tomatoes, leafy greens, onion
- Olive oil / pantry seasoning

## Recipe ideas
1. **Mediterranean veggie skillet** — 20 minutes, easy
2. **Garden grain bowl** — quinoa + roasted veg
3. **Quick tomato herb pasta**

## Rough nutrition (per serving idea)
- ~420–520 kcal depending on oil and grains

*Gemini quota hit or offline — demo analysis shown. Retry in a minute for live multimodal results.*`;
}
