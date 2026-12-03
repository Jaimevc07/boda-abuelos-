"use client";

import { useEffect, useRef, useState } from "react";
import { boda } from "@/lib/datos";
import Revelar from "./Revelar";
import Adorno from "./Adorno";

function Tarjeta({ valor, etiqueta, onListo }: { valor: string; etiqueta: string; onListo: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // capa dorada para raspar
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, "#e9d3a6");
    g.addColorStop(0.45, "#c9a46a");
    g.addColorStop(0.55, "#f3e3bf");
    g.addColorStop(1, "#b8915a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    // brillo y textura
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`;
      ctx.fillRect(Math.random() * width, Math.random() * height, 1.2, 1.2);
    }
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.font = "600 13px serif";
    ctx.textAlign = "center";
    ctx.fillText("✦", width / 2, height / 2 + 4);

    let raspando = false;
    let ultimo: { x: number; y: number } | null = null;
    let terminado = false;

    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const raspar = (p: { x: number; y: number }) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.moveTo((ultimo ?? p).x, (ultimo ?? p).y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ultimo = p;
    };

    const porcentaje = () => {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let claros = 0;
      for (let i = 3; i < data.length; i += 4 * 16) if (data[i] === 0) claros++;
      return claros / (data.length / (4 * 16));
    };

    const down = (e: PointerEvent) => {
      raspando = true;
      ultimo = null;
      canvas.setPointerCapture(e.pointerId);
      raspar(pos(e));
    };
    const move = (e: PointerEvent) => {
      if (!raspando) return;
      raspar(pos(e));
    };
    const up = () => {
      raspando = false;
      ultimo = null;
      if (!terminado && porcentaje() > 0.45) {
        terminado = true;
        setListo(true);
        onListo();
      }
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [onListo]);

  return (
    <div className="raspar">
      <div className={`raspar__carta ${listo ? "is-lista" : ""}`}>
        <span className={valor.length > 4 ? "raspar__valor raspar__valor--largo" : "raspar__valor"}>{valor}</span>
        <canvas ref={canvasRef} className="raspar__capa" />
      </div>
      <span className="raspar__etiqueta">{etiqueta}</span>
    </div>
  );
}

export default function FechaRaspar() {
  const [listas, setListas] = useState(0);
  const sumar = useRef(() => setListas((n) => n + 1)).current;

  return (
    <section className="seccion fecha">
      <Revelar>
        <h2 className="titulo-script">La fecha</h2>
        <p className="subtitulo">✦ Raspa para descubrir la fecha ✦</p>
      </Revelar>
      <Revelar className="raspar__fila" retraso={150}>
        <Tarjeta valor={boda.fecha.dia} etiqueta="Día" onListo={sumar} />
        <Tarjeta valor={boda.fecha.mes} etiqueta="Mes" onListo={sumar} />
        <Tarjeta valor={boda.fecha.anio} etiqueta="Año" onListo={sumar} />
      </Revelar>
      <p className={`fecha__dia ${listas >= 3 ? "is-visible" : ""}`}>
        {boda.fecha.diaSemana}, {boda.fecha.dia} de {boda.fecha.mes.toLowerCase()} · ¡Guárdala!
      </p>
      <Adorno />
    </section>
  );
}
