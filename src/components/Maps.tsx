"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Corrección para los iconos de Leaflet en Next.js/Webpack (se mantiene igual)
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function Map() {
  // --- NUEVAS COORDENADAS PARA ELECTROVIR ---
  const electroVirPosition: [number, number] = [-31.428384, -64.204409]; 

  return (
    <MapContainer 
      center={electroVirPosition} // Centrar el mapa aquí
      zoom={16} // Un zoom un poco más cercano (16) para ver mejor la calle
      scrollWheelZoom={false} 
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={electroVirPosition} icon={icon}>
        <Popup>
          <div className="font-sans text-sm">
            <h3 className="font-bold text-gray-800">ElectroVir</h3>
            <p className="text-gray-600">Córdoba, Argentina.</p>
            {/* Puedes agregar más info aquí si quieres, como un teléfono */}
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}