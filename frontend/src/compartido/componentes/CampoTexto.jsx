// Campo de formulario reutilizable: etiqueta, ayuda, entrada y error.
// Con "filas" se dibuja un area de texto; sin "filas", un campo de una linea.
// El tipo cambia el comportamiento: text, email, password.
export default function CampoTexto({ id, etiqueta, ayuda, tipo = "text", valor, alCambiar, error = "", maxLength, filas, placeholder, autoComplete }) {
  const idError = id + "Error";
  const propiedades = {
    id,
    value: valor,
    maxLength,
    placeholder,
    autoComplete,
    onChange: (evento) => alCambiar(evento.target.value),
    "aria-invalid": error !== "",
    "aria-describedby": error !== "" ? idError : undefined,
  };

  return (
    <>
      <label htmlFor={id}>
        {etiqueta}
        {ayuda && <small>{ayuda}</small>}
      </label>
      {filas ? <textarea rows={filas} {...propiedades} /> : <input type={tipo} {...propiedades} />}
      {error !== "" && <p className="ErrorCampo" id={idError} role="alert">{error}</p>}
    </>
  );
}
