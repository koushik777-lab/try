import { 
  type User, 
  type InsertUser,
  type Product,
  type InsertProduct,
  type TravelPackage,
  type InsertTravelPackage,
  type Accommodation,
  type InsertAccommodation,
  type Booking,
  type InsertBooking,
  type Enquiry,
  type InsertEnquiry,
  type Article,
  type InsertArticle
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;
  
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Travel Packages
  getTravelPackages(): Promise<TravelPackage[]>;
  getTravelPackage(id: string): Promise<TravelPackage | undefined>;
  createTravelPackage(travelPackage: InsertTravelPackage): Promise<TravelPackage>;
  updateTravelPackage(id: string, travelPackage: Partial<InsertTravelPackage>): Promise<TravelPackage | undefined>;
  deleteTravelPackage(id: string): Promise<boolean>;
  
  // Accommodations
  getAccommodations(): Promise<Accommodation[]>;
  getAccommodation(id: string): Promise<Accommodation | undefined>;
  createAccommodation(accommodation: InsertAccommodation): Promise<Accommodation>;
  updateAccommodation(id: string, accommodation: Partial<InsertAccommodation>): Promise<Accommodation | undefined>;
  deleteAccommodation(id: string): Promise<boolean>;
  
  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking | undefined>;
  
  // Enquiries
  getEnquiries(): Promise<Enquiry[]>;
  getEnquiry(id: string): Promise<Enquiry | undefined>;
  createEnquiry(enquiry: InsertEnquiry): Promise<Enquiry>;
  updateEnquiry(id: string, enquiry: Partial<InsertEnquiry>): Promise<Enquiry | undefined>;
  
  // Articles
  getArticles(): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  getArticleBySlug(slug: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: string, article: Partial<InsertArticle>): Promise<Article | undefined>;
  deleteArticle(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private travelPackages: Map<string, TravelPackage>;
  private accommodations: Map<string, Accommodation>;
  private bookings: Map<string, Booking>;
  private enquiries: Map<string, Enquiry>;
  private articles: Map<string, Article>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.travelPackages = new Map();
    this.accommodations = new Map();
    this.bookings = new Map();
    this.enquiries = new Map();
    this.articles = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed admin user
    const adminUser: User = {
      id: "admin-1",
      username: "admin",
      email: "admin@shivasadhana.in",
      password: "admin123", // In real app, this would be hashed
      firstName: "Admin",
      lastName: "User",
      phone: "+91-9876543210",
      isAdmin: true,
      createdAt: new Date(),
    };
    this.users.set(adminUser.id, adminUser);

    // Seed products
    const products: Product[] = [
      {
        id: "prod-1",
        name: "Maha Kumbh Kit 2025",
        description: "Sacred Kumbh Mela kit containing essential spiritual items for pilgrimage",
        category: "handicraft",
        price: "299.00",
        originalPrice: "499.00",
        imageUrl: "https://pixabay.com/get/g64c1783afd41fdc80af584b523d18467188b5ef4773fbb000a92fd8f4007fa1b08ff9e74ab3d1944d745fc7ea6ce9d6d25d8954669234a62d5b674964620a52a_1280.jpg",
        stock: 45,
        rating: "5.0",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "prod-2",
        name: "Rudraksha Mala (in box)",
        description: "Sacred Rudraksha beads arranged in traditional mala formation for meditation",
        category: "rudraksha",
        price: "399.00",
        originalPrice: "899.00",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
        stock: 23,
        rating: "5.0",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "prod-3",
        name: "Rudraksha Mala (with certificate)",
        description: "Certified authentic Rudraksha mala with spiritual significance and blessing",
        category: "rudraksha",
        price: "499.00",
        originalPrice: "899.00",
        imageUrl: "https://pixabay.com/get/gd6ebecbd0a6f3d2389f2a55a18f683e409bf90910fa400ec632e5abe9bd4e33df699b29c25da1075f58e3ab66dd561a09675d6f58536badc3ff3e3ebc0d5ed9d_1280.jpg",
        stock: 18,
        rating: "4.0",
        isActive: true,
        createdAt: new Date(),
      },
    ];
    
    products.forEach(product => this.products.set(product.id, product));

    // Seed travel packages
    const travelPackages: TravelPackage[] = [
      {
        id: "travel-1",
        name: "Varanasi Spiritual Tour",
        destination: "Varanasi, India",
        description: "Experience the spiritual capital of India with guided temple visits and Ganga Aarti",
        price: "12999.00",
        duration: "3 Days 2 Nights",
        imageUrl: "https://pixabay.com/get/g980990834217d7db5a1a20df9116964fbeaedb004091b8660dda7c0abbbfca2ef0150c63a75ec270d83ef10fc3e01120c798b0a00801aaed0306268aa0d2837a_1280.jpg",
        highlights: ["Kashi Vishwanath Temple", "Ganga Aarti", "Boat ride at sunrise", "Sacred Ghats tour"],
        inclusions: ["Accommodation", "Meals", "Local transport", "Guide"],
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "travel-2",
        name: "Dubai Luxury Tour",
        destination: "Dubai, UAE",
        description: "Experience the city of skyscrapers and luxury with modern attractions",
        price: "45999.00",
        duration: "5 Days 4 Nights",
        imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&w=300&h=200&fit=crop",
        highlights: ["Burj Khalifa", "Desert Safari", "Dubai Mall", "Marina cruise"],
        inclusions: ["Flight", "Accommodation", "Meals", "Visa", "Transfers"],
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "travel-3",
        name: "Malaysia Cultural Tour",
        destination: "Malaysia",
        description: "Explore cultural diversity and natural beauty of Malaysia",
        price: "28999.00",
        duration: "4 Days 3 Nights",
        imageUrl: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&w=300&h=200&fit=crop",
        highlights: ["Kuala Lumpur", "Batu Caves", "Genting Highlands", "Cultural shows"],
        inclusions: ["Flight", "Accommodation", "Meals", "Local transport"],
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "travel-4",
        name: "Philippines Island Paradise",
        destination: "Philippines",
        description: "Paradise of islands and beaches with crystal clear waters",
        price: "35999.00",
        duration: "6 Days 5 Nights",
        imageUrl: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?ixlib=rb-4.0.3&w=300&h=200&fit=crop",
        highlights: ["Boracay Island", "Island hopping", "Snorkeling", "Beach resorts"],
        inclusions: ["Flight", "Accommodation", "Meals", "Activities", "Transfers"],
        isActive: true,
        createdAt: new Date(),
      },
    ];
    
    travelPackages.forEach(pkg => this.travelPackages.set(pkg.id, pkg));

    // Seed accommodations
    const accommodations: Accommodation[] = [
      {
        id: "acc-1",
        name: "Spiritual Retreat Ashram",
        location: "Rishikesh, Uttarakhand",
        description: "Peaceful ashram by the Ganges with meditation halls and yoga facilities",
        pricePerNight: "2500.00",
        imageUrls: [
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
        ],
        amenities: ["Free WiFi", "Yoga classes", "Vegetarian meals", "River view", "Meditation hall"],
        rating: "4.8",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: "acc-2",
        name: "Heritage Palace Hotel",
        location: "Varanasi, Uttar Pradesh",
        description: "Traditional palace converted into luxury hotel near Ghats",
        pricePerNight: "5500.00",
        imageUrls: [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&w=400&h=300&fit=crop"
        ],
        amenities: ["AC", "Room service", "Restaurant", "Spa", "Temple nearby"],
        rating: "4.5",
        isActive: true,
        createdAt: new Date(),
      },
    ];
    
    accommodations.forEach(acc => this.accommodations.set(acc.id, acc));

    // Seed articles
    const articles: Article[] = [
      {
        id: "article-1",
        title: "The Spiritual Essence of Varanasi: Why Every Seeker Must Visit",
        content: "Varanasi is not just a city – it's the soul of spirituality. From the holy Ganga to sacred temples, every corner of Varanasi tells a story of divine connection...",
        excerpt: "Discover why Varanasi is considered the spiritual capital of India and a must-visit destination for every spiritual seeker.",
        imageUrl: "https://pixabay.com/get/g73e15c0adac8167e323d6fab3f5cad0157020a2848df28723f5fa7ba7ca8302a1f415c8958e1346a1921db4dcb72fdeb9e761e9713d5d802716e6b6fac8565ba_1280.jpg",
        slug: "spiritual-essence-varanasi",
        isPublished: true,
        createdAt: new Date(),
      },
      {
        id: "article-2",
        title: "Mahashivaratri in Varanasi: A Night of Divine Union and Devotion",
        content: "Mahashivaratri in Varanasi is an experience beyond description. The spiritual capital of India transforms into a divine celebration...",
        excerpt: "Experience the most sacred night in Varanasi when devotees gather to celebrate Lord Shiva.",
        imageUrl: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
        slug: "mahashivaratri-varanasi",
        isPublished: true,
        createdAt: new Date(),
      },
    ];
    
    articles.forEach(article => this.articles.set(article.id, article));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      isAdmin: false,
      createdAt: new Date(),
      phone: insertUser.phone || null
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, userData: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...userData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Product methods
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isActive);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.category === category && p.isActive);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date(),
      originalPrice: insertProduct.originalPrice || null,
      stock: insertProduct.stock || null,
      rating: insertProduct.rating || null,
      isActive: insertProduct.isActive || null
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, productData: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updatedProduct = { ...product, ...productData };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Travel Package methods
  async getTravelPackages(): Promise<TravelPackage[]> {
    return Array.from(this.travelPackages.values()).filter(p => p.isActive);
  }

  async getTravelPackage(id: string): Promise<TravelPackage | undefined> {
    return this.travelPackages.get(id);
  }

  async createTravelPackage(insertTravelPackage: InsertTravelPackage): Promise<TravelPackage> {
    const id = randomUUID();
    const travelPackage: TravelPackage = { 
      ...insertTravelPackage, 
      id, 
      createdAt: new Date(),
      isActive: insertTravelPackage.isActive || null,
      highlights: insertTravelPackage.highlights ? (insertTravelPackage.highlights as string[]) : null,
      inclusions: insertTravelPackage.inclusions ? (insertTravelPackage.inclusions as string[]) : null
    };
    this.travelPackages.set(id, travelPackage);
    return travelPackage;
  }

  async updateTravelPackage(id: string, packageData: Partial<InsertTravelPackage>): Promise<TravelPackage | undefined> {
    const travelPackage = this.travelPackages.get(id);
    if (!travelPackage) return undefined;
    
    const updatedPackage = { 
      ...travelPackage, 
      ...packageData,
      highlights: packageData.highlights ? (packageData.highlights as string[]) : travelPackage.highlights,
      inclusions: packageData.inclusions ? (packageData.inclusions as string[]) : travelPackage.inclusions
    };
    this.travelPackages.set(id, updatedPackage);
    return updatedPackage;
  }

  async deleteTravelPackage(id: string): Promise<boolean> {
    return this.travelPackages.delete(id);
  }

  // Accommodation methods
  async getAccommodations(): Promise<Accommodation[]> {
    return Array.from(this.accommodations.values()).filter(a => a.isActive);
  }

  async getAccommodation(id: string): Promise<Accommodation | undefined> {
    return this.accommodations.get(id);
  }

  async createAccommodation(insertAccommodation: InsertAccommodation): Promise<Accommodation> {
    const id = randomUUID();
    const accommodation: Accommodation = { 
      ...insertAccommodation, 
      id, 
      createdAt: new Date(),
      rating: insertAccommodation.rating || null,
      isActive: insertAccommodation.isActive || null,
      imageUrls: insertAccommodation.imageUrls ? (insertAccommodation.imageUrls as string[]) : null,
      amenities: insertAccommodation.amenities ? (insertAccommodation.amenities as string[]) : null
    };
    this.accommodations.set(id, accommodation);
    return accommodation;
  }

  async updateAccommodation(id: string, accommodationData: Partial<InsertAccommodation>): Promise<Accommodation | undefined> {
    const accommodation = this.accommodations.get(id);
    if (!accommodation) return undefined;
    
    const updatedAccommodation = { 
      ...accommodation, 
      ...accommodationData,
      imageUrls: accommodationData.imageUrls ? (accommodationData.imageUrls as string[]) : accommodation.imageUrls,
      amenities: accommodationData.amenities ? (accommodationData.amenities as string[]) : accommodation.amenities
    };
    this.accommodations.set(id, updatedAccommodation);
    return updatedAccommodation;
  }

  async deleteAccommodation(id: string): Promise<boolean> {
    return this.accommodations.delete(id);
  }

  // Booking methods
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(b => b.userId === userId);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking, 
      id, 
      createdAt: new Date(),
      userId: insertBooking.userId || null,
      serviceId: insertBooking.serviceId || null,
      preferredDate: insertBooking.preferredDate || null,
      participants: insertBooking.participants || null,
      requirements: insertBooking.requirements || null,
      status: insertBooking.status || null,
      totalAmount: insertBooking.totalAmount || null
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBooking(id: string, bookingData: Partial<InsertBooking>): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;
    
    const updatedBooking = { ...booking, ...bookingData };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }

  // Enquiry methods
  async getEnquiries(): Promise<Enquiry[]> {
    return Array.from(this.enquiries.values());
  }

  async getEnquiry(id: string): Promise<Enquiry | undefined> {
    return this.enquiries.get(id);
  }

  async createEnquiry(insertEnquiry: InsertEnquiry): Promise<Enquiry> {
    const id = randomUUID();
    const enquiry: Enquiry = { 
      ...insertEnquiry, 
      id, 
      createdAt: new Date(),
      phone: insertEnquiry.phone || null,
      serviceType: insertEnquiry.serviceType || null,
      status: insertEnquiry.status || null,
      subject: insertEnquiry.subject || null
    };
    this.enquiries.set(id, enquiry);
    return enquiry;
  }

  async updateEnquiry(id: string, enquiryData: Partial<InsertEnquiry>): Promise<Enquiry | undefined> {
    const enquiry = this.enquiries.get(id);
    if (!enquiry) return undefined;
    
    const updatedEnquiry = { ...enquiry, ...enquiryData };
    this.enquiries.set(id, updatedEnquiry);
    return updatedEnquiry;
  }

  // Article methods
  async getArticles(): Promise<Article[]> {
    return Array.from(this.articles.values()).filter(a => a.isPublished);
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async getArticleBySlug(slug: string): Promise<Article | undefined> {
    return Array.from(this.articles.values()).find(a => a.slug === slug);
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = { 
      ...insertArticle, 
      id, 
      createdAt: new Date(),
      imageUrl: insertArticle.imageUrl || null,
      excerpt: insertArticle.excerpt || null,
      isPublished: insertArticle.isPublished || null
    };
    this.articles.set(id, article);
    return article;
  }

  async updateArticle(id: string, articleData: Partial<InsertArticle>): Promise<Article | undefined> {
    const article = this.articles.get(id);
    if (!article) return undefined;
    
    const updatedArticle = { ...article, ...articleData };
    this.articles.set(id, updatedArticle);
    return updatedArticle;
  }

  async deleteArticle(id: string): Promise<boolean> {
    return this.articles.delete(id);
  }
}

export const storage = new MemStorage();
