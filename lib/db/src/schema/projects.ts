import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const projectsTable = pgTable("projects", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  status: text("status"),
  date: text("date"),
  overview: text("overview"),
  role: text("role"),
  outcomes: text("outcomes"), // JSON string
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
}, (table) => ({
  slugIdx: index("projects_slug_idx").on(table.slug),
  createdAtIdx: index("projects_created_at_idx").on(table.created_at),
}));

export const insertProjectSchema = createInsertSchema(projectsTable).omit({ id: true, created_at: true, updated_at: true });
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projectsTable.$inferSelect;
