import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated, authStorage } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth first
  await setupAuth(app);
  registerAuthRoutes(app);

  // === Games API ===

  // List Games
  app.get(api.games.list.path, async (req, res) => {
    const games = await storage.getGames();
    res.json(games);
  });

  // Get Game
  app.get(api.games.get.path, async (req, res) => {
    const game = await storage.getGame(Number(req.params.id));
    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }
    res.json(game);
  });

  // Create Game (Protected)
  app.post(api.games.create.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const dbUser = await authStorage.getUser(userId);
    if (dbUser?.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
    try {
      const bodySchema = api.games.create.input.extend({
        releaseDate: z.coerce.date(),
      });
      const input = bodySchema.parse(req.body);
      const game = await storage.createGame(input);
      res.status(201).json(game);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Update Game (Protected)
  app.put(api.games.update.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const dbUser = await authStorage.getUser(userId);
    if (dbUser?.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
    try {
      const bodySchema = api.games.update.input.extend({
        releaseDate: z.coerce.date().optional(),
      });
      const input = bodySchema.parse(req.body);
      const game = await storage.updateGame(Number(req.params.id), input);
      if (!game) {
        return res.status(404).json({ message: "Game not found" });
      }
      res.json(game);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Delete Game (Protected)
  app.delete(api.games.delete.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const dbUser = await authStorage.getUser(userId);
    if (dbUser?.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
    const id = Number(req.params.id);
    const game = await storage.getGame(id);
    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }
    await storage.deleteGame(id);
    res.status(204).send();
  });

  // === Contact API ===
  app.get(api.contact.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const dbUser = await authStorage.getUser(userId);
    if (dbUser?.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden" });
    }
    const messages = await storage.getMessages();
    res.json(messages);
  });

  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.contact.delete.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const dbUser = await authStorage.getUser(userId);
    if (dbUser?.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden" });
    }
    await storage.deleteMessage(Number(req.params.id));
    res.status(204).send();
  });

  // === Stats API ===
  app.get(api.stats.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const dbUser = await authStorage.getUser(userId);
    if (dbUser?.role !== 'admin') {
      return res.status(403).json({ message: "Forbidden" });
    }
    const [gamesList, messagesList] = await Promise.all([
      storage.getGames(),
      storage.getMessages()
    ]);
    res.json({
      totalGames: gamesList.length,
      totalMessages: messagesList.length
    });
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const games = await storage.getGames();
  if (games.length === 0) {
    console.log("Seeding database...");
    
    await storage.createGame({
      title: "CYBER HORIZON",
      description: "A futuristic open-world RPG where humanity fights for survival in a neon-drenched metropolis controlled by rogue AI.",
      genre: "Action RPG",
      releaseDate: new Date("2026-11-15"),
      rating: "9.8/10",
      imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2670",
      trailerUrl: "#",
      isFeatured: true,
      downloadUrl: "#",
    });

    await storage.createGame({
      title: "NEON PROTOCOL",
      description: "Fast-paced tactical shooter set in a zero-gravity space station. Master the art of movement and precision.",
      genre: "FPS",
      releaseDate: new Date("2025-08-20"),
      rating: "9.5/10",
      imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2670",
      trailerUrl: "#",
      isFeatured: true,
      downloadUrl: "#",
    });

    await storage.createGame({
      title: "VOID RUNNER",
      description: "High-speed racing through procedural wormholes. One mistake means oblivion.",
      genre: "Racing",
      releaseDate: new Date("2025-05-10"),
      rating: "9.2/10",
      imageUrl: "https://images.unsplash.com/photo-1535059296538-4b7261df02b0?auto=format&fit=crop&q=80&w=2671",
      trailerUrl: "#",
      isFeatured: false,
      downloadUrl: "#",
    });
    
    console.log("Database seeded!");
  }
}
