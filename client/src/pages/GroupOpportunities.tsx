import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Building2, 
  Search, 
  Filter, 
  Download, 
  ArrowUpDown,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface SubsidiaryOpportunity {
  id: number;
  globalOneId: string;
  subsidiaryName: string;
  opportunityName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'closed-won' | 'closed-lost' | 'negotiation';
  ownerUnit: string;
  product: string;
}

export default function GroupOpportunities() {
  const { t } = useLanguage();
  const [selectedCustomer, setSelectedCustomer] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<string>("amount");
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  
  // Fetch customers
  const { data: customers } = trpc.customer.list.useQuery({});
  
  // Sample data matching reference image (集团子公司商机列表)
  const sampleData: SubsidiaryOpportunity[] = [
    { id: 1, globalOneId: "GOI-001234", subsidiaryName: "阿里印尼", opportunityName: "#阿里印尼机房扩容项目", amount: 5280000, currency: "HKD", status: "closed-won", ownerUnit: "中国内地单元", product: "IDC" },
    { id: 2, globalOneId: "GOI-001235", subsidiaryName: "Alibaba Cloud Japan", opportunityName: "#阿里云日本桥机房-...", amount: 3150000, currency: "HKD", status: "closed-won", ownerUnit: "中国内地单元", product: "IEPL" },
    { id: 3, globalOneId: "GOI-001236", subsidiaryName: "ALIBABA CLOUD (...", opportunityName: "#阿里马来机房扩容4...", amount: 2890000, currency: "HKD", status: "negotiation", ownerUnit: "中国内地单元", product: "IDC2.0" },
    { id: 4, globalOneId: "GOI-001237", subsidiaryName: "Alibaba Cloud Mexic...", opportunityName: "#阿里墨西哥机房合作", amount: 1750000, currency: "HKD", status: "pending", ownerUnit: "中国内地单元", product: "IDC2.0" },
    { id: 5, globalOneId: "GOI-001238", subsidiaryName: "Alibaba.com Singapor...", opportunityName: "新加坡数据中心扩展", amount: 217177280.83, currency: "HKD", status: "closed-won", ownerUnit: "中国内地单元", product: "IDC2.0" },
    { id: 6, globalOneId: "GOI-002001", subsidiaryName: "Trip.com Singapore", opportunityName: "#携程新加坡IDC项目", amount: 8500000, currency: "HKD", status: "closed-won", ownerUnit: "东南亚单元", product: "IDC" },
    { id: 7, globalOneId: "GOI-002002", subsidiaryName: "Trip.com Japan", opportunityName: "#携程日本网络优化", amount: 4200000, currency: "HKD", status: "negotiation", ownerUnit: "日本单元", product: "IEPL" },
    { id: 8, globalOneId: "GOI-002003", subsidiaryName: "Trip.com Korea", opportunityName: "#携程韩国云服务", amount: 3100000, currency: "HKD", status: "pending", ownerUnit: "韩国单元", product: "Cloud" },
    { id: 9, globalOneId: "GOI-003001", subsidiaryName: "CMB Hong Kong", opportunityName: "#招行香港数据中心", amount: 12500000, currency: "HKD", status: "closed-won", ownerUnit: "香港单元", product: "IDC2.0" },
    { id: 10, globalOneId: "GOI-003002", subsidiaryName: "CMB New York", opportunityName: "#招行纽约分行网络", amount: 6800000, currency: "HKD", status: "negotiation", ownerUnit: "美洲单元", product: "IEPL" },
    { id: 11, globalOneId: "GOI-004001", subsidiaryName: "Aramex UAE", opportunityName: "#Aramex迪拜仓储系统", amount: 9200000, currency: "HKD", status: "closed-won", ownerUnit: "中东单元", product: "IDC" },
    { id: 12, globalOneId: "GOI-004002", subsidiaryName: "Aramex Saudi", opportunityName: "#Aramex沙特物流网络", amount: 7500000, currency: "HKD", status: "pending", ownerUnit: "中东单元", product: "IEPL" },
    { id: 13, globalOneId: "GOI-005001", subsidiaryName: "Huawei Germany", opportunityName: "#华为德国研发中心", amount: 15000000, currency: "HKD", status: "closed-won", ownerUnit: "欧洲单元", product: "IDC2.0" },
    { id: 14, globalOneId: "GOI-005002", subsidiaryName: "Huawei Brazil", opportunityName: "#华为巴西5G网络", amount: 11000000, currency: "HKD", status: "negotiation", ownerUnit: "南美单元", product: "IEPL" },
  ];
  
  // Filter and sort data
  let filteredData = sampleData;
  
  if (searchTerm) {
    filteredData = filteredData.filter(item => 
      item.subsidiaryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.opportunityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.globalOneId.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  
  if (statusFilter !== "all") {
    filteredData = filteredData.filter(item => item.status === statusFilter);
  }
  
  // Sort
  filteredData = [...filteredData].sort((a, b) => {
    const aVal = a[sortField as keyof SubsidiaryOpportunity];
    const bVal = b[sortField as keyof SubsidiaryOpportunity];
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return sortOrder === 'asc' 
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });
  
  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  
  // Statistics
  const totalAmount = filteredData.reduce((sum, item) => sum + item.amount, 0);
  const wonAmount = filteredData.filter(i => i.status === 'closed-won').reduce((sum, item) => sum + item.amount, 0);
  const pendingAmount = filteredData.filter(i => i.status === 'pending' || i.status === 'negotiation').reduce((sum, item) => sum + item.amount, 0);
  
  const formatAmount = (amount: number) => {
    if (amount >= 100000000) {
      return `${(amount / 100000000).toFixed(2)}亿`;
    } else if (amount >= 10000) {
      return `${(amount / 10000).toFixed(2)}万`;
    }
    return amount.toLocaleString();
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'closed-won':
        return <Badge className="bg-green-500">Closed-won</Badge>;
      case 'closed-lost':
        return <Badge variant="destructive">Closed-lost</Badge>;
      case 'negotiation':
        return <Badge className="bg-blue-500">Quote & Business Ne...</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="h-6 w-6" />
          集团子公司商机列表 / Group Subsidiary Opportunities
        </h1>
        <p className="text-muted-foreground mt-1">
          <span className="text-sm">(已过滤Closed-lost的商机)</span>
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">Total Opportunities</p>
            <p className="text-2xl font-bold">{filteredData.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">Total Amount</p>
            <p className="text-2xl font-bold text-blue-600">{formatAmount(totalAmount)} HKD</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">Won Amount</p>
            <p className="text-2xl font-bold text-green-600">{formatAmount(wonAmount)} HKD</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-sm text-muted-foreground">Pending Amount</p>
            <p className="text-2xl font-bold text-amber-600">{formatAmount(pendingAmount)} HKD</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by subsidiary, opportunity, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="closed-won">Closed-won</SelectItem>
                <SelectItem value="negotiation">Negotiation</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Groups" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Groups</SelectItem>
                {customers?.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Data Table - Matching reference image style */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-600 hover:bg-blue-600">
                <TableHead className="text-white font-semibold">GlobalOneID</TableHead>
                <TableHead className="text-white font-semibold">子公司名称</TableHead>
                <TableHead className="text-white font-semibold">商机名称</TableHead>
                <TableHead 
                  className="text-white font-semibold cursor-pointer"
                  onClick={() => handleSort('amount')}
                >
                  <div className="flex items-center gap-1">
                    商机金额(港币)
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </TableHead>
                <TableHead className="text-white font-semibold">商机状态</TableHead>
                <TableHead className="text-white font-semibold">商机归属单元</TableHead>
                <TableHead className="text-white font-semibold">商机产品</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((item, index) => (
                <TableRow key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-6 bg-blue-500 rounded" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{item.subsidiaryName}</TableCell>
                  <TableCell>{item.opportunityName}</TableCell>
                  <TableCell className="font-mono">
                    {item.amount >= 10000 
                      ? item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                      : item.amount.toLocaleString()
                    }
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>{item.ownerUnit}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-200">
                      {item.product}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t">
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} results
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
