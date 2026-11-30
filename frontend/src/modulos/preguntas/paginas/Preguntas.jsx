// Todas las preguntas (RF-03). Aqui funciona el buscador:
// lo que se escribio llega en la direccion (#/preguntas?q=texto)
import { Link, useSearchParams } from "react-router-dom";
import { usePreguntas } from "../../../compartido/contexto/ContextoPreguntas.jsx";
import ListaPreguntas from "../../../compartido/componentes/ListaPreguntas.jsx";
import { plural } from "../../../compartido/utilidades/formatos.js";

// Pasa el texto a minusculas y le quita las tildes (asi "logica" encuentra "Lógica")
function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function Preguntas() {
  const [parametros] = useSearchParams();
  const { preguntas } = usePreguntas();
  const buscado = parametros.get("q") || "";

  // Nos quedamos solo con las preguntas que contienen el texto buscado
  // (en titulo, descripcion, usuario, temas o respuestas)
  const encontradas = preguntas.filter((p) => {
    const textoDePregunta = [p.titulo, p.cuerpo, p.usuario, ...p.temas, ...p.respuestas.map((r) => r.cuerpo)].join(" ");
    return normalizar(textoDePregunta).includes(normalizar(buscado));
  });

  return (
    <section>
      <Link className="EnlaceVolver" to="/">‹ Volver a los temas</Link>
      <div className="EncabezadoVista">
        <h1>{buscado === "" ? "Todas las preguntas" : "Resultados para «" + buscado + "»"}</h1>
        <p>{plural(encontradas.length, "pregunta", "preguntas")}</p>
      </div>
      <ListaPreguntas
        key={buscado}
        preguntas={encontradas}
        tituloVacio="Sin resultados"
        textoVacio="Prueba con otras palabras."
      />
    </section>
  );
}
