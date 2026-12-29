import { defineAction } from "@agent-native/core/action";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Reply to a farmer discussion post.",
  schema: z.object({
    postId: z.string().min(1),
    author: z.string().trim().min(1).max(60),
    body: z.string().trim().min(1).max(1000),
  }),
  run: async (input) => {
    const [row] = await getDb()
      .insert(schema.forumReplies)
      .values({
        id: crypto.randomUUID(),
        ...input,
        createdAt: new Date().toISOString(),
      })
      .returning();
    return row;
  },
});
