import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export interface MapMarker {
  id: number;
  name: string;
  country: string;
  city?: string;
  latitude: number;
  longitude: number;
  type: 'hq' | 'customer' | 'supplier' | 'both' | 'subsidiary' | 'inactive';
  businessVolume?: number;
  currency?: string;
}

interface WorldMapProps {
  markers: MapMarker[];
  onMarkerClick?: (marker: MapMarker) => void;
  height?: number;
}

// More accurate Miller projection for world map
function latLngToXY(lat: number, lng: number, width: number, height: number): { x: number; y: number } {
  // Miller cylindrical projection
  const x = ((lng + 180) / 360) * width;
  // Adjust for better visual representation
  const latRad = (lat * Math.PI) / 180;
  const mercY = Math.log(Math.tan(Math.PI / 4 + latRad / 2.5));
  const y = height / 2 - (mercY * height) / 5;
  return { x: Math.max(0, Math.min(width, x)), y: Math.max(0, Math.min(height, y)) };
}

// Marker icon components with improved design
const MarkerIcons = {
  // Blue person icon - Customer only
  customer: (
    <g>
      <circle cx="0" cy="0" r="10" fill="#3B82F6" stroke="white" strokeWidth="2" />
      <circle cx="0" cy="-2" r="3" fill="white" />
      <ellipse cx="0" cy="4" rx="4" ry="3" fill="white" />
    </g>
  ),
  // Brown building icon - Supplier only
  supplier: (
    <g>
      <circle cx="0" cy="0" r="10" fill="#92400E" stroke="white" strokeWidth="2" />
      <rect x="-4" y="-5" width="8" height="9" fill="white" rx="1" />
      <rect x="-2" y="-3" width="1.5" height="1.5" fill="#92400E" />
      <rect x="0.5" y="-3" width="1.5" height="1.5" fill="#92400E" />
      <rect x="-0.75" y="0" width="1.5" height="4" fill="#92400E" />
    </g>
  ),
  // Pink combined icon - Customer & Supplier
  both: (
    <g>
      <circle cx="0" cy="0" r="12" fill="#DB2777" stroke="white" strokeWidth="2" />
      <circle cx="-3" cy="-3" r="2.5" fill="white" />
      <ellipse cx="-3" cy="2" rx="3" ry="2" fill="white" />
      <rect x="1" y="-4" width="5" height="7" fill="white" rx="0.5" />
      <rect x="2" y="-2" width="1" height="1" fill="#DB2777" />
      <rect x="4" y="-2" width="1" height="1" fill="#DB2777" />
    </g>
  ),
  // Gray building icon - Subsidiary without business
  inactive: (
    <g>
      <circle cx="0" cy="0" r="8" fill="#9CA3AF" stroke="white" strokeWidth="1.5" />
      <rect x="-3" y="-4" width="6" height="7" fill="white" rx="0.5" />
      <rect x="-1.5" y="-2" width="1" height="1" fill="#9CA3AF" />
      <rect x="0.5" y="-2" width="1" height="1" fill="#9CA3AF" />
      <rect x="-0.5" y="0" width="1" height="3" fill="#9CA3AF" />
    </g>
  ),
  // Red star - Headquarters
  hq: (
    <g>
      <circle cx="0" cy="0" r="12" fill="#DC2626" stroke="white" strokeWidth="2" />
      <polygon 
        points="0,-6 1.5,-2 6,-2 2.5,1 4,6 0,3 -4,6 -2.5,1 -6,-2 -1.5,-2" 
        fill="white"
      />
    </g>
  ),
  // Blue building - Regular subsidiary
  subsidiary: (
    <g>
      <circle cx="0" cy="0" r="9" fill="#2563EB" stroke="white" strokeWidth="1.5" />
      <rect x="-3.5" y="-4" width="7" height="8" fill="white" rx="0.5" />
      <rect x="-2" y="-2" width="1.2" height="1.2" fill="#2563EB" />
      <rect x="0.8" y="-2" width="1.2" height="1.2" fill="#2563EB" />
      <rect x="-0.6" y="0.5" width="1.2" height="3.5" fill="#2563EB" />
    </g>
  ),
};

// More accurate world map SVG paths
const WorldMapPaths = () => (
  <g fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="0.5">
    {/* North America */}
    <path d="M45,45 L55,35 L75,30 L95,28 L115,30 L135,35 L155,45 L165,55 L170,70 L175,85 L180,100 L175,115 L165,125 L155,130 L145,128 L135,125 L125,120 L115,115 L105,110 L95,105 L85,100 L75,95 L65,90 L55,85 L50,75 L45,65 L45,55 Z" />
    {/* Central America */}
    <path d="M115,130 L125,135 L130,145 L128,155 L122,160 L115,158 L110,150 L112,140 Z" />
    {/* South America */}
    <path d="M130,165 L145,160 L160,165 L170,180 L175,200 L172,220 L165,240 L155,260 L145,275 L135,285 L125,280 L120,265 L118,245 L120,225 L125,205 L128,185 Z" />
    {/* Europe */}
    <path d="M350,40 L365,35 L380,38 L395,42 L410,48 L420,55 L425,65 L420,75 L410,82 L395,85 L380,82 L365,78 L355,72 L350,62 L348,52 Z" />
    {/* UK */}
    <path d="M330,50 L340,48 L345,55 L342,62 L335,65 L328,60 Z" />
    {/* Scandinavia */}
    <path d="M375,25 L385,22 L395,28 L400,38 L395,48 L385,52 L375,48 L370,38 Z" />
    {/* Russia */}
    <path d="M420,30 L480,25 L540,28 L600,35 L650,45 L680,55 L690,70 L680,85 L650,92 L600,95 L550,92 L500,88 L460,82 L430,75 L420,60 L418,45 Z" />
    {/* Middle East */}
    <path d="M430,100 L450,95 L470,100 L485,110 L490,125 L480,138 L465,145 L450,142 L438,135 L432,120 L430,110 Z" />
    {/* Africa */}
    <path d="M340,130 L360,125 L380,128 L400,135 L415,145 L425,160 L430,180 L428,200 L420,220 L408,240 L392,255 L375,265 L358,268 L345,262 L335,250 L328,235 L325,215 L328,195 L332,175 L338,155 L340,140 Z" />
    {/* India */}
    <path d="M495,115 L515,110 L530,118 L540,130 L545,145 L540,160 L528,172 L512,178 L498,172 L488,160 L485,145 L488,130 Z" />
    {/* Southeast Asia */}
    <path d="M555,140 L575,135 L595,142 L610,155 L615,170 L608,185 L592,192 L575,188 L560,178 L552,162 L550,150 Z" />
    {/* China */}
    <path d="M540,65 L580,60 L620,65 L655,75 L680,90 L685,105 L675,120 L655,130 L625,135 L595,132 L565,125 L545,115 L535,100 L532,85 Z" />
    {/* Japan */}
    <path d="M695,80 L710,75 L720,82 L722,95 L715,108 L702,112 L692,105 L690,92 Z" />
    {/* Korea */}
    <path d="M672,95 L682,92 L688,100 L685,110 L678,115 L670,110 L668,102 Z" />
    {/* Indonesia */}
    <path d="M580,195 L600,192 L625,198 L650,205 L665,215 L660,225 L640,228 L615,225 L590,218 L575,210 L575,200 Z" />
    {/* Philippines */}
    <path d="M645,155 L655,152 L662,160 L660,172 L652,178 L642,175 L638,165 Z" />
    {/* Australia */}
    <path d="M605,255 L640,248 L680,252 L715,262 L740,278 L750,298 L745,318 L728,335 L705,345 L678,348 L650,342 L625,330 L608,312 L600,292 L598,272 Z" />
    {/* New Zealand */}
    <path d="M755,335 L765,330 L772,340 L768,355 L758,362 L750,355 L752,342 Z" />
  </g>
);

export default function WorldMap({ markers, onMarkerClick, height = 400 }: WorldMapProps) {
  const { t } = useLanguage();
  const [hoveredMarker, setHoveredMarker] = useState<MapMarker | null>(null);
  
  const width = 800;
  const mapHeight = height;
  
  // Legend items
  const legendItems = [
    { type: 'hq' as const, label: '总部 / HQ', color: '#DC2626' },
    { type: 'customer' as const, label: '仅客户 / Customer', color: '#3B82F6' },
    { type: 'supplier' as const, label: '仅供应商 / Supplier', color: '#92400E' },
    { type: 'both' as const, label: '客户&供应商 / Both', color: '#DB2777' },
    { type: 'subsidiary' as const, label: '子公司 / Subsidiary', color: '#2563EB' },
    { type: 'inactive' as const, label: '无业务 / Inactive', color: '#9CA3AF' },
  ];

  return (
    <div className="relative bg-gradient-to-b from-blue-50 to-white rounded-lg p-4">
      <svg 
        viewBox={`0 0 ${width} ${mapHeight}`}
        className="w-full h-auto"
        style={{ maxHeight: `${height}px` }}
      >
        {/* Background with ocean color */}
        <rect width={width} height={mapHeight} fill="#EFF6FF" rx="8" />
        
        {/* Grid lines for reference */}
        <defs>
          <pattern id="mapGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#DBEAFE" strokeWidth="0.5" strokeDasharray="2,2"/>
          </pattern>
        </defs>
        <rect width={width} height={mapHeight} fill="url(#mapGrid)" />
        
        {/* World Map Continents */}
        <WorldMapPaths />
        
        {/* Markers */}
        {markers.map((marker) => {
          const { x, y } = latLngToXY(marker.latitude, marker.longitude, width, mapHeight);
          const Icon = MarkerIcons[marker.type] || MarkerIcons.subsidiary;
          
          return (
            <g
              key={marker.id}
              transform={`translate(${x}, ${y})`}
              className="cursor-pointer transition-all duration-200 hover:scale-125"
              style={{ filter: hoveredMarker?.id === marker.id ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' : 'drop-shadow(0 2px 3px rgba(0,0,0,0.15))' }}
              onClick={() => onMarkerClick?.(marker)}
              onMouseEnter={() => setHoveredMarker(marker)}
              onMouseLeave={() => setHoveredMarker(null)}
            >
              {Icon}
            </g>
          );
        })}
        
        {/* Hover Tooltip */}
        {hoveredMarker && (() => {
          const pos = latLngToXY(hoveredMarker.latitude, hoveredMarker.longitude, width, mapHeight);
          const tooltipX = pos.x > width - 180 ? pos.x - 170 : pos.x + 20;
          const tooltipY = pos.y > mapHeight - 80 ? pos.y - 70 : pos.y - 10;
          
          return (
            <g transform={`translate(${tooltipX}, ${tooltipY})`}>
              <rect 
                x="0" 
                y="-25" 
                width="160" 
                height="70" 
                rx="6" 
                fill="white" 
                stroke="#E5E7EB"
                strokeWidth="1"
                filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))"
              />
              <text x="10" y="-6" fontSize="12" fontWeight="600" fill="#111827">
                {hoveredMarker.name.length > 18 ? hoveredMarker.name.substring(0, 18) + '...' : hoveredMarker.name}
              </text>
              <text x="10" y="10" fontSize="11" fill="#6B7280">
                {hoveredMarker.city ? `${hoveredMarker.city}, ` : ''}{hoveredMarker.country}
              </text>
              <text x="10" y="26" fontSize="10" fill="#9CA3AF">
                Type: {hoveredMarker.type.toUpperCase()}
              </text>
              {hoveredMarker.businessVolume && (
                <text x="10" y="40" fontSize="10" fill="#059669" fontWeight="500">
                  Volume: {hoveredMarker.currency || '$'}{(hoveredMarker.businessVolume / 1000000).toFixed(1)}M
                </text>
              )}
            </g>
          );
        })()}
      </svg>
      
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4 px-4 py-2 bg-white/80 rounded-lg">
        {legendItems.map((item) => (
          <div key={item.type} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-gray-600 font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
