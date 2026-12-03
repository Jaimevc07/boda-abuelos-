import { boda } from "@/lib/datos";
import Revelar from "./Revelar";
import Adorno from "./Adorno";

export default function Vestimenta() {
  return (
    <section className="seccion vestimenta">
      <Revelar>
        <h2 className="titulo-script">Color reservado</h2>
        <Adorno />
        <div className="colores">
          {boda.colores.map((c) => (
            <div className="color" key={c.nombre}>
              <span className="color__muestra" style={{ background: c.hex }} />
              <span className="color__nombre">{c.nombre}</span>
            </div>
          ))}
        </div>
        <p className="vestimenta__nota">{boda.colores.map((c) => c.nombre).join(" y ")}</p>
      </Revelar>
    </section>
  );
}
