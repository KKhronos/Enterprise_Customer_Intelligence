import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  LineChart, Line, Area, AreaChart
} from "recharts";
import { 
  Sparkles, 
  Target, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle2,
  Users,
  Building2,
  DollarSign,
  Globe,
  FileText,
  Download,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from "lucide-react";

// Mock data for charts
const customerPriorityData = [
  { name: "Trip.com", score: 92, potential: 4500000, risk: 15 },
  { name: "CMB", score: 88, potential: 3200000, risk: 20 },
  { name: "Aramex", score: 78, potential: 1800000, risk: 25 },
  { name: "BYD", score: 72, potential: 2100000, risk: 30 },
  { name: "Huawei", score: 85, potential: 5000000, risk: 35 },
];

const resourceAllocationData = [
  { region: "Southeast Asia", current: 25, recommended: 40, gap: 15 },
  { region: "Middle East", current: 20, recommended: 30, gap: 10 },
  { region: "Europe", current: 30, recommended: 25, gap: -5 },
  { region: "North America", current: 25, recommended: 20, gap: -5 },
];

const opportunityTrendData = [
  { month: "Jul", identified: 12, converted: 8, value: 2.1 },
  { month: "Aug", identified: 15, converted: 10, value: 2.8 },
  { month: "Sep", identified: 18, converted: 12, value: 3.2 },
  { month: "Oct", identified: 22, converted: 15, value: 4.1 },
  { month: "Nov", identified: 28, converted: 18, value: 5.2 },
  { month: "Dec", identified: 35, converted: 22, value: 6.8 },
];

const riskDistributionData = [
  { name: "Low Risk", value: 45, color: "#22c55e" },
  { name: "Medium Risk", value: 35, color: "#f59e0b" },
  { name: "High Risk", value: 20, color: "#ef4444" },
];

const customerRadarData = [
  { subject: "Revenue Potential", A: 85, B: 70, fullMark: 100 },
  { subject: "Strategic Fit", A: 90, B: 75, fullMark: 100 },
  { subject: "Relationship", A: 78, B: 82, fullMark: 100 },
  { subject: "Growth Rate", A: 88, B: 65, fullMark: 100 },
  { subject: "Market Position", A: 82, B: 78, fullMark: 100 },
  { subject: "Innovation", A: 75, B: 85, fullMark: 100 },
];

// Mock insights
const keyInsights = [
  {
    id: 1,
    type: "opportunity",
    title: "Southeast Asia Expansion Wave",
    description: "3 key customers are planning major SEA expansions in Q1 2025. Combined potential value: $8.5M",
    impact: "high",
    trend: "up",
    value: "+35%",
  },
  {
    id: 2,
    type: "risk",
    title: "Regulatory Changes in EU",
    description: "New data privacy regulations may affect 2 European customers. Recommend proactive compliance review.",
    impact: "medium",
    trend: "down",
    value: "-12%",
  },
  {
    id: 3,
    type: "resource",
    title: "Team Capacity Gap in APAC",
    description: "Current team capacity insufficient for projected Q1 opportunities. Recommend 3 additional hires.",
    impact: "high",
    trend: "neutral",
    value: "15 FTE",
  },
];

export default function DecisionSupport() {
  const { language } = useLanguage();
  const [selectedTab, setSelectedTab] = useState("overview");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {language === "en" ? "Decision Support Dashboard" : "决策支撑仪表盘"}
          </h1>
          <p className="text-muted-foreground">
            {language === "en" 
              ? "AI-powered insights for strategic decision making" 
              : "AI驱动的战略决策洞察"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            {language === "en" ? "Refresh" : "刷新"}
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            {language === "en" ? "Export Report" : "导出报告"}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === "en" ? "Total Opportunities" : "商机总数"}
                </p>
                <p className="text-2xl font-bold">156</p>
                <div className="flex items-center text-green-600 text-xs mt-1">
                  <ArrowUpRight className="h-3 w-3" />
                  <span>+23% vs last month</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === "en" ? "Pipeline Value" : "管道价值"}
                </p>
                <p className="text-2xl font-bold">$24.5M</p>
                <div className="flex items-center text-green-600 text-xs mt-1">
                  <ArrowUpRight className="h-3 w-3" />
                  <span>+18% vs last month</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === "en" ? "Conversion Rate" : "转化率"}
                </p>
                <p className="text-2xl font-bold">68%</p>
                <div className="flex items-center text-green-600 text-xs mt-1">
                  <ArrowUpRight className="h-3 w-3" />
                  <span>+5% vs target</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-purple-100">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === "en" ? "Active Customers" : "活跃客户"}
                </p>
                <p className="text-2xl font-bold">48</p>
                <div className="flex items-center text-muted-foreground text-xs mt-1">
                  <Minus className="h-3 w-3" />
                  <span>Same as last month</span>
                </div>
              </div>
              <div className="p-3 rounded-full bg-orange-100">
                <Building2 className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-500" />
            {language === "en" ? "AI Key Insights" : "AI关键洞察"}
          </CardTitle>
          <CardDescription>
            {language === "en" 
              ? "Automatically generated insights from customer dynamics and market data" 
              : "基于客户动态和市场数据自动生成的洞察"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {keyInsights.map((insight) => (
              <div 
                key={insight.id}
                className={`p-4 rounded-lg border ${
                  insight.type === "opportunity" ? "border-green-200 bg-green-50" :
                  insight.type === "risk" ? "border-red-200 bg-red-50" :
                  "border-blue-200 bg-blue-50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <Badge className={
                    insight.type === "opportunity" ? "bg-green-100 text-green-700" :
                    insight.type === "risk" ? "bg-red-100 text-red-700" :
                    "bg-blue-100 text-blue-700"
                  }>
                    {insight.type === "opportunity" ? (language === "en" ? "Opportunity" : "机会") :
                     insight.type === "risk" ? (language === "en" ? "Risk" : "风险") :
                     (language === "en" ? "Resource" : "资源")}
                  </Badge>
                  <div className={`flex items-center text-sm font-medium ${
                    insight.trend === "up" ? "text-green-600" :
                    insight.trend === "down" ? "text-red-600" :
                    "text-gray-600"
                  }`}>
                    {insight.trend === "up" && <ArrowUpRight className="h-4 w-4" />}
                    {insight.trend === "down" && <ArrowDownRight className="h-4 w-4" />}
                    {insight.trend === "neutral" && <Minus className="h-4 w-4" />}
                    {insight.value}
                  </div>
                </div>
                <h4 className="font-medium mb-1">{insight.title}</h4>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="overview">
            {language === "en" ? "Overview" : "概览"}
          </TabsTrigger>
          <TabsTrigger value="customers">
            {language === "en" ? "Customer Priority" : "客户优先级"}
          </TabsTrigger>
          <TabsTrigger value="resources">
            {language === "en" ? "Resource Allocation" : "资源配置"}
          </TabsTrigger>
          <TabsTrigger value="risks">
            {language === "en" ? "Risk Analysis" : "风险分析"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Opportunity Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {language === "en" ? "Opportunity Trend" : "商机趋势"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={opportunityTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="identified" stackId="1" stroke="#3b82f6" fill="#93c5fd" name="Identified" />
                    <Area type="monotone" dataKey="converted" stackId="2" stroke="#22c55e" fill="#86efac" name="Converted" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Risk Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {language === "en" ? "Risk Distribution" : "风险分布"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={riskDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {riskDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4 mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Customer Priority Scores */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {language === "en" ? "Customer Priority Scores" : "客户优先级评分"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={customerPriorityData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="name" type="category" width={80} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#3b82f6" name="Priority Score" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Comparison Radar */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {language === "en" ? "Customer Comparison" : "客户对比"}
                </CardTitle>
                <CardDescription>Trip.com vs CMB</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={customerRadarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar name="Trip.com" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    <Radar name="CMB" dataKey="B" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
                    <Legend />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Customer Priority Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {language === "en" ? "Customer Priority Ranking" : "客户优先级排名"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium">
                        {language === "en" ? "Rank" : "排名"}
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        {language === "en" ? "Customer" : "客户"}
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        {language === "en" ? "Priority Score" : "优先级评分"}
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        {language === "en" ? "Potential Value" : "潜在价值"}
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        {language === "en" ? "Risk Level" : "风险等级"}
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        {language === "en" ? "Action" : "操作"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerPriorityData
                      .sort((a, b) => b.score - a.score)
                      .map((customer, idx) => (
                        <tr key={customer.name} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4">
                            <Badge variant={idx === 0 ? "default" : "outline"}>
                              #{idx + 1}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 font-medium">{customer.name}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Progress value={customer.score} className="w-20 h-2" />
                              <span className="text-sm">{customer.score}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-green-600 font-medium">
                            ${(customer.potential / 1000000).toFixed(1)}M
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={
                              customer.risk < 20 ? "bg-green-100 text-green-700" :
                              customer.risk < 30 ? "bg-yellow-100 text-yellow-700" :
                              "bg-red-100 text-red-700"
                            }>
                              {customer.risk}%
                            </Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Button size="sm" variant="outline">
                              {language === "en" ? "View" : "查看"}
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {language === "en" ? "Regional Resource Allocation" : "区域资源配置"}
              </CardTitle>
              <CardDescription>
                {language === "en" 
                  ? "Current vs AI-recommended resource distribution" 
                  : "当前资源分配 vs AI推荐分配"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={resourceAllocationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="region" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="current" fill="#94a3b8" name={language === "en" ? "Current %" : "当前 %"} />
                  <Bar dataKey="recommended" fill="#3b82f6" name={language === "en" ? "Recommended %" : "推荐 %"} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Resource Gap Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {language === "en" ? "Resource Gap Analysis" : "资源缺口分析"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {resourceAllocationData.map((item) => (
                  <div key={item.region} className="flex items-center gap-4">
                    <div className="w-32 font-medium">{item.region}</div>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span>{language === "en" ? "Current" : "当前"}: {item.current}%</span>
                        <span>{language === "en" ? "Recommended" : "推荐"}: {item.recommended}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden relative">
                        <div 
                          className="absolute h-full bg-gray-400 rounded-full"
                          style={{ width: `${item.current}%` }}
                        />
                        <div 
                          className={`absolute h-full rounded-full ${item.gap > 0 ? "bg-blue-500" : "bg-green-500"}`}
                          style={{ 
                            left: `${Math.min(item.current, item.recommended)}%`,
                            width: `${Math.abs(item.gap)}%` 
                          }}
                        />
                      </div>
                    </div>
                    <Badge className={
                      item.gap > 0 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                    }>
                      {item.gap > 0 ? `+${item.gap}%` : `${item.gap}%`}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="space-y-4 mt-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {language === "en" ? "Risk by Customer" : "客户风险分布"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={customerPriorityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="risk" fill="#ef4444" name={language === "en" ? "Risk %" : "风险 %"} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {language === "en" ? "Risk Factors" : "风险因素"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { factor: language === "en" ? "Regulatory Changes" : "监管变化", level: 35, trend: "up" },
                    { factor: language === "en" ? "Market Competition" : "市场竞争", level: 28, trend: "stable" },
                    { factor: language === "en" ? "Economic Uncertainty" : "经济不确定性", level: 42, trend: "up" },
                    { factor: language === "en" ? "Technology Disruption" : "技术颠覆", level: 22, trend: "down" },
                    { factor: language === "en" ? "Geopolitical Risk" : "地缘政治风险", level: 38, trend: "up" },
                  ].map((risk) => (
                    <div key={risk.factor} className="flex items-center gap-3">
                      <div className="w-40 text-sm">{risk.factor}</div>
                      <div className="flex-1">
                        <Progress 
                          value={risk.level} 
                          className={`h-2 ${
                            risk.level > 35 ? "[&>div]:bg-red-500" :
                            risk.level > 25 ? "[&>div]:bg-yellow-500" :
                            "[&>div]:bg-green-500"
                          }`}
                        />
                      </div>
                      <div className="w-12 text-sm text-right">{risk.level}%</div>
                      <div className={`w-6 ${
                        risk.trend === "up" ? "text-red-500" :
                        risk.trend === "down" ? "text-green-500" :
                        "text-gray-500"
                      }`}>
                        {risk.trend === "up" && <ArrowUpRight className="h-4 w-4" />}
                        {risk.trend === "down" && <ArrowDownRight className="h-4 w-4" />}
                        {risk.trend === "stable" && <Minus className="h-4 w-4" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Generate Report Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {language === "en" ? "Generate AI Report" : "生成AI报告"}
          </CardTitle>
          <CardDescription>
            {language === "en" 
              ? "Create comprehensive customer insight reports with AI analysis" 
              : "使用AI分析创建全面的客户洞察报告"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              {language === "en" ? "Customer Deep Dive Report" : "客户深度洞察报告"}
            </Button>
            <Button variant="outline">
              <Target className="h-4 w-4 mr-2" />
              {language === "en" ? "Opportunity Analysis" : "商机分析报告"}
            </Button>
            <Button variant="outline">
              <Users className="h-4 w-4 mr-2" />
              {language === "en" ? "Resource Allocation Plan" : "资源配置建议"}
            </Button>
            <Button variant="outline">
              <AlertTriangle className="h-4 w-4 mr-2" />
              {language === "en" ? "Risk Assessment" : "风险评估报告"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
