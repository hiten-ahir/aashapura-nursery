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
        images: [
          "https://toothmountainnursery.com/…/money-plant.jpg",
          "https://plantorbit.com/…/golden-money-plant.jpg",
          "https://commons.wikimedia.org/…/Money_Plant_3.jpg",
          "https://nparks.gov.sg/…/epipremnum_aureum.jpg"
        ],
        description: "A popular indoor plant with lush green and gold-variegated leaves, symbolizing prosperity.",
        careInstructions: "Indirect sunlight, moderate watering, well-draining soil; propagate easily via cuttings.",
        available: true
      },
      {
        commonName: "Krushna Kamal / Passionflower",
        botanicalName: "Passiflora incarnata",
        gujaratiName: "કૃષ્ણ કમળ",
        tags: ["Flowering", "Climber"],
        images: [
          "https://images.unsplash.com/photo-1605534468420-05671306f25a?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Exotic and intricate flowers that attract pollinators and hold cultural significance.",
        careInstructions: "Full sun to partial shade, fertile well-draining soil, regular watering, supports for climbing.",
        available: true
      },
      {
        commonName: "Hibiscus / China Rose",
        botanicalName: "Hibiscus rosa-sinensis",
        gujaratiName: "જાસુદ",
        tags: ["Flowering"],
        images: [
          "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Bold, colorful blooms used in traditional beauty and ceremonial applications.",
        careInstructions: "Full sun, regular watering, rich soil, pinch spent flowers to encourage more blooms.",
        available: true
      },
      {
        commonName: "Allamanda / Golden Trumpet",
        botanicalName: "Allamanda cathartica",
        gujaratiName: "એલમેન્ડા",
        tags: ["Flowering", "Climber"],
        images: [
          "https://images.unsplash.com/photo-1621649776441-0a89b06a37e3?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Vibrant yellow trumpet-shaped flowers that splash color throughout warm months.",
        careInstructions: "Full sun, well-draining soil, consistent watering, trim to control growth.",
        available: true
      },
      {
        commonName: "Marigold",
        botanicalName: "Tagetes erecta",
        gujaratiName: "ટાગરી",
        tags: ["Flowering"],
        images: [
          "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Bright orange or yellow blossoms, a staple for religious festivities and companion planting.",
        careInstructions: "Full sun, moderate watering, deadhead regularly to prolong bloom season.",
        available: true
      },
      {
        commonName: "Night Jasmine",
        botanicalName: "Cestrum nocturnum",
        gujaratiName: "રાતરાણી",
        tags: ["Flowering", "Fragrant"],
        images: [
          "https://images.unsplash.com/photo-1592152588354-83c4a74a8851?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Highly fragrant blooms that emit a captivating scent at night.",
        careInstructions: "Partial shade to full sun, keep soil moist, trim after flowering to maintain shape.",
        available: true
      },
      {
        commonName: "Dracaena",
        botanicalName: "Dracaena fragrans",
        gujaratiName: "ડ્રેસીના",
        tags: ["Foliage"],
        images: [
          "https://images.unsplash.com/photo-1524594224034-95f708dac8ab?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Architectural foliage plant prized for indoor elegance and low-maintenance care.",
        careInstructions: "Bright indirect light, minimal watering, avoid soggy soil.",
        available: true
      },
      {
        commonName: "Song of India",
        botanicalName: "Dracaena reflexa",
        gujaratiName: "સોંગ ઑફ ઈન્ડિયા",
        tags: ["Foliage"],
        images: [
          "https://images.unsplash.com/photo-1603077814962-05f5c1c7b3f2?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Elegant variegated foliage adding architectural interest to interiors.",
        careInstructions: "Bright, indirect light, moderate watering, prune to maintain bushy growth.",
        available: true
      },
      {
        commonName: "Parijat",
        botanicalName: "Nyctanthes arbor-tristis",
        gujaratiName: "પારિજાત",
        tags: ["Flowering", "Fragrant"],
        images: [
          "https://images.unsplash.com/photo-1624365026307-758f5d1c20d6?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Sacred, fragrant blooms that fall by morning, used in religious rituals.",
        careInstructions: "Full sun to partial shade, regular watering, well-draining soil recommended.",
        available: true
      },
      {
        commonName: "Sensitive Plant",
        botanicalName: "Mimosa pudica",
        gujaratiName: "લાજામણી",
        tags: ["Flowering", "Medicinal"],
        images: [
          "https://images.unsplash.com/photo-1630499893564-1f8dffb59e47?auto=format&fit=crop&w=400&h=300"
        ],
        description: "Delicate plant whose leaves fold upon touch; valued in traditional medicine.",
        careInstructions: "Partial shade, consistent moisture, avoid overwatering, grow in porous soil.",
        available: true
      },
      {
        commonName: "Ixora / Jungle Geranium",
        botanicalName: "Ixora coccinea",
        gujaratiName: "એગ્ઝોરા",
        tags: ["Flowering"],
        images: [
          "https://commons.wikimedia.org/wiki/File:Ixora_coccinea_flower_1.jpg"
        ],
        description: "Dense evergreen shrub with vibrant clusters of tubular star-shaped flowers, blooming nearly year-round.",
        careInstructions: "Full to partial sun, acidic well-draining soil, regular watering; prune after flowering to maintain shape.",
        available: true
      },
      {
        commonName: "Water Apple",
        botanicalName: "Syzygium aqueum",
        gujaratiName: "વોટર એપલ",
        tags: ["Fruit"],
        images: [
          "https://en.wikipedia.org/wiki/Syzygium_aqueum#/media/File:Syzygium_aqueum_leaf_structure.jpg"
        ],
        description: "Bell-shaped, crisp, juicy fruit with a mildly sweet flavor, popular in tropical regions.",
        careInstructions: "Plant in full sun to partial shade, moist but well-drained soil, moderate watering; suitable for warm, humid climates.",
        available: true
      },
      {
        commonName: "Phalsa",
        botanicalName: "Grewia asiatica",
        gujaratiName: "ફલસા",
        tags: ["Fruit"],
        images: [],
        description: "Small tart berries that are highly refreshing and used in beverages.",
        careInstructions: "Full sun, well-draining soil, moderate watering, prune lightly after fruiting.",
        available: true
      },
      {
        commonName: "Taiwan Pink Guava",
        botanicalName: "Psidium guajava",
        gujaratiName: "તાઈવાન પિંક જામફડ",
        tags: ["Fruit"],
        images: [],
        description: "Pink-fleshed guava variety with fragrant, sweet fruit, ideal for eating fresh or juicing.",
        careInstructions: "Full sun, rich loamy soil, regular watering—especially during flowering and fruiting; prune to shape.",
        available: true
      },
      {
        commonName: "Khatumbda",
        botanicalName: "Citrullus colocynthis",
        gujaratiName: "ખટુંબડા",
        tags: ["Medicinal", "Rare/Exotic"],
        images: [],
        description: "A vine-grown, rare medicinal plant producing small bitter fruits used in traditional remedies.",
        careInstructions: "Full sun, sandy well-drained soil, sparse watering—drought tolerant; handle with care (medicinal use).",
        available: true
      },
      {
        commonName: "Bullet Wood Tree",
        botanicalName: "Mimusops elengi",
        gujaratiName: "બોરસલ્લી",
        tags: ["Tree", "Fragrant"],
        images: [],
        description: "Fragrant evergreen tree with small, star-shaped blossoms; valued for its aromatic flowers and dense foliage.",
        careInstructions: "Full sun to partial shade, rich soil, regular watering; suitable as a shade or ornamental tree.",
        available: true
      },
      {
        commonName: "Wild Jujube",
        botanicalName: "Ziziphus mauritiana var. acidic",
        gujaratiName: "ખાટીઆબલી",
        tags: ["Fruit", "Tree"],
        images: [],
        description: "A fruit-bearing tree producing tangy, acidic jujubes; hardy and drought-tolerant.",
        careInstructions: "Full sun, well-draining soil, moderate watering once established; minimal pruning needed.",
        available: true
      },
      {
        commonName: "Jamun",
        botanicalName: "Syzygium cumini",
        gujaratiName: "જાબુ",
        tags: ["Fruit", "Tree"],
        images: [],
        description: "Deep-purple, juicy berries known for their sweet-tart taste and health benefits.",
        careInstructions: "Full sun, loamy or clay soils, ample water during fruiting; large tree—space accordingly.",
        available: true
      },
      {
        commonName: "Date Palm",
        botanicalName: "Phoenix dactylifera",
        gujaratiName: "ખારેક",
        tags: ["Fruit", "Palm"],
        images: [],
        description: "Tall palm producing sweet dates; iconic in arid landscapes.",
        careInstructions: "Full sun, sandy soil with good drainage, regular watering—especially during fruit development.",
        available: true
      },
      {
        commonName: "Coconut",
        botanicalName: "Cocos nucifera",
        gujaratiName: "નારિયેળ",
        tags: ["Fruit", "Palm"],
        images: [],
        description: "Tropical palm famous for versatile nuts; provides water, flesh, and fiber.",
        careInstructions: "Full sun, sandy coastal soils, frequent watering and high humidity; protect young seedlings.",
        available: true
      },
      {
        commonName: "Lemon",
        botanicalName: "Citrus limon",
        gujaratiName: "લીંબુ",
        tags: ["Fruit", "Spice/Aromatic"],
        images: ["https://images.unsplash.com/photo-1587049352847-70d0b29d6ef6?auto=format&fit=crop&w=400&h=300"],
        description: "Citrus tree producing tangy, aromatic yellow fruits rich in vitamin C.",
        careInstructions: "Full sun, well-draining soil, regular watering; fertilize during growing season.",
        available: true
      },
      {
        commonName: "Sweet Lime",
        botanicalName: "Citrus limetta",
        gujaratiName: "મોસંબી",
        tags: ["Fruit"],
        images: ["https://images.unsplash.com/photo-1603052875214-5a4df7f82d49?auto=format&fit=crop&w=400&h=300"],
        description: "Mildly sweet citrus fruit with pale green skin and refreshing juice.",
        careInstructions: "Full sun, fertile soil, regular watering; protect from frost.",
        available: true
      },
      {
        commonName: "Mandarin Orange",
        botanicalName: "Citrus reticulata",
        gujaratiName: "સેતૂર",
        tags: ["Fruit"],
        images: ["https://images.unsplash.com/photo-1612198747657-88b16fc34e36?auto=format&fit=crop&w=400&h=300"],
        description: "Small, easy-to-peel citrus fruits with sweet, juicy segments.",
        careInstructions: "Full sun, well-draining soil, regular watering; prune after harvest.",
        available: true
      },
      {
        commonName: "Custard Apple",
        botanicalName: "Annona squamosa",
        gujaratiName: "સીતાફળ",
        tags: ["Fruit"],
        images: ["https://images.unsplash.com/photo-1621795256282-1c73ad6f2a58?auto=format&fit=crop&w=400&h=300"],
        description: "Soft, creamy fruit with a sweet flavor and black seeds.",
        careInstructions: "Full sun, sandy loam soil, moderate watering; protect from strong winds.",
        available: true
      },
      {
        commonName: "Screw Pine",
        botanicalName: "Pandanus odorifer",
        gujaratiName: "કેડ",
        tags: ["Tree", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1605559426536-9dfcd5d77d38?auto=format&fit=crop&w=400&h=300"],
        description: "Fragrant tropical tree with long leaves used in perfumes and cooking.",
        careInstructions: "Full sun to partial shade, sandy soil, drought-tolerant once established.",
        available: true
      },
      {
        commonName: "Sapodilla / Chikoo",
        botanicalName: "Manilkara zapota",
        gujaratiName: "ચીકૂ",
        tags: ["Fruit"],
        images: ["https://images.unsplash.com/photo-1616696382647-4e26c7c0e591?auto=format&fit=crop&w=400&h=300"],
        description: "Sweet brown fruit with a malty flavor and smooth texture.",
        careInstructions: "Full sun, well-draining soil, moderate watering; avoid overwatering.",
        available: true
      },
      {
        commonName: "Indian Gooseberry / Amla",
        botanicalName: "Phyllanthus emblica",
        gujaratiName: "આવલા",
        tags: ["Fruit", "Medicinal"],
        images: ["https://images.unsplash.com/photo-1667300458262-75063bb68a8a?auto=format&fit=crop&w=400&h=300"],
        description: "Sour, vitamin-rich fruit widely used in Ayurvedic medicine.",
        careInstructions: "Full sun, loamy soil, low to moderate watering; drought-tolerant when mature.",
        available: true
      },
      {
        commonName: "Oleander",
        botanicalName: "Nerium oleander",
        gujaratiName: "કણેર",
        tags: ["Flowering", "Medicinal"],
        images: ["https://images.unsplash.com/photo-1620302047034-d8b77e1f21a0?auto=format&fit=crop&w=400&h=300"],
        description: "Beautiful flowering shrub with fragrant blooms; all parts are toxic if ingested.",
        careInstructions: "Full sun, well-draining soil, drought-tolerant; prune to maintain shape.",
        available: true
      },
      {
        commonName: "Papaya",
        botanicalName: "Carica papaya",
        gujaratiName: "પપૈયા",
        tags: ["Fruit"],
        images: ["https://images.unsplash.com/photo-1603052875214-2e8949b0f743?auto=format&fit=crop&w=400&h=300"],
        description: "Tropical fruit with sweet orange flesh and black seeds, rich in enzymes.",
        careInstructions: "Full sun, fertile soil, regular watering; avoid waterlogging.",
        available: true
      },
      {
        commonName: "Ashoka Tree",
        botanicalName: "Polyalthia longifolia",
        gujaratiName: "આશોપલવ",
        tags: ["Tree", "Ornamental"],
        images: ["https://images.unsplash.com/photo-1624334209903-7e45f2b99111?auto=format&fit=crop&w=400&h=300"],
        description: "Tall, slender evergreen tree often planted for ornamental and avenue purposes.",
        careInstructions: "Full sun to partial shade, well-draining soil, minimal watering once established.",
        available: true
      },
      
      
      
      
      {
        commonName: "Gulmohar",
        botanicalName: "Delonix regia",
        gujaratiName: "ગુલમોહર",
        tags: ["Tree", "Flowering"],
        images: ["https://images.unsplash.com/photo-1598986644267-fcdfabfb94d3?auto=format&fit=crop&w=400&h=300"],
        description: "A flamboyant tree with bright red-orange blossoms, creating a stunning summer canopy.",
        careInstructions: "Full sun, well-drained soil, moderate watering; suitable for warm climates.",
        available: true
      },
      {
        commonName: "Indian Almond",
        botanicalName: "Terminalia catappa",
        gujaratiName: "બદામ",
        tags: ["Tree", "Fruit"],
        images: ["https://images.unsplash.com/photo-1603584174275-7a3a7b3d5c1c?auto=format&fit=crop&w=400&h=300"],
        description: "A tropical tree with broad leaves and edible nuts, also known for its ornamental value.",
        careInstructions: "Full sun, sandy or loamy soil, moderate watering; drought tolerant once established.",
        available: true
      },
      {
        commonName: "Drumstick Tree",
        botanicalName: "Moringa oleifera",
        gujaratiName: "સરગવો",
        tags: ["Tree", "Medicinal"],
        images: ["https://images.unsplash.com/photo-1630483782992-052b7df34dd6?auto=format&fit=crop&w=400&h=300"],
        description: "Fast-growing tree with nutrient-rich pods and leaves, widely used in cooking and medicine.",
        careInstructions: "Full sun, well-drained soil, minimal watering once established.",
        available: true
      },
      {
        commonName: "Indian Jujube",
        botanicalName: "Ziziphus mauritiana",
        gujaratiName: "બેર",
        tags: ["Fruit", "Tree"],
        images: ["https://images.unsplash.com/photo-1624811074013-a9f1ec19d7f4?auto=format&fit=crop&w=400&h=300"],
        description: "A hardy fruit tree producing sweet, tangy fruits rich in vitamin C.",
        careInstructions: "Full sun, drought tolerant, occasional deep watering; prune for shape.",
        available: true
      },
      {
        commonName: "Rose",
        botanicalName: "Rosa spp.",
        gujaratiName: "ગુલાબ",
        tags: ["Flowering", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&h=300"],
        description: "Classic garden flower prized for beauty, fragrance, and variety of colors.",
        careInstructions: "Full sun, rich soil, regular watering, prune to promote healthy blooms.",
        available: true
      },
      {
        commonName: "Hibiscus",
        botanicalName: "Hibiscus rosa-sinensis",
        gujaratiName: "જાસુદ",
        tags: ["Flowering"],
        images: ["https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&h=300"],
        description: "Large, colorful blooms often used in worship and herbal remedies.",
        careInstructions: "Full sun, moderate watering, prune after blooms to encourage growth.",
        available: true
      },
      {
        commonName: "Holy Basil / Tulsi",
        botanicalName: "Ocimum sanctum",
        gujaratiName: "તુલસી",
        tags: ["Medicinal", "Spice/Aromatic"],
        images: ["https://images.unsplash.com/photo-1626201091272-f5c507a6cc50?auto=format&fit=crop&w=400&h=300"],
        description: "Sacred plant with aromatic leaves, revered in Ayurveda for medicinal properties.",
        careInstructions: "Full sun to partial shade, regular watering, pinch leaves for bushier growth.",
        available: true
      },
      {
        commonName: "Vidhya",
        botanicalName: "Unknown",
        gujaratiName: "વિધ્યા",
        tags: ["Rare/Exotic"],
        images: ["https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&h=300"],
        description: "A rare or exotic plant species with limited botanical information.",
        careInstructions: "Research species-specific needs; generally prefers well-drained soil and adequate sunlight.",
        available: true
      },
      {
        commonName: "Croton",
        botanicalName: "Codiaeum variegatum",
        gujaratiName: "ક્રોટોન",
        tags: ["Foliage"],
        images: ["https://images.unsplash.com/photo-1623857104562-0a3dc32c2a1f?auto=format&fit=crop&w=400&h=300"],
        description: "Colorful foliage plant with vibrant patterned leaves, ideal for indoor or garden décor.",
        careInstructions: "Bright indirect light, moderate watering, avoid cold drafts.",
        available: true
      },
      {
        commonName: "Betel Leaf",
        botanicalName: "Piper betle",
        gujaratiName: "નગરવેલ",
        tags: ["Climber", "Spice/Aromatic"],
        images: ["https://images.unsplash.com/photo-1592152588354-83c4a74a8851?auto=format&fit=crop&w=400&h=300"],
        description: "Aromatic vine whose leaves are used in traditional cuisine and rituals.",
        careInstructions: "Partial shade, moist soil, regular watering, support for climbing.",
        available: true
      },
      {
        commonName: "Tilak Tulsi",
        botanicalName: "Ocimum tenuiflorum 'Tilak'",
        gujaratiName: "તિલક તુલસી",
        tags: ["Medicinal", "Spice/Aromatic"],
        images: ["https://images.unsplash.com/photo-1622634663622-1c62a2e9a45a?auto=format&fit=crop&w=400&h=300"],
        description: "A sacred and aromatic variety of Tulsi with medicinal benefits and fragrant leaves.",
        careInstructions: "Full sun, well-draining soil, moderate watering; pinch tops to encourage bushy growth.",
        available: true
      },
      {
        commonName: "Spider Plant",
        botanicalName: "Chlorophytum comosum",
        gujaratiName: "સ્પાઈડર પ્લાન્ટ",
        tags: ["Foliage"],
        images: ["https://images.unsplash.com/photo-1588015970942-5e5097f5f4dd?auto=format&fit=crop&w=400&h=300"],
        description: "Popular indoor plant with arching green leaves striped in white; air-purifying.",
        careInstructions: "Bright indirect light, moderate watering, allow soil to dry between waterings.",
        available: true
      },
      {
        commonName: "Snake Plant",
        botanicalName: "Sansevieria trifasciata",
        gujaratiName: "સ્નેક પ્લાન્ટ",
        tags: ["Foliage"],
        images: ["https://images.unsplash.com/photo-1598899134739-24c46f58b8e8?auto=format&fit=crop&w=400&h=300"],
        description: "Hardy indoor plant with upright, sword-shaped leaves; excellent air purifier.",
        careInstructions: "Low to bright light, minimal watering, drought-tolerant.",
        available: true
      },
      {
        commonName: "Moses-in-the-Cradle",
        botanicalName: "Tradescantia spathacea",
        gujaratiName: "રોહીઓ",
        tags: ["Foliage"],
        images: ["https://images.unsplash.com/photo-1627925766464-3bbdc4c55ad2?auto=format&fit=crop&w=400&h=300"],
        description: "Ornamental plant with green leaves on top and purple undersides, producing small white flowers.",
        careInstructions: "Bright indirect light, well-draining soil, moderate watering.",
        available: true
      },
      {
        commonName: "Hawaiian Ti Plant",
        botanicalName: "Cordyline fruticosa",
        gujaratiName: "એરેલિના",
        tags: ["Foliage", "Rare/Exotic"],
        images: ["https://images.unsplash.com/photo-1603181903517-05c02b3a57f0?auto=format&fit=crop&w=400&h=300"],
        description: "Tropical plant with colorful, glossy leaves ranging from green to pink and red.",
        careInstructions: "Bright light, warm temperatures, consistent moisture, high humidity.",
        available: true
      },
      {
        commonName: "Norfolk Island Pine",
        botanicalName: "Araucaria heterophylla",
        gujaratiName: "ક્રિસમસ ટ્રી",
        tags: ["Tree", "Ornamental"],
        images: ["https://images.unsplash.com/photo-1604231812851-ccaf5f1b50a1?auto=format&fit=crop&w=400&h=300"],
        description: "Elegant conifer often grown indoors as a decorative tree or Christmas plant.",
        careInstructions: "Bright indirect light, moderate watering, protect from frost.",
        available: true
      },
      {
        commonName: "Desert Rose",
        botanicalName: "Adenium obesum",
        gujaratiName: "એડેનિયમ",
        tags: ["Flowering", "Rare/Exotic"],
        images: ["https://images.unsplash.com/photo-1595757009355-c95e8ad13e6d?auto=format&fit=crop&w=400&h=300"],
        description: "Succulent plant with thick stems and vibrant trumpet-shaped flowers.",
        careInstructions: "Full sun, sandy well-drained soil, minimal watering; protect from frost.",
        available: true
      },
      {
        commonName: "Bougainvillea",
        botanicalName: "Bougainvillea glabra",
        gujaratiName: "બોગનવેલ",
        tags: ["Flowering", "Climber"],
        images: ["https://images.unsplash.com/photo-1577086664690-d5812d69e44b?auto=format&fit=crop&w=400&h=300"],
        description: "Vigorous climbing plant with papery bracts in vivid colors, perfect for outdoor decoration.",
        careInstructions: "Full sun, minimal watering once established, train on trellis or walls.",
        available: true
      },
      {
        commonName: "Bhringraj",
        botanicalName: "Eclipta prostrata",
        gujaratiName: "ભૃંગરાજ",
        tags: ["Medicinal"],
        images: ["https://images.unsplash.com/photo-1632912943981-4b6b4ef57c43?auto=format&fit=crop&w=400&h=300"],
        description: "Ayurvedic herb known for promoting hair growth and supporting liver health.",
        careInstructions: "Full sun, moist soil, regular watering.",
        available: true
      },
      {
        commonName: "Safari Ficus",
        botanicalName: "Ficus var.",
        gujaratiName: "સફારી ફિકસ",
        tags: ["Foliage", "Rare/Exotic"],
        images: ["https://images.unsplash.com/photo-1606404200746-1f93c44e1a52?auto=format&fit=crop&w=400&h=300"],
        description: "Decorative variety of ficus with striking variegated leaves, ideal for indoor use.",
        careInstructions: "Bright indirect light, moderate watering, avoid overwatering.",
        available: true
      },
      {
        commonName: "Ashoka Tree",
        botanicalName: "Polyalthia longifolia",
        gujaratiName: "આશોપલવ",
        tags: ["Tree", "Ornamental"],
        images: ["https://images.unsplash.com/photo-1651652973628-d727c33b63b5?auto=format&fit=crop&w=400&h=300"],
        description: "Tall, slender evergreen tree with cascading branches, commonly used for landscaping.",
        careInstructions: "Full sun, well-draining soil, regular watering until established.",
        available: true
      },
      {
        commonName: "White Lily",
        botanicalName: "Lilium spp.",
        gujaratiName: "વ્હાઈટ લિલી",
        tags: ["Flowering", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1592924357228-bf8f994ed32b?auto=format&fit=crop&w=400&h=300"],
        description: "Elegant white blooms with a captivating fragrance, symbolizing purity and renewal.",
        careInstructions: "Full to partial sun, well-draining fertile soil, regular watering during growth; avoid waterlogging.",
        available: true
      },
      {
        commonName: "Marigold",
        botanicalName: "Tagetes erecta",
        gujaratiName: "ટાગરી",
        tags: ["Flowering"],
        images: ["https://images.unsplash.com/photo-1620283916881-0c582f3f28be?auto=format&fit=crop&w=400&h=300"],
        description: "Bright yellow and orange flowers popular in garlands and as a pest-repellent in gardens.",
        careInstructions: "Full sun, moderate watering, remove faded flowers to encourage more blooms.",
        available: true
      },
      {
        commonName: "Arabian Jasmine / Mogra",
        botanicalName: "Jasminum sambac",
        gujaratiName: "મોગરો",
        tags: ["Flowering", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1623260163164-f44b4e7f7b3b?auto=format&fit=crop&w=400&h=300"],
        description: "Small white fragrant flowers, widely used in perfumes, garlands, and tea flavoring.",
        careInstructions: "Full sun to partial shade, moist well-drained soil, prune after flowering for bushy growth.",
        available: true
      },
      {
        commonName: "Allspice",
        botanicalName: "Pimenta dioica",
        gujaratiName: "ઑલ સ્પાઈસ",
        tags: ["Spice/Aromatic"],
        images: ["https://upload.wikimedia.org/wikipedia/commons/3/3e/Pimenta_dioica_fruit.jpg"],
        description: "Aromatic spice tree producing berries that combine flavors of cinnamon, nutmeg, and cloves.",
        careInstructions: "Full sun, rich well-draining soil, regular watering; thrives in warm climates.",
        available: true
      },
      {
        commonName: "Canna Lily",
        botanicalName: "Canna indica",
        gujaratiName: "કન્ના",
        tags: ["Flowering"],
        images: ["https://images.unsplash.com/photo-1596961389876-fbb8e1d6b2f3?auto=format&fit=crop&w=400&h=300"],
        description: "Tropical plant with striking flowers and bold foliage, often grown for ornamental value.",
        careInstructions: "Full sun, moist rich soil, regular watering; remove spent blooms to encourage flowering.",
        available: true
      },
      {
        commonName: "Butterfly Pea",
        botanicalName: "Clitoria ternatea",
        gujaratiName: "અપરાજિતા",
        tags: ["Flowering", "Climber", "Medicinal"],
        images: ["https://images.unsplash.com/photo-1624366822644-28b12f14d61d?auto=format&fit=crop&w=400&h=300"],
        description: "Vivid blue flowers used for natural food coloring and in herbal teas for their health benefits.",
        careInstructions: "Full sun, well-draining soil, moderate watering; provide a trellis for climbing.",
        available: true
      },
      {
        commonName: "Crown of Thorns",
        botanicalName: "Euphorbia milii",
        gujaratiName: "યુફોર્બિયા",
        tags: ["Flowering", "Rare/Exotic"],
        images: ["https://images.unsplash.com/photo-1586717799130-2111e5dcb8d6?auto=format&fit=crop&w=400&h=300"],
        description: "Drought-tolerant succulent with colorful bracts and thorny stems, blooms year-round in warm climates.",
        careInstructions: "Full sun, sandy well-drained soil, infrequent watering; handle with care due to thorns and sap.",
        available: true
      },
      {
        commonName: "Rangoon Creeper",
        botanicalName: "Quisqualis indica",
        gujaratiName: "મધુમાલતી",
        tags: ["Flowering", "Climber", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1651073631571-2d8dd5b2f2b8?auto=format&fit=crop&w=400&h=300"],
        description: "Vine with fragrant flowers that change color from white to pink to red as they mature.",
        careInstructions: "Full sun, fertile well-drained soil, moderate watering; provide support for climbing.",
        available: true
      },
      {
        commonName: "Spanish Jasmine",
        botanicalName: "Jasminum grandiflorum",
        gujaratiName: "જાસ્મીન",
        tags: ["Flowering", "Fragrant"],
        images: ["https://upload.wikimedia.org/wikipedia/commons/0/0d/Jasminum_grandiflorum_flowers.jpg"],
        description: "Highly fragrant white flowers, a key ingredient in perfumes and essential oils.",
        careInstructions: "Full sun, rich well-drained soil, regular watering; prune to shape and encourage blooms.",
        available: true
      },
      {
        commonName: "Frangipani",
        botanicalName: "Plumeria rubra",
        gujaratiName: "ચંપો",
        tags: ["Flowering", "Fragrant"],
        images: ["https://images.unsplash.com/photo-1579010039967-d05d7bbf4e79?auto=format&fit=crop&w=400&h=300"],
        description: "Tropical tree with fragrant flowers in various colors, often used in leis and gardens.",
        careInstructions: "Full sun, sandy well-drained soil, minimal watering once established; drought tolerant.",
        available: true
      },
      {
        commonName: "Safari Ficus",
        botanicalName: "Ficus var.",
        gujaratiName: "સફારી ફિકસ",
        tags: ["Foliage", "Rare/Exotic"],
        images: ["https://upload.wikimedia.org/wikipedia/commons/f/f1/Ficus_microcarpa_bonsai.jpg"],
        description: "Unique ornamental ficus variety with striking foliage, ideal for decorative pots and bonsai.",
        careInstructions: "Bright indirect light, regular watering, well-drained soil; avoid overwatering.",
        available: true
      },
      {
        commonName: "Ashoka Tree",
        botanicalName: "Polyalthia longifolia",
        gujaratiName: "આશોપલવ",
        tags: ["Tree", "Ornamental"],
        images: ["https://upload.wikimedia.org/wikipedia/commons/4/4d/Polyalthia_longifolia_tree.jpg"],
        description: "Tall, slender evergreen tree with graceful drooping branches, popular as an avenue or ornamental tree.",
        careInstructions: "Full sun, moderate watering, grows in a variety of soils; minimal pruning required.",
        available: true
      },
      {
        commonName: "Table Palm",
        botanicalName: "Chamaedorea elegans",
        gujaratiName: "ટેબલ પામ",
        tags: ["Palm", "Foliage"],
        images: [
          "https://upload.wikimedia.org/wikipedia/commons/8/84/Chamaedorea_elegans_houseplant.jpg"
        ],
        description: "Compact, elegant palm with feather-like fronds, perfect for tabletops and indoor décor.",
        careInstructions: "Bright indirect light, keep soil evenly moist but not soggy, avoid direct harsh sunlight.",
        available: true
      },
      {
        commonName: "Foxtail Palm",
        botanicalName: "Wodyetia bifurcata",
        gujaratiName: "ફોક્સટેલ પામ",
        tags: ["Palm", "Ornamental"],
        images: [
          "https://upload.wikimedia.org/wikipedia/commons/4/41/Wodyetia_bifurcata_Foxtail_Palm.jpg"
        ],
        description: "Striking palm with bushy, foxtail-like fronds and a smooth gray trunk, ideal for landscapes.",
        careInstructions: "Full sun, well-draining soil, moderate watering; thrives in warm climates.",
        available: true
      },
      {
        commonName: "Areca Palm",
        botanicalName: "Dypsis lutescens",
        gujaratiName: "એરિકા પામ",
        tags: ["Palm", "Foliage"],
        images: [
          "https://upload.wikimedia.org/wikipedia/commons/c/c0/Dypsis_lutescens_Areca_Palm.jpg"
        ],
        description: "Popular indoor palm with arching fronds, excellent for air purification.",
        careInstructions: "Bright indirect light, keep soil lightly moist, avoid waterlogging; mist leaves occasionally.",
        available: true
      },
      {
        commonName: "Bottle Palm",
        botanicalName: "Hyophorbe lagenicaulis",
        gujaratiName: "બોટલ પામ",
        tags: ["Palm", "Ornamental"],
        images: [
          "https://upload.wikimedia.org/wikipedia/commons/2/20/Hyophorbe_lagenicaulis_Bottle_Palm.jpg"
        ],
        description: "Unique ornamental palm with a swollen trunk resembling a bottle, slow-growing and compact.",
        careInstructions: "Full sun, sandy well-drained soil, moderate watering; protect from frost.",
        available: true
      },
      {
        commonName: "Weeping Fig",
        botanicalName: "Ficus benjamina",
        gujaratiName: "ફિકસ",
        tags: ["Tree", "Foliage"],
        images: [
          "https://upload.wikimedia.org/wikipedia/commons/1/1c/Ficus_benjamina_Weeping_Fig.jpg"
        ],
        description: "Graceful tree with arching branches and glossy green leaves, often grown as an indoor ornamental.",
        careInstructions: "Bright, indirect light to partial shade, moderate watering, prune to maintain shape.",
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
