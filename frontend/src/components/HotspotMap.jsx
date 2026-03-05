import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";
import axios from "axios";

const HeatmapLayer = ({ hotspots }) => {
  const map = window.leafletMap;

  useEffect(() => {
    if (!map) return;
    if (!hotspots || hotspots.length === 0) return;

    const heatData = hotspots.map((h) => [
      h.lat,
      h.lon,
      h.risk_score || 0.5,
    ]);

    const heat = L.heatLayer(heatData, {
      radius: 25,
      blur: 15,
      maxZoom: 17,
    });

    heat.addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [hotspots, map]);

  return null;
};

export default function HotspotMap({ selectedPoint }) {
  const [hotspots, setHotspots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotspots = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/top-hotspots");
        setHotspots(res.data?.hotspots || []);
      } catch (err) {
        console.error("Hotspot fetch failed", err);
        setHotspots([]);
      }
      setLoading(false);
    };

    fetchHotspots();
  }, []);

  return (
    <div className="bg-black/40 backdrop-blur-lg border border-cyan-500/30 p-4 rounded-2xl shadow-lg overflow-hidden h-[500px]">
  <MapContainer
    center={[41.88, -87.63]}
    zoom={11}
    className="h-full w-full rounded-xl"
    whenCreated={(map) => (window.leafletMap = map)}
  >
    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

    {!loading && hotspots?.length > 0 && (
      <HeatmapLayer hotspots={hotspots} />
    )}

    {selectedPoint?.lat && selectedPoint?.lon && (
      <Marker position={[selectedPoint.lat, selectedPoint.lon]}>
        <Popup>
          Risk: {selectedPoint.risk_level} <br />
          Score: {selectedPoint.risk_score?.toFixed(3)}
        </Popup>
      </Marker>
    )}
  </MapContainer>
</div>
  );
}