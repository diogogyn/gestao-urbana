const CHAVE = "gertao-urbana-cidade-features";

export function carregarFeatures() {
  if (typeof window === "undefined") return [];
  const bruto = localStorage.getItem(CHAVE);
  if (!bruto) return [];
  try {
    const colecao = JSON.parse(bruto);
    return colecao.features || [];
  } catch {
    return [];
  }
}

export function salvarFeatures(features) {
  const colecao = {
    type: "FeatureCollection",
    features,
  };
  localStorage.setItem(CHAVE, JSON.stringify(colecao));
}

export function adicionarFeature({ longitude, latitude, accuracy, tipo, descricao, foto }) {
  const features = carregarFeatures();
  const nova = {
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [longitude, latitude], // GeoJSON: lon primeiro
    },
    properties: {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      tipo,
      descricao: descricao || "",
      foto: foto || null,
      accuracy: accuracy ?? null,
      dataHora: new Date().toISOString(),
    },
  };
  const atualizadas = [nova, ...features];
  salvarFeatures(atualizadas);
  return nova;
}

export function removerFeature(id) {
  const restantes = carregarFeatures().filter((f) => f.properties.id !== id);
  salvarFeatures(restantes);
  return restantes;
}