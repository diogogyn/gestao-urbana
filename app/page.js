"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { carregarFeatures } from "@/lib/geojson";

const Mapa = dynamic(() => import("@/components/Mapa"), { ssr: false });

export default function Home() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    setFeatures(carregarFeatures());
  }, []);

  return (
    <main style={{ height: "100dvh", position: "relative" }}>
      <div style={{ position: "absolute", top: 12, left: 12, zIndex: 1000, background: "#fff", padding: "8px 12px", borderRadius: 8, boxShadow: "0 1px 4px rgba(0,0,0,.2)" }}>
        <strong>Zela Cidade</strong>
      </div>

      <Mapa features={features} />

      <Link
        href="/registrar"
        style={{
          position: "absolute", bottom: 24, right: 24, zIndex: 1000,
          width: 56, height: 56, borderRadius: 28, background: "#111827",
          color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, textDecoration: "none", boxShadow: "0 4px 12px rgba(0,0,0,.3)",
        }}
        aria-label="Registrar problema"
      >
        +
      </Link>

      <nav style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 1000, background: "#fff", display: "flex", borderTop: "1px solid #e5e7eb" }}>
        <Link href="/" style={{ flex: 1, textAlign: "center", padding: 12 }}>Mapa</Link>
        <Link href="/lista" style={{ flex: 1, textAlign: "center", padding: 12 }}>Lista</Link>
      </nav>
    </main>
  );
}