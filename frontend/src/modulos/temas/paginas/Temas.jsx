// Pagina de inicio (RF-02): las tarjetas de los temas con su cantidad de preguntas
import { Link } from "react-router-dom";
import { TEMAS } from "../../../datos/datos.js";
import { usePreguntas } from "../../../compartido/contexto/ContextoPreguntas.jsx";

export default function Temas() {
  const { preguntas } = usePreguntas();

  // Cuenta cuantas preguntas tiene un tema (cambia cuando alguien publica una pregunta)
  function contar(nombre) {
    return preguntas.filter((p) => p.temas.includes(nombre)).length;
  }

  // Los temas con mas preguntas aparecen primero
  const ordenados = [...TEMAS].sort((a, b) => contar(b.nombre) - contar(a.nombre) || a.nombre.localeCompare(b.nombre));

  return (
    <section>
      <div className="EncabezadoVista">
        <h1>Temas</h1>
        <p>Elige un tema para ver sus preguntas.</p>
      </div>
      <div className="RejillaTemas">
        {ordenados.map((tema) => {
          const cantidad = contar(tema.nombre);
          return (
            <Link
              key={tema.id}
              className={cantidad === 0 ? "TarjetaTema SinPreguntas" : "TarjetaTema"}
              to={"/tema/" + tema.id}
            >
              <span className="NombreTema">{tema.nombre}</span>
              <span className="CantidadTema">
                {cantidad}<small>{cantidad === 1 ? "pregunta" : "preguntas"}</small>
              </span>
            </Link>
          );
        })}
      </div>
      <p className="NotaFormulario">
        <Link className="EnlaceVolver" to="/preguntas">Ver todas las preguntas</Link>
      </p>
    </section>
  );
}
