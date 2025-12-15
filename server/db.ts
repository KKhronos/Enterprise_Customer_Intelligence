import { eq, desc, and, sql, like, or, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, 
  customers, Customer, InsertCustomer,
  subsidiaries, Subsidiary, InsertSubsidiary,
  opportunities, Opportunity, InsertOpportunity,
  deals, Deal, InsertDeal,
  newsItems, NewsItem, InsertNewsItem,
  dataImports, DataImport, InsertDataImport,
  aiAnalysisLogs, AiAnalysisLog, InsertAiAnalysisLog
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============ USER QUERIES ============
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.email) {
    throw new Error("User email is required for upsert");
  }
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }
  try {
    const values: InsertUser = { email: user.email };
    const updateSet: Record<string, unknown> = {};
    
    if (user.openId) {
      values.openId = user.openId;
      updateSet.openId = user.openId;
    }
    if (user.name) {
      values.name = user.name;
      updateSet.name = user.name;
    }
    if (user.password) {
      values.password = user.password;
      updateSet.password = user.password;
    }
    if (user.loginMethod) {
      values.loginMethod = user.loginMethod;
      updateSet.loginMethod = user.loginMethod;
    }
    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    }
    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }
    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }
    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function createUser(user: InsertUser): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(users).values(user);
  return result[0].insertId;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserLastSignIn(id: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, id));
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ CUSTOMER QUERIES ============
export async function getCustomers(options?: { search?: string; limit?: number; offset?: number }) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(customers);
  if (options?.search) {
    query = query.where(or(
      like(customers.name, `%${options.search}%`),
      like(customers.registeredName, `%${options.search}%`),
      like(customers.industry, `%${options.search}%`)
    )) as typeof query;
  }
  query = query.orderBy(desc(customers.updatedAt)) as typeof query;
  if (options?.limit) query = query.limit(options.limit) as typeof query;
  if (options?.offset) query = query.offset(options.offset) as typeof query;
  return await query;
}

export async function getCustomerById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(customers).where(eq(customers.id, id)).limit(1);
  return result[0];
}

export async function createCustomer(data: InsertCustomer) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(customers).values(data);
  return result[0].insertId;
}

export async function updateCustomer(id: number, data: Partial<InsertCustomer>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(customers).set(data).where(eq(customers.id, id));
}

export async function deleteCustomer(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(customers).where(eq(customers.id, id));
}

export async function getCustomerCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` }).from(customers);
  return result[0]?.count ?? 0;
}

// ============ SUBSIDIARY QUERIES ============
export async function getSubsidiariesByCustomer(customerId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(subsidiaries)
    .where(eq(subsidiaries.customerId, customerId))
    .orderBy(subsidiaries.name);
}

export async function getSubsidiaryById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(subsidiaries).where(eq(subsidiaries.id, id)).limit(1);
  return result[0];
}

export async function createSubsidiary(data: InsertSubsidiary) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(subsidiaries).values(data);
  return result[0].insertId;
}

export async function updateSubsidiary(id: number, data: Partial<InsertSubsidiary>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(subsidiaries).set(data).where(eq(subsidiaries.id, id));
}

export async function deleteSubsidiary(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(subsidiaries).where(eq(subsidiaries.id, id));
}

export async function getSubsidiaryCount(customerId?: number) {
  const db = await getDb();
  if (!db) return 0;
  let query = db.select({ count: sql<number>`count(*)` }).from(subsidiaries);
  if (customerId) {
    query = query.where(eq(subsidiaries.customerId, customerId)) as typeof query;
  }
  const result = await query;
  return result[0]?.count ?? 0;
}

// ============ OPPORTUNITY QUERIES ============
export async function getOpportunities(options?: { 
  customerId?: number; 
  status?: string; 
  stage?: string;
  limit?: number; 
  offset?: number 
}) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(opportunities);
  const conditions = [];
  if (options?.customerId) conditions.push(eq(opportunities.customerId, options.customerId));
  if (options?.status) conditions.push(eq(opportunities.status, options.status as any));
  if (options?.stage) conditions.push(eq(opportunities.stage, options.stage as any));
  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as typeof query;
  }
  query = query.orderBy(desc(opportunities.updatedAt)) as typeof query;
  if (options?.limit) query = query.limit(options.limit) as typeof query;
  if (options?.offset) query = query.offset(options.offset) as typeof query;
  return await query;
}

export async function getOpportunityById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(opportunities).where(eq(opportunities.id, id)).limit(1);
  return result[0];
}

export async function createOpportunity(data: InsertOpportunity) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(opportunities).values(data);
  return result[0].insertId;
}

export async function updateOpportunity(id: number, data: Partial<InsertOpportunity>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(opportunities).set(data).where(eq(opportunities.id, id));
}

export async function deleteOpportunity(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(opportunities).where(eq(opportunities.id, id));
}

export async function getOpportunityStats() {
  const db = await getDb();
  if (!db) return { total: 0, active: 0, totalValue: 0 };
  const total = await db.select({ count: sql<number>`count(*)` }).from(opportunities);
  const active = await db.select({ count: sql<number>`count(*)` }).from(opportunities)
    .where(eq(opportunities.status, 'active'));
  const value = await db.select({ sum: sql<number>`COALESCE(SUM(amount), 0)` }).from(opportunities)
    .where(eq(opportunities.status, 'active'));
  return {
    total: total[0]?.count ?? 0,
    active: active[0]?.count ?? 0,
    totalValue: value[0]?.sum ?? 0
  };
}

export async function getOpportunityByStage() {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select({
    stage: opportunities.stage,
    count: sql<number>`count(*)`,
    totalAmount: sql<number>`COALESCE(SUM(amount), 0)`
  }).from(opportunities)
    .where(eq(opportunities.status, 'active'))
    .groupBy(opportunities.stage);
  return result;
}

// ============ DEAL QUERIES ============
export async function getDeals(options?: { 
  customerId?: number; 
  status?: string;
  limit?: number; 
  offset?: number 
}) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(deals);
  const conditions = [];
  if (options?.customerId) conditions.push(eq(deals.customerId, options.customerId));
  if (options?.status) conditions.push(eq(deals.status, options.status as any));
  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as typeof query;
  }
  query = query.orderBy(desc(deals.closedDate)) as typeof query;
  if (options?.limit) query = query.limit(options.limit) as typeof query;
  if (options?.offset) query = query.offset(options.offset) as typeof query;
  return await query;
}

export async function getDealById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(deals).where(eq(deals.id, id)).limit(1);
  return result[0];
}

export async function createDeal(data: InsertDeal) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(deals).values(data);
  return result[0].insertId;
}

export async function updateDeal(id: number, data: Partial<InsertDeal>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(deals).set(data).where(eq(deals.id, id));
}

export async function deleteDeal(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(deals).where(eq(deals.id, id));
}

export async function getDealStats() {
  const db = await getDb();
  if (!db) return { total: 0, totalValue: 0, activeValue: 0 };
  const total = await db.select({ count: sql<number>`count(*)` }).from(deals);
  const value = await db.select({ sum: sql<number>`COALESCE(SUM(amount), 0)` }).from(deals);
  const activeValue = await db.select({ sum: sql<number>`COALESCE(SUM(amount), 0)` }).from(deals)
    .where(eq(deals.status, 'active'));
  return {
    total: total[0]?.count ?? 0,
    totalValue: value[0]?.sum ?? 0,
    activeValue: activeValue[0]?.sum ?? 0
  };
}

export async function getDealsByMonth(months: number = 12) {
  const db = await getDb();
  if (!db) return [];
  const result = await db.select({
    month: sql<string>`DATE_FORMAT(closedDate, '%Y-%m')`,
    count: sql<number>`count(*)`,
    totalAmount: sql<number>`COALESCE(SUM(amount), 0)`
  }).from(deals)
    .where(gte(deals.closedDate, sql`DATE_SUB(NOW(), INTERVAL ${months} MONTH)`))
    .groupBy(sql`DATE_FORMAT(closedDate, '%Y-%m')`)
    .orderBy(sql`DATE_FORMAT(closedDate, '%Y-%m')`);
  return result;
}

// ============ NEWS QUERIES ============
export async function getNewsItems(options?: { 
  customerId?: number; 
  isHighlight?: boolean;
  limit?: number; 
  offset?: number 
}) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(newsItems);
  const conditions = [];
  if (options?.customerId) conditions.push(eq(newsItems.customerId, options.customerId));
  if (options?.isHighlight !== undefined) conditions.push(eq(newsItems.isHighlight, options.isHighlight));
  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as typeof query;
  }
  query = query.orderBy(desc(newsItems.publishedDate)) as typeof query;
  if (options?.limit) query = query.limit(options.limit) as typeof query;
  if (options?.offset) query = query.offset(options.offset) as typeof query;
  return await query;
}

export async function getNewsItemById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(newsItems).where(eq(newsItems.id, id)).limit(1);
  return result[0];
}

export async function createNewsItem(data: InsertNewsItem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(newsItems).values(data);
  return result[0].insertId;
}

export async function updateNewsItem(id: number, data: Partial<InsertNewsItem>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(newsItems).set(data).where(eq(newsItems.id, id));
}

export async function deleteNewsItem(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(newsItems).where(eq(newsItems.id, id));
}

export async function getUnreadNewsCount() {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`count(*)` }).from(newsItems)
    .where(eq(newsItems.isRead, false));
  return result[0]?.count ?? 0;
}

// ============ DATA IMPORT QUERIES ============
export async function getDataImports(options?: { status?: string; limit?: number }) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(dataImports);
  if (options?.status) {
    query = query.where(eq(dataImports.status, options.status as any)) as typeof query;
  }
  query = query.orderBy(desc(dataImports.createdAt)) as typeof query;
  if (options?.limit) query = query.limit(options.limit) as typeof query;
  return await query;
}

export async function getDataImportById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(dataImports).where(eq(dataImports.id, id)).limit(1);
  return result[0];
}

export async function createDataImport(data: InsertDataImport) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(dataImports).values(data);
  return result[0].insertId;
}

export async function updateDataImport(id: number, data: Partial<InsertDataImport>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(dataImports).set(data).where(eq(dataImports.id, id));
}

// ============ AI ANALYSIS QUERIES ============
export async function createAiAnalysisLog(data: InsertAiAnalysisLog) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(aiAnalysisLogs).values(data);
  return result[0].insertId;
}

export async function updateAiAnalysisLog(id: number, data: Partial<InsertAiAnalysisLog>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(aiAnalysisLogs).set(data).where(eq(aiAnalysisLogs.id, id));
}

export async function getAiAnalysisLogs(entityType: string, entityId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(aiAnalysisLogs)
    .where(and(
      eq(aiAnalysisLogs.entityType, entityType as any),
      eq(aiAnalysisLogs.entityId, entityId)
    ))
    .orderBy(desc(aiAnalysisLogs.createdAt));
}

// ============ DASHBOARD STATS ============
export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return {
    customerCount: 0,
    subsidiaryCount: 0,
    activeOpportunities: 0,
    opportunityValue: 0,
    totalDeals: 0,
    dealValue: 0,
    unreadNews: 0
  };
  
  const [customerCount] = await db.select({ count: sql<number>`count(*)` }).from(customers);
  const [subsidiaryCount] = await db.select({ count: sql<number>`count(*)` }).from(subsidiaries);
  const [activeOpps] = await db.select({ 
    count: sql<number>`count(*)`,
    value: sql<number>`COALESCE(SUM(amount), 0)`
  }).from(opportunities).where(eq(opportunities.status, 'active'));
  const [dealStats] = await db.select({ 
    count: sql<number>`count(*)`,
    value: sql<number>`COALESCE(SUM(amount), 0)`
  }).from(deals);
  const [unreadNews] = await db.select({ count: sql<number>`count(*)` }).from(newsItems)
    .where(eq(newsItems.isRead, false));
  
  return {
    customerCount: customerCount?.count ?? 0,
    subsidiaryCount: subsidiaryCount?.count ?? 0,
    activeOpportunities: activeOpps?.count ?? 0,
    opportunityValue: activeOpps?.value ?? 0,
    totalDeals: dealStats?.count ?? 0,
    dealValue: dealStats?.value ?? 0,
    unreadNews: unreadNews?.count ?? 0
  };
}


// ============ v2.1: PRODUCTS & SERVICES QUERIES ============
import { productsServices, InsertProductService, customerRelationships, InsertCustomerRelationship, financialMetrics, InsertFinancialMetric } from "../drizzle/schema";

export async function getProductsServicesByCustomer(customerId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(productsServices)
    .where(eq(productsServices.customerId, customerId))
    .orderBy(productsServices.name);
}

export async function createProductService(data: InsertProductService) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(productsServices).values(data);
  return result[0].insertId;
}

export async function updateProductService(id: number, data: Partial<InsertProductService>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(productsServices).set(data).where(eq(productsServices.id, id));
}

export async function deleteProductService(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(productsServices).where(eq(productsServices.id, id));
}

// ============ v2.1: CUSTOMER RELATIONSHIPS QUERIES ============
export async function getCustomerRelationships(customerId: number, type?: string) {
  const db = await getDb();
  if (!db) return [];
  const conditions = [eq(customerRelationships.customerId, customerId)];
  if (type) {
    conditions.push(eq(customerRelationships.relationshipType, type as any));
  }
  return await db.select().from(customerRelationships)
    .where(and(...conditions))
    .orderBy(desc(customerRelationships.createdAt));
}

export async function createCustomerRelationship(data: InsertCustomerRelationship) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(customerRelationships).values(data);
  return result[0].insertId;
}

export async function updateCustomerRelationship(id: number, data: Partial<InsertCustomerRelationship>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(customerRelationships).set(data).where(eq(customerRelationships.id, id));
}

export async function deleteCustomerRelationship(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(customerRelationships).where(eq(customerRelationships.id, id));
}

// ============ v2.1: FINANCIAL METRICS QUERIES ============
export async function getFinancialMetrics(customerId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(financialMetrics)
    .where(eq(financialMetrics.customerId, customerId))
    .orderBy(desc(financialMetrics.year));
}

export async function createFinancialMetric(data: InsertFinancialMetric) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(financialMetrics).values(data);
  return result[0].insertId;
}

export async function updateFinancialMetric(id: number, data: Partial<InsertFinancialMetric>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(financialMetrics).set(data).where(eq(financialMetrics.id, id));
}

export async function deleteFinancialMetric(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(financialMetrics).where(eq(financialMetrics.id, id));
}

// ============ v2.1: DASHBOARD SUMMARY QUERIES ============
export async function getDashboardSummary() {
  const db = await getDb();
  if (!db) return {
    totalCustomers: 0,
    totalSubsidiaries: 0,
    activeOpportunities: 0,
    totalOpportunityValue: 0,
    closedDeals: 0,
    totalDealValue: 0,
    unreadNews: 0
  };
  
  const customerCount = await db.select({ count: sql<number>`count(*)` }).from(customers);
  const subsidiaryCount = await db.select({ count: sql<number>`count(*)` }).from(subsidiaries);
  const oppStats = await db.select({ 
    count: sql<number>`count(*)`,
    value: sql<number>`COALESCE(SUM(amount), 0)`
  }).from(opportunities).where(eq(opportunities.status, 'active'));
  const dealStats = await db.select({ 
    count: sql<number>`count(*)`,
    value: sql<number>`COALESCE(SUM(amount), 0)`
  }).from(deals);
  const newsCount = await db.select({ count: sql<number>`count(*)` }).from(newsItems)
    .where(eq(newsItems.isRead, false));
  
  return {
    totalCustomers: customerCount[0]?.count ?? 0,
    totalSubsidiaries: subsidiaryCount[0]?.count ?? 0,
    activeOpportunities: oppStats[0]?.count ?? 0,
    totalOpportunityValue: oppStats[0]?.value ?? 0,
    closedDeals: dealStats[0]?.count ?? 0,
    totalDealValue: dealStats[0]?.value ?? 0,
    unreadNews: newsCount[0]?.count ?? 0
  };
}
