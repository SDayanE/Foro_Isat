// Lista desplegable reutilizable con etiqueta y error.
export default function CampoSelect({ id, etiqueta, opciones, valor, alCambiar, error = "", textoInicial = "Selecciona una opción" }) {
  const idError = id + "Error";

  return (
    <>
      <label htmlFor={id}>{etiqueta}</label>
      <select
        id={id}
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
        aria-invalid={error !== ""}
        aria-describedby={error !== "" ? idError : undefined}
      >
        <option value="">{textoInicial}</option>
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>{opcion}</option>
        ))}
      </select>
      {error !== "" && <p className="ErrorCampo" id={idError} role="alert">{error}</p>}
    </>
  );
}
