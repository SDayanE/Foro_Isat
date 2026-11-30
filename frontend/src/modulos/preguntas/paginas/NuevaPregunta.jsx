// Formulario para publicar una pregunta (RF-03). Esta pagina exige haber entrado (RutaProtegida).
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Boton from "../../../compartido/componentes/Boton.jsx";
import CampoTexto from "../../../compartido/componentes/CampoTexto.jsx";
import { useAutenticacion } from "../../../compartido/contexto/ContextoAutenticacion.jsx";
import { usePreguntas } from "../../../compartido/contexto/ContextoPreguntas.jsx";
import { hayErrores, validarCuerpo, validarTemas, validarTitulo } from "../../../compartido/utilidades/validaciones.js";
import { TEMAS } from "../../../datos/datos.js";
import SelectorTemas from "../componentes/SelectorTemas.jsx";

export default function NuevaPregunta() {
  const irA = useNavigate();
  const { usuario } = useAutenticacion();
  const { agregarPregunta } = usePreguntas();
  const [titulo, setTitulo] = useState("");
  const [cuerpo, setCuerpo] = useState("");
  const [elegidos, setElegidos] = useState([]); // nombres de los temas marcados
  const [errores, setErrores] = useState({});

  // Marca o desmarca un tema (maximo 5)
  function alternarTema(nombre) {
    if (elegidos.includes(nombre)) {
      setElegidos(elegidos.filter((t) => t !== nombre));
      setErrores({ ...errores, temas: "" });
    } else if (elegidos.length >= 5) {
      setErrores({ ...errores, temas: "Elige máximo 5 temas." });
    } else {
      setElegidos([...elegidos, nombre]);
      setErrores({ ...errores, temas: "" });
    }
  }

  function enviar(evento) {
    evento.preventDefault();
    const nuevosErrores = {
      titulo: validarTitulo(titulo),
      cuerpo: validarCuerpo(cuerpo),
      temas: validarTemas(elegidos),
    };
    setErrores(nuevosErrores);
    if (hayErrores(nuevosErrores)) return;

    const nueva = agregarPregunta({ titulo, cuerpo, temas: elegidos, usuario: usuario.usuario });
    irA("/pregunta/" + nueva.id, { state: { aviso: "Pregunta publicada." } });
  }

  return (
    <section className="TarjetaFormulario TarjetaAncha">
      <div className="EncabezadoVista">
        <h1>Nueva pregunta</h1>
        <p>Explica qué intentaste y qué resultado obtuviste.</p>
      </div>
      <form className="Formulario" onSubmit={enviar} noValidate>
        <CampoTexto
          id="CampoTitulo"
          etiqueta="Título"
          ayuda="De 12 a 150 caracteres."
          valor={titulo}
          alCambiar={setTitulo}
          error={errores.titulo}
          maxLength={150}
          placeholder="Ej. ¿Cómo relaciono dos tablas en MySQL?"
        />
        <CampoTexto
          id="CampoCuerpo"
          etiqueta="Descripción"
          ayuda="De 20 a 4000 caracteres."
          filas={5}
          valor={cuerpo}
          alCambiar={setCuerpo}
          error={errores.cuerpo}
          maxLength={4000}
          placeholder="Estoy intentando..., ya probé..., pero ocurre que..."
        />
        <SelectorTemas temas={TEMAS} elegidos={elegidos} alAlternar={alternarTema} error={errores.temas} />
        <div className="AccionesFormulario">
          <Boton variante="secundario" a="/">Cancelar</Boton>
          <Boton tipo="submit">Publicar</Boton>
        </div>
      </form>
    </section>
  );
}
