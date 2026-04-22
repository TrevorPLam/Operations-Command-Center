import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const casesTable = pgTable("cases", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  company: text("company"),
  date: text("date"),
  short_description: text("short_description"),
  context: text("context"),
  approach: text("approach"),
  implementation: text("implementation"),
  metrics: text("metrics"), // JSON string
  capabilities_used: text("capabilities_used"), // JSON string
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
}, (table) => ({
  slugIdx: index("cases_slug_idx").on(table.slug),
  createdAtIdx: index("cases_created_at_idx").on(table.created_at),
}));

export const insertCaseSchema = createInsertSchema(casesTable).omit({ id: true, created_at: true, updated_at: true });
export type InsertCase = z.infer<typeof insertCaseSchema>;
export type Case = typeof casesTable.$inferSelect;
