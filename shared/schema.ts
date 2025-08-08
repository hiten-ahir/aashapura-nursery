import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const plants = pgTable("plants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  commonName: text("common_name").notNull(),
  botanicalName: text("botanical_name").notNull(),
  gujaratiName: text("gujarati_name").notNull(),
  tags: text("tags").array().notNull().default([]),
  images: text("images").array().notNull().default([]),
  description: text("description"),
  careInstructions: text("care_instructions"),
  available: boolean("available").notNull().default(true),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPlantSchema = createInsertSchema(plants).pick({
  commonName: true,
  botanicalName: true,
  gujaratiName: true,
  tags: true,
  images: true,
  description: true,
  careInstructions: true,
  available: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPlant = z.infer<typeof insertPlantSchema>;
export type Plant = typeof plants.$inferSelect;
