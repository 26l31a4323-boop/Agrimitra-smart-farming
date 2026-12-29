import { sql } from "drizzle-orm";
import { pgTable, text } from "drizzle-orm/pg-core";

const createdAt = () =>
  text("created_at").notNull().default(sql`now()::text`);

export const knowledgeEntries = pgTable("knowledge_entries", {
  id: text("id").primaryKey(),
  topic: text("topic").notNull(),
  crop: text("crop"),
  title: text("title").notNull(),
  content: text("content").notNull(),
  keywords: text("keywords").notNull(),
  sourceName: text("source_name").notNull(),
  sourceUrl: text("source_url").notNull(),
  reviewStatus: text("review_status").notNull().default("unreviewed"),
  lastUpdated: text("last_updated").notNull(),
});

export const conversations = pgTable("conversations", {
  id: text("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  question: text("question").notNull(),
  language: text("language").notNull(),
  answer: text("answer").notNull(),
  action: text("action").notNull(),
  confidence: text("confidence").notNull(),
  status: text("status").notNull(),
  sourceIds: text("source_ids").notNull(),
  createdAt: createdAt(),
});

export const forumPosts = pgTable("forum_posts", {
  id: text("id").primaryKey(),
  author: text("author").notNull(),
  village: text("village").notNull(),
  body: text("body").notNull(),
  createdAt: createdAt(),
});

export const forumReplies = pgTable("forum_replies", {
  id: text("id").primaryKey(),
  postId: text("post_id").notNull(),
  author: text("author").notNull(),
  body: text("body").notNull(),
  createdAt: createdAt(),
});

export const announcements = pgTable("announcements", {
  id: text("id").primaryKey(),
  titleEn: text("title_en").notNull(),
  titleTe: text("title_te").notNull(),
  titleTg: text("title_tg").notNull(),
  bodyEn: text("body_en").notNull(),
  bodyTe: text("body_te").notNull(),
  bodyTg: text("body_tg").notNull(),
  createdAt: createdAt(),
});
