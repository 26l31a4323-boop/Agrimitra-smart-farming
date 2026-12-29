import { defineAction } from "@agent-native/core/action";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";

import {
  LANGUAGE_RULES,
  ask,
  cleanModelText,
  confidenceFor,
  hasDosage,
  parseJson,
  retrieve,
} from "../server/lib/agri.js";
import { getDb, schema } from "../server/db.js";

const REFUSAL = {
  en: "I don't have reliable information for this. Please contact your nearest Krishi Vigyan Kendra, agriculture officer, or the Kisan Call Centre at 1800-180-1551.",
  te: "దీనికి నా దగ్గర నమ్మదగిన సమాచారం లేదు. దగ్గరలోని కృషి విజ్ఞాన కేంద్రం, వ్యవసాయ అధికారి లేదా కిసాన్ కాల్ సెంటర్ 1800-180-1551 ను సంప్రదించండి.",
  tg: "Deeniki naa daggara reliable information ledu. Daggaralo unna KVK, agriculture officer leda Kisan Call Centre 1800-180-1551 ni contact cheyandi.",
};

export default defineAction({
  description:
    "Answer a farmer's question using only the AgriMitra knowledge base, with sources and confidence. Saves the turn to conversation history.",
  schema: z.object({
    question: z.string().min(2).max(1500),
    language: z.enum(["en", "te", "tg"]).default("en"),
    sessionId: z.string().min(1).max(80).default("agent"),
  }),
  run: async ({ question, language, sessionId }) => {
    const db = getDb();
    const history = await db
      .select()
      .from(schema.conversations)
      .where(eq(schema.conversations.sessionId, sessionId))
      .orderBy(desc(schema.conversations.createdAt))
      .limit(3);
    const past = history.reverse();
    // Follow-ups like "it has yellow leaves" need the crop named earlier.
    const entries = await retrieve(
      [...past.slice(-1).map((h) => h.question), question].join(" "),
    );

    let status = "ok";
    let answer = "";
    let action = "";
    let used: typeof entries = [];
    let supported = false;

    try {
      const context = entries
        .map((e) => `[${e.id}] ${e.title}: ${e.content} (${e.sourceName})`)
        .join("\n");
      const raw = await ask(
        `You are AgriMitra, a careful assistant for Indian farmers. Use ONLY the CONTEXT for agricultural facts. Never invent facts, schemes, subsidies, links, chemical names or quantities. Understand English, Telugu, Tenglish and mixed input. If essential details (crop, stage, location, symptoms) are missing, ask for them. If the context does not cover the question, say so. Recommend a KVK or agriculture officer when needed. ${LANGUAGE_RULES[language]}
Return only JSON: {"answer": "simple explanation", "action": "practical next steps", "usedIds": ["context ids actually used"], "supported": true|false}`,
        `CONTEXT:\n${context || "(nothing relevant found)"}\n\nEARLIER TURNS:\n${past.map((h) => `Farmer: ${h.question}\nAssistant: ${h.answer}`).join("\n") || "(none)"}\n\nFARMER QUESTION: ${question}`,
      );
      const parsed = parseJson<{
        answer?: string;
        action?: string;
        usedIds?: string[];
        supported?: boolean;
      }>(raw);
      if (!parsed?.answer) throw new Error("Unreadable model reply");
      answer = cleanModelText(parsed.answer);
      action = cleanModelText(parsed.action);
      used = entries.filter((e) => parsed.usedIds?.includes(e.id));
      supported = parsed.supported === true && used.length > 0;

      if (supported) {
        const verdict = parseJson<{ supported?: boolean }>(
          await ask(
            `You check agricultural answers. Return only JSON {"supported": true|false}. false if any factual agricultural claim in ANSWER is not backed by EVIDENCE. Questions to the farmer and advice to consult an expert are fine.`,
            `EVIDENCE:\n${used.map((e) => e.content).join("\n")}\n\nANSWER:\n${answer}\n${action}`,
          ),
        );
        supported = verdict?.supported === true;
      }
      if (hasDosage(`${answer} ${action}`)) {
        answer = REFUSAL[language];
        action = "";
        supported = false;
      }
    } catch (error) {
      console.error("[ask-agrimitra]", error);
      status = "unavailable";
      used = entries.slice(0, 4);
    }

    const row = {
      id: crypto.randomUUID(),
      sessionId,
      question,
      language,
      answer,
      action,
      confidence: confidenceFor(used, supported),
      status,
      sourceIds: JSON.stringify(used.map((e) => e.id)),
      createdAt: new Date().toISOString(),
    };
    await db.insert(schema.conversations).values(row);
    return { ...row, sources: used };
  },
});
