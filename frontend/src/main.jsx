// Punto de entrada: aqui React se conecta con el div "root" del index.html
import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import { ProveedorAutenticacion } from "./compartido/contexto/ContextoAutenticacion.jsx";
import { ProveedorPreguntas } from "./compartido/contexto/ContextoPreguntas.jsx";
import "./estilos.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* HashRouter: las direcciones quedan como #/preguntas y funcionan sin configurar el servidor */}
    <HashRouter>
      {/* Los proveedores comparten la sesion y las preguntas con todas las paginas */}
      <ProveedorAutenticacion>
        <ProveedorPreguntas>
          <App />
        </ProveedorPreguntas>
      </ProveedorAutenticacion>
    </HashRouter>
  </React.StrictMode>
);
