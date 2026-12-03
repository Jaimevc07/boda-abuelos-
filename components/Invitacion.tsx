"use client";

import { useRef, useState } from "react";
import { boda } from "@/lib/datos";
import Sobre from "./Sobre";
import Portada from "./Portada";
import FechaRaspar from "./FechaRaspar";
import Mensaje from "./Mensaje";
import Cronograma from "./Cronograma";
import CuentaRegresiva from "./CuentaRegresiva";
import Ubicacion from "./Ubicacion";
import Vestimenta from "./Vestimenta";
import Confirmar from "./Confirmar";
import Musica, { type MusicaHandle } from "./Musica";

export default function Invitacion() {
  const [abierto, setAbierto] = useState(false);
  const musica = useRef<MusicaHandle>(null);

  return (
    <main className={`invitacion ${abierto ? "is-abierta" : ""}`}>
      {!abierto && (
        <Sobre
          onAbrir={() => musica.current?.play()}
          onTerminado={() => setAbierto(true)}
        />
      )}

      <Portada activa={abierto} />
      <FechaRaspar />
      <Mensaje />
      <Cronograma />
      <CuentaRegresiva />
      <Ubicacion />
      <Vestimenta />
      <Confirmar />

      <footer className="pie">
        <span className="monograma-pie">
          {boda.iniciales.a}
          <em>&amp;</em>
          {boda.iniciales.b}
        </span>
        <p>Gracias por acompañarnos</p>
      </footer>

      {boda.musica && <Musica ref={musica} src={boda.musica} visible={abierto} />}
    </main>
  );
}
