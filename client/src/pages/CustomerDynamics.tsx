import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  TrendingUp, 
  Globe, 
  Building2, 
  Handshake, 
  Newspaper,
  Search,
  RefreshCw,
  Filter,
  Sparkles,
  ArrowUpRight,
  Clock,
  MapPin,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Zap
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

// Dynamic type icons and colors
const dynamicTypeConfig: Record<string, { icon: any; color: string; label: string; labelCn: string }> = {
  investment: { icon: DollarSign, color: "bg-green-100 text-green-700", label: "Investment", labelCn: "投资动态" },
  expansion: { icon: Globe, color: "bg-blue-100 text-blue-700", label: "Expansion", labelCn: "扩张计划" },
  project: { icon: Building2, color: "bg-purple-100 text-purple-700", label: "Project", labelCn: "项目进展" },
  partnership: { icon: Handshake, color: "bg-orange-100 text-orange-700", label: "Partnership", labelCn: "合作伙伴" },
  acquisition: { icon: TrendingUp, color: "bg-red-100 text-red-700", label: "Acquisition", labelCn: "并购" },
  product_launch: { icon: Zap, color: "bg-yellow-100 text-yellow-700", label: "Product Launch", labelCn: "产品发布" },
  leadership: { icon: Building2, color: "bg-indigo-100 text-indigo-700", label: "Leadership", labelCn: "高管变动" },
  financial: { icon: DollarSign, color: "bg-emerald-100 text-emerald-700", label: "Financial", labelCn: "财务动态" },
  regulatory: { icon: AlertCircle, color: "bg-gray-100 text-gray-700", label: "Regulatory", labelCn: "监管政策" },
  other: { icon: Newspaper, color: "bg-slate-100 text-slate-700", label: "Other", labelCn: "其他" },
};

export default function CustomerDynamics() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock data for demonstration
  const mockDynamics = [
    {
      id: 1,
      customerId: 1,
      customerName: "Trip.com Group",
      dynamicType: "expansion",
      title: "Trip.com Announces Major Expansion into Southeast Asian Markets",
      summary: "Trip.com Group is investing $500M to expand its presence in Southeast Asia, focusing on Thailand, Vietnam, and Indonesia markets.",
      sourceType: "news",
      sourceName: "Reuters",
      publishedDate: "2024-12-10",
      targetRegion: "Southeast Asia",
      targetCountry: "Thailand",
      investmentAmount: 500000000,
      investmentCurrency: "USD",
      aiConfidenceScore: 92,
      aiRelevanceScore: 88,
      aiSentiment: "positive",
      strategicRelevance: "high",
      urgency: "immediate",
      aiProductMatches: ["Cloud Infrastructure", "Data Center Services", "Network Solutions"],
      aiActionItems: ["Schedule meeting with regional team", "Prepare proposal for cloud services", "Research local regulations"],
    },
    {
      id: 2,
      customerId: 2,
      customerName: "China Merchants Bank",
      dynamicType: "investment",
      title: "CMB Invests in Digital Banking Infrastructure Upgrade",
      summary: "China Merchants Bank announces $200M investment in upgrading its digital banking infrastructure across Asia-Pacific region.",
      sourceType: "announcement",
      sourceName: "Company Press Release",
      publishedDate: "2024-12-09",
      targetRegion: "Asia-Pacific",
      targetCountry: "Hong Kong",
      investmentAmount: 200000000,
      investmentCurrency: "USD",
      aiConfidenceScore: 95,
      aiRelevanceScore: 91,
      aiSentiment: "positive",
      strategicRelevance: "high",
      urgency: "short_term",
      aiProductMatches: ["Financial Cloud", "Security Solutions", "API Gateway"],
      aiActionItems: ["Contact banking solutions team", "Prepare compliance documentation"],
    },
    {
      id: 3,
      customerId: 3,
      customerName: "Aramex",
      dynamicType: "project",
      title: "Aramex Launches New Logistics Hub in Dubai",
      summary: "Aramex is constructing a new state-of-the-art logistics hub in Dubai, expected to be operational by Q3 2025.",
      sourceType: "news",
      sourceName: "Gulf News",
      publishedDate: "2024-12-08",
      targetRegion: "Middle East",
      targetCountry: "UAE",
      projectStage: "construction",
      aiConfidenceScore: 87,
      aiRelevanceScore: 82,
      aiSentiment: "positive",
      strategicRelevance: "medium",
      urgency: "short_term",
      aiProductMatches: ["IoT Solutions", "Warehouse Management", "Fleet Tracking"],
      aiActionItems: ["Research logistics technology requirements", "Connect with local partners"],
    },
    {
      id: 4,
      customerId: 4,
      customerName: "BYD Company",
      dynamicType: "partnership",
      title: "BYD Partners with European Automakers for Battery Technology",
      summary: "BYD announces strategic partnership with major European automakers to supply next-generation battery technology.",
      sourceType: "news",
      sourceName: "Bloomberg",
      publishedDate: "2024-12-07",
      targetRegion: "Europe",
      targetCountry: "Germany",
      aiConfidenceScore: 89,
      aiRelevanceScore: 75,
      aiSentiment: "positive",
      strategicRelevance: "medium",
      urgency: "long_term",
      aiProductMatches: ["Manufacturing Solutions", "Supply Chain Systems"],
      aiActionItems: ["Monitor partnership developments", "Identify collaboration opportunities"],
    },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate AI crawling
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.success(language === "en" ? "Customer dynamics refreshed" : "客户动态已刷新");
    setIsRefreshing(false);
  };

  const filteredDynamics = mockDynamics.filter(d => {
    if (selectedType !== "all" && d.dynamicType !== selectedType) return false;
    if (selectedRegion !== "all" && d.targetRegion !== selectedRegion) return false;
    if (searchQuery && !d.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !d.customerName.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const regions = ["all", "Asia-Pacific", "Southeast Asia", "Middle East", "Europe", "North America"];
  const dynamicTypes = ["all", ...Object.keys(dynamicTypeConfig)];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {language === "en" ? "Customer Dynamics" : "客户动态"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en" 
              ? "AI-powered tracking of customer activities, investments, and strategic moves" 
              : "AI驱动的客户活动、投资和战略动向追踪"}
          </p>
        </div>
        <Button onClick={handleRefresh} disabled={isRefreshing}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
          {language === "en" ? "Refresh Dynamics" : "刷新动态"}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Newspaper className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockDynamics.length}</p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Total Dynamics" : "动态总数"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {mockDynamics.filter(d => d.strategicRelevance === "high").length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "High Priority" : "高优先级"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Sparkles className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">89%</p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Avg AI Confidence" : "平均AI置信度"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-100">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {mockDynamics.filter(d => d.urgency === "immediate").length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Immediate Action" : "需立即行动"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={language === "en" ? "Search dynamics..." : "搜索动态..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={language === "en" ? "Dynamic Type" : "动态类型"} />
              </SelectTrigger>
              <SelectContent>
                {dynamicTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type === "all" 
                      ? (language === "en" ? "All Types" : "所有类型")
                      : (language === "en" ? dynamicTypeConfig[type]?.label : dynamicTypeConfig[type]?.labelCn)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={language === "en" ? "Region" : "地区"} />
              </SelectTrigger>
              <SelectContent>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>
                    {region === "all" ? (language === "en" ? "All Regions" : "所有地区") : region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Dynamics List */}
      <div className="space-y-4">
        {filteredDynamics.map((dynamic) => {
          const typeConfig = dynamicTypeConfig[dynamic.dynamicType] || dynamicTypeConfig.other;
          const TypeIcon = typeConfig.icon;
          
          return (
            <Card key={dynamic.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Main Content */}
                  <div className="flex-1 space-y-4">
                    {/* Header */}
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${typeConfig.color}`}>
                        <TypeIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline">{dynamic.customerName}</Badge>
                          <Badge className={typeConfig.color}>
                            {language === "en" ? typeConfig.label : typeConfig.labelCn}
                          </Badge>
                          {dynamic.strategicRelevance === "high" && (
                            <Badge variant="destructive">
                              {language === "en" ? "High Priority" : "高优先级"}
                            </Badge>
                          )}
                          {dynamic.urgency === "immediate" && (
                            <Badge className="bg-orange-500">
                              {language === "en" ? "Immediate" : "立即"}
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-semibold mt-2">{dynamic.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{dynamic.summary}</p>
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Newspaper className="h-4 w-4" />
                        <span>{dynamic.sourceName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{dynamic.publishedDate}</span>
                      </div>
                      {dynamic.targetRegion && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{dynamic.targetRegion}</span>
                        </div>
                      )}
                      {dynamic.investmentAmount && (
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          <span>${(dynamic.investmentAmount / 1000000).toFixed(0)}M</span>
                        </div>
                      )}
                    </div>

                    {/* AI Product Matches */}
                    {dynamic.aiProductMatches && (
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">
                          <Sparkles className="h-3 w-3 inline mr-1" />
                          {language === "en" ? "AI Matched Products:" : "AI匹配产品:"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {dynamic.aiProductMatches.map((product, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {product}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI Scores */}
                  <div className="lg:w-48 space-y-3 p-4 bg-muted/30 rounded-lg">
                    <h4 className="text-sm font-medium">
                      {language === "en" ? "AI Analysis" : "AI分析"}
                    </h4>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>{language === "en" ? "Confidence" : "置信度"}</span>
                          <span>{dynamic.aiConfidenceScore}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${dynamic.aiConfidenceScore}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>{language === "en" ? "Relevance" : "相关性"}</span>
                          <span>{dynamic.aiRelevanceScore}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${dynamic.aiRelevanceScore}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span>{language === "en" ? "Sentiment:" : "情感:"}</span>
                      <Badge className={
                        dynamic.aiSentiment === "positive" ? "bg-green-100 text-green-700" :
                        dynamic.aiSentiment === "negative" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-700"
                      }>
                        {dynamic.aiSentiment}
                      </Badge>
                    </div>
                    <Button size="sm" className="w-full mt-2">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      {language === "en" ? "View Details" : "查看详情"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredDynamics.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Newspaper className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium">
              {language === "en" ? "No dynamics found" : "未找到动态"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {language === "en" 
                ? "Try adjusting your filters or refresh to fetch new dynamics" 
                : "尝试调整筛选条件或刷新获取新动态"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
