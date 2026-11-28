"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { carregarFeatures, removerFeature } from "@/lib/geojson";
import { ordenarPorDistancia } from "@/lib/espacial";
import { useGeolocation } from "@/hooks/useGeolocation";

export default function Lista() {
  const [features, setFeatures] = useState([]);
  const [ordenadas, setOrdenadas] = useState(null);
  const { posicao, obterPosicao } = useGeolocation();

  useEffect(() => {
    setFeatures(carregarFeatures());
  }, []);

  useEffect(() => {
    if (posicao && features.length) {
      setOrdenadas(ordenarPorDistancia(features, posicao.longitude, posicao.latitude));
    } else {
      setOrdenadas(null);
    }
  }, [posicao, features]);

  function excluir(id) {
    if (!confirm("Excluir este registro?")) return;
    setFeatures(removerFeature(id));
  }

  const lista = ordenadas || features;

  return (
    <main style={{ padding: 16, maxWidth: 520, margin: "0 auto" }}>
      <h1>Registros</h1>
      <button onClick={obterPosicao} style={{ marginBottom: 12 }}>Ordenar por proximidade</button>
      {lista.length === 0 && <p>Nenhum registro ainda. Volte ao mapa e toque em “＋”.</p>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {lista.map((f) => (
          <li key={f.properties.id} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 12, marginBottom: 10 }}>
            <strong>{f.properties.tipo}</strong>
            <p style={{ margin: "4px 0" }}>{f.properties.descricao || "Sem descrição"}</p>
            <small>
              {new Date(f.properties.dataHora).toLocaleString("pt-BR")}
              {f._distancia != null && ` · ${f._distancia.toFixed(0)} m de você`}
            </small>
            <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
              <button onClick={() => excluir(f.properties.id)} style={{ color: "#b91c1c" }}>Excluir</button>
            </div>
          </li>
        ))}
      </ul>
      <p><Link href="/">← Voltar ao mapa</Link></p>
    </main>
  );
}