import { defineAction } from "@agent-native/core/action";
import { desc, eq, inArray } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description:
    "List a farmer session's recent AgriMitra questions and answers with their sources.",
  schema: z.object({ sessionId: z.string().min(1).max(80).default("agent") }),
  http: { method: "GET" },
  run: async ({ sessionId }) => {
    const db = getDb();
    const rows = await db
      .select()
      .from(schema.conversations)
      .where(eq(schema.conversations.sessionId, sessionId))
      .orderBy(desc(schema.conversations.createdAt))
      .limit(30);
    const ids = rows.flatMap((r) => JSON.parse(r.sourceIds) as string[]);
    const sources = ids.length
      ? await db
          .select()
          .from(schema.knowledgeEntries)
          .where(inArray(schema.knowledgeEntries.id, ids))
      : [];
    return rows.reverse().map((r) => ({
      ...r,
      sources: sources.filter((s) =>
        (JSON.parse(r.sourceIds) as string[]).includes(s.id),
      ),
    }));
  },
});
