import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileSpreadsheet, FileText, CheckCircle, XCircle, Clock, AlertCircle, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import * as XLSX from "xlsx";

type DataType = "customer" | "subsidiary" | "opportunity" | "deal";

interface ParsedData {
  headers: string[];
  rows: Record<string, any>[];
  fileName: string;
}

export default function DataImport() {
  const { data: imports, isLoading, refetch } = trpc.dataImport.list.useQuery({ limit: 20 });
  const { isAuthenticated } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [parsedData, setParsedData] = useState<ParsedData | null>(null);
  const [dataType, setDataType] = useState<DataType>("customer");
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const createImportMutation = trpc.dataImport.create.useMutation();
  const processExcelMutation = trpc.import.processExcel.useMutation();
  const utils = trpc.useUtils();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    const validTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "text/csv",
    ];
    
    if (!validTypes.includes(file.type) && !file.name.endsWith(".xlsx") && !file.name.endsWith(".xls") && !file.name.endsWith(".csv")) {
      toast.error("Please upload an Excel file (.xlsx, .xls) or CSV file");
      return;
    }
    
    setIsUploading(true);
    
    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      
      if (!sheetName) {
        toast.error("No sheets found in the workbook");
        return;
      }
      
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet, { defval: null });
      
      if (jsonData.length === 0) {
        toast.error("No data found in the file");
        return;
      }
      
      const headers = Object.keys(jsonData[0]);
      
      setParsedData({
        headers,
        rows: jsonData,
        fileName: file.name,
      });
      
      toast.success(`Parsed ${jsonData.length} rows from ${file.name}`);
    } catch (error) {
      toast.error("Failed to parse file: " + (error instanceof Error ? error.message : "Unknown error"));
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleImport = async () => {
    if (!parsedData || !isAuthenticated) return;
    
    setIsProcessing(true);
    
    try {
      // Create import record
      const fileType = parsedData.fileName.endsWith(".csv") ? "csv" : "excel";
      const { id: importId } = await createImportMutation.mutateAsync({
        fileName: parsedData.fileName,
        fileType,
      });
      
      // Process the data
      const result = await processExcelMutation.mutateAsync({
        importId,
        dataType,
        data: parsedData.rows,
      });
      
      if (result.success) {
        toast.success(`Import completed: ${result.successCount} succeeded, ${result.failedCount} failed`);
        if (result.errors.length > 0) {
          console.warn("Import errors:", result.errors);
        }
      }
      
      // Clear parsed data and refresh
      setParsedData(null);
      refetch();
      utils.customer.list.invalidate();
      utils.subsidiary.listByCustomer.invalidate();
      utils.opportunity.list.invalidate();
      utils.deal.list.invalidate();
      utils.dashboard.stats.invalidate();
    } catch (error) {
      toast.error("Import failed: " + (error instanceof Error ? error.message : "Unknown error"));
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusIcon = (status: string | null) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'failed': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'processing': return <Loader2 className="h-4 w-4 text-yellow-600 animate-spin" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getFileIcon = (type: string | null) => {
    if (type === 'excel' || type === 'csv') return FileSpreadsheet;
    return FileText;
  };

  const dataTypeLabels: Record<DataType, string> = {
    customer: "Customers",
    subsidiary: "Subsidiaries",
    opportunity: "Opportunities",
    deal: "Deals",
  };

  const dataTypeDescriptions: Record<DataType, string> = {
    customer: "Import company profiles with basic information",
    subsidiary: "Import subsidiaries (requires existing parent companies)",
    opportunity: "Import sales opportunities (requires existing customers)",
    deal: "Import closed deals (requires existing customers)",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Data Import</h1>
          <p className="text-muted-foreground">Import customer data from Excel or CSV files</p>
        </div>
      </div>

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Files</CardTitle>
          <CardDescription>Select a file to preview and import data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileSelect}
            className="hidden"
            disabled={!isAuthenticated || isUploading}
          />
          
          <div 
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              isAuthenticated ? 'hover:border-primary/50 cursor-pointer' : 'opacity-50 cursor-not-allowed'
            }`}
            onClick={() => isAuthenticated && fileInputRef.current?.click()}
          >
            {isUploading ? (
              <>
                <Loader2 className="h-12 w-12 mx-auto mb-4 text-primary animate-spin" />
                <p className="font-medium">Parsing file...</p>
              </>
            ) : (
              <>
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="font-medium">Drop files here or click to upload</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Supports Excel (.xlsx, .xls) and CSV files
                </p>
                <Button className="mt-4" variant="outline" disabled={!isAuthenticated}>
                  Browse Files
                </Button>
              </>
            )}
          </div>
          
          {!isAuthenticated && (
            <p className="text-sm text-muted-foreground text-center">
              Please sign in to import data
            </p>
          )}
        </CardContent>
      </Card>

      {/* Preview & Import */}
      {parsedData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-green-600" />
              Preview: {parsedData.fileName}
            </CardTitle>
            <CardDescription>
              {parsedData.rows.length} rows detected • Select data type and import
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
              <div className="space-y-2 flex-1">
                <label className="text-sm font-medium">Data Type</label>
                <Select value={dataType} onValueChange={(v) => setDataType(v as DataType)}>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(dataTypeLabels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">{dataTypeDescriptions[dataType]}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setParsedData(null)}>
                  Cancel
                </Button>
                <Button onClick={handleImport} disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Importing...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Import {parsedData.rows.length} Rows
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            {/* Data Preview Table */}
            <div className="border rounded-lg overflow-hidden">
              <div className="overflow-x-auto max-h-[400px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">#</TableHead>
                      {parsedData.headers.slice(0, 6).map((header) => (
                        <TableHead key={header} className="min-w-[120px]">{header}</TableHead>
                      ))}
                      {parsedData.headers.length > 6 && (
                        <TableHead className="text-muted-foreground">+{parsedData.headers.length - 6} more</TableHead>
                      )}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {parsedData.rows.slice(0, 10).map((row, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                        {parsedData.headers.slice(0, 6).map((header) => (
                          <TableCell key={header} className="max-w-[200px] truncate">
                            {row[header] !== null ? String(row[header]) : <span className="text-muted-foreground">-</span>}
                          </TableCell>
                        ))}
                        {parsedData.headers.length > 6 && (
                          <TableCell className="text-muted-foreground">...</TableCell>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {parsedData.rows.length > 10 && (
                <div className="p-2 text-center text-sm text-muted-foreground bg-muted/50">
                  Showing first 10 of {parsedData.rows.length} rows
                </div>
              )}
            </div>
            
            {/* Column Mapping Hint */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Column Mapping</p>
                  <p className="text-muted-foreground mt-1">
                    The system will automatically map columns based on common names. For best results, use these column headers:
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                    {dataType === "customer" && (
                      <>
                        <span><code className="bg-background px-1 rounded">name</code> - Company name (required)</span>
                        <span><code className="bg-background px-1 rounded">industry</code> - Industry sector</span>
                        <span><code className="bg-background px-1 rounded">country</code> - Country</span>
                        <span><code className="bg-background px-1 rounded">employees</code> - Employee count</span>
                      </>
                    )}
                    {dataType === "subsidiary" && (
                      <>
                        <span><code className="bg-background px-1 rounded">customerName</code> - Parent company (required)</span>
                        <span><code className="bg-background px-1 rounded">name</code> - Subsidiary name (required)</span>
                        <span><code className="bg-background px-1 rounded">entityType</code> - subsidiary/branch/affiliate</span>
                        <span><code className="bg-background px-1 rounded">country</code> - Country</span>
                      </>
                    )}
                    {dataType === "opportunity" && (
                      <>
                        <span><code className="bg-background px-1 rounded">customerName</code> - Customer (required)</span>
                        <span><code className="bg-background px-1 rounded">name</code> - Opportunity name (required)</span>
                        <span><code className="bg-background px-1 rounded">stage</code> - lead/qualified/proposal/negotiation</span>
                        <span><code className="bg-background px-1 rounded">amount</code> - Value in dollars</span>
                      </>
                    )}
                    {dataType === "deal" && (
                      <>
                        <span><code className="bg-background px-1 rounded">customerName</code> - Customer (required)</span>
                        <span><code className="bg-background px-1 rounded">name</code> - Deal name (required)</span>
                        <span><code className="bg-background px-1 rounded">amount</code> - Value in dollars</span>
                        <span><code className="bg-background px-1 rounded">closedDate</code> - Close date</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Supported Formats */}
      {!parsedData && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-green-600" />
                Excel Files
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="space-y-1">
                <li>• Customer basic information</li>
                <li>• Subsidiary and branch data</li>
                <li>• Opportunity pipeline</li>
                <li>• Deal history records</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                CSV Files
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="space-y-1">
                <li>• Simple tabular data</li>
                <li>• Exported from other systems</li>
                <li>• UTF-8 encoding supported</li>
                <li>• Comma-separated values</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Import History */}
      <Card>
        <CardHeader>
          <CardTitle>Import History</CardTitle>
          <CardDescription>Recent file imports</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full" />)}
            </div>
          ) : imports && imports.length > 0 ? (
            <div className="space-y-3">
              {imports.map(imp => {
                const FileIcon = getFileIcon(imp.fileType);
                return (
                  <div key={imp.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                        <FileIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{imp.fileName}</p>
                        <p className="text-sm text-muted-foreground">
                          {imp.createdAt ? new Date(imp.createdAt).toLocaleString() : "N/A"}
                          {imp.totalRows ? ` • ${imp.successRows || 0}/${imp.totalRows} rows` : ""}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(imp.status)}
                      <Badge variant={imp.status === 'completed' ? 'default' : imp.status === 'failed' ? 'destructive' : 'secondary'}>
                        {imp.status || "Pending"}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              <Upload className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No imports yet</p>
              <p className="text-sm mt-1">Upload files to import data</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
