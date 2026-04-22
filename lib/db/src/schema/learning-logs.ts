import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const learningLogsTable = pgTable("learning_logs", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  date: text("date"),
  tags: text("tags"), // JSON string
  excerpt: text("excerpt"),
  content: text("content"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
}, (table) => ({
  slugIdx: index("learning_logs_slug_idx").on(table.slug),
  createdAtIdx: index("learning_logs_created_at_idx").on(table.created_at),
}));

export const insertLearningLogSchema = createInsertSchema(learningLogsTable).omit({ id: true, created_at: true, updated_at: true });
export type InsertLearningLog = z.infer<typeof insertLearningLogSchema>;
export type LearningLog = typeof learningLogsTable.$inferSelect;
