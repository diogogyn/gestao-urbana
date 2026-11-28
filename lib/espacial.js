import { point, distance } from "@turf/turf";

export function distanciaMetros(lon1, lat1, lon2, lat2) {
  const de = point([lon1, lat1]);
  const para = point([lon2, lat2]);
  return distance(de, para, { units: "meters" });
}

export function ordenarPorDistancia(features, lonUsuario, latUsuario) {
  return [...features]
    .map((f) => ({
      ...f,
      _distancia: distanciaMetros(
        lonUsuario,
        latUsuario,
        f.geometry.coordinates[0],
        f.geometry.coordinates[1]
      ),
    }))
    .sort((a, b) => a._distancia - b._distancia);
}