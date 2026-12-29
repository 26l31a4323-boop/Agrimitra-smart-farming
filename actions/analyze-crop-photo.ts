import { defineAction } from "@agent-native/core/action";
import { completeText } from "@agent-native/core/server";
import { z } from "zod";

import {
  LANGUAGE_RULES,
  cleanModelText,
  hasDosage,
  parseJson,
  retrieve,
} from "../server/lib/agri.js";

export default defineAction({
  description:
    "Describe visible symptoms in a crop photo with a vision model. Not a confirmed diagnosis.",
  schema: z.object({
    image: z.string().max(4_000_000).describe("Base64 JPEG without data: prefix"),
    crop: z.string().max(60),
    language: z.enum(["en", "te", "tg"]),
  }),
  run: async ({ image, crop, language }) => {
    const sources = (await retrieve(`${crop} disease pest problems tegulu`, 6))
      .filter((e) => e.topic === "problems" || e.topic === "disease")
      .slice(0, 4);
    try {
      const result = await completeText({
        systemPrompt: `You examine crop photos for Indian farmers. Describe only what is visible. Give several possible causes, never a confirmed diagnosis. No chemical names or quantities. ${LANGUAGE_RULES[language]}
Return only JSON: {"isPlant": true|false, "symptoms": [], "possibleCauses": [], "nextSteps": [], "limitations": ""}`,
        messages: [
          {
            role: "user",
            content: [
              { type: "image", data: image, mediaType: "image/jpeg" },
              {
                type: "text",
                text: `Farmer says the crop is: ${crop}. Reference notes:\n${sources.map((s) => s.content).join("\n")}`,
              },
            ],
          },
        ],
        maxOutputTokens: 2000,
        temperature: 0.2,
        timeoutMs: 60_000,
      });
      const parsed = parseJson<{
        isPlant?: boolean;
        symptoms?: string[];
        possibleCauses?: string[];
        nextSteps?: string[];
        limitations?: string;
      }>(result.text);
      if (!parsed) throw new Error("Unreadable model reply");
      const clean = (list?: string[]) =>
        (list ?? []).map(cleanModelText).filter((s) => s && !hasDosage(s));
      return {
        status: "ok" as const,
        isPlant: parsed.isPlant !== false,
        symptoms: clean(parsed.symptoms),
        possibleCauses: clean(parsed.possibleCauses),
        nextSteps: clean(parsed.nextSteps),
        limitations: cleanModelText(parsed.limitations),
        sources,
      };
    } catch (error) {
      console.error("[analyze-crop-photo]", error);
      return { status: "unavailable" as const, sources };
    }
  },
});
