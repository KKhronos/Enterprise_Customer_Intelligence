import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, bigint, decimal } from "drizzle-orm/mysql-core";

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
// v2.1: Enhanced with 6 key information dimensions
export const customers = mysqlTable("customers", {
  id: int("id").autoincrement().primaryKey(),
  globalOneId: varchar("globalOneId", { length: 64 }), // External identifier like D&B
  name: varchar("name", { length: 255 }).notNull(),
  registeredName: varchar("registeredName", { length: 255 }),
  localName: varchar("localName", { length: 255 }),
  tradeName: varchar("tradeName", { length: 255 }),
  
  // ========== 1. BUSINESS DESCRIPTION (业务描述) ==========
  industry: varchar("industry", { length: 128 }),
  industryCode: varchar("industryCode", { length: 32 }),
  businessType: varchar("businessType", { length: 128 }),
  businessDescription: text("businessDescription"), // v2.1: Detailed business description
  coreProducts: text("coreProducts"), // v2.1: Core products/services JSON array
  targetMarkets: text("targetMarkets"), // v2.1: Target markets/segments
  competitiveAdvantage: text("competitiveAdvantage"), // v2.1: Key competitive advantages
  
  // Company Details
  foundedDate: varchar("foundedDate", { length: 32 }),
  operatingStatus: mysqlEnum("operatingStatus", ["active", "inactive", "dissolved", "unknown"]).default("active"),
  isIndependent: boolean("isIndependent").default(true),
  
  // ========== 2. GEOGRAPHIC REACH (地理覆盖) ==========
  // HQ Location
  hqCountry: varchar("hqCountry", { length: 64 }),
  hqRegion: varchar("hqRegion", { length: 64 }),
  hqCity: varchar("hqCity", { length: 64 }),
  hqAddress: text("hqAddress"),
  hqLatitude: varchar("hqLatitude", { length: 32 }), // v2.1: For map display
  hqLongitude: varchar("hqLongitude", { length: 32 }), // v2.1: For map display
  
  // Registration Info
  registrationCountry: varchar("registrationCountry", { length: 64 }),
  registrationAddress: text("registrationAddress"),
  registrationNumber: varchar("registrationNumber", { length: 64 }),
  registrationType: varchar("registrationType", { length: 64 }),
  
  // Geographic Coverage Summary
  operatingRegions: text("operatingRegions"), // v2.1: JSON array of regions
  countryCount: int("countryCount"), // v2.1: Number of countries operating in
  
  // Contact Info
  website: varchar("website", { length: 255 }),
  phone: varchar("phone", { length: 64 }),
  email: varchar("email", { length: 255 }),
  
  // ========== 3. FINANCIAL PERFORMANCE (财务表现) ==========
  capitalAmount: bigint("capitalAmount", { mode: "number" }),
  capitalCurrency: varchar("capitalCurrency", { length: 8 }).default("USD"),
  annualRevenue: bigint("annualRevenue", { mode: "number" }),
  revenueCurrency: varchar("revenueCurrency", { length: 8 }).default("USD"),
  revenueYear: varchar("revenueYear", { length: 8 }),
  revenueGrowthRate: varchar("revenueGrowthRate", { length: 16 }), // v2.1: e.g., "+15%"
  profitMargin: varchar("profitMargin", { length: 16 }), // v2.1: e.g., "12.5%"
  employeeCount: int("employeeCount"),
  employeeGrowthRate: varchar("employeeGrowthRate", { length: 16 }), // v2.1
  marketCap: bigint("marketCap", { mode: "number" }), // v2.1: Market capitalization
  
  // Stock Info
  stockExchange: varchar("stockExchange", { length: 32 }),
  stockSymbol: varchar("stockSymbol", { length: 16 }),
  
  // ========== 4. STRATEGY (战略方向) ==========
  strategy: text("strategy"), // v2.1: Overall strategic direction
  strategicPriorities: text("strategicPriorities"), // v2.1: JSON array of priorities
  expansionPlans: text("expansionPlans"), // v2.1: Geographic/market expansion plans
  digitalInitiatives: text("digitalInitiatives"), // v2.1: Digital transformation initiatives
  recentAcquisitions: text("recentAcquisitions"), // v2.1: Recent M&A activity
  partnerships: text("partnerships"), // v2.1: Key partnerships
  
  // ========== 5. COMPLIANCE & LEGAL RISK (合规与法律风险) ==========
  riskLevel: mysqlEnum("riskLevel", ["low", "medium", "high", "unknown"]).default("unknown"),
  riskDescription: text("riskDescription"),
  complianceStatus: mysqlEnum("complianceStatus", ["compliant", "pending", "issues", "unknown"]).default("unknown"), // v2.1
  complianceNotes: text("complianceNotes"), // v2.1: Compliance observations
  legalIssues: text("legalIssues"), // v2.1: Known legal issues/litigation
  regulatoryEnvironment: text("regulatoryEnvironment"), // v2.1: Regulatory context
  certifications: text("certifications"), // v2.1: ISO, SOC2, etc. JSON array
  
  // Leadership
  ceoName: varchar("ceoName", { length: 128 }),
  ceoTitle: varchar("ceoTitle", { length: 128 }),
  keyExecutives: text("keyExecutives"), // v2.1: JSON array of key executives
  
  // Tags for filtering
  tags: text("tags"), // JSON array stored as text
  
  // Metadata
  logoUrl: varchar("logoUrl", { length: 512 }),
  description: text("description"),
  notes: text("notes"),
  
  // v2.1: AI-generated summary for quick reference
  aiSummary: text("aiSummary"),
  aiSummaryUpdatedAt: timestamp("aiSummaryUpdatedAt"),
  
  // v2.1: Data quality indicators
  dataCompleteness: int("dataCompleteness"), // 0-100 percentage
  lastVerifiedAt: timestamp("lastVerifiedAt"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  createdBy: int("createdBy"),
});

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;

// ============ SUBSIDIARIES (Child Companies / Branches) ============
// v2.1: Enhanced with geographic coordinates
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
  
  // Location with coordinates for map
  country: varchar("country", { length: 64 }),
  region: varchar("region", { length: 64 }),
  city: varchar("city", { length: 64 }),
  address: text("address"),
  latitude: varchar("latitude", { length: 32 }), // v2.1
  longitude: varchar("longitude", { length: 32 }), // v2.1
  
  // Business Info
  industry: varchar("industry", { length: 128 }),
  businessFocus: text("businessFocus"), // v2.1: What this entity focuses on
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

// ============ v2.1: PRODUCTS & SERVICES ============
export const productsServices = mysqlTable("productsServices", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 128 }),
  type: mysqlEnum("type", ["product", "service", "solution", "platform"]).default("product"),
  
  description: text("description"),
  targetAudience: text("targetAudience"),
  keyFeatures: text("keyFeatures"), // JSON array
  
  // Market info
  marketPosition: varchar("marketPosition", { length: 64 }), // leader, challenger, niche, etc.
  competitorProducts: text("competitorProducts"), // JSON array of competitor offerings
  
  // Relevance to our business
  relevanceScore: int("relevanceScore"), // 0-100
  potentialOpportunity: text("potentialOpportunity"),
  
  isActive: boolean("isActive").default(true),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ProductService = typeof productsServices.$inferSelect;
export type InsertProductService = typeof productsServices.$inferInsert;

// ============ v2.1: CUSTOMER RELATIONSHIPS (B2B客户关系) ============
// Sales & Marketing dimension - who are their customers?
export const customerRelationships = mysqlTable("customerRelationships", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(), // The company we're tracking
  
  relatedCompanyName: varchar("relatedCompanyName", { length: 255 }).notNull(),
  relatedCompanyId: int("relatedCompanyId"), // If we also track this company
  
  relationshipType: mysqlEnum("relationshipType", [
    "customer", // They are a customer of the tracked company
    "supplier", // They supply to the tracked company
    "partner", // Strategic partner
    "competitor", // Competitor
    "investor", // Investor/shareholder
    "subsidiary_customer" // Customer of a subsidiary
  ]).notNull(),
  
  // Relationship details
  description: text("description"),
  contractValue: bigint("contractValue", { mode: "number" }),
  contractCurrency: varchar("contractCurrency", { length: 8 }).default("USD"),
  startDate: timestamp("startDate"),
  endDate: timestamp("endDate"),
  
  // Strength indicators
  relationshipStrength: mysqlEnum("relationshipStrength", ["strong", "moderate", "weak", "unknown"]).default("unknown"),
  
  // Source of information
  sourceType: varchar("sourceType", { length: 64 }), // public, research, internal, etc.
  sourceUrl: varchar("sourceUrl", { length: 512 }),
  
  isVerified: boolean("isVerified").default(false),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CustomerRelationship = typeof customerRelationships.$inferSelect;
export type InsertCustomerRelationship = typeof customerRelationships.$inferInsert;

// ============ v2.1: FINANCIAL METRICS (时间序列财务数据) ============
export const financialMetrics = mysqlTable("financialMetrics", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  
  year: varchar("year", { length: 8 }).notNull(),
  quarter: varchar("quarter", { length: 4 }), // Q1, Q2, Q3, Q4
  
  // Revenue metrics
  revenue: bigint("revenue", { mode: "number" }),
  revenueGrowth: varchar("revenueGrowth", { length: 16 }),
  
  // Profitability
  grossProfit: bigint("grossProfit", { mode: "number" }),
  operatingIncome: bigint("operatingIncome", { mode: "number" }),
  netIncome: bigint("netIncome", { mode: "number" }),
  
  // Margins
  grossMargin: varchar("grossMargin", { length: 16 }),
  operatingMargin: varchar("operatingMargin", { length: 16 }),
  netMargin: varchar("netMargin", { length: 16 }),
  
  // Other metrics
  employeeCount: int("employeeCount"),
  revenuePerEmployee: bigint("revenuePerEmployee", { mode: "number" }),
  
  currency: varchar("currency", { length: 8 }).default("USD"),
  source: varchar("source", { length: 128 }), // Where this data came from
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FinancialMetric = typeof financialMetrics.$inferSelect;
export type InsertFinancialMetric = typeof financialMetrics.$inferInsert;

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
  
  // v2.1: Strategic relevance tags
  strategicTags: text("strategicTags"), // JSON array: expansion, M&A, partnership, etc.
  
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


// ============ v2.2: D&B REPORTS ============
// Dun & Bradstreet report storage and parsing
export const dnbReports = mysqlTable("dnbReports", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId"), // Link to customer if matched
  
  // D&B Identifiers
  dunsNumber: varchar("dunsNumber", { length: 32 }), // 9-digit DUNS number
  globalUltimateId: varchar("globalUltimateId", { length: 32 }),
  domesticUltimateId: varchar("domesticUltimateId", { length: 32 }),
  
  // File Info
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileType: mysqlEnum("fileType", ["pdf", "excel", "json", "xml"]).notNull(),
  fileUrl: varchar("fileUrl", { length: 512 }),
  fileSize: int("fileSize"),
  
  // Report Metadata
  reportType: varchar("reportType", { length: 64 }), // e.g., "Business Information Report", "Comprehensive Report"
  reportDate: timestamp("reportDate"),
  dataAsOfDate: timestamp("dataAsOfDate"),
  
  // Parsed Company Info
  companyName: varchar("companyName", { length: 255 }),
  tradeName: varchar("tradeName", { length: 255 }),
  primaryAddress: text("primaryAddress"),
  country: varchar("country", { length: 64 }),
  
  // Parsed Business Info
  yearStarted: varchar("yearStarted", { length: 8 }),
  incorporationYear: varchar("incorporationYear", { length: 8 }),
  legalStructure: varchar("legalStructure", { length: 128 }),
  sicCodes: text("sicCodes"), // JSON array
  naicsCodes: text("naicsCodes"), // JSON array
  lineOfBusiness: text("lineOfBusiness"),
  
  // Parsed Financial Data
  annualSales: bigint("annualSales", { mode: "number" }),
  salesCurrency: varchar("salesCurrency", { length: 8 }).default("USD"),
  netWorth: bigint("netWorth", { mode: "number" }),
  employeesTotal: int("employeesTotal"),
  employeesHere: int("employeesHere"),
  
  // Risk Scores
  paydeexScore: int("paydeexScore"), // 1-100
  financialStressScore: int("financialStressScore"), // 1-5
  failureScore: int("failureScore"), // 1-100
  delinquencyScore: int("delinquencyScore"), // 1-100
  
  // Credit Info
  creditLimitRecommendation: bigint("creditLimitRecommendation", { mode: "number" }),
  creditLimitCurrency: varchar("creditLimitCurrency", { length: 8 }).default("USD"),
  
  // Corporate Hierarchy
  parentCompanyName: varchar("parentCompanyName", { length: 255 }),
  parentDunsNumber: varchar("parentDunsNumber", { length: 32 }),
  ultimateParentName: varchar("ultimateParentName", { length: 255 }),
  ultimateParentDuns: varchar("ultimateParentDuns", { length: 32 }),
  familyTreeMembersCount: int("familyTreeMembersCount"),
  
  // Full Parsed Data (JSON)
  parsedData: text("parsedData"), // Complete parsed JSON for reference
  
  // Processing Status
  status: mysqlEnum("status", ["uploaded", "parsing", "parsed", "applied", "failed"]).default("uploaded"),
  errorMessage: text("errorMessage"),
  
  // Audit
  uploadedBy: int("uploadedBy"),
  uploadedByName: varchar("uploadedByName", { length: 128 }),
  appliedAt: timestamp("appliedAt"), // When data was applied to customer
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DnbReport = typeof dnbReports.$inferSelect;
export type InsertDnbReport = typeof dnbReports.$inferInsert;

// ============ v2.2: LOCATION MARKERS (for World Map) ============
// Stores all geographic locations for map visualization
export const locationMarkers = mysqlTable("locationMarkers", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  subsidiaryId: int("subsidiaryId"), // Optional link to subsidiary
  
  // Location
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 64 }).notNull(),
  countryCode: varchar("countryCode", { length: 8 }), // ISO 3166-1 alpha-2
  region: varchar("region", { length: 64 }),
  city: varchar("city", { length: 64 }),
  address: text("address"),
  
  // Coordinates
  latitude: varchar("latitude", { length: 32 }).notNull(),
  longitude: varchar("longitude", { length: 32 }).notNull(),
  
  // Marker Type (for icon display)
  markerType: mysqlEnum("markerType", [
    "hq",           // Headquarters
    "customer",     // Customer only location (blue person icon)
    "supplier",     // Supplier only location (brown building icon)
    "both",         // Both customer and supplier (pink combined icon)
    "subsidiary",   // Subsidiary with business
    "inactive"      // Subsidiary without business (gray building icon)
  ]).default("subsidiary"),
  
  // Business relationship
  hasCustomerBusiness: boolean("hasCustomerBusiness").default(false),
  hasSupplierBusiness: boolean("hasSupplierBusiness").default(false),
  
  // Additional info
  businessVolume: bigint("businessVolume", { mode: "number" }),
  businessCurrency: varchar("businessCurrency", { length: 8 }).default("USD"),
  notes: text("notes"),
  
  isActive: boolean("isActive").default(true),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LocationMarker = typeof locationMarkers.$inferSelect;
export type InsertLocationMarker = typeof locationMarkers.$inferInsert;

// ============ v2.2: OPPORTUNITY BY PRODUCT (for Charts) ============
// Pre-aggregated opportunity data by product for visualization
export const opportunityByProduct = mysqlTable("opportunityByProduct", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  
  productCode: varchar("productCode", { length: 32 }).notNull(),
  productName: varchar("productName", { length: 128 }).notNull(),
  
  // Amounts
  totalAmount: bigint("totalAmount", { mode: "number" }).default(0),
  currency: varchar("currency", { length: 8 }).default("HKD"),
  
  // Counts
  opportunityCount: int("opportunityCount").default(0),
  wonCount: int("wonCount").default(0),
  lostCount: int("lostCount").default(0),
  pendingCount: int("pendingCount").default(0),
  
  // Period
  periodStart: varchar("periodStart", { length: 8 }), // YYYYMM
  periodEnd: varchar("periodEnd", { length: 8 }), // YYYYMM
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OpportunityByProduct = typeof opportunityByProduct.$inferSelect;
export type InsertOpportunityByProduct = typeof opportunityByProduct.$inferInsert;


// ============ v3.1: CUSTOMER DYNAMICS (客户动态) ============
// AI-powered customer dynamics tracking
export const customerDynamics = mysqlTable("customerDynamics", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  subsidiaryId: int("subsidiaryId"),
  
  // Dynamic Type
  dynamicType: mysqlEnum("dynamicType", [
    "investment",      // 投资动态
    "expansion",       // 扩张计划
    "project",         // 项目进展
    "partnership",     // 合作伙伴
    "acquisition",     // 并购
    "product_launch",  // 产品发布
    "leadership",      // 高管变动
    "financial",       // 财务动态
    "regulatory",      // 监管/政策
    "other"
  ]).notNull(),
  
  // Content
  title: varchar("title", { length: 512 }).notNull(),
  summary: text("summary"),
  content: text("content"),
  
  // Source
  sourceType: mysqlEnum("sourceType", ["news", "report", "announcement", "social", "internal", "ai_generated"]).default("news"),
  sourceUrl: varchar("sourceUrl", { length: 1024 }),
  sourceName: varchar("sourceName", { length: 128 }),
  publishedDate: timestamp("publishedDate"),
  
  // Investment/Project Details
  investmentAmount: bigint("investmentAmount", { mode: "number" }),
  investmentCurrency: varchar("investmentCurrency", { length: 8 }).default("USD"),
  investmentField: varchar("investmentField", { length: 128 }),
  projectStage: varchar("projectStage", { length: 64 }), // planning, construction, operational
  targetRegion: varchar("targetRegion", { length: 128 }),
  targetCountry: varchar("targetCountry", { length: 64 }),
  
  // AI Analysis
  aiConfidenceScore: int("aiConfidenceScore"), // 0-100
  aiRelevanceScore: int("aiRelevanceScore"), // 0-100
  aiSentiment: mysqlEnum("aiSentiment", ["positive", "neutral", "negative"]).default("neutral"),
  aiInsights: text("aiInsights"), // JSON: key insights extracted by AI
  aiProductMatches: text("aiProductMatches"), // JSON: matched products/services
  aiActionItems: text("aiActionItems"), // JSON: recommended actions
  
  // Categorization
  strategicRelevance: mysqlEnum("strategicRelevance", ["high", "medium", "low"]).default("medium"),
  urgency: mysqlEnum("urgency", ["immediate", "short_term", "long_term"]).default("short_term"),
  
  // Status
  isVerified: boolean("isVerified").default(false),
  isActioned: boolean("isActioned").default(false),
  actionNotes: text("actionNotes"),
  
  // Timestamps
  fetchedAt: timestamp("fetchedAt").defaultNow(),
  analyzedAt: timestamp("analyzedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CustomerDynamic = typeof customerDynamics.$inferSelect;
export type InsertCustomerDynamic = typeof customerDynamics.$inferInsert;

// ============ v3.1: KNOWLEDGE GRAPH NODES ============
// Customer-Product-Opportunity knowledge graph
export const knowledgeGraphNodes = mysqlTable("knowledgeGraphNodes", {
  id: int("id").autoincrement().primaryKey(),
  
  // Node Type
  nodeType: mysqlEnum("nodeType", [
    "customer",
    "product",
    "opportunity",
    "region",
    "industry",
    "capability",
    "resource",
    "project"
  ]).notNull(),
  
  // Node Identity
  entityId: int("entityId"), // Reference to actual entity
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  
  // Node Properties (JSON)
  properties: text("properties"),
  
  // Embedding for similarity search (stored as JSON array)
  embedding: text("embedding"),
  
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type KnowledgeGraphNode = typeof knowledgeGraphNodes.$inferSelect;
export type InsertKnowledgeGraphNode = typeof knowledgeGraphNodes.$inferInsert;

// ============ v3.1: KNOWLEDGE GRAPH EDGES ============
// Relationships between knowledge graph nodes
export const knowledgeGraphEdges = mysqlTable("knowledgeGraphEdges", {
  id: int("id").autoincrement().primaryKey(),
  
  sourceNodeId: int("sourceNodeId").notNull(),
  targetNodeId: int("targetNodeId").notNull(),
  
  // Relationship Type
  relationshipType: mysqlEnum("relationshipType", [
    "has_opportunity",
    "uses_product",
    "operates_in",
    "belongs_to",
    "competes_with",
    "partners_with",
    "requires",
    "provides",
    "similar_to"
  ]).notNull(),
  
  // Relationship Strength
  weight: int("weight").default(50), // 0-100
  confidence: int("confidence").default(50), // 0-100
  
  // Properties
  properties: text("properties"), // JSON
  
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type KnowledgeGraphEdge = typeof knowledgeGraphEdges.$inferSelect;
export type InsertKnowledgeGraphEdge = typeof knowledgeGraphEdges.$inferInsert;

// ============ v3.1: AI MATCHING RESULTS ============
// Product-Customer matching recommendations
export const aiMatchingResults = mysqlTable("aiMatchingResults", {
  id: int("id").autoincrement().primaryKey(),
  
  // Match Context
  customerId: int("customerId").notNull(),
  dynamicId: int("dynamicId"), // Link to customer dynamic that triggered match
  
  // Matched Product/Service
  productId: int("productId"),
  productName: varchar("productName", { length: 255 }).notNull(),
  productCategory: varchar("productCategory", { length: 128 }),
  
  // Match Quality
  matchScore: int("matchScore").notNull(), // 0-100
  matchReason: text("matchReason"), // AI explanation
  matchFactors: text("matchFactors"), // JSON: factors contributing to match
  
  // Recommendation
  recommendedAction: text("recommendedAction"),
  estimatedValue: bigint("estimatedValue", { mode: "number" }),
  estimatedCurrency: varchar("estimatedCurrency", { length: 8 }).default("USD"),
  priority: mysqlEnum("priority", ["high", "medium", "low"]).default("medium"),
  
  // Resource Allocation
  suggestedTeam: text("suggestedTeam"), // JSON: recommended team/resources
  estimatedEffort: varchar("estimatedEffort", { length: 64 }), // e.g., "2-3 weeks"
  
  // Status
  status: mysqlEnum("status", ["new", "reviewing", "accepted", "rejected", "actioned"]).default("new"),
  reviewedBy: int("reviewedBy"),
  reviewedAt: timestamp("reviewedAt"),
  reviewNotes: text("reviewNotes"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AiMatchingResult = typeof aiMatchingResults.$inferSelect;
export type InsertAiMatchingResult = typeof aiMatchingResults.$inferInsert;

// ============ v3.1: CUSTOMER INSIGHTS ============
// AI-generated customer deep insights
export const customerInsights = mysqlTable("customerInsights", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull(),
  
  // Insight Type
  insightType: mysqlEnum("insightType", [
    "priority_assessment",    // 客户优先级评估
    "need_prediction",        // 潜在需求预测
    "risk_assessment",        // 合作风险评估
    "opportunity_summary",    // 商机总结
    "relationship_health",    // 关系健康度
    "growth_potential",       // 增长潜力
    "competitive_position",   // 竞争态势
    "action_recommendation"   // 行动建议
  ]).notNull(),
  
  // Insight Content
  title: varchar("title", { length: 255 }).notNull(),
  summary: text("summary"),
  details: text("details"), // JSON: structured insight data
  
  // Scores
  score: int("score"), // 0-100 relevance/importance score
  confidence: int("confidence"), // 0-100 AI confidence
  
  // Supporting Data
  dataPoints: text("dataPoints"), // JSON: data points supporting this insight
  sources: text("sources"), // JSON: sources used
  
  // Validity
  validFrom: timestamp("validFrom").defaultNow(),
  validUntil: timestamp("validUntil"),
  isCurrentVersion: boolean("isCurrentVersion").default(true),
  
  // Generation Info
  generatedBy: varchar("generatedBy", { length: 64 }).default("ai"),
  modelVersion: varchar("modelVersion", { length: 32 }),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CustomerInsight = typeof customerInsights.$inferSelect;
export type InsertCustomerInsight = typeof customerInsights.$inferInsert;

// ============ v3.1: DECISION SUPPORT REPORTS ============
// AI-generated decision support reports
export const decisionSupportReports = mysqlTable("decisionSupportReports", {
  id: int("id").autoincrement().primaryKey(),
  
  // Report Scope
  reportType: mysqlEnum("reportType", [
    "customer_deep_dive",     // 客户深度洞察报告
    "opportunity_analysis",   // 商机分析报告
    "resource_allocation",    // 资源配置建议
    "market_entry",           // 市场进入分析
    "competitive_analysis",   // 竞争分析
    "risk_assessment"         // 风险评估报告
  ]).notNull(),
  
  customerId: int("customerId"),
  
  // Report Content
  title: varchar("title", { length: 255 }).notNull(),
  executiveSummary: text("executiveSummary"),
  
  // Structured Sections (JSON)
  sections: text("sections"), // Array of report sections
  
  // Key Metrics
  keyMetrics: text("keyMetrics"), // JSON: key metrics and KPIs
  
  // Recommendations
  recommendations: text("recommendations"), // JSON: prioritized recommendations
  
  // Resource Estimates
  resourceEstimates: text("resourceEstimates"), // JSON: HR, budget, time estimates
  
  // Risk Factors
  riskFactors: text("riskFactors"), // JSON: identified risks
  
  // Generation Info
  generatedAt: timestamp("generatedAt").defaultNow(),
  generatedBy: int("generatedBy"),
  modelVersion: varchar("modelVersion", { length: 32 }),
  
  // Status
  status: mysqlEnum("status", ["draft", "final", "archived"]).default("draft"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DecisionSupportReport = typeof decisionSupportReports.$inferSelect;
export type InsertDecisionSupportReport = typeof decisionSupportReports.$inferInsert;


// ============ v3.2: COMPETITORS ============
// Competitor tracking for telecom operators and integrators/cloud providers
export const competitors = mysqlTable("competitors", {
  id: int("id").autoincrement().primaryKey(),
  
  // Basic Info
  name: varchar("name", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }), // English name
  nameCn: varchar("nameCn", { length: 255 }), // Chinese name
  shortName: varchar("shortName", { length: 64 }),
  
  // Category
  category: mysqlEnum("category", [
    "telecom_operator",    // 电信运营商
    "integrator",          // 集成商
    "cloud_provider",      // 云服务商
    "equipment_vendor",    // 设备厂商
    "other"
  ]).notNull(),
  
  // Company Info
  country: varchar("country", { length: 64 }),
  headquarters: varchar("headquarters", { length: 255 }),
  website: varchar("website", { length: 512 }),
  stockSymbol: varchar("stockSymbol", { length: 32 }),
  stockExchange: varchar("stockExchange", { length: 32 }),
  
  // Business Info
  description: text("description"),
  mainBusiness: text("mainBusiness"), // JSON: main business areas
  globalPresence: text("globalPresence"), // JSON: regions of operation
  
  // Financial (latest available)
  revenue: bigint("revenue", { mode: "number" }),
  revenueCurrency: varchar("revenueCurrency", { length: 8 }).default("USD"),
  revenueYear: varchar("revenueYear", { length: 8 }),
  employees: int("employees"),
  marketCap: bigint("marketCap", { mode: "number" }),
  
  // Competitive Position
  marketPosition: mysqlEnum("marketPosition", ["leader", "challenger", "follower", "niche"]).default("challenger"),
  competitiveStrength: text("competitiveStrength"), // JSON: key strengths
  competitiveWeakness: text("competitiveWeakness"), // JSON: key weaknesses
  
  // Logo and branding
  logoUrl: varchar("logoUrl", { length: 512 }),
  brandColor: varchar("brandColor", { length: 16 }),
  
  // Tracking
  isActive: boolean("isActive").default(true),
  lastUpdated: timestamp("lastUpdated"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Competitor = typeof competitors.$inferSelect;
export type InsertCompetitor = typeof competitors.$inferInsert;

// ============ v3.2: COMPETITOR NEWS/DYNAMICS ============
// Track competitor news and market movements
export const competitorNews = mysqlTable("competitorNews", {
  id: int("id").autoincrement().primaryKey(),
  competitorId: int("competitorId").notNull(),
  
  // News Content
  title: varchar("title", { length: 512 }).notNull(),
  summary: text("summary"),
  content: text("content"),
  sourceUrl: varchar("sourceUrl", { length: 1024 }),
  sourceName: varchar("sourceName", { length: 128 }),
  publishedDate: timestamp("publishedDate"),
  
  // News Type
  newsType: mysqlEnum("newsType", [
    "product_launch",      // 产品发布
    "market_expansion",    // 市场扩张
    "partnership",         // 合作伙伴
    "acquisition",         // 并购
    "financial",           // 财务动态
    "leadership",          // 高管变动
    "strategy",            // 战略调整
    "pricing",             // 价格变动
    "technology",          // 技术突破
    "regulatory",          // 监管政策
    "other"
  ]).default("other"),
  
  // Impact Assessment
  impactLevel: mysqlEnum("impactLevel", ["high", "medium", "low"]).default("medium"),
  impactAreas: text("impactAreas"), // JSON: affected business areas
  
  // AI Analysis
  aiSummary: text("aiSummary"),
  aiImplications: text("aiImplications"), // JSON: implications for our business
  aiRecommendedActions: text("aiRecommendedActions"), // JSON: recommended responses
  
  // Relevance to our business
  relevanceScore: int("relevanceScore"), // 0-100
  affectedProducts: text("affectedProducts"), // JSON: our products affected
  affectedRegions: text("affectedRegions"), // JSON: regions affected
  
  // Status
  isRead: boolean("isRead").default(false),
  isActioned: boolean("isActioned").default(false),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CompetitorNews = typeof competitorNews.$inferSelect;
export type InsertCompetitorNews = typeof competitorNews.$inferInsert;

// ============ v3.2: COMPETITOR PRODUCTS ============
// Track competitor products and services
export const competitorProducts = mysqlTable("competitorProducts", {
  id: int("id").autoincrement().primaryKey(),
  competitorId: int("competitorId").notNull(),
  
  // Product Info
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 128 }),
  subcategory: varchar("subcategory", { length: 128 }),
  description: text("description"),
  
  // Product Details
  features: text("features"), // JSON: key features
  targetMarket: text("targetMarket"), // JSON: target market segments
  pricing: text("pricing"), // JSON: pricing info if available
  
  // Competitive Comparison
  ourEquivalent: varchar("ourEquivalent", { length: 255 }), // Our competing product
  competitiveAdvantage: text("competitiveAdvantage"), // Their advantage
  ourAdvantage: text("ourAdvantage"), // Our advantage
  
  // Market Info
  marketShare: int("marketShare"), // Percentage if known
  launchDate: timestamp("launchDate"),
  
  isActive: boolean("isActive").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CompetitorProduct = typeof competitorProducts.$inferSelect;
export type InsertCompetitorProduct = typeof competitorProducts.$inferInsert;
