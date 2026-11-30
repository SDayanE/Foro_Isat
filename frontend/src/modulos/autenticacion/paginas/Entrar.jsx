// Formulario para entrar (RF-01). Valida los campos y busca la cuenta por usuario o correo.
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Boton from "../../../compartido/componentes/Boton.jsx";
import CampoTexto from "../../../compartido/componentes/CampoTexto.jsx";
import MensajeError from "../../../compartido/componentes/MensajeError.jsx";
import { useAutenticacion } from "../../../compartido/contexto/ContextoAutenticacion.jsx";
import { hayErrores, validarObligatorio } from "../../../compartido/utilidades/validaciones.js";

export default function Entrar() {
  const irA = useNavigate();
  const ubicacion = useLocation();
  const { entrar } = useAutenticacion();
  const [dato, setDato] = useState("");
  const [clave, setClave] = useState("");
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");

  // Si venia de una pagina protegida, despues de entrar se vuelve a ella
  const destino = ubicacion.state && ubicacion.state.desde ? ubicacion.state.desde : "/";

  function enviar(evento) {
    evento.preventDefault();
    const nuevosErrores = {
      dato: validarObligatorio(dato, "tu usuario o tu correo"),
      clave: validarObligatorio(clave, "tu contraseña"),
    };
    setErrores(nuevosErrores);
    setErrorGeneral("");
    if (hayErrores(nuevosErrores)) return;

    const resultado = entrar(dato);
    if (!resultado.ok) {
      setErrorGeneral(resultado.error);
      return;
    }
    irA(destino, { replace: true, state: { aviso: "Hola, " + resultado.usuario + "." } });
  }

  return (
    <section className="TarjetaFormulario">
      <div className="EncabezadoVista">
        <h1>Entrar</h1>
        <p>Usa tu usuario o tu correo.</p>
      </div>
      <form className="Formulario" onSubmit={enviar} noValidate>
        <CampoTexto
          id="AccesoUsuario"
          etiqueta="Usuario o correo"
          valor={dato}
          alCambiar={setDato}
          error={errores.dato}
          maxLength={150}
          autoComplete="username"
        />
        <CampoTexto
          id="AccesoClave"
          etiqueta="Contraseña"
          tipo="password"
          valor={clave}
          alCambiar={setClave}
          error={errores.clave}
          maxLength={100}
          autoComplete="current-password"
        />
        <MensajeError texto={errorGeneral} />
        <p className="NotaFormulario">Para probar: usuario laura.dev (cualquier contraseña). La contraseña se verificará con el backend.</p>
        <div className="AccionesFormulario">
          <Boton variante="texto" a="/registro">Crear cuenta</Boton>
          <Boton tipo="submit">Entrar</Boton>
        </div>
      </form>
    </section>
  );
}
