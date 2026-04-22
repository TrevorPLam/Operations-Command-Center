import { pgTable, text, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const capabilitiesTable = pgTable("capabilities", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  short_description: text("short_description"),
  overview: text("overview"),
  icon: text("icon"),
  kpis: text("kpis"), // JSON string
  related_skills: text("related_skills"), // JSON string
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
}, (table) => ({
  slugIdx: index("capabilities_slug_idx").on(table.slug),
  createdAtIdx: index("capabilities_created_at_idx").on(table.created_at),
}));

export const insertCapabilitySchema = createInsertSchema(capabilitiesTable).omit({ id: true, created_at: true, updated_at: true });
export type InsertCapability = z.infer<typeof insertCapabilitySchema>;
export type Capability = typeof capabilitiesTable.$inferSelect;
