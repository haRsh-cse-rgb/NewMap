// import { useEffect, useState, useMemo } from 'react';
// import { MapContainer, TileLayer, Marker, Popup, useMap, Polygon, GeoJSON } from 'react-leaflet';
// import L from 'leaflet';
// import { Plant } from '../types';
// import 'leaflet/dist/leaflet.css';

// // ---------- Smaller Custom Icons ----------
// const steelIcon = L.divIcon({
//   className: 'custom-marker',
//   html: `<div style="background: #ef4444; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; 
//     box-shadow: 0 1px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
//     <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="white" stroke="none">
//       <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
//     </svg>
//   </div>`,
//   iconSize: [16, 16],
//   iconAnchor: [8, 8],
//   popupAnchor: [0, -8]
// });

// const spongeIronIcon = L.divIcon({
//   className: 'custom-marker',
//   html: `<div style="background: #f59e0b; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; 
//     box-shadow: 0 1px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
//     <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="none" stroke="white" stroke-width="2">
//       <rect x="3" y="3" width="9" height="9" rx="2"/>
//     </svg>
//   </div>`,
//   iconSize: [16, 16],
//   iconAnchor: [8, 8],
//   popupAnchor: [0, -8]
// });

// const pelletsIcon = L.divIcon({
//   className: 'custom-marker',
//   html: `<div style="background: #3b82f6; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; 
//     box-shadow: 0 1px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
//     <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="white" stroke="none">
//       <circle cx="7.5" cy="7.5" r="4"/>
//     </svg>
//   </div>`,
//   iconSize: [16, 16],
//   iconAnchor: [8, 8],
//   popupAnchor: [0, -8]
// });

// const blastFurnaceIcon = L.divIcon({
//   className: 'custom-marker',
//   html: `<div style="background: #8b5cf6; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; 
//     box-shadow: 0 1px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
//     <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="white" stroke="none">
//       <polygon points="7.5,1 9,5 13,5 9.5,8 10.5,12 7.5,9.5 4.5,12 5.5,8 2,5 6,5"/>
//     </svg>
//   </div>`,
//   iconSize: [16, 16],
//   iconAnchor: [8, 8],
//   popupAnchor: [0, -8]
// });

// // ---------- 1. MASK COMPONENT (Hides non-India regions) ----------
// const IndiaMask = ({ geoJsonData }: { geoJsonData: any }) => {
//   const maskCoordinates = useMemo(() => {
//     if (!geoJsonData) return null;

//     const worldBounds = [
//       [90, -180],
//       [90, 180],
//       [-90, 180],
//       [-90, -180]
//     ];

//     const holes: any[] = [];
//     const flip = (coords: any[]) => coords.map((c: any) => [c[1], c[0]]);

//     geoJsonData.features.forEach((feature: any) => {
//       if (feature.geometry.type === 'Polygon') {
//         holes.push(flip(feature.geometry.coordinates[0]));
//       } else if (feature.geometry.type === 'MultiPolygon') {
//         feature.geometry.coordinates.forEach((poly: any) => {
//           holes.push(flip(poly[0]));
//         });
//       }
//     });

//     return [worldBounds, ...holes];
//   }, [geoJsonData]);

//   if (!maskCoordinates) return null;

//   return (
//     <Polygon
//       positions={maskCoordinates as any}
//       pathOptions={{
//         color: 'transparent',
//         fillColor: 'white',
//         fillOpacity: 1,
//         interactive: false
//       }}
//     />
//   );
// };

// // ---------- Map Controller ----------
// function MapController({ selectedDistrict, plants }: { selectedDistrict: string | null; plants: Plant[] }) {
//   const map = useMap();

//   useEffect(() => {
//     if (selectedDistrict) {
//       const districtPlants = plants.filter(p => p.district === selectedDistrict);
//       if (districtPlants.length > 0) {
//         const bounds = L.latLngBounds(
//           districtPlants.map(p => [p.latitude, p.longitude] as [number, number])
//         );
//         map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
//       }
//     } else {
//       map.setView([22.0, 82.0], 5);
//     }
//   }, [selectedDistrict, plants, map]);

//   return null;
// }

// // ---------- Main Map View ----------
// interface MapViewProps {
//   plants: Plant[];
//   selectedDistrict: string | null;
//   onMarkerClick?: (plant: Plant) => void;
// }

// export default function MapView({ plants, selectedDistrict, onMarkerClick }: MapViewProps) {
//   const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
//   const [geoJsonData, setGeoJsonData] = useState(null);

//   const indiaBounds: L.LatLngBoundsExpression = [
//     [6.0, 68.0],
//     [37.0, 97.0]
//   ];

//   useEffect(() => {
//     fetch('https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson')
//       .then(response => response.json())
//       .then(data => setGeoJsonData(data))
//       .catch(err => console.error("Error loading GeoJSON", err));
//   }, []);

//   const getIcon = (type: string) => {
//     switch (type) {
//       case 'steel': return steelIcon;
//       case 'sponge_iron': return spongeIronIcon;
//       case 'pellets': return pelletsIcon;
//       case 'blast_furnace': return blastFurnaceIcon;
//       default: return steelIcon;
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'operational': return '#10b981';
//       case 'under_construction': return '#f59e0b';
//       case 'planned': return '#6b7280';
//       default: return '#6b7280';
//     }
//   };

//   const filteredPlants = selectedDistrict
//     ? plants.filter(p => p.district === selectedDistrict)
//     : plants;

//   return (
//     <MapContainer
//       center={[22.0, 82.0]}
//       zoom={5}
//       minZoom={5}
//       maxBounds={indiaBounds}
//       maxBoundsViscosity={1.0}
//       style={{ height: '100%', width: '100%', background: '#fff' }}
//       className="z-0"
//     >
//       <TileLayer
//         attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
//         url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
//       />

//       <IndiaMask geoJsonData={geoJsonData} />

//       {geoJsonData && (
//         <GeoJSON 
//           data={geoJsonData} 
//           style={{
//             color: '#cbd5e1',
//             weight: 1,
//             fillOpacity: 0,
//             interactive: false
//           }}
//         />
//       )}

//       <MapController selectedDistrict={selectedDistrict} plants={plants} />

//       {filteredPlants.map((plant) => (
//         <Marker
//           key={plant.id}
//           position={[plant.latitude, plant.longitude]}
//           icon={getIcon(plant.type)}
//           eventHandlers={{
//             click: () => {
//               setSelectedPlant(plant);
//               onMarkerClick?.(plant);
//             }
//           }}
//         >
//           <Popup>
//             <div className="p-2 min-w-[200px]">
//               <h3 className="font-semibold text-base mb-2">{plant.name}</h3>
//               <div className="space-y-1 text-sm">
//                 <div className="flex items-center gap-2">
//                   <span className="text-gray-600">Type:</span>
//                   <span className="font-medium capitalize">{plant.type.replace('_', ' ')}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="text-gray-600">Location:</span>
//                   <span className="font-medium">{plant.district}, {plant.state}</span>
//                 </div>
//                 {plant.capacity && (
//                   <div className="flex items-center gap-2">
//                     <span className="text-gray-600">Capacity:</span>
//                     <span className="font-medium">{plant.capacity}</span>
//                   </div>
//                 )}
//                 <div className="flex items-center gap-2">
//                   <span className="text-gray-600">Status:</span>
//                   <span
//                     className="font-medium capitalize px-2 py-0.5 rounded text-xs"
//                     style={{
//                       backgroundColor: getStatusColor(plant.status) + '20',
//                       color: getStatusColor(plant.status)
//                     }}
//                   >
//                     {plant.status.replace('_', ' ')}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </Popup>
//         </Marker>
//       ))}
//     </MapContainer>
//   );
// }

import { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polygon, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import { Plant } from '../types';
import 'leaflet/dist/leaflet.css';

// ---------- Icon Definitions ----------
const createIcon = (color: string, shape: string) => L.divIcon({
  className: 'custom-marker',
  html: `<div style="background: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 2px solid white; 
    box-shadow: 0 1px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
    ${shape}
  </div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8]
});

const steelIcon = createIcon('#ef4444', '<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="white"><path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/></svg>');
const spongeIronIcon = createIcon('#f59e0b', '<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" stroke="white" stroke-width="2"><rect x="3" y="3" width="9" height="9" rx="2"/></svg>');
const pelletsIcon = createIcon('#3b82f6', '<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="white"><circle cx="7.5" cy="7.5" r="4"/></svg>');
const blastFurnaceIcon = createIcon('#8b5cf6', '<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 15 15" fill="white"><polygon points="7.5,1 9,5 13,5 9.5,8 10.5,12 7.5,9.5 4.5,12 5.5,8 2,5 6,5"/></svg>');

// ---------- 1. MASK COMPONENT (The "Hole Puncher") ----------
// This component draws a giant white box over the world, then "punches out" the shapes of Indian states
const IndiaMask = ({ geoJsonData }: { geoJsonData: any }) => {
  const maskCoordinates = useMemo(() => {
    if (!geoJsonData || !geoJsonData.features) return null;

    // 1. Coordinates for a box covering the WHOLE world
    //    We draw this first to cover everything in white
    const worldBounds = [
      [90, -180],
      [90, 180],
      [-90, 180],
      [-90, -180]
    ];

    const holes: any[] = [];
    
    // Helper: Leaflet uses [Lat, Lng], GeoJSON uses [Lng, Lat]. We must flip them.
    const flip = (coords: any[]) => coords.map((c: any) => [c[1], c[0]]);

    // 2. Iterate through every state in the GeoJSON and add it as a "hole"
    geoJsonData.features.forEach((feature: any) => {
      if (feature.geometry.type === 'Polygon') {
        // Simple Polygon: The first ring is the boundary
        holes.push(flip(feature.geometry.coordinates[0]));
      } else if (feature.geometry.type === 'MultiPolygon') {
        // MultiPolygon (e.g., islands): Has multiple parts
        feature.geometry.coordinates.forEach((poly: any) => {
          holes.push(flip(poly[0]));
        });
      }
    });

    // The mask is defined as: [OuterBox, Hole1, Hole2, Hole3, ...]
    return [worldBounds, ...holes];
  }, [geoJsonData]);

  if (!maskCoordinates) return null;

  return (
    <Polygon
      positions={maskCoordinates as any}
      pathOptions={{
        color: 'transparent', // No outlines for the mask itself
        fillColor: 'white',   // Color that hides the rest of the world
        fillOpacity: 1,       // 1.0 = 100% Solid (Change to 0.8 if you want to see faint world behind)
        interactive: false    // User clicks pass through to the map
      }}
    />
  );
};

// ---------- Map Controller (Zoom/Pan Logic) ----------
function MapController({ selectedDistrict, plants }: { selectedDistrict: string | null; plants: Plant[] }) {
  const map = useMap();

  useEffect(() => {
    if (selectedDistrict) {
      const districtPlants = plants.filter(p => p.district === selectedDistrict);
      if (districtPlants.length > 0) {
        const bounds = L.latLngBounds(
          districtPlants.map(p => [p.latitude, p.longitude] as [number, number])
        );
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
      }
    } else {
      // Default view of India
      map.setView([22.5, 82.0], 5);
    }
  }, [selectedDistrict, plants, map]);

  return null;
}

// ---------- Main Map View ----------
interface MapViewProps {
  plants: Plant[];
  selectedDistrict: string | null;
  onMarkerClick?: (plant: Plant) => void;
}

export default function MapView({ plants, selectedDistrict, onMarkerClick }: MapViewProps) {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [geoJsonData, setGeoJsonData] = useState(null);

  // Bounds to keep user from panning to America/Europe
  const indiaBounds: L.LatLngBoundsExpression = [
    [5.0, 60.0],   // Bottom Left
    [40.0, 100.0]  // Top Right
  ];

  // 2. Fetch GeoJSON
  useEffect(() => {
    console.log("Fetching India GeoJSON...");
    // Using a reliable high-res source for India States that includes full territory
    fetch('https://gist.githubusercontent.com/shijithpk/6abd19474b98a7fc992071d061c3934f/raw/india_states.geojson') 
      .then(response => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then(data => {
        console.log("GeoJSON loaded successfully:", data);
        setGeoJsonData(data);
      })
      .catch(err => console.error("FAILED to load GeoJSON:", err));
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'steel': return steelIcon;
      case 'sponge_iron': return spongeIronIcon;
      case 'pellets': return pelletsIcon;
      case 'blast_furnace': return blastFurnaceIcon;
      default: return steelIcon;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational': return '#10b981';
      case 'under_construction': return '#f59e0b';
      case 'planned': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const filteredPlants = selectedDistrict
    ? plants.filter(p => p.district === selectedDistrict)
    : plants;

  return (
    <MapContainer
      center={[22.5, 82.0]}
      zoom={5}
      minZoom={4}
      maxBounds={indiaBounds}
      maxBoundsViscosity={1.0}
      // White background ensures if tiles load slow, it looks like part of the mask
      style={{ height: '100%', width: '100%', background: '#ffffff' }} 
      className="z-0"
    >
      <TileLayer
        attribution='&copy; CARTO'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />

      {/* 1. The Mask (Hides non-India) */}
      <IndiaMask geoJsonData={geoJsonData} />

      {/* 2. The Borders (Draws the lines) */}
      {geoJsonData && (
        <GeoJSON 
          data={geoJsonData} 
          style={{
            color: '#94a3b8', // Grey border color
            weight: 1,        // Thin lines
            fillOpacity: 0,   // Transparent inside so map shows through
            interactive: false
          }}
        />
      )}

      <MapController selectedDistrict={selectedDistrict} plants={plants} />

      {filteredPlants.map((plant) => (
        <Marker
          key={plant.id}
          position={[plant.latitude, plant.longitude]}
          icon={getIcon(plant.type)}
          eventHandlers={{
            click: () => {
              setSelectedPlant(plant);
              onMarkerClick?.(plant);
            }
          }}
        >
          <Popup>
            <div className="p-2 min-w-[200px]">
              <h3 className="font-semibold text-base mb-2">{plant.name}</h3>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium capitalize">{plant.type.replace('_', ' ')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{plant.district}, {plant.state}</span>
                </div>
                {plant.capacity && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Capacity:</span>
                    <span className="font-medium">{plant.capacity}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Status:</span>
                  <span
                    className="font-medium capitalize px-2 py-0.5 rounded text-xs"
                    style={{
                      backgroundColor: getStatusColor(plant.status) + '20',
                      color: getStatusColor(plant.status)
                    }}
                  >
                    {plant.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}