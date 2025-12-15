import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { invokeLLM } from "./llm";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ============ DASHBOARD ============
  dashboard: router({
    stats: publicProcedure.query(async () => {
      return await db.getDashboardStats();
    }),
    recentDeals: publicProcedure.input(z.object({ limit: z.number().default(5) })).query(async ({ input }) => {
      return await db.getDeals({ limit: input.limit });
    }),
    recentNews: publicProcedure.input(z.object({ limit: z.number().default(5) })).query(async ({ input }) => {
      return await db.getNewsItems({ limit: input.limit });
    }),
    opportunityByStage: publicProcedure.query(async () => {
      return await db.getOpportunityByStage();
    }),
    dealsByMonth: publicProcedure.input(z.object({ months: z.number().default(12) })).query(async ({ input }) => {
      return await db.getDealsByMonth(input.months);
    }),
  }),

  // ============ CUSTOMERS ============
  customer: router({
    list: publicProcedure.input(z.object({
      search: z.string().optional(),
      limit: z.number().default(50),
      offset: z.number().default(0),
    })).query(async ({ input }) => {
      return await db.getCustomers(input);
    }),
    
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getCustomerById(input.id);
    }),
    
    create: protectedProcedure.input(z.object({
      name: z.string().min(1),
      registeredName: z.string().optional(),
      localName: z.string().optional(),
      tradeName: z.string().optional(),
      globalOneId: z.string().optional(),
      industry: z.string().optional(),
      industryCode: z.string().optional(),
      businessType: z.string().optional(),
      foundedDate: z.string().optional(),
      operatingStatus: z.enum(["active", "inactive", "dissolved", "unknown"]).optional(),
      isIndependent: z.boolean().optional(),
      registrationCountry: z.string().optional(),
      registrationAddress: z.string().optional(),
      registrationNumber: z.string().optional(),
      registrationType: z.string().optional(),
      website: z.string().optional(),
      phone: z.string().optional(),
      email: z.string().optional(),
      capitalAmount: z.number().optional(),
      capitalCurrency: z.string().optional(),
      annualRevenue: z.number().optional(),
      revenueCurrency: z.string().optional(),
      revenueYear: z.string().optional(),
      employeeCount: z.number().optional(),
      stockExchange: z.string().optional(),
      stockSymbol: z.string().optional(),
      riskLevel: z.enum(["low", "medium", "high", "unknown"]).optional(),
      riskDescription: z.string().optional(),
      ceoName: z.string().optional(),
      ceoTitle: z.string().optional(),
      tags: z.string().optional(),
      logoUrl: z.string().optional(),
      description: z.string().optional(),
      notes: z.string().optional(),
    })).mutation(async ({ input, ctx }) => {
      const id = await db.createCustomer({ ...input, createdBy: ctx.user.id });
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        name: z.string().optional(),
        registeredName: z.string().optional(),
        localName: z.string().optional(),
        tradeName: z.string().optional(),
        globalOneId: z.string().optional(),
        industry: z.string().optional(),
        industryCode: z.string().optional(),
        businessType: z.string().optional(),
        foundedDate: z.string().optional(),
        operatingStatus: z.enum(["active", "inactive", "dissolved", "unknown"]).optional(),
        isIndependent: z.boolean().optional(),
        registrationCountry: z.string().optional(),
        registrationAddress: z.string().optional(),
        registrationNumber: z.string().optional(),
        registrationType: z.string().optional(),
        website: z.string().optional(),
        phone: z.string().optional(),
        email: z.string().optional(),
        capitalAmount: z.number().optional(),
        capitalCurrency: z.string().optional(),
        annualRevenue: z.number().optional(),
        revenueCurrency: z.string().optional(),
        revenueYear: z.string().optional(),
        employeeCount: z.number().optional(),
        stockExchange: z.string().optional(),
        stockSymbol: z.string().optional(),
        riskLevel: z.enum(["low", "medium", "high", "unknown"]).optional(),
        riskDescription: z.string().optional(),
        ceoName: z.string().optional(),
        ceoTitle: z.string().optional(),
        tags: z.string().optional(),
        logoUrl: z.string().optional(),
        description: z.string().optional(),
        notes: z.string().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateCustomer(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteCustomer(input.id);
      return { success: true };
    }),
    
    count: publicProcedure.query(async () => {
      return await db.getCustomerCount();
    }),
  }),

  // ============ SUBSIDIARIES ============
  subsidiary: router({
    listByCustomer: publicProcedure.input(z.object({ customerId: z.number() })).query(async ({ input }) => {
      return await db.getSubsidiariesByCustomer(input.customerId);
    }),
    
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getSubsidiaryById(input.id);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      parentSubsidiaryId: z.number().optional(),
      globalOneId: z.string().optional(),
      name: z.string().min(1),
      localName: z.string().optional(),
      entityType: z.enum(["subsidiary", "branch", "affiliate", "joint_venture", "division"]).optional(),
      ownershipPercentage: z.number().min(0).max(100).optional(),
      country: z.string().optional(),
      region: z.string().optional(),
      city: z.string().optional(),
      address: z.string().optional(),
      industry: z.string().optional(),
      operatingStatus: z.enum(["active", "inactive", "dissolved", "unknown"]).optional(),
      employeeCount: z.number().optional(),
      annualRevenue: z.number().optional(),
      revenueCurrency: z.string().optional(),
      relationshipType: z.enum(["customer", "supplier", "both", "none"]).optional(),
      description: z.string().optional(),
    })).mutation(async ({ input }) => {
      const id = await db.createSubsidiary(input);
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        parentSubsidiaryId: z.number().optional(),
        globalOneId: z.string().optional(),
        name: z.string().optional(),
        localName: z.string().optional(),
        entityType: z.enum(["subsidiary", "branch", "affiliate", "joint_venture", "division"]).optional(),
        ownershipPercentage: z.number().min(0).max(100).optional(),
        country: z.string().optional(),
        region: z.string().optional(),
        city: z.string().optional(),
        address: z.string().optional(),
        industry: z.string().optional(),
        operatingStatus: z.enum(["active", "inactive", "dissolved", "unknown"]).optional(),
        employeeCount: z.number().optional(),
        annualRevenue: z.number().optional(),
        revenueCurrency: z.string().optional(),
        relationshipType: z.enum(["customer", "supplier", "both", "none"]).optional(),
        description: z.string().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateSubsidiary(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteSubsidiary(input.id);
      return { success: true };
    }),
    
    count: publicProcedure.input(z.object({ customerId: z.number().optional() })).query(async ({ input }) => {
      return await db.getSubsidiaryCount(input.customerId);
    }),
  }),

  // ============ OPPORTUNITIES ============
  opportunity: router({
    list: publicProcedure.input(z.object({
      customerId: z.number().optional(),
      status: z.string().optional(),
      stage: z.string().optional(),
      limit: z.number().default(50),
      offset: z.number().default(0),
    })).query(async ({ input }) => {
      return await db.getOpportunities(input);
    }),
    
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getOpportunityById(input.id);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      subsidiaryId: z.number().optional(),
      name: z.string().min(1),
      description: z.string().optional(),
      stage: z.enum(["lead", "qualified", "proposal", "negotiation", "closed_won", "closed_lost"]).optional(),
      status: z.enum(["active", "on_hold", "cancelled"]).optional(),
      probability: z.number().min(0).max(100).optional(),
      amount: z.number().optional(),
      currency: z.string().optional(),
      productType: z.string().optional(),
      productCategory: z.string().optional(),
      expectedCloseDate: z.date().optional(),
      sourceType: z.string().optional(),
      sourceDetail: z.string().optional(),
      ownerName: z.string().optional(),
      notes: z.string().optional(),
    })).mutation(async ({ input, ctx }) => {
      const id = await db.createOpportunity({ ...input, ownerId: ctx.user.id });
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        subsidiaryId: z.number().optional(),
        name: z.string().optional(),
        description: z.string().optional(),
        stage: z.enum(["lead", "qualified", "proposal", "negotiation", "closed_won", "closed_lost"]).optional(),
        status: z.enum(["active", "on_hold", "cancelled"]).optional(),
        probability: z.number().min(0).max(100).optional(),
        amount: z.number().optional(),
        currency: z.string().optional(),
        productType: z.string().optional(),
        productCategory: z.string().optional(),
        expectedCloseDate: z.date().optional(),
        sourceType: z.string().optional(),
        sourceDetail: z.string().optional(),
        ownerName: z.string().optional(),
        notes: z.string().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateOpportunity(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteOpportunity(input.id);
      return { success: true };
    }),
    
    stats: publicProcedure.query(async () => {
      return await db.getOpportunityStats();
    }),
    
    byStage: publicProcedure.query(async () => {
      return await db.getOpportunityByStage();
    }),
  }),

  // ============ DEALS ============
  deal: router({
    list: publicProcedure.input(z.object({
      customerId: z.number().optional(),
      status: z.string().optional(),
      limit: z.number().default(50),
      offset: z.number().default(0),
    })).query(async ({ input }) => {
      return await db.getDeals(input);
    }),
    
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getDealById(input.id);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      subsidiaryId: z.number().optional(),
      opportunityId: z.number().optional(),
      dealNumber: z.string().optional(),
      name: z.string().min(1),
      description: z.string().optional(),
      amount: z.number(),
      currency: z.string().optional(),
      monthlyRecurring: z.number().optional(),
      oneTimeFee: z.number().optional(),
      productType: z.string().optional(),
      productCategory: z.string().optional(),
      contractStartDate: z.date().optional(),
      contractEndDate: z.date().optional(),
      contractDurationMonths: z.number().optional(),
      status: z.enum(["active", "completed", "cancelled", "renewed"]).optional(),
      closedDate: z.date().optional(),
      closedByName: z.string().optional(),
      notes: z.string().optional(),
    })).mutation(async ({ input, ctx }) => {
      const id = await db.createDeal({ ...input, closedBy: ctx.user.id });
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        subsidiaryId: z.number().optional(),
        opportunityId: z.number().optional(),
        dealNumber: z.string().optional(),
        name: z.string().optional(),
        description: z.string().optional(),
        amount: z.number().optional(),
        currency: z.string().optional(),
        monthlyRecurring: z.number().optional(),
        oneTimeFee: z.number().optional(),
        productType: z.string().optional(),
        productCategory: z.string().optional(),
        contractStartDate: z.date().optional(),
        contractEndDate: z.date().optional(),
        contractDurationMonths: z.number().optional(),
        status: z.enum(["active", "completed", "cancelled", "renewed"]).optional(),
        closedDate: z.date().optional(),
        closedByName: z.string().optional(),
        notes: z.string().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateDeal(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteDeal(input.id);
      return { success: true };
    }),
    
    stats: publicProcedure.query(async () => {
      return await db.getDealStats();
    }),
    
    byMonth: publicProcedure.input(z.object({ months: z.number().default(12) })).query(async ({ input }) => {
      return await db.getDealsByMonth(input.months);
    }),
  }),

  // ============ NEWS ============
  news: router({
    list: publicProcedure.input(z.object({
      customerId: z.number().optional(),
      isHighlight: z.boolean().optional(),
      limit: z.number().default(50),
      offset: z.number().default(0),
    })).query(async ({ input }) => {
      return await db.getNewsItems(input);
    }),
    
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getNewsItemById(input.id);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      subsidiaryId: z.number().optional(),
      title: z.string().min(1),
      summary: z.string().optional(),
      content: z.string().optional(),
      sourceUrl: z.string().optional(),
      sourceName: z.string().optional(),
      publishedDate: z.date().optional(),
      category: z.string().optional(),
      sentiment: z.enum(["positive", "neutral", "negative", "unknown"]).optional(),
      relevanceScore: z.number().min(0).max(100).optional(),
      isHighlight: z.boolean().optional(),
    })).mutation(async ({ input }) => {
      const id = await db.createNewsItem(input);
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        title: z.string().optional(),
        summary: z.string().optional(),
        content: z.string().optional(),
        sourceUrl: z.string().optional(),
        sourceName: z.string().optional(),
        publishedDate: z.date().optional(),
        category: z.string().optional(),
        sentiment: z.enum(["positive", "neutral", "negative", "unknown"]).optional(),
        relevanceScore: z.number().min(0).max(100).optional(),
        isHighlight: z.boolean().optional(),
        isRead: z.boolean().optional(),
        aiAnalysis: z.string().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateNewsItem(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteNewsItem(input.id);
      return { success: true };
    }),
    
    markRead: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.updateNewsItem(input.id, { isRead: true });
      return { success: true };
    }),
    
    unreadCount: publicProcedure.query(async () => {
      return await db.getUnreadNewsCount();
    }),
    
    // Search and fetch news for a customer using AI
    searchNews: protectedProcedure.input(z.object({
      customerId: z.number(),
      query: z.string().optional(),
    })).mutation(async ({ input, ctx }) => {
      const customer = await db.getCustomerById(input.customerId);
      if (!customer) throw new Error("Customer not found");
      
      const searchQuery = input.query || customer.name;
      
      // Use LLM to generate relevant news summaries based on company
      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a business news analyst. Generate 3-5 realistic recent news items about the specified company. Each news item should be relevant to business operations, partnerships, financial performance, or strategic initiatives. Return as JSON array with fields: title, summary, sourceName, sentiment (positive/neutral/negative), category.`
          },
          {
            role: "user",
            content: `Generate recent business news for: ${customer.name} (${customer.industry || "Technology"}). Company description: ${customer.description || "A major enterprise company"}. Search focus: ${searchQuery}`
          }
        ],
        responseFormat: {
          type: "json_schema",
          json_schema: {
            name: "news_items",
            strict: true,
            schema: {
              type: "object",
              properties: {
                news: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      title: { type: "string" },
                      summary: { type: "string" },
                      sourceName: { type: "string" },
                      sentiment: { type: "string", enum: ["positive", "neutral", "negative"] },
                      category: { type: "string" }
                    },
                    required: ["title", "summary", "sourceName", "sentiment", "category"],
                    additionalProperties: false
                  }
                }
              },
              required: ["news"],
              additionalProperties: false
            }
          }
        }
      });
      
      const content = response.choices[0]?.message?.content;
      if (!content || typeof content !== "string") {
        throw new Error("Failed to generate news");
      }
      
      const parsed = JSON.parse(content);
      const newsItems = parsed.news || [];
      
      // Save news items to database
      const insertedIds: number[] = [];
      for (const item of newsItems) {
        const id = await db.createNewsItem({
          customerId: input.customerId,
          title: item.title,
          summary: item.summary,
          sourceName: item.sourceName,
          sentiment: item.sentiment as "positive" | "neutral" | "negative",
          category: item.category,
          publishedDate: new Date(),
        });
        insertedIds.push(id);
      }
      
      return { success: true, count: insertedIds.length, ids: insertedIds };
    }),
  }),

  // ============ DATA IMPORT ============
  dataImport: router({
    list: publicProcedure.input(z.object({
      status: z.string().optional(),
      limit: z.number().default(20),
    })).query(async ({ input }) => {
      return await db.getDataImports(input);
    }),
    
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await db.getDataImportById(input.id);
    }),
    
    create: protectedProcedure.input(z.object({
      fileName: z.string(),
      fileType: z.enum(["excel", "word", "csv", "json"]),
      fileUrl: z.string().optional(),
      fileSize: z.number().optional(),
    })).mutation(async ({ input, ctx }) => {
      const id = await db.createDataImport({
        ...input,
        importedBy: ctx.user.id,
        importedByName: ctx.user.name || undefined,
      });
      return { id };
    }),
    
    updateStatus: protectedProcedure.input(z.object({
      id: z.number(),
      status: z.enum(["pending", "processing", "completed", "failed"]),
      totalRows: z.number().optional(),
      successRows: z.number().optional(),
      failedRows: z.number().optional(),
      errorLog: z.string().optional(),
    })).mutation(async ({ input }) => {
      const { id, ...data } = input;
      await db.updateDataImport(id, {
        ...data,
        completedAt: data.status === "completed" || data.status === "failed" ? new Date() : undefined,
      });
      return { success: true };
    }),
  }),

  // ============ AI ANALYSIS ============
  ai: router({
    analyzeCustomer: protectedProcedure.input(z.object({
      customerId: z.number(),
      analysisType: z.enum(["summary", "product_match", "talking_points", "risk_assessment"]),
    })).mutation(async ({ input, ctx }) => {
      const customer = await db.getCustomerById(input.customerId);
      if (!customer) throw new Error("Customer not found");
      
      const subsidiaries = await db.getSubsidiariesByCustomer(input.customerId);
      const opportunities = await db.getOpportunities({ customerId: input.customerId, limit: 10 });
      const deals = await db.getDeals({ customerId: input.customerId, limit: 10 });
      const news = await db.getNewsItems({ customerId: input.customerId, limit: 5 });
      
      // Create analysis log
      const logId = await db.createAiAnalysisLog({
        entityType: "customer",
        entityId: input.customerId,
        analysisType: input.analysisType,
        requestedBy: ctx.user.id,
      });
      
      const prompts: Record<string, string> = {
        summary: `Analyze this customer and provide a comprehensive executive summary for a sales meeting:
          
Company: ${customer.name}
Industry: ${customer.industry || "N/A"}
Employees: ${customer.employeeCount || "N/A"}
Revenue: ${customer.annualRevenue ? `$${(customer.annualRevenue / 100).toLocaleString()}` : "N/A"}
Country: ${customer.registrationCountry || "N/A"}
Subsidiaries: ${subsidiaries.length} entities
Active Opportunities: ${opportunities.filter(o => o.status === "active").length}
Closed Deals: ${deals.length}
Recent News: ${news.map(n => n.title).join("; ")}

Provide:
1. Company Overview (2-3 sentences)
2. Key Business Insights
3. Relationship Status Summary
4. Recommended Discussion Topics`,

        product_match: `Based on this customer profile, recommend relevant products/services:

Company: ${customer.name}
Industry: ${customer.industry || "N/A"}
Business Type: ${customer.businessType || "N/A"}
Geographic Presence: ${subsidiaries.map(s => s.country).filter(Boolean).join(", ") || customer.registrationCountry || "N/A"}
Current Products: ${deals.map(d => d.productType).filter(Boolean).join(", ") || "None recorded"}

Provide:
1. Top 3 Product Recommendations with rationale
2. Cross-sell Opportunities
3. Upsell Potential
4. Market-specific considerations`,

        talking_points: `Generate sales talking points for meeting with this customer:

Company: ${customer.name}
Industry: ${customer.industry || "N/A"}
CEO: ${customer.ceoName || "N/A"}
Recent News: ${news.map(n => `- ${n.title}`).join("\n") || "No recent news"}
Active Opportunities: ${opportunities.filter(o => o.status === "active").map(o => `- ${o.name}: $${(o.amount || 0) / 100}`).join("\n") || "None"}
Past Deals: ${deals.map(d => `- ${d.name}: $${d.amount / 100}`).join("\n") || "None"}

Provide:
1. Opening conversation starters
2. Key value propositions to highlight
3. Potential objections and responses
4. Closing strategies`,

        risk_assessment: `Assess business risks for this customer relationship:

Company: ${customer.name}
Operating Status: ${customer.operatingStatus || "Unknown"}
Risk Level: ${customer.riskLevel || "Unknown"}
Risk Description: ${customer.riskDescription || "N/A"}
Stock: ${customer.stockExchange ? `${customer.stockExchange}:${customer.stockSymbol}` : "Private"}
Active Opportunities Value: $${opportunities.filter(o => o.status === "active").reduce((sum, o) => sum + (o.amount || 0), 0) / 100}

Provide:
1. Overall Risk Rating (Low/Medium/High)
2. Key Risk Factors
3. Mitigation Strategies
4. Monitoring Recommendations`,
      };
      
      try {
        const response = await invokeLLM({
          messages: [
            { role: "system", content: "You are a B2B sales intelligence analyst. Provide concise, actionable insights for sales teams. Use bullet points and clear formatting." },
            { role: "user", content: prompts[input.analysisType] },
          ],
        });
        
        const rawContent = response.choices[0]?.message?.content;
        const analysis = typeof rawContent === 'string' ? rawContent : "Analysis unavailable";
        
        await db.updateAiAnalysisLog(logId, {
          response: analysis,
          status: "completed",
          completedAt: new Date(),
        });
        
        return { analysis, logId };
      } catch (error) {
        await db.updateAiAnalysisLog(logId, {
          status: "failed",
          response: String(error),
        });
        throw error;
      }
    }),
    
    analyzeNews: protectedProcedure.input(z.object({
      newsId: z.number(),
    })).mutation(async ({ input, ctx }) => {
      const newsItem = await db.getNewsItemById(input.newsId);
      if (!newsItem) throw new Error("News item not found");
      
      const customer = await db.getCustomerById(newsItem.customerId);
      
      const logId = await db.createAiAnalysisLog({
        entityType: "news",
        entityId: input.newsId,
        analysisType: "news_analysis",
        requestedBy: ctx.user.id,
      });
      
      try {
        const response = await invokeLLM({
          messages: [
            { role: "system", content: "You are a business news analyst. Analyze news articles and extract actionable sales insights." },
            { role: "user", content: `Analyze this news article for sales opportunities:

Title: ${newsItem.title}
Company: ${customer?.name || "Unknown"}
Industry: ${customer?.industry || "Unknown"}
Content: ${newsItem.content || newsItem.summary || "No content available"}
Source: ${newsItem.sourceName || "Unknown"}

Provide:
1. Key Takeaways (2-3 bullet points)
2. Business Impact Assessment
3. Sales Opportunity Implications
4. Recommended Actions
5. Relevant Products/Services to Discuss` },
          ],
        });
        
        const rawNewsContent = response.choices[0]?.message?.content;
        const analysis = typeof rawNewsContent === 'string' ? rawNewsContent : "Analysis unavailable";
        
        await db.updateAiAnalysisLog(logId, {
          response: analysis,
          status: "completed",
          completedAt: new Date(),
        });
        
        // Update the news item with AI analysis
        await db.updateNewsItem(input.newsId, { 
          aiAnalysis: analysis,
          aiAnalyzedAt: new Date(),
        });
        
        return { analysis, logId };
      } catch (error) {
        await db.updateAiAnalysisLog(logId, {
          status: "failed",
          response: String(error),
        });
        throw error;
      }
    }),
    
    getLogs: publicProcedure.input(z.object({
      entityType: z.string(),
      entityId: z.number(),
    })).query(async ({ input }) => {
      return await db.getAiAnalysisLogs(input.entityType, input.entityId);
    }),
  }),
  
  // ============ EXCEL IMPORT PROCESSING ============
  import: router({
    processExcel: protectedProcedure.input(z.object({
      importId: z.number(),
      dataType: z.enum(["customer", "subsidiary", "opportunity", "deal"]),
      data: z.array(z.record(z.string(), z.any())),
    })).mutation(async ({ input, ctx }) => {
      const { importId, dataType, data } = input;
      let successCount = 0;
      let failedCount = 0;
      const errors: string[] = [];
      
      // Update import status to processing
      await db.updateDataImport(importId, { status: "processing", totalRows: data.length });
      
      try {
        for (let i = 0; i < data.length; i++) {
          const row = data[i];
          try {
            if (dataType === "customer") {
              await db.createCustomer({
                name: String(row.name || ""),
                registeredName: row.registeredName ? String(row.registeredName) : undefined,
                tradeName: row.tradeName ? String(row.tradeName) : undefined,
                industry: row.industry ? String(row.industry) : undefined,
                businessType: row.businessType ? String(row.businessType) : undefined,
                registrationCountry: row.registrationCountry || row.country ? String(row.registrationCountry || row.country) : undefined,
                registrationAddress: row.registrationAddress || row.address ? String(row.registrationAddress || row.address) : undefined,
                foundedDate: row.foundedDate ? String(row.foundedDate) : undefined,
                employeeCount: row.employeeCount ? Number(row.employeeCount) : undefined,
                annualRevenue: row.annualRevenue ? Number(row.annualRevenue) * 100 : undefined,
                website: row.website ? String(row.website) : undefined,
                phone: row.phone ? String(row.phone) : undefined,
                email: row.email ? String(row.email) : undefined,
                stockExchange: row.stockExchange ? String(row.stockExchange) : undefined,
                stockSymbol: row.stockSymbol ? String(row.stockSymbol) : undefined,
                description: row.description ? String(row.description) : undefined,
              });
              successCount++;
            } else if (dataType === "subsidiary") {
              // Find parent customer by name
              const customers = await db.getCustomers({ search: String(row.customerName || row.parentCompany || ""), limit: 1 });
              if (customers.length === 0) {
                errors.push(`Row ${i + 1}: Parent company "${row.customerName}" not found`);
                failedCount++;
                continue;
              }
              await db.createSubsidiary({
                customerId: customers[0].id,
                name: String(row.name || ""),
                entityType: row.entityType && ["subsidiary", "branch", "affiliate", "joint_venture", "division"].includes(String(row.entityType))
                  ? String(row.entityType) as "subsidiary" | "branch" | "affiliate" | "joint_venture" | "division"
                  : "subsidiary",
                country: row.country ? String(row.country) : undefined,
                ownershipPercentage: row.ownershipPercentage ? Number(row.ownershipPercentage) : undefined,
                employeeCount: row.employeeCount ? Number(row.employeeCount) : undefined,
              });
              successCount++;
            } else if (dataType === "opportunity") {
              const customers = await db.getCustomers({ search: String(row.customerName || ""), limit: 1 });
              if (customers.length === 0) {
                errors.push(`Row ${i + 1}: Customer "${row.customerName}" not found`);
                failedCount++;
                continue;
              }
              await db.createOpportunity({
                customerId: customers[0].id,
                name: String(row.name || ""),
                productType: row.productType ? String(row.productType) : undefined,
                stage: row.stage && ["lead", "qualified", "proposal", "negotiation", "closed_won", "closed_lost"].includes(String(row.stage))
                  ? String(row.stage) as "lead" | "qualified" | "proposal" | "negotiation" | "closed_won" | "closed_lost"
                  : "lead",
                amount: row.amount ? Number(row.amount) * 100 : undefined,
                probability: row.probability ? Number(row.probability) : undefined,
                description: row.description ? String(row.description) : undefined,
              });
              successCount++;
            } else if (dataType === "deal") {
              const customers = await db.getCustomers({ search: String(row.customerName || ""), limit: 1 });
              if (customers.length === 0) {
                errors.push(`Row ${i + 1}: Customer "${row.customerName}" not found`);
                failedCount++;
                continue;
              }
              await db.createDeal({
                customerId: customers[0].id,
                name: String(row.name || ""),
                productType: row.productType ? String(row.productType) : undefined,
                amount: row.amount ? Number(row.amount) * 100 : 0,
                closedDate: row.closedDate ? new Date(String(row.closedDate)) : undefined,
                status: row.status && ["active", "completed", "cancelled", "renewed"].includes(String(row.status)) 
                  ? String(row.status) as "active" | "completed" | "cancelled" | "renewed" 
                  : "active",
              });
              successCount++;
            }
          } catch (rowError) {
            errors.push(`Row ${i + 1}: ${rowError instanceof Error ? rowError.message : "Unknown error"}`);
            failedCount++;
          }
        }
        
        await db.updateDataImport(importId, {
          status: "completed",
          successRows: successCount,
          failedRows: failedCount,
          errorLog: errors.length > 0 ? errors.join("\n") : undefined,
          completedAt: new Date(),
        });
        
        return { success: true, successCount, failedCount, errors };
      } catch (error) {
        await db.updateDataImport(importId, {
          status: "failed",
          errorLog: error instanceof Error ? error.message : "Unknown error",
          completedAt: new Date(),
        });
        throw error;
      }
    }),
  }),
  
  // ============ v2.1: PRODUCTS & SERVICES ============
  productService: router({
    list: publicProcedure.input(z.object({
      customerId: z.number(),
    })).query(async ({ input }) => {
      return await db.getProductsServicesByCustomer(input.customerId);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      name: z.string().min(1),
      category: z.string().optional(),
      type: z.enum(["product", "service", "solution", "platform"]).optional(),
      description: z.string().optional(),
      targetAudience: z.string().optional(),
      keyFeatures: z.string().optional(),
      marketPosition: z.string().optional(),
      relevanceScore: z.number().optional(),
      potentialOpportunity: z.string().optional(),
    })).mutation(async ({ input }) => {
      const id = await db.createProductService(input);
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        name: z.string().optional(),
        category: z.string().optional(),
        type: z.enum(["product", "service", "solution", "platform"]).optional(),
        description: z.string().optional(),
        targetAudience: z.string().optional(),
        keyFeatures: z.string().optional(),
        marketPosition: z.string().optional(),
        relevanceScore: z.number().optional(),
        potentialOpportunity: z.string().optional(),
        isActive: z.boolean().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateProductService(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteProductService(input.id);
      return { success: true };
    }),
  }),
  
  // ============ v2.1: CUSTOMER RELATIONSHIPS ============
  relationship: router({
    list: publicProcedure.input(z.object({
      customerId: z.number(),
      type: z.string().optional(),
    })).query(async ({ input }) => {
      return await db.getCustomerRelationships(input.customerId, input.type);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      relatedCompanyName: z.string().min(1),
      relatedCompanyId: z.number().optional(),
      relationshipType: z.enum(["customer", "supplier", "partner", "competitor", "investor", "subsidiary_customer"]),
      description: z.string().optional(),
      contractValue: z.number().optional(),
      contractCurrency: z.string().optional(),
      startDate: z.date().optional(),
      endDate: z.date().optional(),
      relationshipStrength: z.enum(["strong", "moderate", "weak", "unknown"]).optional(),
      sourceType: z.string().optional(),
      sourceUrl: z.string().optional(),
    })).mutation(async ({ input }) => {
      const id = await db.createCustomerRelationship(input);
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        relatedCompanyName: z.string().optional(),
        relationshipType: z.enum(["customer", "supplier", "partner", "competitor", "investor", "subsidiary_customer"]).optional(),
        description: z.string().optional(),
        contractValue: z.number().optional(),
        relationshipStrength: z.enum(["strong", "moderate", "weak", "unknown"]).optional(),
        isVerified: z.boolean().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateCustomerRelationship(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteCustomerRelationship(input.id);
      return { success: true };
    }),
  }),
  
  // ============ v2.1: FINANCIAL METRICS ============
  financialMetric: router({
    list: publicProcedure.input(z.object({
      customerId: z.number(),
    })).query(async ({ input }) => {
      return await db.getFinancialMetrics(input.customerId);
    }),
    
    create: protectedProcedure.input(z.object({
      customerId: z.number(),
      year: z.string(),
      quarter: z.string().optional(),
      revenue: z.number().optional(),
      revenueGrowth: z.string().optional(),
      grossProfit: z.number().optional(),
      operatingIncome: z.number().optional(),
      netIncome: z.number().optional(),
      grossMargin: z.string().optional(),
      operatingMargin: z.string().optional(),
      netMargin: z.string().optional(),
      employeeCount: z.number().optional(),
      currency: z.string().optional(),
      source: z.string().optional(),
    })).mutation(async ({ input }) => {
      const id = await db.createFinancialMetric(input);
      return { id };
    }),
    
    update: protectedProcedure.input(z.object({
      id: z.number(),
      data: z.object({
        year: z.string().optional(),
        quarter: z.string().optional(),
        revenue: z.number().optional(),
        revenueGrowth: z.string().optional(),
        grossProfit: z.number().optional(),
        operatingIncome: z.number().optional(),
        netIncome: z.number().optional(),
        grossMargin: z.string().optional(),
        operatingMargin: z.string().optional(),
        netMargin: z.string().optional(),
        employeeCount: z.number().optional(),
        currency: z.string().optional(),
        source: z.string().optional(),
      }),
    })).mutation(async ({ input }) => {
      await db.updateFinancialMetric(input.id, input.data);
      return { success: true };
    }),
    
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => {
      await db.deleteFinancialMetric(input.id);
      return { success: true };
    }),
  }),
  
  // ============ v2.1: DASHBOARD SUMMARY ============
  summary: router({
    dashboard: publicProcedure.query(async () => {
      return await db.getDashboardSummary();
    }),
  }),
});

export type AppRouter = typeof appRouter;
