"use client";

import { useEffect, useState } from "react";
import { boda } from "@/lib/datos";
import Revelar from "./Revelar";

const objetivo = new Date(boda.fechaISO).getTime();

function calcular() {
  const diff = Math.max(0, objetivo - Date.now());
  return {
    dias: Math.floor(diff / 86400000),
    horas: Math.floor((diff / 3600000) % 24),
    minutos: Math.floor((diff / 60000) % 60),
    segundos: Math.floor((diff / 1000) % 60),
    fin: diff === 0,
  };
}

export default function CuentaRegresiva() {
  const [t, setT] = useState<ReturnType<typeof calcular> | null>(null);

  useEffect(() => {
    setT(calcular());
    const id = setInterval(() => setT(calcular()), 1000);
    return () => clearInterval(id);
  }, []);

  const celdas: [string, number | undefined][] = [
    ["Días", t?.dias],
    ["Horas", t?.horas],
    ["Minutos", t?.minutos],
    ["Segundos", t?.segundos],
  ];

  return (
    <section className="seccion cuenta">
      <Revelar>
        <h2 className="titulo-script">{t?.fin ? "¡Llegó el gran día!" : "Faltan"}</h2>
        <div className="cuenta__fila">
          {celdas.map(([k, v], i) => (
            <div className="cuenta__celda" key={k}>
              <span className="cuenta__num">{v === undefined ? "--" : String(v).padStart(2, "0")}</span>
              <span className="cuenta__etq">{k}</span>
              {i < 3 && <span className="cuenta__sep">:</span>}
            </div>
          ))}
        </div>
      </Revelar>
    </section>
  );
}
