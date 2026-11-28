"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGeolocation } from "@/hooks/useGeolocation";
import { adicionarFeature } from "@/lib/geojson";

const Mapa = dynamic(() => import("@/components/Mapa"), { ssr: false });

const TIPOS = [
  { valor: "buraco", rotulo: "Buraco na via" },
  { valor: "entulho", rotulo: "Entulho irregular" },
  { valor: "iluminacao", rotulo: "Iluminação pública" },
];

export default function Registrar() {
  const router = useRouter();
  const { posicao, erro, carregando, obterPosicao } = useGeolocation();
  const [tipo, setTipo] = useState("buraco");
  const [descricao, setDescricao] = useState("");
  const [foto, setFoto] = useState(null);

  function aoEscolherFoto(e) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = () => setFoto(leitor.result);
    leitor.readAsDataURL(arquivo);
  }

  function salvar() {
    if (!posicao) return;
    adicionarFeature({
      longitude: posicao.longitude,
      latitude: posicao.latitude,
      accuracy: posicao.accuracy,
      tipo,
      descricao,
      foto,
    });
    router.push("/");
  }

  return (
    <main style={{ padding: 16, maxWidth: 520, margin: "0 auto" }}>
      <h1>Registrar problema</h1>

      <button onClick={obterPosicao} disabled={carregando} style={{ padding: "12px 16px", width: "100%", marginBottom: 12 }}>
        {carregando ? "Obtendo localização…" : posicao ? "Atualizar localização" : "Obter minha localização"}
      </button>

      {erro && <p style={{ color: "#b91c1c" }}>{erro}</p>}

      {posicao && (
        <>
          <p>
            <small>Lat: {posicao.latitude.toFixed(6)} · Lon: {posicao.longitude.toFixed(6)} · Precisão: ±{posicao.accuracy.toFixed(0)} m</small>
          </p>
          <div style={{ height: 200, marginBottom: 12 }}>
            <Mapa features={[]} centro={[posicao.latitude, posicao.longitude]} zoom={17} />
          </div>
        </>
      )}

      <label>Tipo do problema</label>
      <div style={{ display: "flex", gap: 8, margin: "8px 0 16px", flexWrap: "wrap" }}>
        {TIPOS.map((t) => (
          <button
            key={t.valor}
            onClick={() => setTipo(t.valor)}
            style={{
              padding: "8px 12px", borderRadius: 20,
              border: tipo === t.valor ? "2px solid #111827" : "1px solid #d1d5db",
              background: tipo === t.valor ? "#111827" : "#fff",
              color: tipo === t.valor ? "#fff" : "#111827",
            }}
          >
            {t.rotulo}
          </button>
        ))}
      </div>

      <label htmlFor="descricao">Descrição (opcional)</label>
      <textarea id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} rows={3} style={{ width: "100%", marginBottom: 12 }} />

      <label htmlFor="foto">Foto (opcional)</label>
      <input id="foto" type="file" accept="image/*" capture="environment" onChange={aoEscolherFoto} style={{ display: "block", marginBottom: 12 }} />
      {foto && <img src={foto} alt="Prévia" style={{ width: "100%", maxHeight: 180, objectFit: "cover", borderRadius: 8, marginBottom: 12 }} />}

      <button onClick={salvar} disabled={!posicao} style={{ padding: "14px 16px", width: "100%", background: posicao ? "#059669" : "#9ca3af", color: "#fff", border: 0, borderRadius: 8, fontSize: 16 }}>
        Salvar registro
      </button>
    </main>
  );
}