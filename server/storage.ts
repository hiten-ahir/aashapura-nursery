import { type User, type InsertUser, type Plant, type InsertPlant } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Plant operations
  getAllPlants(): Promise<Plant[]>;
  getPlantById(id: string): Promise<Plant | undefined>;
  getPlantsByCategory(category: string): Promise<Plant[]>;
  createPlant(plant: InsertPlant): Promise<Plant>;
  updatePlant(id: string, plant: Partial<InsertPlant>): Promise<Plant | undefined>;
  deletePlant(id: string): Promise<boolean>;
  searchPlants(query: string): Promise<Plant[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private plants: Map<string, Plant>;

  constructor() {
    this.users = new Map();
    this.plants = new Map();
    this.seedPlantData();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllPlants(): Promise<Plant[]> {
    return Array.from(this.plants.values());
  }

  async getPlantById(id: string): Promise<Plant | undefined> {
    return this.plants.get(id);
  }

  async getPlantsByCategory(category: string): Promise<Plant[]> {
    return Array.from(this.plants.values()).filter(plant =>
      plant.tags.some(tag => tag.toLowerCase().includes(category.toLowerCase()))
    );
  }

  async createPlant(insertPlant: InsertPlant): Promise<Plant> {
    const id = randomUUID();
    const plant: Plant = { ...insertPlant, id };
    this.plants.set(id, plant);
    return plant;
  }

  async updatePlant(id: string, updateData: Partial<InsertPlant>): Promise<Plant | undefined> {
    const existingPlant = this.plants.get(id);
    if (!existingPlant) return undefined;
    
    const updatedPlant = { ...existingPlant, ...updateData };
    this.plants.set(id, updatedPlant);
    return updatedPlant;
  }

  async deletePlant(id: string): Promise<boolean> {
    return this.plants.delete(id);
  }

  async searchPlants(query: string): Promise<Plant[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.plants.values()).filter(plant =>
      plant.commonName.toLowerCase().includes(searchTerm) ||
      plant.botanicalName.toLowerCase().includes(searchTerm) ||
      plant.gujaratiName.includes(searchTerm) ||
      plant.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }

  private seedPlantData(): void {
    const plantsData = [
      {
        commonName: "Money Plant",
        botanicalName: "Epipremnum aureum",
        gujaratiName: "મની પ્લાન્ટ",
        tags: ["Foliage", "Climber"],
        images: ["https://images.unsplash.com/photo-1586985289906-406988974504?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
        description: "A popular indoor climbing plant with heart-shaped leaves",
        careInstructions: "Water weekly, indirect light, climbing support recommended",
        available: true
      },
      {
        commonName: "Krushna Kamal / Passionflower",
        botanicalName: "Passiflora incarnata",
        gujaratiName: "કૃષ્ણ કમળ",
        tags: ["Flowering", "Climber"],
        images: ["https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
        description: "Beautiful flowering climber with intricate purple flowers",
        careInstructions: "Full sun, regular watering, needs climbing support",
        available: true
      },
      {
        commonName: "Hibiscus / China Rose",
        botanicalName: "Hibiscus rosa-sinensis",
        gujaratiName: "જાસુદ",
        tags: ["Flowering"],
        images: ["https://pixabay.com/get/g5814a9167ef6bab3a93ed2891d28df898eec4bd05ebdc82f53bee3fa709eddbc7b3b80559aa0215d5e1e8b8639de55276ce1ed76d7a61fb304f17c1e77ce123c_1280.jpg"],
        description: "Vibrant flowering shrub with large colorful blooms",
        careInstructions: "Full sun, regular watering, prune after flowering",
        available: true
      },
      {
        commonName: "Marigold",
        botanicalName: "Tagetes erecta",
        gujaratiName: "ટાગરી",
        tags: ["Flowering"],
        images: ["https://pixabay.com/get/g669f22af0066d6254e83632359bc0736dc7fef3ab8870d3fcadc4ef50079d18aebf036229bf085f9d117c33bb38188752cdddfba5cca1ed22035e81749a38224_1280.jpg"],
        description: "Bright orange and yellow flowers, excellent for borders",
        careInstructions: "Full sun, moderate watering, deadhead regularly",
        available: true
      },
      {
        commonName: "Holy Basil / Tulsi",
        botanicalName: "Ocimum sanctum",
        gujaratiName: "તુલસી",
        tags: ["Medicinal", "Spice/Aromatic"],
        images: ["https://pixabay.com/get/g23b47deb03880b19f063ab89fc57e78f1d6108e6a756d53a592716d19a88c9bf7d52abd8eb6196f5c98933085d1330083736e5e8880d548a3a0ae1d51e287717_1280.jpg"],
        description: "Sacred medicinal plant with aromatic leaves",
        careInstructions: "Full sun to partial shade, regular watering, harvest leaves regularly",
        available: true
      },
      {
        commonName: "Rose",
        botanicalName: "Rosa spp.",
        gujaratiName: "ગુલાબ",
        tags: ["Flowering", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1518895949257-7621c3c786d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
        description: "Classic flowering shrub with fragrant blooms",
        careInstructions: "Full sun, regular watering, prune in winter",
        available: true
      },
      {
        commonName: "Snake Plant",
        botanicalName: "Sansevieria trifasciata",
        gujaratiName: "સ્નેક પ્લાન્ટ",
        tags: ["Foliage"],
        images: ["https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
        description: "Hardy indoor plant with upright variegated leaves",
        careInstructions: "Low light tolerant, water sparingly, very low maintenance",
        available: true
      },
      {
        commonName: "Areca Palm",
        botanicalName: "Dypsis lutescens",
        gujaratiName: "એરિકા પામ",
        tags: ["Palm", "Foliage"],
        images: ["https://pixabay.com/get/gdd50fa732f32cd5b678ae9a91deea435d527c10636c6ffec7f60811d11ef9c7dbe31243ccc7e3ee772b059b147d82ec3ec2086719d79debb5b323bd4b90eba46_1280.jpg"],
        description: "Elegant palm with feathery fronds, excellent air purifier",
        careInstructions: "Bright indirect light, regular watering, high humidity",
        available: true
      },
      {
        commonName: "Lemon",
        botanicalName: "Citrus limon",
        gujaratiName: "લીંબુ",
        tags: ["Fruit", "Spice/Aromatic"],
        images: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
        description: "Citrus fruit tree with fragrant flowers and edible fruits",
        careInstructions: "Full sun, regular watering, fertilize monthly",
        available: true
      },
      {
        commonName: "Spider Plant",
        botanicalName: "Chlorophytum comosum",
        gujaratiName: "સ્પાઈડર પ્લાન્ટ",
        tags: ["Foliage"],
        images: ["https://images.unsplash.com/photo-1586985289832-b3eb3d32e64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"],
        description: "Easy-care plant with arching leaves and plantlets",
        careInstructions: "Bright indirect light, moderate watering, propagates easily",
        available: true
      }
    ];

    plantsData.forEach(plantData => {
      const id = randomUUID();
      const plant: Plant = { ...plantData, id };
      this.plants.set(id, plant);
    });
  }
}

export const storage = new MemStorage();
