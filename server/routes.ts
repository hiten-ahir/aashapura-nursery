import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPlantSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Plant routes
  app.get("/api/plants", async (_req, res) => {
    try {
      const plants = await storage.getAllPlants();
      res.json(plants);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch plants" });
    }
  });

  app.get("/api/plants/:id", async (req, res) => {
    try {
      const plant = await storage.getPlantById(req.params.id);
      if (!plant) {
        return res.status(404).json({ message: "Plant not found" });
      }
      res.json(plant);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch plant" });
    }
  });

  app.get("/api/plants/category/:category", async (req, res) => {
    try {
      const plants = await storage.getPlantsByCategory(req.params.category);
      res.json(plants);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch plants by category" });
    }
  });

  app.get("/api/plants/search/:query", async (req, res) => {
    try {
      const plants = await storage.searchPlants(req.params.query);
      res.json(plants);
    } catch (error) {
      res.status(500).json({ message: "Failed to search plants" });
    }
  });

  app.post("/api/plants", async (req, res) => {
    try {
      const plantData = insertPlantSchema.parse(req.body);
      const plant = await storage.createPlant(plantData);
      res.status(201).json(plant);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid plant data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create plant" });
    }
  });

  // Contact/inquiry endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, phone, message, plantInterest } = req.body;
      
      // In a real application, this would send email/SMS or store in database
      console.log("Contact inquiry received:", { name, phone, message, plantInterest });
      
      res.json({ message: "Inquiry received successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to process inquiry" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
