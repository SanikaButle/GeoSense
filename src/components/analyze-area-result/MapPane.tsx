// MapPane.jsx
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Circle,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L, { type LatLngExpression } from "leaflet";
import { MapPin } from "lucide-react";

// small helper to set view when geo loads
function Recenter({ pos }: { pos: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (pos) map.setView(pos, 14, { animate: true });
  }, [pos, map]);
  return null;
}

// convert avg_congestion (0..1) to color
function congestionColor(val: number) {
  // green -> yellow -> orange -> red
  if (val < 0.5) return "#34D399"; // green
  if (val < 0.75) return "#FBBF24"; // amber
  return "#F87171"; // red
}

export default function MapPane({
  geo,
  modelData,
}: {
  geo: { lat: number; lon: number } | null;
  modelData: any;
  location: string;
}) {
  const pos: [number, number] = geo ? [geo.lat, geo.lon] : [20.5937, 78.9629]; // fallback India center

  const avg = modelData?.insights?.traffic_stats?.avg_congestion ?? 0.6;
  const color = congestionColor(avg);

  // hourly placements in ring
  const hourly = modelData?.hourly_forecast ?? [];

  return (
    <div className="relative bg-white! rounded-2xl! shadow-lg! p-4! border border-gray-100!">
      {/* ⭐ Professional header */}
      <div className="flex items-center gap-2 mb-4! border-b border-gray-200! pb-2!">
        <MapPin className="text-indigo-600" size={22} />
        <h3 className="text-lg! font-bold!">Map Pulse View</h3>
      </div>

      <div className="h-[520px]! rounded-xl! overflow-hidden! shadow-lg relative border border-gray-200!">
        <MapContainer
          center={pos as LatLngExpression}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <Recenter pos={pos} />
          {/* Carto Voyager tiles (clean, attractive) */}
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            attribution="&copy; OpenStreetMap contributors &copy; CARTO"
          />

          {/* Main congestion circle */}
          <Circle
            center={pos}
            radius={800} // 800m radius example
            pathOptions={{
              color,
              fillColor: color,
              fillOpacity: 0.18,
              weight: 2,
            }}
          ></Circle>

          {/* Small hourly markers placed in small ring around center */}
          {hourly &&
            hourly.slice(0, 12).map((h: any, i: any) => {
              // angle + small radius to position ring markers
              const angle =
                (i / Math.max(1, hourly.slice(0, 12).length)) * Math.PI * 2;
              const offsetKm = 0.7; // ~700m offset
              const latOffset = (offsetKm / 111) * Math.cos(angle); // rough conversion
              const lonOffset =
                (offsetKm / (111 * Math.cos((pos[0] * Math.PI) / 180))) *
                Math.sin(angle);
              const markerPos = [pos[0] + latOffset, pos[1] + lonOffset];
              const sev = h.severity || "LOW";
              const sevColor =
                sev === "LOW"
                  ? "#10B981"
                  : sev === "MODERATE"
                  ? "#F59E0B"
                  : "#EF4444";
              return (
                <Marker
                  key={i}
                  position={markerPos as LatLngExpression}
                  icon={
                    new L.DivIcon({
                      html: `<div style="width:12px;height:12px;border-radius:50%;background:${sevColor};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.15)"></div>`,
                      className: "",
                      iconSize: [12, 12],
                    })
                  }
                >
                  <Popup>
                    <div className="text-sm">
                      <strong>{h.hour}:00</strong>
                      <br />
                      Severity: {h.severity}
                      <br />
                      Speed: {h.current_speed} km/h
                    </div>
                  </Popup>
                </Marker>
              );
            })}
        </MapContainer>
        {/* ⭐ Legend */}
        <div className="absolute top-3 right-3 legend-box bg-white/80! shadow-md rounded-lg! p-3! text-xs! space-y-1 z-999">
          <div className="font-semibold text-gray-700! mb-1!">Congestion</div>
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: "#34D399" }}
            ></span>{" "}
            Low
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: "#FBBF24" }}
            ></span>{" "}
            Moderate
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ background: "#EF4444" }}
            ></span>{" "}
            High
          </div>
        </div>
      </div>
      {/* ⭐ bottom explanation */}
      <p className="mt-3! text-xs! text-gray-500! text-center!">
        Map rings represent travel vibe & live congestion influence radius
      </p>
    </div>
  );
}
