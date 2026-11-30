// Pagina de aviso. Tambien se usa cuando una direccion no existe.
import Boton from "../componentes/Boton.jsx";

export default function Gracias({ titulo = "Listo", texto = "La acción se completó." }) {
  return (
    <section className="EstadoVacio">
      <h1>{titulo}</h1>
      <p>{texto}</p>
      <Boton a="/">Volver al inicio</Boton>
    </section>
  );
}
