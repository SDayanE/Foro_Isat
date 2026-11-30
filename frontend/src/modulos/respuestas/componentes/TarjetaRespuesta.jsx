// Una respuesta dentro de la pagina de una pregunta (RF-04). Solo muestra; no guarda nada.
import { haceCuanto } from "../../../compartido/utilidades/formatos.js";

export default function TarjetaRespuesta({ respuesta }) {
  return (
    <article className="TarjetaRespuesta">
      <div className="MetaRespuesta">
        <strong className="NombreUsuario">{respuesta.usuario}</strong>
        <span>{haceCuanto(respuesta.fecha)}</span>
      </div>
      <p className="TextoRespuesta">{respuesta.cuerpo}</p>
    </article>
  );
}
