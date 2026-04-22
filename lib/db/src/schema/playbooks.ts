import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const playbooksTable = pgTable("playbooks", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type"),
  read_time: text("read_time"),
  content: text("content"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
}, (table) => ({
  slugIdx: index("playbooks_slug_idx").on(table.slug),
  createdAtIdx: index("playbooks_created_at_idx").on(table.created_at),
}));

export const insertPlaybookSchema = createInsertSchema(playbooksTable).omit({ id: true, created_at: true, updated_at: true });
export type InsertPlaybook = z.infer<typeof insertPlaybookSchema>;
export type Playbook = typeof playbooksTable.$inferSelect;
