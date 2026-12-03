import { boda } from "@/lib/datos";
import Revelar from "./Revelar";
import Adorno from "./Adorno";

export default function Mensaje() {
  return (
    <section className="seccion mensaje">
      <Revelar className="arco-marco">
        <p className="mensaje__intro">
          Con la bendición de Dios
          <br />y la alegría de nuestra familia
        </p>
        <Adorno />
        <p className="nombre-grande">{boda.novia}</p>
        <p className="y-grande">&amp;</p>
        <p className="nombre-grande">{boda.novio}</p>
        <Adorno />
        <p className="mensaje__texto">
          Tienen el gusto de invitarlos a su boda
          <br />
          el día <strong>{boda.fecha.dia} de {boda.fecha.mes.toLowerCase()}</strong>.
        </p>
        <p className="mensaje__cita">
          “El amor es paciente, es bondadoso…
          <br />
          el amor nunca deja de ser.”
          <span>1 Corintios 13</span>
        </p>
      </Revelar>
    </section>
  );
}
