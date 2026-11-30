// Mensaje de error de todo un formulario (por ejemplo, "Ese usuario ya existe").
export default function MensajeError({ texto }) {
  if (!texto) return null;
  return <p className="ErrorFormulario" role="alert">{texto}</p>;
}
