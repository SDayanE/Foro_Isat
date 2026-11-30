// Aviso pequeno abajo a la derecha. El mensaje llega en el "state" de la navegacion:
// navigate("/", { state: { aviso: "Texto" } }).
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function Notificacion() {
  const ubicacion = useLocation();
  const mensaje = ubicacion.state && ubicacion.state.aviso ? ubicacion.state.aviso : "";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (mensaje === "") {
      setVisible(false);
      return undefined;
    }
    setVisible(true);
    const temporizador = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(temporizador);
  }, [ubicacion.key, mensaje]);

  return (
    <div className={visible ? "Notificacion Visible" : "Notificacion"} role="status" aria-live="polite">
      {mensaje}
    </div>
  );
}
