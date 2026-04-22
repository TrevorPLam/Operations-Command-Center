import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const templatesTable = pgTable("templates", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  format: text("format"),
  file_size: text("file_size"),
  download_url: text("download_url"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
}, (table) => ({
  slugIdx: index("templates_slug_idx").on(table.slug),
  createdAtIdx: index("templates_created_at_idx").on(table.created_at),
}));

export const insertTemplateSchema = createInsertSchema(templatesTable).omit({ id: true, created_at: true, updated_at: true });
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type Template = typeof templatesTable.$inferSelect;
