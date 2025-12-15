import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import WorldMap, { MapMarker } from "@/components/WorldMap";
import { Globe, Building2, Users, Briefcase, MapPin } from "lucide-react";

export default function GeographicMap() {
  const { t } = useLanguage();
  const [selectedCustomer, setSelectedCustomer] = useState<string>("all");
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  
  // Fetch customers for filter
  const { data: customers } = trpc.customer.list.useQuery({});
  
  // Sample markers data (in real implementation, fetch from API)
  const sampleMarkers: MapMarker[] = [
    // Trip.com Group
    { id: 1, name: "Trip.com Group HQ", country: "China", city: "Shanghai", latitude: 31.2, longitude: 121.5, type: "hq" },
    { id: 2, name: "Trip.com Singapore", country: "Singapore", city: "Singapore", latitude: 1.35, longitude: 103.8, type: "both" },
    { id: 3, name: "Trip.com Japan", country: "Japan", city: "Tokyo", latitude: 35.7, longitude: 139.7, type: "customer" },
    { id: 4, name: "Trip.com Korea", country: "South Korea", city: "Seoul", latitude: 37.5, longitude: 127.0, type: "customer" },
    { id: 5, name: "Trip.com Europe", country: "UK", city: "London", latitude: 51.5, longitude: -0.1, type: "subsidiary" },
    { id: 6, name: "Trip.com Australia", country: "Australia", city: "Sydney", latitude: -33.9, longitude: 151.2, type: "inactive" },
    
    // CMB
    { id: 7, name: "CMB HQ", country: "China", city: "Shenzhen", latitude: 22.5, longitude: 114.1, type: "hq" },
    { id: 8, name: "CMB Hong Kong", country: "Hong Kong", city: "Hong Kong", latitude: 22.3, longitude: 114.2, type: "both" },
    { id: 9, name: "CMB New York", country: "USA", city: "New York", latitude: 40.7, longitude: -74.0, type: "supplier" },
    { id: 10, name: "CMB London", country: "UK", city: "London", latitude: 51.5, longitude: -0.1, type: "customer" },
    
    // Aramex
    { id: 11, name: "Aramex HQ", country: "UAE", city: "Dubai", latitude: 25.2, longitude: 55.3, type: "hq" },
    { id: 12, name: "Aramex Saudi", country: "Saudi Arabia", city: "Riyadh", latitude: 24.7, longitude: 46.7, type: "both" },
    { id: 13, name: "Aramex Egypt", country: "Egypt", city: "Cairo", latitude: 30.0, longitude: 31.2, type: "customer" },
    { id: 14, name: "Aramex India", country: "India", city: "Mumbai", latitude: 19.1, longitude: 72.9, type: "supplier" },
    { id: 15, name: "Aramex Germany", country: "Germany", city: "Frankfurt", latitude: 50.1, longitude: 8.7, type: "inactive" },
    
    // Huawei
    { id: 16, name: "Huawei HQ", country: "China", city: "Shenzhen", latitude: 22.6, longitude: 114.0, type: "hq" },
    { id: 17, name: "Huawei Europe", country: "Germany", city: "Munich", latitude: 48.1, longitude: 11.6, type: "both" },
    { id: 18, name: "Huawei Brazil", country: "Brazil", city: "São Paulo", latitude: -23.5, longitude: -46.6, type: "customer" },
    { id: 19, name: "Huawei Russia", country: "Russia", city: "Moscow", latitude: 55.8, longitude: 37.6, type: "supplier" },
    { id: 20, name: "Huawei Africa", country: "South Africa", city: "Johannesburg", latitude: -26.2, longitude: 28.0, type: "inactive" },
  ];
  
  // Filter markers by customer
  const filteredMarkers = selectedCustomer === "all" 
    ? sampleMarkers 
    : sampleMarkers.filter(m => m.name.toLowerCase().includes(selectedCustomer.toLowerCase()));
  
  // Statistics
  const stats = {
    total: filteredMarkers.length,
    hq: filteredMarkers.filter(m => m.type === 'hq').length,
    customer: filteredMarkers.filter(m => m.type === 'customer').length,
    supplier: filteredMarkers.filter(m => m.type === 'supplier').length,
    both: filteredMarkers.filter(m => m.type === 'both').length,
    inactive: filteredMarkers.filter(m => m.type === 'inactive').length,
  };
  
  // Group by country
  const countryStats = filteredMarkers.reduce((acc, marker) => {
    acc[marker.country] = (acc[marker.country] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const sortedCountries = Object.entries(countryStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Globe className="h-6 w-6" />
            Geographic Distribution
          </h1>
          <p className="text-muted-foreground mt-1">
            Visualize customer and partner locations worldwide
          </p>
        </div>
        
        <Select value={selectedCustomer} onValueChange={setSelectedCustomer}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by customer" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Customers</SelectItem>
            {customers?.map((c) => (
              <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total</span>
            </div>
            <p className="text-2xl font-bold mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-muted-foreground">HQ</span>
            </div>
            <p className="text-2xl font-bold mt-1">{stats.hq}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-muted-foreground">Customer</span>
            </div>
            <p className="text-2xl font-bold mt-1">{stats.customer}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-700" />
              <span className="text-sm text-muted-foreground">Supplier</span>
            </div>
            <p className="text-2xl font-bold mt-1">{stats.supplier}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-600" />
              <span className="text-sm text-muted-foreground">Both</span>
            </div>
            <p className="text-2xl font-bold mt-1">{stats.both}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span className="text-sm text-muted-foreground">Inactive</span>
            </div>
            <p className="text-2xl font-bold mt-1">{stats.inactive}</p>
          </CardContent>
        </Card>
      </div>

      {/* World Map */}
      <Card>
        <CardHeader>
          <CardTitle>Global Presence Map</CardTitle>
          <CardDescription>
            Click on markers to view location details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WorldMap 
            markers={filteredMarkers} 
            onMarkerClick={setSelectedMarker}
            height={450}
          />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Country Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Top Countries</CardTitle>
            <CardDescription>Locations by country</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sortedCountries.map(([country, count]) => (
                <div key={country} className="flex items-center justify-between">
                  <span className="text-sm">{country}</span>
                  <div className="flex items-center gap-2">
                    <div 
                      className="h-2 bg-blue-500 rounded"
                      style={{ width: `${(count / stats.total) * 100}px` }}
                    />
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Selected Location Details */}
        <Card>
          <CardHeader>
            <CardTitle>Location Details</CardTitle>
            <CardDescription>
              {selectedMarker ? selectedMarker.name : "Select a marker on the map"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedMarker ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-muted-foreground">Name</span>
                    <p className="font-medium">{selectedMarker.name}</p>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Type</span>
                    <Badge className="mt-1">
                      {selectedMarker.type.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Country</span>
                    <p>{selectedMarker.country}</p>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">City</span>
                    <p>{selectedMarker.city || '-'}</p>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Latitude</span>
                    <p className="font-mono text-sm">{selectedMarker.latitude}</p>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Longitude</span>
                    <p className="font-mono text-sm">{selectedMarker.longitude}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <MapPin className="h-12 w-12 text-muted-foreground/30 mb-2" />
                <p className="text-muted-foreground text-sm">
                  Click on a map marker to view details
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Location List */}
      <Card>
        <CardHeader>
          <CardTitle>All Locations</CardTitle>
          <CardDescription>
            Complete list of geographic locations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Coordinates</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMarkers.map((marker) => (
                <TableRow 
                  key={marker.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => setSelectedMarker(marker)}
                >
                  <TableCell className="font-medium">{marker.name}</TableCell>
                  <TableCell>{marker.country}</TableCell>
                  <TableCell>{marker.city || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={
                      marker.type === 'hq' ? 'destructive' :
                      marker.type === 'both' ? 'default' :
                      marker.type === 'inactive' ? 'secondary' :
                      'outline'
                    }>
                      {marker.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {marker.latitude.toFixed(2)}, {marker.longitude.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
