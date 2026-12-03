import Image from "next/image";
import { boda } from "@/lib/datos";
import Petalos from "./Petalos";

export default function Portada({ activa }: { activa: boolean }) {
  const [nombreA, ...restoA] = boda.novia.split(" ");
  const [nombreB, ...restoB] = boda.novio.split(" ");

  return (
    <section className={`portada ${activa ? "is-activa" : ""}`}>
      <div className="portada__arco">
        <Image
          src={boda.fotos.portada}
          alt={`${boda.novia} y ${boda.novio}`}
          fill
          priority
          sizes="(max-width: 520px) 100vw, 480px"
          className="portada__foto"
        />
        <div className="portada__velo" />
      </div>

      <Petalos />

      <div className="portada__texto">
        <p className="eyebrow">Nos casamos</p>
        <h1 className="nombres">
          <span>{nombreA}</span>
          <small>{restoA.join(" ")}</small>
          <em className="y">&amp;</em>
          <span>{nombreB}</span>
          <small>{restoB.join(" ")}</small>
        </h1>
        <p className="portada__fecha">
          {boda.fecha.dia} · {boda.fecha.mes} · {boda.fecha.anio}
        </p>
      </div>

      <div className="desliza" aria-hidden>
        <span>Desliza</span>
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </section>
  );
}
