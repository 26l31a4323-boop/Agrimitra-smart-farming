import { completeText } from "@agent-native/core/server";

import { CROPS, SCHEMES, type Lang } from "../../shared/content.js";
import { getDb, schema } from "../db.js";

export type Entry = typeof schema.knowledgeEntries.$inferSelect;
export type Confidence = "high" | "moderate" | "insufficient";

const has = (text: string, keyword: string) => {
  const k = keyword.trim().toLowerCase();
  if (!k) return false;
  if (/^[a-z0-9 -]+$/.test(k))
    return new RegExp(`(^|[^a-z0-9])${k}`).test(text);
  return text.includes(k);
};

export async function retrieve(query: string, limit = 12): Promise<Entry[]> {
  const text = query.toLowerCase();
  const crops = CROPS.filter((c) =>
    c.keywords.split(",").some((k) => has(text, k)),
  ).map((c) => c.id);
  const namedScheme = SCHEMES.some((s) =>
    s.keywords.split(",").some((k) => has(text, k)),
  );
  const rows = await getDb().select().from(schema.knowledgeEntries);
  return rows
    .map((row) => {
      const hits = row.keywords.split(",").filter((k) => has(text, k)).length;
      const cropMatch = row.crop !== null && crops.includes(row.crop);
      // A named crop excludes entries written for a different crop.
      if (row.crop && crops.length && !cropMatch) return { row, score: 0 };
      if (row.topic === "scheme" && !namedScheme && !hits)
        return { row, score: 0 };
      const symptom = !row.crop && row.topic !== "scheme";
      return { row, score: (symptom ? hits * 3 : hits) + (cropMatch ? 2 : 0) };
    })
    .filter((r) => r.score > 1 || (r.score > 0 && !r.row.crop))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.row);
}

export function confidenceFor(used: Entry[], supported: boolean): Confidence {
  if (!supported || used.length === 0) return "insufficient";
  return used.some((e) => e.reviewStatus === "expert_reviewed")
    ? "high"
    : "moderate";
}

export const LANGUAGE_RULES: Record<Lang, string> = {
  en: "Reply in simple English.",
  te: "Reply in simple spoken Telugu using Telugu script.",
  tg: "Reply in natural Tenglish: Telugu written in English letters mixed with common English farming words, e.g. 'Mee pantalo aakulu yellow ga unte, mundu drainage check cheyandi.' Never use Telugu script or formal Telugu.",
};

export function parseJson<T>(text: string): T | null {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]) as T;
  } catch {
    return null;
  }
}

const DOSAGE =
  /\d+(\.\d+)?\s*(kg|g|gm|grams?|ml|l|litres?|liters?)\s*(\/|per\s+)\s*(ha|hectare|acre|l\b|litre|liter|pump|tank)/i;

export const cleanModelText = (text: unknown) =>
  String(text ?? "")
    .replace(/https?:\/\/\S+/g, "")
    .trim();

export const hasDosage = (text: string) => DOSAGE.test(text);

export async function ask(systemPrompt: string, input: string) {
  const result = await completeText({
    systemPrompt,
    input,
    maxOutputTokens: 2500,
    temperature: 0.2,
    timeoutMs: 45_000,
  });
  return result.text;
}
