import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "zh-CN" | "zh-TW";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionaries
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.customers": "Customers",
    "nav.corporateTree": "Corporate Tree",
    "nav.opportunities": "Opportunities",
    "nav.deals": "Deals",
    "nav.news": "News",
    "nav.dataImport": "Data Import",
    "nav.aiAnalysis": "AI Analysis",
    "nav.geographicMap": "Geographic Map",
    "nav.opportunityPipeline": "Opportunity Pipeline",
    "nav.groupOpportunities": "Group Opportunities",
    "nav.dnbImport": "D&B Import",
    "nav.customerDynamics": "Customer Dynamics",
    "nav.aiMatching": "AI Matching",
    "nav.decisionSupport": "Decision Support",
    "nav.competitors": "Competitors",
    "nav.appName": "Customer Intelligence",
    
    // Dashboard
    "dashboard.title": "Dashboard",
    "dashboard.subtitle": "Overview of your customer intelligence and business opportunities",
    "dashboard.totalCustomers": "Total Customers",
    "dashboard.subsidiariesTracked": "subsidiaries tracked",
    "dashboard.activeOpportunities": "Active Opportunities",
    "dashboard.closedDeals": "Closed Deals",
    "dashboard.newsAlerts": "News Alerts",
    "dashboard.unreadItems": "Unread news items",
    "dashboard.viewCustomers": "View Customers",
    "dashboard.opportunityPipeline": "Opportunity Pipeline",
    "dashboard.opportunityByStage": "Active opportunities by stage",
    "dashboard.dealRevenueTrend": "Deal Revenue Trend",
    "dashboard.monthlyDeals": "Monthly closed deals over the past 12 months",
    "dashboard.noOpportunityData": "No opportunity data available",
    "dashboard.noDealData": "No deal data available",
    "dashboard.addOpportunities": "Add Opportunities",
    "dashboard.addDeals": "Add Deals",
    
    // Customers
    "customers.title": "Customers",
    "customers.subtitle": "Manage your enterprise customer profiles",
    "customers.searchPlaceholder": "Search customers...",
    "customers.addCustomer": "Add Customer",
    "customers.noCustomers": "No customers found",
    "customers.addFirst": "Add your first customer to get started",
    "customers.employees": "employees",
    "customers.subsidiaries": "subsidiaries",
    "customers.viewProfile": "View Profile",
    
    // Customer Detail
    "customerDetail.back": "Back to Customers",
    "customerDetail.overview": "Overview",
    "customerDetail.subsidiaries": "Subsidiaries",
    "customerDetail.opportunities": "Opportunities",
    "customerDetail.deals": "Deals",
    "customerDetail.news": "News",
    "customerDetail.basicInfo": "Basic Information",
    "customerDetail.financialInfo": "Financial Information",
    "customerDetail.contactInfo": "Contact Information",
    "customerDetail.description": "Description",
    "customerDetail.industry": "Industry",
    "customerDetail.businessType": "Business Type",
    "customerDetail.country": "Country",
    "customerDetail.founded": "Founded",
    "customerDetail.employees": "Employees",
    "customerDetail.revenue": "Annual Revenue",
    "customerDetail.stock": "Stock",
    "customerDetail.website": "Website",
    "customerDetail.phone": "Phone",
    "customerDetail.email": "Email",
    "customerDetail.noSubsidiaries": "No subsidiaries found",
    "customerDetail.noOpportunities": "No opportunities found",
    "customerDetail.noDeals": "No deals found",
    "customerDetail.noNews": "No news found",
    
    // Corporate Tree
    "corporateTree.title": "Corporate Family Tree",
    "corporateTree.subtitle": "Visualize corporate structures and relationships",
    "corporateTree.selectCustomer": "Select a customer to view its corporate structure",
    "corporateTree.parentCompany": "Parent Company",
    "corporateTree.subsidiary": "Subsidiary",
    "corporateTree.branch": "Branch",
    "corporateTree.affiliate": "Affiliate",
    "corporateTree.noSubsidiaries": "No subsidiaries found for this customer",
    
    // Opportunities
    "opportunities.title": "Opportunities",
    "opportunities.subtitle": "Track and manage your sales pipeline",
    "opportunities.addOpportunity": "Add Opportunity",
    "opportunities.noOpportunities": "No opportunities found",
    "opportunities.pipeline": "Pipeline",
    "opportunities.lead": "Lead",
    "opportunities.qualified": "Qualified",
    "opportunities.proposal": "Proposal",
    "opportunities.negotiation": "Negotiation",
    "opportunities.closedWon": "Closed Won",
    "opportunities.closedLost": "Closed Lost",
    
    // Deals
    "deals.title": "Deals",
    "deals.subtitle": "Track closed deals and revenue",
    "deals.addDeal": "Add Deal",
    "deals.noDeals": "No deals found",
    "deals.active": "Active",
    "deals.completed": "Completed",
    "deals.cancelled": "Cancelled",
    
    // News
    "news.title": "News & Insights",
    "news.subtitle": "Customer-related news and market intelligence",
    "news.aiSearch": "AI News Search",
    "news.aiSearchDesc": "Generate relevant news for a customer using AI analysis",
    "news.selectCustomer": "Select customer",
    "news.searchFocus": "Search focus (optional)",
    "news.searchNews": "Search News",
    "news.searching": "Searching...",
    "news.allNews": "All News",
    "news.noNews": "No news items found",
    "news.refresh": "Refresh",
    "news.readMore": "Read More",
    "news.aiAnalysis": "AI Analysis",
    
    // Data Import
    "import.title": "Data Import",
    "import.subtitle": "Import customer data from Excel or CSV files",
    "import.uploadFiles": "Upload Files",
    "import.uploadDesc": "Select a file to preview and import data",
    "import.dropFiles": "Drop files here or click to upload",
    "import.supportedFormats": "Supports Excel (.xlsx, .xls) and CSV files",
    "import.browseFiles": "Browse Files",
    "import.parsing": "Parsing file...",
    "import.preview": "Preview",
    "import.dataType": "Data Type",
    "import.customers": "Customers",
    "import.subsidiaries": "Subsidiaries",
    "import.opportunities": "Opportunities",
    "import.deals": "Deals",
    "import.cancel": "Cancel",
    "import.importRows": "Import Rows",
    "import.importing": "Importing...",
    "import.history": "Import History",
    "import.noImports": "No imports yet",
    "import.columnMapping": "Column Mapping",
    
    // AI Analysis
    "ai.title": "AI Analysis",
    "ai.subtitle": "Generate AI-powered insights for your customers",
    "ai.selectCustomer": "Select Customer",
    "ai.selectCustomerDesc": "Choose a customer to analyze",
    "ai.analysisType": "Analysis Type",
    "ai.summary": "Executive Summary",
    "ai.productMatch": "Product Matching",
    "ai.talkingPoints": "Talking Points",
    "ai.riskAssessment": "Risk Assessment",
    "ai.generate": "Generate Analysis",
    "ai.generating": "Generating...",
    "ai.result": "Analysis Result",
    "ai.noResult": "No analysis generated yet",
    "ai.selectToStart": "Select a customer and analysis type to generate insights",
    
    // Common
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.add": "Add",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.export": "Export",
    "common.signIn": "Sign In",
    "common.signOut": "Sign Out",
    "common.settings": "Settings",
    "common.language": "Language",
  },
  
  "zh-CN": {
    // Navigation
    "nav.dashboard": "仪表盘",
    "nav.customers": "客户管理",
    "nav.corporateTree": "企业族谱",
    "nav.opportunities": "商机管理",
    "nav.deals": "成单记录",
    "nav.news": "新闻资讯",
    "nav.dataImport": "数据导入",
    "nav.aiAnalysis": "AI分析",
    "nav.geographicMap": "地理分布",
    "nav.opportunityPipeline": "商机储备",
    "nav.groupOpportunities": "集团商机",
    "nav.dnbImport": "邓白氏导入",
    "nav.customerDynamics": "客户动态",
    "nav.aiMatching": "AI匹配推荐",
    "nav.decisionSupport": "决策支撑",
    "nav.competitors": "竞争对手",
    "nav.appName": "客户智能平台",
    
    // Dashboard
    "dashboard.title": "仪表盘",
    "dashboard.subtitle": "客户智能与商机概览",
    "dashboard.totalCustomers": "客户总数",
    "dashboard.subsidiariesTracked": "个子公司",
    "dashboard.activeOpportunities": "活跃商机",
    "dashboard.closedDeals": "已成单",
    "dashboard.newsAlerts": "新闻提醒",
    "dashboard.unreadItems": "条未读新闻",
    "dashboard.viewCustomers": "查看客户",
    "dashboard.opportunityPipeline": "商机漏斗",
    "dashboard.opportunityByStage": "按阶段划分的活跃商机",
    "dashboard.dealRevenueTrend": "成单收入趋势",
    "dashboard.monthlyDeals": "过去12个月的月度成单",
    "dashboard.noOpportunityData": "暂无商机数据",
    "dashboard.noDealData": "暂无成单数据",
    "dashboard.addOpportunities": "添加商机",
    "dashboard.addDeals": "添加成单",
    
    // Customers
    "customers.title": "客户管理",
    "customers.subtitle": "管理企业客户档案",
    "customers.searchPlaceholder": "搜索客户...",
    "customers.addCustomer": "添加客户",
    "customers.noCustomers": "未找到客户",
    "customers.addFirst": "添加第一个客户开始使用",
    "customers.employees": "名员工",
    "customers.subsidiaries": "个子公司",
    "customers.viewProfile": "查看详情",
    
    // Customer Detail
    "customerDetail.back": "返回客户列表",
    "customerDetail.overview": "概览",
    "customerDetail.subsidiaries": "子公司",
    "customerDetail.opportunities": "商机",
    "customerDetail.deals": "成单",
    "customerDetail.news": "新闻",
    "customerDetail.basicInfo": "基本信息",
    "customerDetail.financialInfo": "财务信息",
    "customerDetail.contactInfo": "联系方式",
    "customerDetail.description": "描述",
    "customerDetail.industry": "行业",
    "customerDetail.businessType": "业务类型",
    "customerDetail.country": "国家",
    "customerDetail.founded": "成立时间",
    "customerDetail.employees": "员工数",
    "customerDetail.revenue": "年收入",
    "customerDetail.stock": "股票",
    "customerDetail.website": "网站",
    "customerDetail.phone": "电话",
    "customerDetail.email": "邮箱",
    "customerDetail.noSubsidiaries": "暂无子公司",
    "customerDetail.noOpportunities": "暂无商机",
    "customerDetail.noDeals": "暂无成单",
    "customerDetail.noNews": "暂无新闻",
    
    // Corporate Tree
    "corporateTree.title": "企业族谱",
    "corporateTree.subtitle": "可视化企业结构与关系",
    "corporateTree.selectCustomer": "选择客户查看其企业结构",
    "corporateTree.parentCompany": "母公司",
    "corporateTree.subsidiary": "子公司",
    "corporateTree.branch": "分公司",
    "corporateTree.affiliate": "关联公司",
    "corporateTree.noSubsidiaries": "该客户暂无子公司",
    
    // Opportunities
    "opportunities.title": "商机管理",
    "opportunities.subtitle": "跟踪和管理销售漏斗",
    "opportunities.addOpportunity": "添加商机",
    "opportunities.noOpportunities": "暂无商机",
    "opportunities.pipeline": "商机漏斗",
    "opportunities.lead": "线索",
    "opportunities.qualified": "已验证",
    "opportunities.proposal": "方案阶段",
    "opportunities.negotiation": "谈判阶段",
    "opportunities.closedWon": "赢单",
    "opportunities.closedLost": "丢单",
    
    // Deals
    "deals.title": "成单记录",
    "deals.subtitle": "跟踪已成交订单和收入",
    "deals.addDeal": "添加成单",
    "deals.noDeals": "暂无成单",
    "deals.active": "进行中",
    "deals.completed": "已完成",
    "deals.cancelled": "已取消",
    
    // News
    "news.title": "新闻资讯",
    "news.subtitle": "客户相关新闻与市场情报",
    "news.aiSearch": "AI新闻搜索",
    "news.aiSearchDesc": "使用AI分析为客户生成相关新闻",
    "news.selectCustomer": "选择客户",
    "news.searchFocus": "搜索关键词（可选）",
    "news.searchNews": "搜索新闻",
    "news.searching": "搜索中...",
    "news.allNews": "全部新闻",
    "news.noNews": "暂无新闻",
    "news.refresh": "刷新",
    "news.readMore": "阅读更多",
    "news.aiAnalysis": "AI分析",
    
    // Data Import
    "import.title": "数据导入",
    "import.subtitle": "从Excel或CSV文件导入客户数据",
    "import.uploadFiles": "上传文件",
    "import.uploadDesc": "选择文件预览并导入数据",
    "import.dropFiles": "拖放文件到此处或点击上传",
    "import.supportedFormats": "支持Excel (.xlsx, .xls) 和 CSV 文件",
    "import.browseFiles": "浏览文件",
    "import.parsing": "解析文件中...",
    "import.preview": "预览",
    "import.dataType": "数据类型",
    "import.customers": "客户",
    "import.subsidiaries": "子公司",
    "import.opportunities": "商机",
    "import.deals": "成单",
    "import.cancel": "取消",
    "import.importRows": "导入数据",
    "import.importing": "导入中...",
    "import.history": "导入历史",
    "import.noImports": "暂无导入记录",
    "import.columnMapping": "列映射",
    
    // AI Analysis
    "ai.title": "AI分析",
    "ai.subtitle": "为客户生成AI驱动的洞察",
    "ai.selectCustomer": "选择客户",
    "ai.selectCustomerDesc": "选择要分析的客户",
    "ai.analysisType": "分析类型",
    "ai.summary": "执行摘要",
    "ai.productMatch": "产品匹配",
    "ai.talkingPoints": "沟通要点",
    "ai.riskAssessment": "风险评估",
    "ai.generate": "生成分析",
    "ai.generating": "生成中...",
    "ai.result": "分析结果",
    "ai.noResult": "暂无分析结果",
    "ai.selectToStart": "选择客户和分析类型以生成洞察",
    
    // Common
    "common.loading": "加载中...",
    "common.error": "错误",
    "common.save": "保存",
    "common.cancel": "取消",
    "common.delete": "删除",
    "common.edit": "编辑",
    "common.add": "添加",
    "common.search": "搜索",
    "common.filter": "筛选",
    "common.export": "导出",
    "common.signIn": "登录",
    "common.signOut": "退出",
    "common.settings": "设置",
    "common.language": "语言",
  },
  
  "zh-TW": {
    // Navigation
    "nav.dashboard": "儀表板",
    "nav.customers": "客戶管理",
    "nav.corporateTree": "企業族譜",
    "nav.opportunities": "商機管理",
    "nav.deals": "成單記錄",
    "nav.news": "新聞資訊",
    "nav.dataImport": "資料匯入",
    "nav.aiAnalysis": "AI分析",
    "nav.geographicMap": "地理分佈",
    "nav.opportunityPipeline": "商機儲備",
    "nav.groupOpportunities": "集團商機",
    "nav.dnbImport": "鄧白氏導入",
    "nav.customerDynamics": "客戶動態",
    "nav.aiMatching": "AI匹配推薦",
    "nav.decisionSupport": "決策支撐",
    "nav.competitors": "競爭對手",
    "nav.appName": "客戶智能平台",
    
    // Dashboard
    "dashboard.title": "儀表板",
    "dashboard.subtitle": "客戶智能與商機概覽",
    "dashboard.totalCustomers": "客戶總數",
    "dashboard.subsidiariesTracked": "個子公司",
    "dashboard.activeOpportunities": "活躍商機",
    "dashboard.closedDeals": "已成單",
    "dashboard.newsAlerts": "新聞提醒",
    "dashboard.unreadItems": "條未讀新聞",
    "dashboard.viewCustomers": "查看客戶",
    "dashboard.opportunityPipeline": "商機漏斗",
    "dashboard.opportunityByStage": "按階段劃分的活躍商機",
    "dashboard.dealRevenueTrend": "成單收入趨勢",
    "dashboard.monthlyDeals": "過去12個月的月度成單",
    "dashboard.noOpportunityData": "暫無商機資料",
    "dashboard.noDealData": "暫無成單資料",
    "dashboard.addOpportunities": "新增商機",
    "dashboard.addDeals": "新增成單",
    
    // Customers
    "customers.title": "客戶管理",
    "customers.subtitle": "管理企業客戶檔案",
    "customers.searchPlaceholder": "搜尋客戶...",
    "customers.addCustomer": "新增客戶",
    "customers.noCustomers": "未找到客戶",
    "customers.addFirst": "新增第一個客戶開始使用",
    "customers.employees": "名員工",
    "customers.subsidiaries": "個子公司",
    "customers.viewProfile": "查看詳情",
    
    // Customer Detail
    "customerDetail.back": "返回客戶列表",
    "customerDetail.overview": "概覽",
    "customerDetail.subsidiaries": "子公司",
    "customerDetail.opportunities": "商機",
    "customerDetail.deals": "成單",
    "customerDetail.news": "新聞",
    "customerDetail.basicInfo": "基本資訊",
    "customerDetail.financialInfo": "財務資訊",
    "customerDetail.contactInfo": "聯絡方式",
    "customerDetail.description": "描述",
    "customerDetail.industry": "行業",
    "customerDetail.businessType": "業務類型",
    "customerDetail.country": "國家",
    "customerDetail.founded": "成立時間",
    "customerDetail.employees": "員工數",
    "customerDetail.revenue": "年收入",
    "customerDetail.stock": "股票",
    "customerDetail.website": "網站",
    "customerDetail.phone": "電話",
    "customerDetail.email": "電郵",
    "customerDetail.noSubsidiaries": "暫無子公司",
    "customerDetail.noOpportunities": "暫無商機",
    "customerDetail.noDeals": "暫無成單",
    "customerDetail.noNews": "暫無新聞",
    
    // Corporate Tree
    "corporateTree.title": "企業族譜",
    "corporateTree.subtitle": "視覺化企業結構與關係",
    "corporateTree.selectCustomer": "選擇客戶查看其企業結構",
    "corporateTree.parentCompany": "母公司",
    "corporateTree.subsidiary": "子公司",
    "corporateTree.branch": "分公司",
    "corporateTree.affiliate": "關聯公司",
    "corporateTree.noSubsidiaries": "該客戶暫無子公司",
    
    // Opportunities
    "opportunities.title": "商機管理",
    "opportunities.subtitle": "追蹤和管理銷售漏斗",
    "opportunities.addOpportunity": "新增商機",
    "opportunities.noOpportunities": "暫無商機",
    "opportunities.pipeline": "商機漏斗",
    "opportunities.lead": "線索",
    "opportunities.qualified": "已驗證",
    "opportunities.proposal": "方案階段",
    "opportunities.negotiation": "談判階段",
    "opportunities.closedWon": "贏單",
    "opportunities.closedLost": "丟單",
    
    // Deals
    "deals.title": "成單記錄",
    "deals.subtitle": "追蹤已成交訂單和收入",
    "deals.addDeal": "新增成單",
    "deals.noDeals": "暫無成單",
    "deals.active": "進行中",
    "deals.completed": "已完成",
    "deals.cancelled": "已取消",
    
    // News
    "news.title": "新聞資訊",
    "news.subtitle": "客戶相關新聞與市場情報",
    "news.aiSearch": "AI新聞搜尋",
    "news.aiSearchDesc": "使用AI分析為客戶生成相關新聞",
    "news.selectCustomer": "選擇客戶",
    "news.searchFocus": "搜尋關鍵字（可選）",
    "news.searchNews": "搜尋新聞",
    "news.searching": "搜尋中...",
    "news.allNews": "全部新聞",
    "news.noNews": "暫無新聞",
    "news.refresh": "重新整理",
    "news.readMore": "閱讀更多",
    "news.aiAnalysis": "AI分析",
    
    // Data Import
    "import.title": "資料匯入",
    "import.subtitle": "從Excel或CSV檔案匯入客戶資料",
    "import.uploadFiles": "上傳檔案",
    "import.uploadDesc": "選擇檔案預覽並匯入資料",
    "import.dropFiles": "拖放檔案到此處或點擊上傳",
    "import.supportedFormats": "支援Excel (.xlsx, .xls) 和 CSV 檔案",
    "import.browseFiles": "瀏覽檔案",
    "import.parsing": "解析檔案中...",
    "import.preview": "預覽",
    "import.dataType": "資料類型",
    "import.customers": "客戶",
    "import.subsidiaries": "子公司",
    "import.opportunities": "商機",
    "import.deals": "成單",
    "import.cancel": "取消",
    "import.importRows": "匯入資料",
    "import.importing": "匯入中...",
    "import.history": "匯入歷史",
    "import.noImports": "暫無匯入記錄",
    "import.columnMapping": "欄位對應",
    
    // AI Analysis
    "ai.title": "AI分析",
    "ai.subtitle": "為客戶生成AI驅動的洞察",
    "ai.selectCustomer": "選擇客戶",
    "ai.selectCustomerDesc": "選擇要分析的客戶",
    "ai.analysisType": "分析類型",
    "ai.summary": "執行摘要",
    "ai.productMatch": "產品匹配",
    "ai.talkingPoints": "溝通要點",
    "ai.riskAssessment": "風險評估",
    "ai.generate": "生成分析",
    "ai.generating": "生成中...",
    "ai.result": "分析結果",
    "ai.noResult": "暫無分析結果",
    "ai.selectToStart": "選擇客戶和分析類型以生成洞察",
    
    // Common
    "common.loading": "載入中...",
    "common.error": "錯誤",
    "common.save": "儲存",
    "common.cancel": "取消",
    "common.delete": "刪除",
    "common.edit": "編輯",
    "common.add": "新增",
    "common.search": "搜尋",
    "common.filter": "篩選",
    "common.export": "匯出",
    "common.signIn": "登入",
    "common.signOut": "登出",
    "common.settings": "設定",
    "common.language": "語言",
  },
};

const LANGUAGE_STORAGE_KEY = "app-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (stored && (stored === "en" || stored === "zh-CN" || stored === "zh-TW")) {
        return stored;
      }
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export const languageNames: Record<Language, string> = {
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
};
