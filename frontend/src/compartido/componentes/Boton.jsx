// Boton reutilizable. Con "a" se comporta como enlace a otra pagina; sin "a", como boton.
import { Link } from "react-router-dom";

const CLASES = { primario: "BotonPrimario", secundario: "BotonSecundario", texto: "BotonTexto" };

export default function Boton({ variante = "primario", a, state, tipo = "button", alHacerClic, deshabilitado = false, children }) {
  const clase = "Boton " + CLASES[variante];

  if (a) {
    return <Link className={clase} to={a} state={state}>{children}</Link>;
  }
  return (
    <button className={clase} type={tipo} onClick={alHacerClic} disabled={deshabilitado}>
      {children}
    </button>
  );
}
