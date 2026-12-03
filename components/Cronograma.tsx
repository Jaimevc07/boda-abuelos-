import { boda } from "@/lib/datos";
import Revelar from "./Revelar";
import Adorno from "./Adorno";
import { IconoCopas, IconoIglesia } from "./Iconos";

export default function Cronograma() {
  return (
    <section className="seccion cronograma">
      <Revelar>
        <h2 className="titulo-script">Itinerario</h2>
        <Adorno />
      </Revelar>

      <ol className="linea">
        {boda.eventos.map((ev, i) => (
          <Revelar as="li" key={ev.titulo} className={`linea__item ${i % 2 ? "linea__item--der" : ""}`} retraso={i * 120}>
            <div className="linea__icono">{ev.icono === "iglesia" ? <IconoIglesia /> : <IconoCopas />}</div>
            <span className="linea__punto" aria-hidden />
            <div className="linea__texto">
              <p className="linea__hora">{ev.hora}</p>
              <p className="linea__titulo">{ev.titulo}</p>
              <p className="linea__lugar">{ev.lugar}</p>
            </div>
          </Revelar>
        ))}
      </ol>
    </section>
  );
}
