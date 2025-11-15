import { type InsertLikedCat, type LikedCat, likedCats } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  saveLikedCat(cat: InsertLikedCat): Promise<LikedCat>;
  getLikedCats(sessionId: string): Promise<LikedCat[]>;
  clearLikedCats(sessionId: string): Promise<void>;
}

export class DbStorage implements IStorage {
  async saveLikedCat(cat: InsertLikedCat): Promise<LikedCat> {
    const [result] = await db.insert(likedCats).values(cat).returning();
    return result;
  }

  async getLikedCats(sessionId: string): Promise<LikedCat[]> {
    return await db
      .select()
      .from(likedCats)
      .where(eq(likedCats.sessionId, sessionId));
  }

  async clearLikedCats(sessionId: string): Promise<void> {
    await db.delete(likedCats).where(eq(likedCats.sessionId, sessionId));
  }
}

export const storage = new DbStorage();
