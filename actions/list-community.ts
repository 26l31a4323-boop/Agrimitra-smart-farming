import { defineAction } from "@agent-native/core/action";
import { asc, desc } from "drizzle-orm";
import { z } from "zod";

import { getDb, schema } from "../server/db.js";

export default defineAction({
  description: "List farmer discussion posts with replies, and announcements.",
  schema: z.object({}),
  http: { method: "GET" },
  run: async () => {
    const db = getDb();
    const [posts, replies, announcements] = await Promise.all([
      db
        .select()
        .from(schema.forumPosts)
        .orderBy(desc(schema.forumPosts.createdAt))
        .limit(50),
      db
        .select()
        .from(schema.forumReplies)
        .orderBy(asc(schema.forumReplies.createdAt)),
      db.select().from(schema.announcements).orderBy(asc(schema.announcements.id)),
    ]);
    return {
      posts: posts.map((p) => ({
        ...p,
        replies: replies.filter((r) => r.postId === p.id),
      })),
      announcements,
    };
  },
});
