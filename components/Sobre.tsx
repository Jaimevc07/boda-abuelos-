"use client";

import { useEffect, useState } from "react";
import { boda } from "@/lib/datos";

type Fase = "cerrado" | "brillo" | "abriendo";

export default function Sobre({
  onAbrir,
  onTerminado,
}: {
  onAbrir: () => void;
  onTerminado: () => void;
}) {
  const [fase, setFase] = useState<Fase>("cerrado");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const abrir = () => {
    if (fase !== "cerrado") return;
    onAbrir();
    if (navigator.vibrate) navigator.vibrate(30);
    setFase("brillo");
    setTimeout(() => setFase("abriendo"), 900);
    setTimeout(() => {
      window.scrollTo(0, 0);
      onTerminado();
    }, 2600);
  };

  return (
    <div className={`sobre sobre--${fase}`} onClick={abrir} role="button" aria-label="Abrir invitación">
      <div className="sobre__luz" />

      <div className="sobre__mitad sobre__mitad--arriba">
        <div className="sobre__textura" />
      </div>
      <div className="sobre__mitad sobre__mitad--abajo">
        <div className="sobre__textura" />
      </div>

      <svg className="sobre__lineas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0 L50 50 L100 0" />
        <path d="M0 100 L50 50 L100 100" />
      </svg>

      <button className="sello" aria-label="Toca el sello para abrir">
        <span className="sello__cera">
          <span className="sello__iniciales">
            {boda.iniciales.a}
            <em>&amp;</em>
            {boda.iniciales.b}
          </span>
        </span>
        <span className="sello__destellos" aria-hidden>
          {Array.from({ length: 10 }).map((_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </span>
      </button>

      <p className="sobre__ayuda">Toca el sello para abrir</p>
    </div>
  );
}
