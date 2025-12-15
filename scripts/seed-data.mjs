import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

async function seed() {
  const connection = await mysql.createConnection(DATABASE_URL);
  const db = drizzle(connection);

  console.log("Seeding sample data...");

  // Sample Customers
  const customers = [
    {
      name: "Trip.com Group",
      registeredName: "Trip.com Group Limited",
      tradeName: "携程集团",
      industry: "Travel & Tourism",
      businessType: "Online Travel Agency",
      registrationCountry: "China",
      registrationAddress: "968 Jin Zhong Road, Shanghai, China",
      operatingStatus: "active",
      foundedDate: "1999",
      employeeCount: 35000,
      annualRevenue: 4500000000 * 100, // $4.5B in cents
      revenueYear: 2023,
      website: "https://www.trip.com",
      stockExchange: "NASDAQ",
      stockSymbol: "TCOM",
      riskLevel: "low",
      description: "Leading online travel agency in China with global expansion into Middle East and Southeast Asia markets.",
    },
    {
      name: "Bank of Communications",
      registeredName: "Bank of Communications Co., Ltd.",
      tradeName: "交通银行",
      industry: "Financial Services",
      businessType: "Commercial Bank",
      registrationCountry: "China",
      registrationAddress: "188 Yin Cheng Zhong Road, Shanghai, China",
      operatingStatus: "active",
      foundedDate: "1908",
      employeeCount: 92000,
      annualRevenue: 8200000000 * 100, // $8.2B in cents
      revenueYear: 2023,
      website: "https://www.bankcomm.com",
      stockExchange: "HKEX",
      stockSymbol: "3328",
      riskLevel: "low",
      description: "One of the largest state-owned commercial banks in China with extensive international presence.",
    },
    {
      name: "PetroChina",
      registeredName: "PetroChina Company Limited",
      tradeName: "中国石油",
      industry: "Energy",
      businessType: "Oil & Gas",
      registrationCountry: "China",
      registrationAddress: "9 Dongzhimen North Street, Beijing, China",
      operatingStatus: "active",
      foundedDate: "1999",
      employeeCount: 450000,
      annualRevenue: 48000000000 * 100, // $48B in cents
      revenueYear: 2023,
      website: "https://www.petrochina.com.cn",
      stockExchange: "HKEX",
      stockSymbol: "0857",
      riskLevel: "medium",
      description: "Largest oil and gas producer in China with operations across exploration, refining, and retail.",
    },
    {
      name: "Haier Smart Home",
      registeredName: "Haier Smart Home Co., Ltd.",
      tradeName: "海尔智家",
      industry: "Consumer Electronics",
      businessType: "Home Appliances",
      registrationCountry: "China",
      registrationAddress: "1 Haier Road, Qingdao, Shandong, China",
      operatingStatus: "active",
      foundedDate: "1984",
      employeeCount: 100000,
      annualRevenue: 35000000000 * 100, // $35B in cents
      revenueYear: 2023,
      website: "https://www.haier.com",
      stockExchange: "SHSE",
      stockSymbol: "600690",
      riskLevel: "low",
      description: "Global leader in home appliances with strong presence in Europe, Americas, and Middle East.",
    },
    {
      name: "BYD Company",
      registeredName: "BYD Company Limited",
      tradeName: "比亚迪",
      industry: "Automotive",
      businessType: "Electric Vehicles",
      registrationCountry: "China",
      registrationAddress: "3009 BYD Road, Shenzhen, Guangdong, China",
      operatingStatus: "active",
      foundedDate: "1995",
      employeeCount: 650000,
      annualRevenue: 85000000000 * 100, // $85B in cents
      revenueYear: 2023,
      website: "https://www.byd.com",
      stockExchange: "HKEX",
      stockSymbol: "1211",
      riskLevel: "low",
      description: "World's largest electric vehicle manufacturer with expanding presence in Europe, Middle East, and Southeast Asia.",
    },
  ];

  // Insert customers
  for (const customer of customers) {
    await connection.execute(
      `INSERT INTO customers (name, registeredName, tradeName, industry, businessType, registrationCountry, registrationAddress, operatingStatus, foundedDate, employeeCount, annualRevenue, revenueYear, website, stockExchange, stockSymbol, riskLevel, description, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [customer.name, customer.registeredName, customer.tradeName, customer.industry, customer.businessType, customer.registrationCountry, customer.registrationAddress, customer.operatingStatus, customer.foundedDate, customer.employeeCount, customer.annualRevenue, customer.revenueYear, customer.website, customer.stockExchange, customer.stockSymbol, customer.riskLevel, customer.description]
    );
  }

  console.log("Inserted 5 customers");

  // Get customer IDs
  const [customerRows] = await connection.execute("SELECT id, name FROM customers");
  const customerMap = {};
  for (const row of customerRows) {
    customerMap[row.name] = row.id;
  }

  // Subsidiaries for Trip.com Group
  const tripSubsidiaries = [
    { name: "Ctrip Computer Technology", entityType: "subsidiary", country: "China", ownershipPercentage: 100, employeeCount: 15000 },
    { name: "Skyscanner Ltd", entityType: "subsidiary", country: "United Kingdom", ownershipPercentage: 100, employeeCount: 1500 },
    { name: "MakeMyTrip Limited", entityType: "affiliate", country: "India", ownershipPercentage: 49, employeeCount: 5000 },
    { name: "Trip.com Middle East", entityType: "branch", country: "United Arab Emirates", ownershipPercentage: 100, employeeCount: 200 },
    { name: "Trip.com Singapore", entityType: "branch", country: "Singapore", ownershipPercentage: 100, employeeCount: 500 },
  ];

  for (const sub of tripSubsidiaries) {
    await connection.execute(
      `INSERT INTO subsidiaries (customerId, name, entityType, country, ownershipPercentage, employeeCount, operatingStatus, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())`,
      [customerMap["Trip.com Group"], sub.name, sub.entityType, sub.country, sub.ownershipPercentage, sub.employeeCount]
    );
  }

  // Subsidiaries for Bank of Communications
  const bankSubsidiaries = [
    { name: "BOCOM International Holdings", entityType: "subsidiary", country: "Hong Kong", ownershipPercentage: 100, employeeCount: 2000 },
    { name: "BOCOM Leasing", entityType: "subsidiary", country: "China", ownershipPercentage: 100, employeeCount: 800 },
    { name: "Bank of Communications (UK)", entityType: "branch", country: "United Kingdom", ownershipPercentage: 100, employeeCount: 150 },
    { name: "Bank of Communications (Singapore)", entityType: "branch", country: "Singapore", ownershipPercentage: 100, employeeCount: 200 },
  ];

  for (const sub of bankSubsidiaries) {
    await connection.execute(
      `INSERT INTO subsidiaries (customerId, name, entityType, country, ownershipPercentage, employeeCount, operatingStatus, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())`,
      [customerMap["Bank of Communications"], sub.name, sub.entityType, sub.country, sub.ownershipPercentage, sub.employeeCount]
    );
  }

  // Subsidiaries for PetroChina
  const petroSubsidiaries = [
    { name: "PetroChina International", entityType: "subsidiary", country: "China", ownershipPercentage: 100, employeeCount: 5000 },
    { name: "PetroChina Middle East", entityType: "branch", country: "United Arab Emirates", ownershipPercentage: 100, employeeCount: 1200 },
    { name: "PetroChina Kazakhstan", entityType: "subsidiary", country: "Kazakhstan", ownershipPercentage: 67, employeeCount: 8000 },
    { name: "PetroChina Iraq", entityType: "branch", country: "Iraq", ownershipPercentage: 100, employeeCount: 2000 },
  ];

  for (const sub of petroSubsidiaries) {
    await connection.execute(
      `INSERT INTO subsidiaries (customerId, name, entityType, country, ownershipPercentage, employeeCount, operatingStatus, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())`,
      [customerMap["PetroChina"], sub.name, sub.entityType, sub.country, sub.ownershipPercentage, sub.employeeCount]
    );
  }

  // Subsidiaries for Haier
  const haierSubsidiaries = [
    { name: "GE Appliances", entityType: "subsidiary", country: "United States", ownershipPercentage: 100, employeeCount: 12000 },
    { name: "Candy S.p.A.", entityType: "subsidiary", country: "Italy", ownershipPercentage: 100, employeeCount: 5000 },
    { name: "Fisher & Paykel", entityType: "subsidiary", country: "New Zealand", ownershipPercentage: 100, employeeCount: 3500 },
    { name: "Haier Middle East", entityType: "branch", country: "United Arab Emirates", ownershipPercentage: 100, employeeCount: 800 },
    { name: "Haier Europe", entityType: "subsidiary", country: "Germany", ownershipPercentage: 100, employeeCount: 2000 },
  ];

  for (const sub of haierSubsidiaries) {
    await connection.execute(
      `INSERT INTO subsidiaries (customerId, name, entityType, country, ownershipPercentage, employeeCount, operatingStatus, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())`,
      [customerMap["Haier Smart Home"], sub.name, sub.entityType, sub.country, sub.ownershipPercentage, sub.employeeCount]
    );
  }

  // Subsidiaries for BYD
  const bydSubsidiaries = [
    { name: "BYD Auto", entityType: "subsidiary", country: "China", ownershipPercentage: 100, employeeCount: 200000 },
    { name: "BYD Electronics", entityType: "subsidiary", country: "China", ownershipPercentage: 65, employeeCount: 80000 },
    { name: "BYD Europe", entityType: "branch", country: "Netherlands", ownershipPercentage: 100, employeeCount: 1500 },
    { name: "BYD Thailand", entityType: "subsidiary", country: "Thailand", ownershipPercentage: 100, employeeCount: 5000 },
    { name: "BYD Brazil", entityType: "branch", country: "Brazil", ownershipPercentage: 100, employeeCount: 2000 },
  ];

  for (const sub of bydSubsidiaries) {
    await connection.execute(
      `INSERT INTO subsidiaries (customerId, name, entityType, country, ownershipPercentage, employeeCount, operatingStatus, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())`,
      [customerMap["BYD Company"], sub.name, sub.entityType, sub.country, sub.ownershipPercentage, sub.employeeCount]
    );
  }

  console.log("Inserted subsidiaries for all customers");

  // Sample Opportunities
  const opportunities = [
    { customerId: customerMap["Trip.com Group"], name: "Cloud Migration Project", productType: "Cloud Services", stage: "proposal", amount: 500000000, probability: 60, description: "Enterprise cloud infrastructure migration" },
    { customerId: customerMap["Trip.com Group"], name: "AI Customer Service", productType: "AI Solutions", stage: "qualified", amount: 200000000, probability: 40, description: "AI-powered customer service chatbot" },
    { customerId: customerMap["Bank of Communications"], name: "Core Banking Upgrade", productType: "Enterprise Software", stage: "negotiation", amount: 1500000000, probability: 75, description: "Core banking system modernization" },
    { customerId: customerMap["Bank of Communications"], name: "Cybersecurity Suite", productType: "Security", stage: "lead", amount: 300000000, probability: 20, description: "Enterprise security solutions" },
    { customerId: customerMap["PetroChina"], name: "IoT Monitoring System", productType: "IoT", stage: "proposal", amount: 800000000, probability: 55, description: "Pipeline monitoring and analytics" },
    { customerId: customerMap["Haier Smart Home"], name: "Smart Factory Platform", productType: "Manufacturing", stage: "qualified", amount: 600000000, probability: 45, description: "Industry 4.0 manufacturing platform" },
    { customerId: customerMap["BYD Company"], name: "Battery Analytics", productType: "Data Analytics", stage: "negotiation", amount: 400000000, probability: 70, description: "Battery performance analytics platform" },
  ];

  for (const opp of opportunities) {
    await connection.execute(
      `INSERT INTO opportunities (customerId, name, productType, stage, amount, probability, description, status, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'active', NOW(), NOW())`,
      [opp.customerId, opp.name, opp.productType, opp.stage, opp.amount, opp.probability, opp.description]
    );
  }

  console.log("Inserted sample opportunities");

  // Sample Deals
  const deals = [
    { customerId: customerMap["Trip.com Group"], name: "Data Center Services 2023", productType: "Infrastructure", amount: 350000000, status: "active", closedDate: "2023-06-15" },
    { customerId: customerMap["Bank of Communications"], name: "Security Audit 2023", productType: "Security", amount: 80000000, status: "completed", closedDate: "2023-09-20" },
    { customerId: customerMap["PetroChina"], name: "ERP Implementation", productType: "Enterprise Software", amount: 1200000000, status: "active", closedDate: "2023-03-10" },
    { customerId: customerMap["Haier Smart Home"], name: "CRM Platform", productType: "CRM", amount: 250000000, status: "active", closedDate: "2023-11-05" },
    { customerId: customerMap["BYD Company"], name: "Supply Chain System", productType: "Supply Chain", amount: 550000000, status: "active", closedDate: "2024-01-20" },
  ];

  for (const deal of deals) {
    await connection.execute(
      `INSERT INTO deals (customerId, name, productType, amount, status, closedDate, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [deal.customerId, deal.name, deal.productType, deal.amount, deal.status, deal.closedDate]
    );
  }

  console.log("Inserted sample deals");

  // Sample News
  const newsItems = [
    { customerId: customerMap["Trip.com Group"], title: "Trip.com Expands Middle East Operations", summary: "Trip.com Group announces major expansion into UAE and Saudi Arabia markets with new partnerships.", sourceName: "Reuters", sentiment: "positive", publishedDate: "2024-12-01" },
    { customerId: customerMap["Trip.com Group"], title: "Ctrip Reports Strong Q3 Revenue Growth", summary: "Travel demand recovery drives 25% year-over-year revenue increase.", sourceName: "Bloomberg", sentiment: "positive", publishedDate: "2024-11-15" },
    { customerId: customerMap["Bank of Communications"], title: "BOCOM Launches Digital Banking Platform", summary: "New mobile banking app targets younger demographics with AI-powered features.", sourceName: "Financial Times", sentiment: "positive", publishedDate: "2024-11-28" },
    { customerId: customerMap["PetroChina"], title: "PetroChina Invests in Green Energy", summary: "Company announces $5B investment in renewable energy projects over next 5 years.", sourceName: "CNBC", sentiment: "positive", publishedDate: "2024-12-05" },
    { customerId: customerMap["Haier Smart Home"], title: "Haier Acquires European Smart Home Startup", summary: "Strategic acquisition strengthens IoT capabilities in European market.", sourceName: "TechCrunch", sentiment: "positive", publishedDate: "2024-11-20" },
    { customerId: customerMap["BYD Company"], title: "BYD Becomes World's Top EV Seller", summary: "Chinese automaker surpasses Tesla in global electric vehicle sales.", sourceName: "Wall Street Journal", sentiment: "positive", publishedDate: "2024-12-08" },
    { customerId: customerMap["BYD Company"], title: "BYD Opens Thailand Factory", summary: "New manufacturing facility to serve Southeast Asian market with 150,000 annual capacity.", sourceName: "Nikkei Asia", sentiment: "positive", publishedDate: "2024-11-10" },
  ];

  for (const news of newsItems) {
    await connection.execute(
      `INSERT INTO newsItems (customerId, title, summary, sourceName, sentiment, publishedDate, isRead, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, false, NOW(), NOW())`,
      [news.customerId, news.title, news.summary, news.sourceName, news.sentiment, news.publishedDate]
    );
  }

  console.log("Inserted sample news items");

  await connection.end();
  console.log("Seed completed successfully!");
}

seed().catch(console.error);
