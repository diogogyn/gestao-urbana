"use client";
import { useState, useCallback } from "react";

export function useGeolocation() {
  const [posicao, setPosicao] = useState(null); // { latitude, longitude, accuracy }
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const obterPosicao = useCallback(() => {
    if (!navigator.geolocation) {
      setErro("Geolocation API não suportada neste navegador.");
      return;
    }
    setCarregando(true);
    setErro(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosicao({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        setCarregando(false);
      },
      (err) => {
        setErro(`Erro ${err.code}: ${err.message}`);
        setCarregando(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }, []);

  return { posicao, erro, carregando, obterPosicao };
}