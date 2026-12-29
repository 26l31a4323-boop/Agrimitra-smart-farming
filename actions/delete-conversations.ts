import { defineAction } from "@agent-native/core/action";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Delete a farmer session's AgriMitra conversation history.",
  schema: z.object({ sessionId: z.string().min(1).max(80) }),
  http: { method: "DELETE" },
  run: async ({ sessionId }) => {
    await getDb()
      .delete(schema.conversations)
      .where(eq(schema.conversations.sessionId, sessionId));
    return { ok: true };
  },
});
