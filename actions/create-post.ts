import { defineAction } from "@agent-native/core/action";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "Post a question or tip in the farmer discussion.",
  schema: z.object({
    author: z.string().trim().min(1).max(60),
    village: z.string().trim().max(60).default(""),
    body: z.string().trim().min(3).max(1000),
  }),
  run: async (input) => {
    const [row] = await getDb()
      .insert(schema.forumPosts)
      .values({
        id: crypto.randomUUID(),
        ...input,
        createdAt: new Date().toISOString(),
      })
      .returning();
    return row;
  },
});
