import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building2, ArrowLeft, Globe, MapPin, Users, Calendar, 
  TrendingUp, Network, ExternalLink, Sparkles, Briefcase,
  Phone, Mail, DollarSign, AlertTriangle, Target, Shield,
  FileText, ChevronRight, BarChart3, Scale, Landmark,
  Printer, Download, RefreshCw
} from "lucide-react";
import { useParams, Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend 
} from "recharts";

// Translations for v2.1
const translations = {
  en: {
    backToCustomers: "Back to Customers",
    customerNotFound: "Customer not found",
    viewTree: "View Tree",
    aiAnalysis: "AI Analysis",
    print: "Print",
    export: "Export",
    refresh: "Refresh",
    
    // 6 Key Dimensions
    businessDescription: "Business Description",
    geographicReach: "Geographic Reach",
    salesMarketing: "Sales & Marketing",
    financialPerformance: "Financial Performance",
    strategy: "Strategy",
    complianceLegal: "Compliance & Legal Risk",
    
    // Business Description
    industry: "Industry",
    businessType: "Business Type",
    coreProducts: "Core Products/Services",
    targetMarkets: "Target Markets",
    competitiveAdvantage: "Competitive Advantage",
    founded: "Founded",
    employees: "Employees",
    
    // Geographic
    headquarters: "Headquarters",
    operatingRegions: "Operating Regions",
    subsidiaryLocations: "Subsidiary Locations",
    countryCount: "Countries",
    
    // Sales & Marketing
    keyCustomers: "Key Customers",
    keyPartners: "Key Partners",
    productsServices: "Products & Services",
    marketPosition: "Market Position",
    
    // Financial
    annualRevenue: "Annual Revenue",
    revenueGrowth: "Revenue Growth",
    profitMargin: "Profit Margin",
    marketCap: "Market Cap",
    employeeGrowth: "Employee Growth",
    
    // Strategy
    strategicPriorities: "Strategic Priorities",
    expansionPlans: "Expansion Plans",
    digitalInitiatives: "Digital Initiatives",
    recentAcquisitions: "Recent Acquisitions",
    partnerships: "Key Partnerships",
    
    // Compliance
    riskLevel: "Risk Level",
    complianceStatus: "Compliance Status",
    legalIssues: "Legal Issues",
    certifications: "Certifications",
    regulatoryEnv: "Regulatory Environment",
    
    // Summary
    executiveSummary: "Executive Summary",
    keyTalkingPoints: "Key Talking Points",
    opportunities: "Opportunities",
    deals: "Deals",
    news: "Recent News",
    
    dataCompleteness: "Data Completeness",
    lastUpdated: "Last Updated",
    na: "N/A",
    low: "Low",
    medium: "Medium",
    high: "High",
    compliant: "Compliant",
    pending: "Pending",
    issues: "Issues",
  },
  "zh-CN": {
    backToCustomers: "返回客户列表",
    customerNotFound: "未找到客户",
    viewTree: "查看族谱",
    aiAnalysis: "AI分析",
    print: "打印",
    export: "导出",
    refresh: "刷新",
    
    businessDescription: "业务描述",
    geographicReach: "地理覆盖",
    salesMarketing: "销售与市场",
    financialPerformance: "财务表现",
    strategy: "战略方向",
    complianceLegal: "合规与法律风险",
    
    industry: "行业",
    businessType: "业务类型",
    coreProducts: "核心产品/服务",
    targetMarkets: "目标市场",
    competitiveAdvantage: "竞争优势",
    founded: "成立时间",
    employees: "员工人数",
    
    headquarters: "总部",
    operatingRegions: "运营区域",
    subsidiaryLocations: "子公司分布",
    countryCount: "国家数量",
    
    keyCustomers: "主要客户",
    keyPartners: "主要合作伙伴",
    productsServices: "产品与服务",
    marketPosition: "市场地位",
    
    annualRevenue: "年收入",
    revenueGrowth: "收入增长",
    profitMargin: "利润率",
    marketCap: "市值",
    employeeGrowth: "员工增长",
    
    strategicPriorities: "战略重点",
    expansionPlans: "扩张计划",
    digitalInitiatives: "数字化举措",
    recentAcquisitions: "近期收购",
    partnerships: "关键合作",
    
    riskLevel: "风险等级",
    complianceStatus: "合规状态",
    legalIssues: "法律问题",
    certifications: "资质认证",
    regulatoryEnv: "监管环境",
    
    executiveSummary: "执行摘要",
    keyTalkingPoints: "关键谈话要点",
    opportunities: "商机",
    deals: "成单",
    news: "最新动态",
    
    dataCompleteness: "数据完整度",
    lastUpdated: "最后更新",
    na: "暂无",
    low: "低",
    medium: "中",
    high: "高",
    compliant: "合规",
    pending: "待定",
    issues: "有问题",
  },
  "zh-TW": {
    backToCustomers: "返回客戶列表",
    customerNotFound: "未找到客戶",
    viewTree: "查看族譜",
    aiAnalysis: "AI分析",
    print: "列印",
    export: "匯出",
    refresh: "刷新",
    
    businessDescription: "業務描述",
    geographicReach: "地理覆蓋",
    salesMarketing: "銷售與市場",
    financialPerformance: "財務表現",
    strategy: "戰略方向",
    complianceLegal: "合規與法律風險",
    
    industry: "行業",
    businessType: "業務類型",
    coreProducts: "核心產品/服務",
    targetMarkets: "目標市場",
    competitiveAdvantage: "競爭優勢",
    founded: "成立時間",
    employees: "員工人數",
    
    headquarters: "總部",
    operatingRegions: "運營區域",
    subsidiaryLocations: "子公司分佈",
    countryCount: "國家數量",
    
    keyCustomers: "主要客戶",
    keyPartners: "主要合作夥伴",
    productsServices: "產品與服務",
    marketPosition: "市場地位",
    
    annualRevenue: "年收入",
    revenueGrowth: "收入增長",
    profitMargin: "利潤率",
    marketCap: "市值",
    employeeGrowth: "員工增長",
    
    strategicPriorities: "戰略重點",
    expansionPlans: "擴張計劃",
    digitalInitiatives: "數位化舉措",
    recentAcquisitions: "近期收購",
    partnerships: "關鍵合作",
    
    riskLevel: "風險等級",
    complianceStatus: "合規狀態",
    legalIssues: "法律問題",
    certifications: "資質認證",
    regulatoryEnv: "監管環境",
    
    executiveSummary: "執行摘要",
    keyTalkingPoints: "關鍵談話要點",
    opportunities: "商機",
    deals: "成單",
    news: "最新動態",
    
    dataCompleteness: "數據完整度",
    lastUpdated: "最後更新",
    na: "暫無",
    low: "低",
    medium: "中",
    high: "高",
    compliant: "合規",
    pending: "待定",
    issues: "有問題",
  }
};

function formatCurrency(value: number | null | undefined): string {
  if (!value) return "N/A";
  const v = value / 100;
  if (v >= 1000000000) return `$${(v / 1000000000).toFixed(1)}B`;
  if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `$${(v / 1000).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
}

function parseJsonArray(str: string | null | undefined): string[] {
  if (!str) return [];
  try {
    const parsed = JSON.parse(str);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return str.split(',').map(s => s.trim()).filter(Boolean);
  }
}

// Info card component for consistent display
function InfoCard({ 
  icon: Icon, 
  label, 
  value, 
  subValue,
  className = ""
}: { 
  icon: React.ElementType; 
  label: string; 
  value: React.ReactNode; 
  subValue?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg bg-muted/50 ${className}`}>
      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium truncate">{value || "N/A"}</p>
        {subValue && <p className="text-xs text-muted-foreground">{subValue}</p>}
      </div>
    </div>
  );
}

// Section header component
function SectionHeader({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType; 
  title: string; 
  description?: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <h3 className="font-semibold">{title}</h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}

// List display component
function InfoList({ items, emptyText = "No data available" }: { items: string[]; emptyText?: string }) {
  if (!items || items.length === 0) {
    return <p className="text-sm text-muted-foreground italic">{emptyText}</p>;
  }
  return (
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2 text-sm">
          <ChevronRight className="h-3 w-3 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CustomerProfile() {
  const { language } = useLanguage();
  const t = translations[language];
  const params = useParams<{ id: string }>();
  const customerId = parseInt(params.id || "0");
  
  const { data: customer, isLoading, refetch } = trpc.customer.get.useQuery(
    { id: customerId }, 
    { enabled: customerId > 0 }
  );
  const { data: subsidiaries } = trpc.subsidiary.listByCustomer.useQuery(
    { customerId }, 
    { enabled: customerId > 0 }
  );
  const { data: opportunities } = trpc.opportunity.list.useQuery(
    { customerId, limit: 5 }, 
    { enabled: customerId > 0 }
  );
  const { data: deals } = trpc.deal.list.useQuery(
    { customerId, limit: 5 }, 
    { enabled: customerId > 0 }
  );
  const { data: news } = trpc.news.list.useQuery(
    { customerId, limit: 5 }, 
    { enabled: customerId > 0 }
  );

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="space-y-6">
        <Link href="/customers">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backToCustomers}
          </Button>
        </Link>
        <Card>
          <CardContent className="py-12 text-center">
            <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-lg font-medium">{t.customerNotFound}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Parse JSON fields
  const coreProducts = parseJsonArray(customer.coreProducts);
  const targetMarkets = parseJsonArray(customer.targetMarkets);
  const operatingRegions = parseJsonArray(customer.operatingRegions);
  const strategicPriorities = parseJsonArray(customer.strategicPriorities);
  const certifications = parseJsonArray(customer.certifications);
  const keyExecutives = parseJsonArray(customer.keyExecutives);

  // Calculate data completeness
  const dataFields = [
    customer.businessDescription, customer.industry, customer.hqCountry,
    customer.annualRevenue, customer.strategy, customer.riskLevel
  ];
  const filledFields = dataFields.filter(f => f && f !== 'unknown').length;
  const dataCompleteness = Math.round((filledFields / dataFields.length) * 100);

  // Subsidiary distribution by country
  const subsidiaryByCountry = subsidiaries?.reduce((acc, sub) => {
    const country = sub.country || 'Unknown';
    acc[country] = (acc[country] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  const geoChartData = Object.entries(subsidiaryByCountry).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link href="/customers">
            <Button variant="ghost" size="icon" className="mt-1">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">{customer.name}</h1>
              {customer.riskLevel && customer.riskLevel !== 'unknown' && (
                <Badge variant={
                  customer.riskLevel === 'low' ? 'default' :
                  customer.riskLevel === 'medium' ? 'secondary' : 'destructive'
                }>
                  {customer.riskLevel === 'low' ? t.low : customer.riskLevel === 'medium' ? t.medium : t.high} risk
                </Badge>
              )}
              <Badge variant="outline" className="capitalize">{customer.operatingStatus || 'Active'}</Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              {customer.industry || "Industry not specified"} 
              {customer.hqCountry && ` • ${customer.hqCountry}`}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            {t.refresh}
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-2" />
            {t.print}
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/corporate-tree?customer=${customerId}`}>
              <Network className="h-4 w-4 mr-2" />
              {t.viewTree}
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link href={`/ai-analysis?customer=${customerId}`}>
              <Sparkles className="h-4 w-4 mr-2" />
              {t.aiAnalysis}
            </Link>
          </Button>
        </div>
      </div>

      {/* Data Completeness Indicator */}
      <Card className="bg-muted/30">
        <CardContent className="py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">{t.dataCompleteness}</span>
              <Progress value={dataCompleteness} className="w-32 h-2" />
              <span className="text-sm text-muted-foreground">{dataCompleteness}%</span>
            </div>
            {customer.updatedAt && (
              <span className="text-xs text-muted-foreground">
                {t.lastUpdated}: {new Date(customer.updatedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content - 6 Key Dimensions */}
      <Tabs defaultValue="business" className="space-y-6">
        <TabsList className="grid grid-cols-3 lg:grid-cols-6 h-auto">
          <TabsTrigger value="business" className="text-xs sm:text-sm">
            <Briefcase className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.businessDescription}
          </TabsTrigger>
          <TabsTrigger value="geographic" className="text-xs sm:text-sm">
            <Globe className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.geographicReach}
          </TabsTrigger>
          <TabsTrigger value="sales" className="text-xs sm:text-sm">
            <Target className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.salesMarketing}
          </TabsTrigger>
          <TabsTrigger value="financial" className="text-xs sm:text-sm">
            <BarChart3 className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.financialPerformance}
          </TabsTrigger>
          <TabsTrigger value="strategy" className="text-xs sm:text-sm">
            <Landmark className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.strategy}
          </TabsTrigger>
          <TabsTrigger value="compliance" className="text-xs sm:text-sm">
            <Shield className="h-4 w-4 mr-1 hidden sm:inline" />
            {t.complianceLegal}
          </TabsTrigger>
        </TabsList>

        {/* 1. Business Description */}
        <TabsContent value="business" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <SectionHeader icon={Briefcase} title={t.businessDescription} />
              </CardHeader>
              <CardContent className="space-y-6">
                {customer.businessDescription && (
                  <div>
                    <p className="text-sm leading-relaxed">{customer.businessDescription}</p>
                  </div>
                )}
                
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoCard icon={Building2} label={t.industry} value={customer.industry} />
                  <InfoCard icon={Building2} label={t.businessType} value={customer.businessType} />
                  <InfoCard icon={Calendar} label={t.founded} value={customer.foundedDate} />
                  <InfoCard icon={Users} label={t.employees} value={customer.employeeCount?.toLocaleString()} />
                </div>

                <div>
                  <h4 className="font-medium mb-2">{t.coreProducts}</h4>
                  <InfoList items={coreProducts} />
                </div>

                <div>
                  <h4 className="font-medium mb-2">{t.targetMarkets}</h4>
                  <InfoList items={targetMarkets} />
                </div>

                {customer.competitiveAdvantage && (
                  <div>
                    <h4 className="font-medium mb-2">{t.competitiveAdvantage}</h4>
                    <p className="text-sm text-muted-foreground">{customer.competitiveAdvantage}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">{t.executiveSummary}</CardTitle>
                </CardHeader>
                <CardContent>
                  {customer.aiSummary ? (
                    <p className="text-sm">{customer.aiSummary}</p>
                  ) : (
                    <div className="text-center py-4">
                      <Sparkles className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">AI summary not generated</p>
                      <Button variant="outline" size="sm" className="mt-2" asChild>
                        <Link href={`/ai-analysis?customer=${customerId}`}>
                          Generate Summary
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {keyExecutives.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Key Executives</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <InfoList items={keyExecutives} />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* 2. Geographic Reach */}
        <TabsContent value="geographic" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <SectionHeader icon={Globe} title={t.geographicReach} />
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoCard 
                    icon={MapPin} 
                    label={t.headquarters} 
                    value={[customer.hqCity, customer.hqRegion, customer.hqCountry].filter(Boolean).join(', ') || 'N/A'}
                    subValue={customer.hqAddress || undefined}
                  />
                  <InfoCard 
                    icon={Globe} 
                    label={t.countryCount} 
                    value={customer.countryCount || Object.keys(subsidiaryByCountry).length || 'N/A'}
                  />
                </div>

                <div>
                  <h4 className="font-medium mb-2">{t.operatingRegions}</h4>
                  <InfoList items={operatingRegions} />
                </div>

                {/* Subsidiary Distribution Chart */}
                {geoChartData.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-4">{t.subsidiaryLocations}</h4>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={geoChartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {geoChartData.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Subsidiaries ({subsidiaries?.length || 0})</CardTitle>
              </CardHeader>
              <CardContent>
                {subsidiaries && subsidiaries.length > 0 ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {subsidiaries.map(sub => (
                      <div key={sub.id} className="p-2 rounded border text-sm">
                        <p className="font-medium truncate">{sub.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {sub.city && `${sub.city}, `}{sub.country || 'N/A'}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No subsidiaries recorded</p>
                )}
                <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                  <Link href={`/corporate-tree?customer=${customerId}`}>
                    View Full Tree
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 3. Sales & Marketing */}
        <TabsContent value="sales" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <SectionHeader icon={Target} title={t.salesMarketing} />
              </CardHeader>
              <CardContent className="space-y-4">
                <InfoCard icon={Globe} label="Website" value={
                  customer.website ? (
                    <a href={customer.website} target="_blank" rel="noopener noreferrer" 
                       className="text-primary hover:underline flex items-center gap-1">
                      {customer.website} <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : 'N/A'
                } />
                <InfoCard icon={Phone} label="Phone" value={customer.phone} />
                <InfoCard icon={Mail} label="Email" value={customer.email} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">{t.opportunities} ({opportunities?.length || 0})</CardTitle>
              </CardHeader>
              <CardContent>
                {opportunities && opportunities.length > 0 ? (
                  <div className="space-y-2">
                    {opportunities.slice(0, 5).map(opp => (
                      <div key={opp.id} className="flex items-center justify-between p-2 rounded border">
                        <div>
                          <p className="font-medium text-sm truncate">{opp.name}</p>
                          <p className="text-xs text-muted-foreground capitalize">{opp.stage}</p>
                        </div>
                        <Badge variant="outline">{formatCurrency(opp.amount)}</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No opportunities recorded</p>
                )}
                <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                  <Link href={`/opportunities?customer=${customerId}`}>
                    View All Opportunities
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 4. Financial Performance */}
        <TabsContent value="financial" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{t.annualRevenue}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(customer.annualRevenue)}</div>
                {customer.revenueYear && <p className="text-xs text-muted-foreground">FY {customer.revenueYear}</p>}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{t.revenueGrowth}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{customer.revenueGrowthRate || 'N/A'}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{t.profitMargin}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{customer.profitMargin || 'N/A'}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{t.marketCap}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(customer.marketCap)}</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{t.deals} ({deals?.length || 0})</CardTitle>
                <CardDescription>Closed transactions with this customer</CardDescription>
              </CardHeader>
              <CardContent>
                {deals && deals.length > 0 ? (
                  <div className="space-y-2">
                    {deals.slice(0, 5).map(deal => (
                      <div key={deal.id} className="flex items-center justify-between p-2 rounded border">
                        <div>
                          <p className="font-medium text-sm truncate">{deal.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {deal.closedDate ? new Date(deal.closedDate).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <Badge>{formatCurrency(deal.amount)}</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No deals recorded</p>
                )}
                <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                  <Link href={`/deals?customer=${customerId}`}>
                    View All Deals
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Stock Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <InfoCard 
                  icon={TrendingUp} 
                  label="Stock Exchange" 
                  value={customer.stockExchange ? `${customer.stockExchange}: ${customer.stockSymbol}` : 'Not Listed'} 
                />
                <InfoCard icon={DollarSign} label="Capital" value={formatCurrency(customer.capitalAmount)} />
                <InfoCard icon={Users} label={t.employees} value={customer.employeeCount?.toLocaleString()} />
                {customer.employeeGrowthRate && (
                  <InfoCard icon={TrendingUp} label={t.employeeGrowth} value={customer.employeeGrowthRate} />
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 5. Strategy */}
        <TabsContent value="strategy" className="space-y-6">
          <Card>
            <CardHeader>
              <SectionHeader icon={Landmark} title={t.strategy} />
            </CardHeader>
            <CardContent className="space-y-6">
              {customer.strategy && (
                <div>
                  <p className="text-sm leading-relaxed">{customer.strategy}</p>
                </div>
              )}

              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-2">{t.strategicPriorities}</h4>
                  <InfoList items={strategicPriorities} emptyText="No strategic priorities recorded" />
                </div>

                {customer.expansionPlans && (
                  <div>
                    <h4 className="font-medium mb-2">{t.expansionPlans}</h4>
                    <p className="text-sm text-muted-foreground">{customer.expansionPlans}</p>
                  </div>
                )}

                {customer.digitalInitiatives && (
                  <div>
                    <h4 className="font-medium mb-2">{t.digitalInitiatives}</h4>
                    <p className="text-sm text-muted-foreground">{customer.digitalInitiatives}</p>
                  </div>
                )}

                {customer.recentAcquisitions && (
                  <div>
                    <h4 className="font-medium mb-2">{t.recentAcquisitions}</h4>
                    <p className="text-sm text-muted-foreground">{customer.recentAcquisitions}</p>
                  </div>
                )}

                {customer.partnerships && (
                  <div>
                    <h4 className="font-medium mb-2">{t.partnerships}</h4>
                    <p className="text-sm text-muted-foreground">{customer.partnerships}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent News for Strategy Context */}
          <Card>
            <CardHeader>
              <CardTitle>{t.news}</CardTitle>
              <CardDescription>Latest news that may indicate strategic moves</CardDescription>
            </CardHeader>
            <CardContent>
              {news && news.length > 0 ? (
                <div className="space-y-3">
                  {news.slice(0, 5).map(item => (
                    <div key={item.id} className="p-3 rounded border">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-sm">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {item.sourceName} • {item.publishedDate ? new Date(item.publishedDate).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        {item.sourceUrl && (
                          <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No news recorded</p>
              )}
              <Button variant="outline" size="sm" className="w-full mt-4" asChild>
                <Link href={`/news?customer=${customerId}`}>
                  View All News
                </Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 6. Compliance & Legal Risk */}
        <TabsContent value="compliance" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <SectionHeader icon={Shield} title={t.complianceLegal} />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoCard 
                    icon={AlertTriangle} 
                    label={t.riskLevel} 
                    value={
                      <Badge variant={
                        customer.riskLevel === 'low' ? 'default' :
                        customer.riskLevel === 'medium' ? 'secondary' : 
                        customer.riskLevel === 'high' ? 'destructive' : 'outline'
                      }>
                        {customer.riskLevel === 'low' ? t.low : 
                         customer.riskLevel === 'medium' ? t.medium : 
                         customer.riskLevel === 'high' ? t.high : 'Unknown'}
                      </Badge>
                    } 
                  />
                  <InfoCard 
                    icon={Scale} 
                    label={t.complianceStatus} 
                    value={
                      <Badge variant={
                        customer.complianceStatus === 'compliant' ? 'default' :
                        customer.complianceStatus === 'pending' ? 'secondary' : 
                        customer.complianceStatus === 'issues' ? 'destructive' : 'outline'
                      }>
                        {customer.complianceStatus === 'compliant' ? t.compliant : 
                         customer.complianceStatus === 'pending' ? t.pending : 
                         customer.complianceStatus === 'issues' ? t.issues : 'Unknown'}
                      </Badge>
                    } 
                  />
                </div>

                {customer.riskDescription && (
                  <div>
                    <h4 className="font-medium mb-2">Risk Description</h4>
                    <p className="text-sm text-muted-foreground">{customer.riskDescription}</p>
                  </div>
                )}

                {customer.complianceNotes && (
                  <div>
                    <h4 className="font-medium mb-2">Compliance Notes</h4>
                    <p className="text-sm text-muted-foreground">{customer.complianceNotes}</p>
                  </div>
                )}

                {customer.legalIssues && (
                  <div>
                    <h4 className="font-medium mb-2">{t.legalIssues}</h4>
                    <p className="text-sm text-muted-foreground">{customer.legalIssues}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">{t.certifications}</CardTitle>
              </CardHeader>
              <CardContent>
                <InfoList items={certifications} emptyText="No certifications recorded" />

                {customer.regulatoryEnvironment && (
                  <div className="mt-4 pt-4 border-t">
                    <h4 className="font-medium mb-2">{t.regulatoryEnv}</h4>
                    <p className="text-sm text-muted-foreground">{customer.regulatoryEnvironment}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
