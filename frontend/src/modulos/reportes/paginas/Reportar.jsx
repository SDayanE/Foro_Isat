// Formulario para reportar una pregunta concreta (RF-05). La direccion lleva el id: /reportar/3
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Boton from "../../../compartido/componentes/Boton.jsx";
import CampoSelect from "../../../compartido/componentes/CampoSelect.jsx";
import { useAutenticacion } from "../../../compartido/contexto/ContextoAutenticacion.jsx";
import { usePreguntas } from "../../../compartido/contexto/ContextoPreguntas.jsx";
import { validarMotivo } from "../../../compartido/utilidades/validaciones.js";
import { MOTIVOS_REPORTE } from "../../../datos/datos.js";

export default function Reportar() {
  const { id } = useParams();
  const irA = useNavigate();
  const { usuario } = useAutenticacion();
  const { buscarPregunta, agregarReporte } = usePreguntas();
  const [motivo, setMotivo] = useState("");
  const [error, setError] = useState("");
  const pregunta = buscarPregunta(id);

  if (!pregunta) {
    return (
      <section className="EstadoVacio">
        <h2>Esa pregunta no existe</h2>
        <Boton variante="secundario" a="/preguntas">Ver todas las preguntas</Boton>
      </section>
    );
  }

  function enviar(evento) {
    evento.preventDefault();
    const mensaje = validarMotivo(motivo, MOTIVOS_REPORTE);
    setError(mensaje);
    if (mensaje !== "") return;

    agregarReporte(pregunta.id, usuario.usuario, motivo);
    irA("/pregunta/" + pregunta.id, { state: { aviso: "Reporte enviado. Gracias por avisar." } });
  }

  return (
    <section className="TarjetaFormulario">
      <div className="EncabezadoVista">
        <h1>Reportar publicación</h1>
        <p>Pregunta: «{pregunta.titulo}»</p>
      </div>
      <form className="Formulario" onSubmit={enviar} noValidate>
        <CampoSelect
          id="CampoMotivo"
          etiqueta="Motivo"
          opciones={MOTIVOS_REPORTE}
          valor={motivo}
          alCambiar={setMotivo}
          error={error}
          textoInicial="Selecciona un motivo"
        />
        <div className="AccionesFormulario">
          <Boton variante="secundario" a={"/pregunta/" + pregunta.id}>Cancelar</Boton>
          <Boton tipo="submit">Enviar reporte</Boton>
        </div>
      </form>
    </section>
  );
}
