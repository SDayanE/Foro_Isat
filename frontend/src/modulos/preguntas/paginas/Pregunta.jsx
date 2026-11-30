// Una pregunta completa con sus respuestas (RF-03 y RF-04). La pregunta sale de la direccion (/pregunta/3)
import { Link, useLocation, useParams } from "react-router-dom";
import Boton from "../../../compartido/componentes/Boton.jsx";
import { useAutenticacion } from "../../../compartido/contexto/ContextoAutenticacion.jsx";
import { usePreguntas } from "../../../compartido/contexto/ContextoPreguntas.jsx";
import { claseEstado, haceCuanto, plural, textoEstado } from "../../../compartido/utilidades/formatos.js";
import { idDelTema } from "../../../datos/datos.js";
import FormularioRespuesta from "../../respuestas/componentes/FormularioRespuesta.jsx";
import TarjetaRespuesta from "../../respuestas/componentes/TarjetaRespuesta.jsx";

export default function Pregunta() {
  const { id } = useParams();
  const ubicacion = useLocation();
  const { usuario } = useAutenticacion();
  const { buscarPregunta, agregarRespuesta } = usePreguntas();
  const pregunta = buscarPregunta(id);

  if (!pregunta) {
    return (
      <section className="EstadoVacio">
        <h2>Esa pregunta no existe</h2>
        <Boton variante="secundario" a="/preguntas">Ver todas las preguntas</Boton>
      </section>
    );
  }

  // La respuesta se guarda a nombre de quien tiene la sesion abierta
  function responder(texto) {
    agregarRespuesta(pregunta.id, usuario.usuario, texto);
  }

  return (
    <>
      <Link className="EnlaceVolver" to="/preguntas">‹ Volver a las preguntas</Link>

      <article className="ContenidoDetalle">
        <div className="DetalleMeta">
          <strong className="NombreUsuario">{pregunta.usuario}</strong>
          <span>{haceCuanto(pregunta.fecha)}</span>
          <span className={"EstadoPregunta " + claseEstado(pregunta.estado)}>{textoEstado(pregunta.estado)}</span>
        </div>
        <h1 className="TituloDetallePagina">{pregunta.titulo}</h1>
        <p className="CuerpoDetalle">{pregunta.cuerpo}</p>
        <div className="EtiquetasPregunta">
          {pregunta.temas.map((tema) => (
            <Link key={tema} className="Etiqueta" to={"/tema/" + idDelTema(tema)}>{tema}</Link>
          ))}
        </div>
        <div className="AccionesDetalle">
          <Link className="AccionReporte" to={"/reportar/" + pregunta.id}>Reportar</Link>
        </div>
      </article>

      <section className="SeccionRespuestas">
        <div className="TituloRespuestas">
          <h2>Respuestas</h2>
          <span>{plural(pregunta.respuestas.length, "respuesta", "respuestas")}</span>
        </div>

        <div className="ListaRespuestas">
          {pregunta.respuestas.length === 0 && <p className="RespuestaVacia">Todavía no hay respuestas.</p>}
          {pregunta.respuestas.map((r) => <TarjetaRespuesta key={r.id} respuesta={r} />)}
        </div>

        {usuario ? (
          <FormularioRespuesta alEnviar={responder} />
        ) : (
          <p className="NotaFormulario">
            Para responder, <Link to="/entrar" state={{ desde: ubicacion.pathname }}>entra a tu cuenta</Link> o <Link to="/registro">crea una</Link>.
          </p>
        )}
      </section>
    </>
  );
}
