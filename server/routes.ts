import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLikedCatSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/cats", async (req, res) => {
    try {
      const numberOfCats = 15;

      const factPromises = Array.from({ length: numberOfCats }, () =>
        fetch("https://catfact.ninja/fact")
          .then(res => res.json())
          .then(data => data.fact)
          .catch(() => "Cats are amazing creatures!")
      );

      const cataasResponse = await fetch(`https://cataas.com/api/cats?limit=${numberOfCats}`);
      const cataasData = await cataasResponse.json();

      const facts = await Promise.all(factPromises);

      const cats = cataasData.slice(0, numberOfCats).map((catData: any, i: number) => {
        const catId = catData._id || catData.id || `cat-${Date.now()}-${i}`;
        return {
          id: catId,
          imageUrl: `https://cataas.com/cat/${catId}`,
          liked: false,
          fact: facts[i],
        };
      });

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
