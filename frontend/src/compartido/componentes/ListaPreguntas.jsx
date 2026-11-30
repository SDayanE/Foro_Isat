// Lista de preguntas con pestanas (filtro) y orden. La usan Tema y Preguntas.
import { useState } from "react";
import TarjetaPregunta from "./TarjetaPregunta.jsx";
import Boton from "./Boton.jsx";

const FILTROS = [
  { id: "todas", texto: "Todas" },
  { id: "sinRespuesta", texto: "Sin respuesta" },
  { id: "resueltas", texto: "Resueltas" },
];

function filtrar(preguntas, filtro) {
  if (filtro === "sinRespuesta") return preguntas.filter((p) => p.respuestas.length === 0 && p.estado !== "resuelta");
  if (filtro === "resueltas") return preguntas.filter((p) => p.estado === "resuelta");
  return preguntas;
}

// Se copia la lista con [...] para no cambiar el orden de la original
function ordenar(preguntas, orden) {
  const copia = [...preguntas];
  if (orden === "masRespondidas") {
    copia.sort((a, b) => b.respuestas.length - a.respuestas.length);
  } else {
    copia.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  }
  return copia;
}

export default function ListaPreguntas({ preguntas, tituloVacio, textoVacio }) {
  const [filtro, setFiltro] = useState("todas");
  const [orden, setOrden] = useState("recientes");
  const visibles = ordenar(filtrar(preguntas, filtro), orden);

  return (
    <>
      <div className="BarraPreguntas">
        <div className="Pestanas" role="group" aria-label="Filtrar preguntas">
          {FILTROS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={filtro === f.id ? "Pestana Activa" : "Pestana"}
              onClick={() => setFiltro(f.id)}
            >
              {f.texto}
            </button>
          ))}
        </div>
        <label className="SelectorOrdenEtiqueta" htmlFor="SelectorOrden">Ordenar por</label>
        <select className="SelectorOrden" id="SelectorOrden" value={orden} onChange={(e) => setOrden(e.target.value)}>
          <option value="recientes">Más recientes</option>
          <option value="masRespondidas">Más respondidas</option>
        </select>
      </div>

      <div className="ListaPreguntas">
        {visibles.map((p) => <TarjetaPregunta key={p.id} pregunta={p} />)}
      </div>

      {visibles.length === 0 && (
        <div className="EstadoVacio">
          <h2>{tituloVacio}</h2>
          <p>{textoVacio}</p>
          <Boton variante="secundario" a="/">Volver a los temas</Boton>
        </div>
      )}
    </>
  );
}
