// Pagina de un tema (RF-02): sus preguntas. El tema sale de la direccion (/tema/sql)
import { Link, useParams } from "react-router-dom";
import { TEMAS } from "../../../datos/datos.js";
import { usePreguntas } from "../../../compartido/contexto/ContextoPreguntas.jsx";
import ListaPreguntas from "../../../compartido/componentes/ListaPreguntas.jsx";
import Boton from "../../../compartido/componentes/Boton.jsx";
import { plural } from "../../../compartido/utilidades/formatos.js";

export default function Tema() {
  const { temaId } = useParams(); // lee la parte ":temaId" de la direccion
  const { preguntas } = usePreguntas();
  const tema = TEMAS.find((t) => t.id === temaId);

  if (!tema) {
    return (
      <section className="EstadoVacio">
        <h2>Ese tema no existe</h2>
        <Boton variante="secundario" a="/">Volver a los temas</Boton>
      </section>
    );
  }

  const delTema = preguntas.filter((p) => p.temas.includes(tema.nombre));

  return (
    <section>
      <Link className="EnlaceVolver" to="/">‹ Volver a los temas</Link>
      <div className="EncabezadoVista">
        <h1>{tema.nombre}</h1>
        <p>{plural(delTema.length, "pregunta", "preguntas")}</p>
      </div>
      {/* key: al cambiar de tema, los filtros vuelven a "Todas" */}
      <ListaPreguntas
        key={tema.id}
        preguntas={delTema}
        tituloVacio="Aún no hay preguntas en este tema"
        textoVacio="Puedes publicar la primera con el botón Preguntar."
      />
    </section>
  );
}
