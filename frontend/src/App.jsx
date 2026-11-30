// Aqui se decide que pagina se muestra segun la direccion (todas las rutas en un solo lugar).
// Cada <Route> es una pagina; el ":id" y ":temaId" son partes que cambian.
import { Routes, Route } from "react-router-dom";
import Cabecera from "./compartido/componentes/Cabecera.jsx";
import Notificacion from "./compartido/componentes/Notificacion.jsx";
import RutaProtegida from "./compartido/componentes/RutaProtegida.jsx";
import Gracias from "./compartido/paginas/Gracias.jsx";
import Entrar from "./modulos/autenticacion/paginas/Entrar.jsx";
import Registro from "./modulos/autenticacion/paginas/Registro.jsx";
import Temas from "./modulos/temas/paginas/Temas.jsx";
import Tema from "./modulos/temas/paginas/Tema.jsx";
import Preguntas from "./modulos/preguntas/paginas/Preguntas.jsx";
import Pregunta from "./modulos/preguntas/paginas/Pregunta.jsx";
import NuevaPregunta from "./modulos/preguntas/paginas/NuevaPregunta.jsx";
import Reportar from "./modulos/reportes/paginas/Reportar.jsx";

export default function App() {
  return (
    <>
      {/* La cabecera y el aviso van fuera de las rutas: se ven en todas las paginas */}
      <Cabecera />
      <main className="Principal">
        <Routes>
          <Route path="/" element={<Temas />} />
          <Route path="/tema/:temaId" element={<Tema />} />
          <Route path="/preguntas" element={<Preguntas />} />
          <Route path="/pregunta/:id" element={<Pregunta />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/registro" element={<Registro />} />
          {/* Preguntar y reportar piden haber entrado */}
          <Route path="/nueva-pregunta" element={<RutaProtegida><NuevaPregunta /></RutaProtegida>} />
          <Route path="/reportar/:id" element={<RutaProtegida><Reportar /></RutaProtegida>} />
          <Route path="*" element={<Gracias titulo="Página no encontrada" texto="Esa dirección no existe." />} />
        </Routes>
      </main>
      <Notificacion />
    </>
  );
}
