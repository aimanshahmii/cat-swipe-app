import { z } from "zod";

export const catSchema = z.object({
  id: z.string(),
  imageUrl: z.string(),
  liked: z.boolean().optional(),
});

export type Cat = z.infer<typeof catSchema>;

export const catResponseSchema = z.object({
  cats: z.array(catSchema),
});

export type CatResponse = z.infer<typeof catResponseSchema>;
