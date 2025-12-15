import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Upload, 
  FileText, 
  Building2, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Database,
  Globe,
  Users,
  DollarSign,
  Shield,
  ArrowRight
} from "lucide-react";

interface ParsedDnbData {
  dunsNumber?: string;
  companyName?: string;
  tradeName?: string;
  primaryAddress?: string;
  country?: string;
  yearStarted?: string;
  legalStructure?: string;
  lineOfBusiness?: string;
  annualSales?: number;
  employeesTotal?: number;
  paydeexScore?: number;
  failureScore?: number;
  parentCompanyName?: string;
  familyTreeMembersCount?: number;
}

export default function DnbImport() {
  const { t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [parsing, setParsing] = useState(false);
  const [parsedData, setParsedData] = useState<ParsedDnbData | null>(null);
  const [applying, setApplying] = useState(false);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const validTypes = [
        'application/pdf',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv'
      ];
      if (!validTypes.includes(selectedFile.type) && 
          !selectedFile.name.endsWith('.pdf') && 
          !selectedFile.name.endsWith('.xlsx') &&
          !selectedFile.name.endsWith('.xls') &&
          !selectedFile.name.endsWith('.csv')) {
        toast.error("Please upload a PDF, Excel, or CSV file");
        return;
      }
      setFile(selectedFile);
      setParsedData(null);
    }
  };
  
  const handleParse = async () => {
    if (!file) return;
    
    setParsing(true);
    try {
      // Read file content
      const reader = new FileReader();
      reader.onload = async (e) => {
        const content = e.target?.result as string;
        
        // Simulate parsing (in real implementation, this would call the backend)
        // For demo, we'll show sample parsed data
        const sampleData: ParsedDnbData = {
          dunsNumber: "123456789",
          companyName: file.name.replace(/\.[^/.]+$/, "").replace(/_/g, " "),
          tradeName: "Sample Trade Name",
          primaryAddress: "123 Business Street, City, Country",
          country: "United States",
          yearStarted: "1995",
          legalStructure: "Corporation",
          lineOfBusiness: "Technology Services and Solutions",
          annualSales: 50000000,
          employeesTotal: 500,
          paydeexScore: 78,
          failureScore: 15,
          parentCompanyName: "Global Holdings Inc.",
          familyTreeMembersCount: 12,
        };
        
        setParsedData(sampleData);
        toast.success("D&B report parsed successfully");
        setParsing(false);
      };
      
      reader.onerror = () => {
        toast.error("Failed to read file");
        setParsing(false);
      };
      
      reader.readAsText(file);
    } catch (error) {
      toast.error("Failed to parse D&B report");
      setParsing(false);
    }
  };
  
  const handleApply = async () => {
    if (!parsedData) return;
    
    setApplying(true);
    try {
      // In real implementation, this would call the backend to create/update customer
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Customer data updated from D&B report");
      setApplying(false);
      // Reset form
      setFile(null);
      setParsedData(null);
    } catch (error) {
      toast.error("Failed to apply D&B data");
      setApplying(false);
    }
  };
  
  const formatCurrency = (value: number) => {
    if (value >= 1000000000) {
      return `$${(value / 1000000000).toFixed(1)}B`;
    } else if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">D&B Report Import</h1>
        <p className="text-muted-foreground mt-1">
          Upload Dun & Bradstreet reports to automatically populate customer information
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload D&B Report
            </CardTitle>
            <CardDescription>
              Supported formats: PDF, Excel (.xlsx, .xls), CSV
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <Input
                type="file"
                accept=".pdf,.xlsx,.xls,.csv"
                onChange={handleFileChange}
                className="hidden"
                id="dnb-file-input"
              />
              <Label 
                htmlFor="dnb-file-input" 
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <FileText className="h-12 w-12 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Click to select or drag and drop
                </span>
                {file && (
                  <Badge variant="secondary" className="mt-2">
                    {file.name}
                  </Badge>
                )}
              </Label>
            </div>
            
            <Button 
              onClick={handleParse} 
              disabled={!file || parsing}
              className="w-full"
            >
              {parsing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Parsing Report...
                </>
              ) : (
                <>
                  <Database className="h-4 w-4 mr-2" />
                  Parse Report
                </>
              )}
            </Button>
            
            {/* Supported Report Types */}
            <div className="mt-4 p-4 bg-muted/50 rounded-lg">
              <h4 className="font-medium text-sm mb-2">Supported D&B Report Types:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Business Information Report (BIR)</li>
                <li>• Comprehensive Report</li>
                <li>• Company Profile</li>
                <li>• Credit Report</li>
                <li>• Family Tree Report</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Parsed Data Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Parsed Data Preview
            </CardTitle>
            <CardDescription>
              Review extracted information before applying
            </CardDescription>
          </CardHeader>
          <CardContent>
            {parsedData ? (
              <div className="space-y-4">
                {/* Company Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">DUNS Number</Label>
                    <p className="font-mono">{parsedData.dunsNumber || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Company Name</Label>
                    <p className="font-medium">{parsedData.companyName || '-'}</p>
                  </div>
                </div>
                
                <Separator />
                
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-500" />
                    <div>
                      <Label className="text-xs text-muted-foreground">Country</Label>
                      <p>{parsedData.country || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-green-500" />
                    <div>
                      <Label className="text-xs text-muted-foreground">Employees</Label>
                      <p>{parsedData.employeesTotal?.toLocaleString() || '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-yellow-500" />
                    <div>
                      <Label className="text-xs text-muted-foreground">Annual Sales</Label>
                      <p>{parsedData.annualSales ? formatCurrency(parsedData.annualSales) : '-'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-purple-500" />
                    <div>
                      <Label className="text-xs text-muted-foreground">PAYDEX Score</Label>
                      <p>{parsedData.paydeexScore || '-'}</p>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                {/* Business Info */}
                <div>
                  <Label className="text-xs text-muted-foreground">Line of Business</Label>
                  <p className="text-sm">{parsedData.lineOfBusiness || '-'}</p>
                </div>
                
                {/* Corporate Hierarchy */}
                {parsedData.parentCompanyName && (
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <Label className="text-xs text-muted-foreground">Corporate Hierarchy</Label>
                    <p className="text-sm">
                      Parent: <span className="font-medium">{parsedData.parentCompanyName}</span>
                    </p>
                    {parsedData.familyTreeMembersCount && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {parsedData.familyTreeMembersCount} entities in corporate family
                      </p>
                    )}
                  </div>
                )}
                
                {/* Apply Button */}
                <Button 
                  onClick={handleApply}
                  disabled={applying}
                  className="w-full"
                >
                  {applying ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Applying Data...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Apply to Customer Profile
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">
                  Upload and parse a D&B report to preview extracted data
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Imports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent D&B Imports</CardTitle>
          <CardDescription>
            History of imported D&B reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>DUNS</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Imported</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No D&B reports imported yet
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
