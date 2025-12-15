import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, 
  LineChart, Line
} from "recharts";
import { TrendingUp, DollarSign, Target, PieChartIcon, BarChart3 } from "lucide-react";

export default function OpportunityPipeline() {
  const { t } = useLanguage();
  const [period, setPeriod] = useState("202501-202512");
  const [selectedCustomer, setSelectedCustomer] = useState<string>("all");
  
  // Fetch customers
  const { data: customers } = trpc.customer.list.useQuery({});
  
  // Sample data matching the reference images
  // 商机储备金额 - Opportunity Reserve Amount
  const reserveData = [
    { name: "上年 / Last Year", value: 11.48, color: "#3B82F6" },
    { name: "今年 / This Year", value: 9.34, color: "#10B981" },
  ];
  
  // 商机结构分布 - Opportunity Structure Distribution (by win rate)
  const structureData = [
    { name: "商机赢率<30%", value: 35425.62, percentage: 9.3, color: "#3B82F6" },
    { name: "30≤商机赢率<80%", value: 16000, percentage: 40.7, color: "#10B981" },
    { name: "商机赢率≥80%", value: 4000, percentage: 50, color: "#F59E0B" },
  ];
  
  // 商机金额分布(按产品) - Opportunity Amount by Product
  const productData = [
    { code: "IDC", name: "IDC", amount: 5.97, color: "#3B82F6" },
    { code: "IDC2", name: "IDC2.0", amount: 2052037.28, color: "#10B981" },
    { code: "XCLL", name: "XCLL", amount: 174.44, color: "#F59E0B" },
    { code: "IPT", name: "IPT", amount: 1423.45, color: "#EF4444" },
    { code: "SMS", name: "SMS...", amount: 3883.72, color: "#8B5CF6" },
    { code: "IEPL", name: "IEPL", amount: 716.60, color: "#EC4899" },
    { code: "Clo", name: "Clo...", amount: 103.31, color: "#14B8A6" },
    { code: "ICTS", name: "ICTS", amount: 33746.43, color: "#F97316" },
  ];
  
  // Monthly trend data
  const trendData = [
    { month: "Jan", amount: 2.5, count: 12 },
    { month: "Feb", amount: 3.2, count: 15 },
    { month: "Mar", amount: 4.1, count: 18 },
    { month: "Apr", amount: 3.8, count: 16 },
    { month: "May", amount: 5.2, count: 22 },
    { month: "Jun", amount: 4.5, count: 19 },
    { month: "Jul", amount: 6.1, count: 25 },
    { month: "Aug", amount: 5.8, count: 23 },
    { month: "Sep", amount: 7.2, count: 28 },
    { month: "Oct", amount: 6.5, count: 26 },
    { month: "Nov", amount: 8.1, count: 32 },
    { month: "Dec", amount: 9.34, count: 35 },
  ];
  
  // Calculate totals
  const totalReserve = 0.70; // 亿港币
  const totalOpportunities = 156;
  const avgWinRate = 45.2;
  
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">商机储备情况 / Opportunity Pipeline</h1>
          <p className="text-muted-foreground mt-1">
            Track and analyze business opportunities across products and regions
          </p>
        </div>
        
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="202501-202512">2025.01-2025.12</SelectItem>
              <SelectItem value="202401-202412">2024.01-2024.12</SelectItem>
              <SelectItem value="202301-202312">2023.01-2023.12</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Customers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Customers</SelectItem>
              {customers?.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Cards - Matching reference image style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 商机储备金额 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center justify-between">
              商机储备金额
              <Badge variant="outline">{period}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-blue-600">{totalReserve}</span>
              <span className="text-sm text-muted-foreground">亿港币</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              口径:创建时间在近6个月成单率&gt;30%且不含已归档取消的商机的港币金额总值
            </p>
            <div className="flex items-end gap-8 h-24">
              <div className="flex flex-col items-center">
                <div 
                  className="w-12 bg-blue-500 rounded-t"
                  style={{ height: `${(11.48 / 12) * 80}px` }}
                />
                <span className="text-xs mt-1 font-medium text-blue-600">11.48亿港币</span>
                <span className="text-xs text-muted-foreground">上年</span>
              </div>
              <div className="flex flex-col items-center">
                <div 
                  className="w-12 bg-green-500 rounded-t"
                  style={{ height: `${(9.34 / 12) * 80}px` }}
                />
                <span className="text-xs mt-1 font-medium text-green-600">9.34亿港币</span>
                <span className="text-xs text-muted-foreground">今年</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 商机结构分布 */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center justify-between">
              商机结构分布
              <Badge variant="outline">{period}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width={200} height={160}>
                <PieChart>
                  <Pie
                    data={structureData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="percentage"
                    label={({ name, percentage }) => `${percentage}%`}
                    labelLine={false}
                  >
                    {structureData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name, props) => [
                      `${props.payload.value.toLocaleString()}万 (${value}%)`,
                      props.payload.name
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {structureData.map((item, index) => (
                <div key={index} className="flex items-center gap-1 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 商机金额分布(按产品) */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center justify-between">
              商机金额分布<span className="text-xs text-muted-foreground">(按产品)</span>
              <Badge variant="outline">{period}</Badge>
            </CardTitle>
            <CardDescription className="text-xs">单位：万港币</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width={180} height={140}>
                <PieChart>
                  <Pie
                    data={productData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    dataKey="amount"
                    label={false}
                  >
                    {productData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`${value.toLocaleString()}万`, '']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1 ml-2">
                {productData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="w-10">{item.code}</span>
                    <span className="text-muted-foreground">{item.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Monthly Opportunity Trend
          </CardTitle>
          <CardDescription>
            Track opportunity value and count over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" orientation="left" stroke="#3B82F6" />
              <YAxis yAxisId="right" orientation="right" stroke="#10B981" />
              <Tooltip />
              <Legend />
              <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="amount" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Amount (亿港币)"
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="count" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Count"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Product Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Opportunity by Product
          </CardTitle>
          <CardDescription>
            Detailed breakdown of opportunities by product line
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={productData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="code" type="category" width={60} />
              <Tooltip 
                formatter={(value: number) => [`${value.toLocaleString()}万港币`, 'Amount']}
              />
              <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                {productData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
