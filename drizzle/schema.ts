import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, bigint } from "drizzle-orm/mysql-core";

// ============ USER TABLE ============
// Supports both standalone auth (email/password) and OAuth
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).unique(), // Optional for OAuth
  email: varchar("email", { length: 320 }).notNull().unique(),
  password: varchar("password", { length: 255 }), // Hashed password for standalone auth
  name: text("name"),
  loginMethod: varchar("loginMethod", { length: 64 }).default("local"), // local, oauth, etc.
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ============ CUSTOMERS (Parent Companies / Groups) ============
export const customers = mysqlTable("customers", {
  id: int("id").autoincrement().primaryKey(),
  globalOneId: varchar("globalOneId", { length: 64 }), // External identifier like D&B
  name: varchar("name", { length: 255 }).notNull(),
  registeredName: varchar("registeredName", { length: 255 }),
  localName: varchar("localName", { length: 255 }),
  tradeName: varchar("tradeName", { length: 255 }),
  
  // Industry & Classification
  industry: varchar("industry", { length: 128 }),
  industryCode: varchar("industryCode", { length: 32 }),
  businessType: varchar("businessType", { length: 128 }),
  
  // Company Details
  foundedDate: varchar("foundedDate", { length: 32 }),
  operatingStatus: mysqlEnum("operatingStatus", ["active", "inactive", "dissolved", "unknown"]).default("active"),
  isIndependent: boolean("isIndependent").default(true),
  
  // Registration Info
  registrationCountry: varchar("registrationCountry", { length: 64 }),
  registrationAddress: text("registrationAddress"),
  registrationNumber: varchar("registrationNumber", { length: 64 }),
  registrationType: varchar("registrationType", { length: 64 }),
  
  // Contact Info
  website: varchar("website", { length: 255 }),
  phone: varchar("phone", { length: 64 }),
  email: varchar("email", { length: 255 }),
  
  // Financial Info (stored as cents/smallest unit)
  capitalAmount: bigint("capitalAmount", { mode: "number" }),
  capitalCurrency: varchar("capitalCurrency", { length: 8 }).default("USD"),
  annualRevenue: bigint("annualRevenue", { mode: "number" }),
  revenueCurrency: varchar("revenueCurrency", { length: 8 }).default("USD"),
  revenueYear: varchar("revenueYear", { length: 8 }),
  employeeCount: int("employeeCount"),
  
  // Stock Info
  stockExchange: varchar("stockExchange", { length: 32 }),
  stockSymbol: varchar("stockSymbol", { length: 16 }),
  
  // Risk & Rating
  riskLevel: mysqlEnum("riskLevel", ["low", "medium", "high", "unknown"]).default("unknown"),
  riskDescription: text("riskDescription"),
  
  // Leadership
  ceoName: varchar("ceoName", { length: 128 }),
  ceoTitle: varchar("ceoTitle", { length: 128 }),
  
  // Tags for filtering
  tags: text("tags"), // JSON array stored as text
  
  // Metadata
  logoUrl: varchar("logoUrl", { length: 512 }),
  description: text("description"),
  notes: text("notes"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  createdBy: int("createdBy"),
});

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;

// ============ SUBSIDIARIES (Child Companies / Branches) ============
export const subsidiaries = mysqlTable("subsidiaries", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(), // Parent customer reference
  parentSubsidiaryId: int("parentSubsidiaryId"), // For nested hierarchy
  
  globalOneId: varchar("globalOneId", { length: 64 }),
  name: varchar("name", { length: 255 }).notNull(),
  localName: varchar("localName", { length: 255 }),
  
  // Entity Type
  entityType: mysqlEnum("entityType", ["subsidiary", "branch", "affiliate", "joint_venture", "division"]).default("subsidiary"),
  ownershipPercentage: int("ownershipPercentage"), // 0-100
  
  // Location
  country: varchar("country", { length: 64 }),
  region: varchar("region", { length: 64 }),
  city: varchar("city", { length: 64 }),
  address: text("address"),
  
  // Business Info
  industry: varchar("industry", { length: 128 }),
  operatingStatus: mysqlEnum("operatingStatus", ["active", "inactive", "dissolved", "unknown"]).default("active"),
  employeeCount: int("employeeCount"),
  annualRevenue: bigint("annualRevenue", { mode: "number" }),
  revenueCurrency: varchar("revenueCurrency", { length: 8 }).default("USD"),
  
  // Relationship Type
  relationshipType: mysqlEnum("relationshipType", ["customer", "supplier", "both", "none"]).default("customer"),
  
  description: text("description"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Subsidiary = typeof subsidiaries.$inferSelect;
export type InsertSubsidiary = typeof subsidiaries.$inferInsert;

// ============ OPPORTUNITIES ============
export const opportunities = mysqlTable("opportunities", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  subsidiaryId: int("subsidiaryId"), // Optional: specific subsidiary
  
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  
  // Pipeline Info
  stage: mysqlEnum("stage", ["lead", "qualified", "proposal", "negotiation", "closed_won", "closed_lost"]).default("lead"),
  status: mysqlEnum("status", ["active", "on_hold", "cancelled"]).default("active"),
  probability: int("probability").default(0), // 0-100
  
  // Value (stored as cents)
  amount: bigint("amount", { mode: "number" }),
  currency: varchar("currency", { length: 8 }).default("USD"),
  
  // Product/Service
  productType: varchar("productType", { length: 128 }),
  productCategory: varchar("productCategory", { length: 128 }),
  
  // Dates
  expectedCloseDate: timestamp("expectedCloseDate"),
  createdDate: timestamp("createdDate").defaultNow(),
  lastActivityDate: timestamp("lastActivityDate"),
  
  // Attribution
  sourceType: varchar("sourceType", { length: 64 }),
  sourceDetail: varchar("sourceDetail", { length: 255 }),
  
  // Owner
  ownerId: int("ownerId"),
  ownerName: varchar("ownerName", { length: 128 }),
  
  notes: text("notes"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Opportunity = typeof opportunities.$inferSelect;
export type InsertOpportunity = typeof opportunities.$inferInsert;

// ============ DEALS (Closed Transactions) ============
export const deals = mysqlTable("deals", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  subsidiaryId: int("subsidiaryId"),
  opportunityId: int("opportunityId"), // Link to original opportunity
  
  dealNumber: varchar("dealNumber", { length: 64 }),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  
  // Deal Value (stored as cents)
  amount: bigint("amount", { mode: "number" }).notNull(),
  currency: varchar("currency", { length: 8 }).default("USD"),
  monthlyRecurring: bigint("monthlyRecurring", { mode: "number" }),
  oneTimeFee: bigint("oneTimeFee", { mode: "number" }),
  
  // Product/Service
  productType: varchar("productType", { length: 128 }),
  productCategory: varchar("productCategory", { length: 128 }),
  
  // Contract Info
  contractStartDate: timestamp("contractStartDate"),
  contractEndDate: timestamp("contractEndDate"),
  contractDurationMonths: int("contractDurationMonths"),
  
  // Status
  status: mysqlEnum("status", ["active", "completed", "cancelled", "renewed"]).default("active"),
  
  // Attribution
  closedDate: timestamp("closedDate"),
  closedBy: int("closedBy"),
  closedByName: varchar("closedByName", { length: 128 }),
  
  notes: text("notes"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Deal = typeof deals.$inferSelect;
export type InsertDeal = typeof deals.$inferInsert;

// ============ NEWS ITEMS ============
export const newsItems = mysqlTable("newsItems", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  subsidiaryId: int("subsidiaryId"),
  
  title: varchar("title", { length: 512 }).notNull(),
  summary: text("summary"),
  content: text("content"),
  sourceUrl: varchar("sourceUrl", { length: 1024 }),
  sourceName: varchar("sourceName", { length: 128 }),
  
  publishedDate: timestamp("publishedDate"),
  fetchedDate: timestamp("fetchedDate").defaultNow(),
  
  // AI Analysis (reserved for future)
  aiAnalysis: text("aiAnalysis"), // JSON: insights, product matches, etc.
  aiAnalyzedAt: timestamp("aiAnalyzedAt"),
  
  // Categorization
  category: varchar("category", { length: 64 }),
  sentiment: mysqlEnum("sentiment", ["positive", "neutral", "negative", "unknown"]).default("unknown"),
  relevanceScore: int("relevanceScore"), // 0-100
  
  // Flags
  isHighlight: boolean("isHighlight").default(false),
  isRead: boolean("isRead").default(false),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NewsItem = typeof newsItems.$inferSelect;
export type InsertNewsItem = typeof newsItems.$inferInsert;

// ============ DATA IMPORTS ============
export const dataImports = mysqlTable("dataImports", {
  id: int("id").autoincrement().primaryKey(),
  
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileType: mysqlEnum("fileType", ["excel", "word", "csv", "json"]).notNull(),
  fileUrl: varchar("fileUrl", { length: 512 }),
  fileSize: int("fileSize"),
  
  status: mysqlEnum("status", ["pending", "processing", "completed", "failed"]).default("pending"),
  
  // Import Results
  totalRows: int("totalRows"),
  successRows: int("successRows"),
  failedRows: int("failedRows"),
  
  // Mapping Configuration
  fieldMapping: text("fieldMapping"), // JSON
  
  // Error Log
  errorLog: text("errorLog"), // JSON array of errors
  
  importedBy: int("importedBy"),
  importedByName: varchar("importedByName", { length: 128 }),
  
  startedAt: timestamp("startedAt"),
  completedAt: timestamp("completedAt"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DataImport = typeof dataImports.$inferSelect;
export type InsertDataImport = typeof dataImports.$inferInsert;

// ============ AI ANALYSIS LOGS ============
export const aiAnalysisLogs = mysqlTable("aiAnalysisLogs", {
  id: int("id").autoincrement().primaryKey(),
  
  entityType: mysqlEnum("entityType", ["customer", "subsidiary", "opportunity", "deal", "news"]).notNull(),
  entityId: int("entityId").notNull(),
  
  analysisType: varchar("analysisType", { length: 64 }).notNull(), // e.g., "summary", "product_match", "talking_points"
  
  prompt: text("prompt"),
  response: text("response"),
  
  status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending"),
  
  requestedBy: int("requestedBy"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export type AiAnalysisLog = typeof aiAnalysisLogs.$inferSelect;
export type InsertAiAnalysisLog = typeof aiAnalysisLogs.$inferInsert;
