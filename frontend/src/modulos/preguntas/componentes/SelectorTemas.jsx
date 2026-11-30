// Casillas para elegir los temas de una pregunta. No decide nada: avisa con "alAlternar".
export default function SelectorTemas({ temas, elegidos, alAlternar, error = "" }) {
  return (
    <fieldset className="GrupoTemas">
      <legend>Temas <small>Elige de 1 a 5.</small></legend>
      <div className="ListaTemasFormulario">
        {temas.map((tema) => (
          <label key={tema.id} className="ChipTema">
            <input type="checkbox" checked={elegidos.includes(tema.nombre)} onChange={() => alAlternar(tema.nombre)} />
            <span>{tema.nombre}</span>
          </label>
        ))}
      </div>
      {error !== "" && <p className="ErrorCampo" role="alert">{error}</p>}
    </fieldset>
  );
}
