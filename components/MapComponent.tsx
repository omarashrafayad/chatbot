'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix typical Leaflet icon issue in Next.js
const customIcon = typeof window !== 'undefined' ? new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
}) : null;

const markers = [
  { id: 1, lat: 51.5034, lng: -0.1873, name: 'Egyptian Embassy in London', address: '26 South St, London W1K 1DW, UK' },
  { id: 2, lat: 25.2635, lng: 55.3218, name: 'Egyptian Consulate in Dubai', address: 'Khalid Bin Al Waleed Rd, Dubai, UAE' },
  { id: 3, lat: 38.9085, lng: -77.0544, name: 'Egyptian Embassy in Washington DC', address: '3521 International Ct NW, Washington, DC' }
];

export default function MapComponent() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="h-[500px] w-full bg-slate-100 rounded-2xl animate-pulse flex items-center justify-center">
        <span className="text-slate-400 font-medium">Loading map...</span>
      </div>
    );
  }

  return (
    <div className="h-[500px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 z-0 relative">
      <MapContainer 
        center={[38.0, 15.0] as L.LatLngExpression} 
        zoom={3} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {customIcon && markers.map(marker => (
          <Marker key={marker.id} position={[marker.lat, marker.lng]} icon={customIcon}>
            <Popup> 
              <div className="p-1">
                <h4 className="font-bold text-[#047857] mb-1">{marker.name}</h4>
                <p className="text-sm text-slate-600 m-0 leading-tight">{marker.address}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
