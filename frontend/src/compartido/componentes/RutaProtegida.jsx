// Deja ver la pagina solo si hay sesion; si no, lleva a Entrar y recuerda a donde volver.
import { Navigate, useLocation } from "react-router-dom";
import { useAutenticacion } from "../contexto/ContextoAutenticacion.jsx";

export default function RutaProtegida({ children }) {
  const { usuario } = useAutenticacion();
  const ubicacion = useLocation();

  if (!usuario) {
    return <Navigate to="/entrar" replace state={{ aviso: "Entra o crea una cuenta para continuar.", desde: ubicacion.pathname }} />;
  }
  return children;
}
