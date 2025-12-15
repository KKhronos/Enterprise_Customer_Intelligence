import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Sparkles, 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Clock,
  DollarSign,
  Users,
  Building2,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Zap,
  BarChart3
} from "lucide-react";

// Mock matching data
const mockMatches = [
  {
    id: 1,
    customerId: 1,
    customerName: "Trip.com Group",
    dynamicTitle: "Southeast Asia Expansion",
    productName: "Cloud Infrastructure Services",
    productCategory: "Cloud",
    matchScore: 94,
    matchReason: "Trip.com's $500M Southeast Asia expansion requires robust cloud infrastructure. Their current traffic patterns and regional expansion timeline align perfectly with our cloud services.",
    matchFactors: [
      { factor: "Geographic Alignment", score: 95 },
      { factor: "Technical Requirements", score: 92 },
      { factor: "Budget Compatibility", score: 90 },
      { factor: "Timeline Match", score: 98 },
    ],
    recommendedAction: "Schedule technical consultation with Trip.com's CTO to discuss cloud migration strategy for SEA operations.",
    estimatedValue: 2500000,
    estimatedCurrency: "USD",
    priority: "high",
    suggestedTeam: ["Regional Sales Director", "Cloud Solutions Architect", "Account Manager"],
    estimatedEffort: "4-6 weeks",
    status: "new",
  },
  {
    id: 2,
    customerId: 2,
    customerName: "China Merchants Bank",
    dynamicTitle: "Digital Banking Infrastructure Upgrade",
    productName: "Financial Security Suite",
    productCategory: "Security",
    matchScore: 91,
    matchReason: "CMB's digital banking upgrade requires enterprise-grade security solutions. Our Financial Security Suite meets their compliance requirements and integrates with existing systems.",
    matchFactors: [
      { factor: "Compliance Requirements", score: 98 },
      { factor: "Integration Capability", score: 88 },
      { factor: "Security Standards", score: 95 },
      { factor: "Scalability", score: 85 },
    ],
    recommendedAction: "Prepare compliance documentation and arrange demo with CMB's IT security team.",
    estimatedValue: 1800000,
    estimatedCurrency: "USD",
    priority: "high",
    suggestedTeam: ["Financial Services Lead", "Security Consultant", "Compliance Specialist"],
    estimatedEffort: "6-8 weeks",
    status: "reviewing",
  },
  {
    id: 3,
    customerId: 3,
    customerName: "Aramex",
    dynamicTitle: "Dubai Logistics Hub Construction",
    productName: "IoT Fleet Management",
    productCategory: "IoT",
    matchScore: 87,
    matchReason: "Aramex's new logistics hub will require comprehensive fleet tracking and warehouse IoT solutions. Our platform can integrate with their existing systems.",
    matchFactors: [
      { factor: "Industry Fit", score: 92 },
      { factor: "Technical Match", score: 85 },
      { factor: "Regional Presence", score: 88 },
      { factor: "Price Point", score: 82 },
    ],
    recommendedAction: "Connect with Aramex's operations team to understand specific IoT requirements for the new hub.",
    estimatedValue: 850000,
    estimatedCurrency: "USD",
    priority: "medium",
    suggestedTeam: ["IoT Solutions Manager", "Regional Account Executive"],
    estimatedEffort: "3-4 weeks",
    status: "new",
  },
  {
    id: 4,
    customerId: 1,
    customerName: "Trip.com Group",
    dynamicTitle: "Southeast Asia Expansion",
    productName: "Data Analytics Platform",
    productCategory: "Analytics",
    matchScore: 82,
    matchReason: "Trip.com will need advanced analytics for customer behavior analysis in new markets. Our platform offers real-time insights and predictive capabilities.",
    matchFactors: [
      { factor: "Use Case Alignment", score: 88 },
      { factor: "Data Volume Support", score: 85 },
      { factor: "Integration APIs", score: 78 },
      { factor: "Cost Efficiency", score: 80 },
    ],
    recommendedAction: "Propose analytics POC focusing on customer segmentation for SEA markets.",
    estimatedValue: 650000,
    estimatedCurrency: "USD",
    priority: "medium",
    suggestedTeam: ["Data Analytics Specialist", "Solutions Engineer"],
    estimatedEffort: "2-3 weeks",
    status: "new",
  },
];

export default function AIMatching() {
  const { language } = useLanguage();
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");

  const filteredMatches = mockMatches.filter(m => {
    if (selectedStatus !== "all" && m.status !== selectedStatus) return false;
    if (selectedPriority !== "all" && m.priority !== selectedPriority) return false;
    return true;
  });

  const totalValue = mockMatches.reduce((sum, m) => sum + m.estimatedValue, 0);
  const avgScore = Math.round(mockMatches.reduce((sum, m) => sum + m.matchScore, 0) / mockMatches.length);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {language === "en" ? "AI Product Matching" : "AI产品匹配推荐"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en" 
              ? "Intelligent product-customer matching based on customer dynamics and needs" 
              : "基于客户动态和需求的智能产品匹配推荐"}
          </p>
        </div>
        <Button>
          <Sparkles className="h-4 w-4 mr-2" />
          {language === "en" ? "Generate New Matches" : "生成新匹配"}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Target className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockMatches.length}</p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Active Matches" : "活跃匹配"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100">
                <BarChart3 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{avgScore}%</p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Avg Match Score" : "平均匹配度"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">${(totalValue / 1000000).toFixed(1)}M</p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "Total Potential" : "潜在价值"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-100">
                <Zap className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {mockMatches.filter(m => m.priority === "high").length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === "en" ? "High Priority" : "高优先级"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder={language === "en" ? "Status" : "状态"} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === "en" ? "All Status" : "所有状态"}</SelectItem>
            <SelectItem value="new">{language === "en" ? "New" : "新建"}</SelectItem>
            <SelectItem value="reviewing">{language === "en" ? "Reviewing" : "审核中"}</SelectItem>
            <SelectItem value="accepted">{language === "en" ? "Accepted" : "已接受"}</SelectItem>
            <SelectItem value="rejected">{language === "en" ? "Rejected" : "已拒绝"}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedPriority} onValueChange={setSelectedPriority}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder={language === "en" ? "Priority" : "优先级"} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === "en" ? "All Priority" : "所有优先级"}</SelectItem>
            <SelectItem value="high">{language === "en" ? "High" : "高"}</SelectItem>
            <SelectItem value="medium">{language === "en" ? "Medium" : "中"}</SelectItem>
            <SelectItem value="low">{language === "en" ? "Low" : "低"}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Matches List */}
      <div className="space-y-4">
        {filteredMatches.map((match) => (
          <Card key={match.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Match Score Circle */}
                <div className="flex flex-col items-center justify-center lg:w-32">
                  <div className="relative w-24 h-24">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-muted"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${match.matchScore * 2.51} 251`}
                        className={
                          match.matchScore >= 90 ? "text-green-500" :
                          match.matchScore >= 80 ? "text-blue-500" :
                          "text-yellow-500"
                        }
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold">{match.matchScore}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {language === "en" ? "Match Score" : "匹配度"}
                  </p>
                </div>

                {/* Main Content */}
                <div className="flex-1 space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <Badge variant="outline">{match.customerName}</Badge>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <Badge className="bg-primary/10 text-primary">{match.productName}</Badge>
                        {match.priority === "high" && (
                          <Badge variant="destructive">
                            {language === "en" ? "High Priority" : "高优先级"}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {language === "en" ? "Based on:" : "基于:"} {match.dynamicTitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        ${(match.estimatedValue / 1000000).toFixed(2)}M
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {language === "en" ? "Est. Value" : "预估价值"}
                      </p>
                    </div>
                  </div>

                  {/* Match Reason */}
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm">
                      <Sparkles className="h-4 w-4 inline mr-1 text-purple-500" />
                      {match.matchReason}
                    </p>
                  </div>

                  {/* Match Factors */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {match.matchFactors.map((factor, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-muted-foreground">{factor.factor}</span>
                          <span className="font-medium">{factor.score}%</span>
                        </div>
                        <Progress value={factor.score} className="h-1.5" />
                      </div>
                    ))}
                  </div>

                  {/* Recommended Action */}
                  <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                    <Target className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-blue-800">
                        {language === "en" ? "Recommended Action" : "建议行动"}
                      </p>
                      <p className="text-sm text-blue-700">{match.recommendedAction}</p>
                    </div>
                  </div>

                  {/* Team & Effort */}
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {language === "en" ? "Team:" : "团队:"}
                      </span>
                      <span>{match.suggestedTeam.join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {language === "en" ? "Effort:" : "周期:"}
                      </span>
                      <span>{match.estimatedEffort}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="gap-1">
                      <ThumbsUp className="h-4 w-4" />
                      {language === "en" ? "Accept" : "接受"}
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1">
                      <Eye className="h-4 w-4" />
                      {language === "en" ? "Review" : "审核"}
                    </Button>
                    <Button size="sm" variant="ghost" className="gap-1 text-muted-foreground">
                      <ThumbsDown className="h-4 w-4" />
                      {language === "en" ? "Reject" : "拒绝"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
