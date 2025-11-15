import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/cats", async (req, res) => {
    try {
      const numberOfCats = 15;
      const cats = [];

      for (let i = 0; i < numberOfCats; i++) {
        cats.push({
          id: `cat-${Date.now()}-${i}-${Math.random().toString(36).substring(7)}`,
          imageUrl: `https://cataas.com/cat?timestamp=${Date.now()}-${i}`,
          liked: false,
        });
      }

      res.json({ cats });
    } catch (error) {
      console.error("Error fetching cats:", error);
      res.status(500).json({ error: "Failed to fetch cats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
