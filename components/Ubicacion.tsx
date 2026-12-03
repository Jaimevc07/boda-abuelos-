import { boda, enlaceMapa } from "@/lib/datos";
import Revelar from "./Revelar";
import Adorno from "./Adorno";
import { IconoPin } from "./Iconos";

export default function Ubicacion() {
  return (
    <section className="seccion ubicacion">
      <Revelar>
        <h2 className="titulo-script">Ubicación</h2>
        <p className="subtitulo">{boda.ciudad}</p>
        <Adorno />
      </Revelar>

      {boda.eventos.map((ev, i) => (
        <Revelar key={ev.titulo} className="lugar" retraso={i * 100}>
          <p className="lugar__tipo">
            {ev.titulo} · {ev.hora}
          </p>
          <p className="lugar__nombre">{ev.lugar}</p>
          <p className="lugar__dir">{ev.direccion}</p>
          <a className="boton boton--borde" href={enlaceMapa(ev.mapa)} target="_blank" rel="noopener noreferrer">
            <IconoPin /> Cómo llegar
          </a>
        </Revelar>
      ))}
    </section>
  );
}
