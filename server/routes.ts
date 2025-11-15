import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLikedCatSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/cats", async (req, res) => {
    try {
      const numberOfCats = 15;
      const cats = [];

      const factPromises = Array.from({ length: numberOfCats }, () =>
        fetch("https://catfact.ninja/fact")
          .then(res => res.json())
          .then(data => data.fact)
          .catch(() => "Cats are amazing creatures!")
      );

      const facts = await Promise.all(factPromises);

      const baseTimestamp = Date.now();
      for (let i = 0; i < numberOfCats; i++) {
        cats.push({
          id: `cat-${baseTimestamp}-${i}-${Math.random().toString(36).substring(7)}`,
          imageUrl: `https://cataas.com/cat?timestamp=${baseTimestamp + i * 1000}`,
          liked: false,
          fact: facts[i],
        });
      }

      res.json({ cats });
    } catch (error) {
      console.error("Error fetching cats:", error);
      res.status(500).json({ error: "Failed to fetch cats" });
    }
  });

  app.post("/api/liked-cats", async (req, res) => {
    try {
      const result = insertLikedCatSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid request data" });
      }

      const likedCat = await storage.saveLikedCat(result.data);
      res.json(likedCat);
    } catch (error) {
      console.error("Error saving liked cat:", error);
      res.status(500).json({ error: "Failed to save liked cat" });
    }
  });

  app.get("/api/liked-cats/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const likedCats = await storage.getLikedCats(sessionId);
      res.json({ likedCats });
    } catch (error) {
      console.error("Error fetching liked cats:", error);
      res.status(500).json({ error: "Failed to fetch liked cats" });
    }
  });

  app.delete("/api/liked-cats/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      await storage.clearLikedCats(sessionId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error clearing liked cats:", error);
      res.status(500).json({ error: "Failed to clear liked cats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
