import { pgTable, varchar, timestamp, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const catSchema = z.object({
  id: z.string(),
  imageUrl: z.string(),
  liked: z.boolean().optional(),
  fact: z.string().optional(),
});

export type Cat = z.infer<typeof catSchema>;

export const catResponseSchema = z.object({
  cats: z.array(catSchema),
});

export type CatResponse = z.infer<typeof catResponseSchema>;

export const likedCats = pgTable("liked_cats", {
  id: varchar("id").primaryKey(),
  imageUrl: text("image_url").notNull(),
  sessionId: varchar("session_id").notNull(),
  likedAt: timestamp("liked_at").defaultNow().notNull(),
});

export const insertLikedCatSchema = createInsertSchema(likedCats).omit({
  likedAt: true,
});

export type InsertLikedCat = z.infer<typeof insertLikedCatSchema>;
export type LikedCat = typeof likedCats.$inferSelect;
