// Preguntas, respuestas y reportes compartidos entre modulos.
// Hasta que exista la API (tarea T-06) viven en la memoria de la pagina.
import { createContext, useContext, useState } from "react";
import { PREGUNTAS } from "../../datos/datos.js";

const Contexto = createContext(null);

// El siguiente id es uno mas que el mayor que ya existe en la lista
function siguienteId(lista) {
  return lista.reduce((mayor, elemento) => Math.max(mayor, elemento.id), 0) + 1;
}

export function ProveedorPreguntas({ children }) {
  const [preguntas, setPreguntas] = useState(PREGUNTAS);
  const [reportes, setReportes] = useState([]);

  function buscarPregunta(id) {
    return preguntas.find((p) => p.id === Number(id));
  }

  // La pregunta nueva queda de primera y abierta
  function agregarPregunta({ titulo, cuerpo, temas, usuario }) {
    const nueva = {
      id: siguienteId(preguntas),
      titulo: titulo.trim(),
      cuerpo: cuerpo.trim(),
      estado: "abierta",
      fecha: new Date().toISOString(),
      usuario,
      temas,
      respuestas: [],
    };
    setPreguntas([nueva, ...preguntas]);
    return nueva;
  }

  function agregarRespuesta(preguntaId, usuario, cuerpo) {
    setPreguntas(
      preguntas.map((p) => {
        if (p.id !== preguntaId) return p;
        const nueva = { id: siguienteId(p.respuestas), usuario, fecha: new Date().toISOString(), cuerpo: cuerpo.trim() };
        return { ...p, respuestas: [...p.respuestas, nueva] };
      })
    );
  }

  function agregarReporte(preguntaId, usuario, motivo) {
    const nuevo = { id: siguienteId(reportes), preguntaId, usuario, motivo, fecha: new Date().toISOString() };
    setReportes([...reportes, nuevo]);
  }

  const valor = { preguntas, reportes, buscarPregunta, agregarPregunta, agregarRespuesta, agregarReporte };
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function usePreguntas() {
  return useContext(Contexto);
}
