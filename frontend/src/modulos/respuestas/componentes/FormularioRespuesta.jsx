// Formulario para responder (RF-04). Valida el texto y se lo entrega a la pagina con "alEnviar".
import { useState } from "react";
import Boton from "../../../compartido/componentes/Boton.jsx";
import CampoTexto from "../../../compartido/componentes/CampoTexto.jsx";
import { validarRespuesta } from "../../../compartido/utilidades/validaciones.js";

export default function FormularioRespuesta({ alEnviar }) {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    const mensaje = validarRespuesta(texto);
    setError(mensaje);
    if (mensaje !== "") return;

    alEnviar(texto);
    setTexto("");
  }

  return (
    <form className="FormularioRespuesta" onSubmit={enviar} noValidate>
      <CampoTexto
        id="CampoRespuesta"
        etiqueta="Tu respuesta"
        filas={3}
        valor={texto}
        alCambiar={setTexto}
        error={error}
        maxLength={2500}
        placeholder="Escribe tu respuesta"
      />
      <div className="AccionesRespuesta">
        <Boton tipo="submit">Responder</Boton>
      </div>
    </form>
  );
}
