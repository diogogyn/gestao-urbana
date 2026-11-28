"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Corrige o ícone padrão do Leaflet no bundler
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const CORES = { buraco: "#d97706", entulho: "#059669", iluminacao: "#2563eb" };

export default function Mapa({ features = [], centro = [-20.0, -44.0], zoom = 13, aoClicarMapa }) {
  const divRef = useRef(null);
  const mapaRef = useRef(null);
  const camadaRef = useRef(null);

  useEffect(() => {
    if (!divRef.current || mapaRef.current) return;
    const mapa = L.map(divRef.current).setView(centro, zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 19,
    }).addTo(mapa);
    camadaRef.current = L.geoJSON(null, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 9,
          fillColor: CORES[feature.properties.tipo] || "#6b7280",
          color: "#fff",
          weight: 2,
          fillOpacity: 0.9,
        }),
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        layer.bindPopup(
          `<strong>${p.tipo}</strong><br/>${p.descricao || ""}<br/>
           <small>${new Date(p.dataHora).toLocaleString("pt-BR")}</small><br/>
           <small>Precisão: ±${p.accuracy ? p.accuracy.toFixed(0) : "?"} m</small>`
        );
      },
    }).addTo(mapa);
    if (aoClicarMapa) mapa.on("click", (e) => aoClicarMapa(e.latlng));
    mapaRef.current = mapa;
    return () => {
      mapa.remove();
      mapaRef.current = null;
    };
  }, [centro, zoom, aoClicarMapa]);

  useEffect(() => {
    if (!camadaRef.current) return;
    camadaRef.current.clearLayers();
    camadaRef.current.addData({ type: "FeatureCollection", features });
  }, [features]);

  return <div ref={divRef} style={{ height: "100%", width: "100%" }} />;
}