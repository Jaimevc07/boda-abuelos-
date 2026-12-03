import { boda } from "@/lib/datos";
import Revelar from "./Revelar";
import Adorno from "./Adorno";
import { IconoWhatsapp } from "./Iconos";

const novios = `${boda.novia.split(" ")[0]} y ${boda.novio.split(" ")[0]}`;
const mensaje = `¡Hola! Confirmo mi asistencia a la boda de ${novios} el ${boda.fecha.dia} de ${boda.fecha.mes.toLowerCase()}. 🤍`;

export default function Confirmar() {
  return (
    <section className="seccion confirmar">
      <Revelar>
        <h2 className="titulo-script">Confirma tu asistencia</h2>
        <Adorno />
        <p className="subtitulo">Nos encantará contar contigo</p>
      </Revelar>

      <Revelar className="confirmar__caja">
        <a
          className="boton boton--lleno"
          href={`https://wa.me/${boda.whatsapp}?text=${encodeURIComponent(mensaje)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconoWhatsapp /> Confirmar por WhatsApp
        </a>
        <p className="confirmar__tel">
          o llámanos al <a href={`tel:+${boda.whatsapp}`}>{boda.telefonoVisible}</a>
        </p>
      </Revelar>
    </section>
  );
}
