// Formulario para crear cuenta (RF-01). Valida cada campo y revisa usuario y correo repetidos.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Boton from "../../../compartido/componentes/Boton.jsx";
import CampoTexto from "../../../compartido/componentes/CampoTexto.jsx";
import MensajeError from "../../../compartido/componentes/MensajeError.jsx";
import { useAutenticacion } from "../../../compartido/contexto/ContextoAutenticacion.jsx";
import { hayErrores, validarClave, validarConfirmacion, validarCorreo, validarUsuario } from "../../../compartido/utilidades/validaciones.js";

export default function Registro() {
  const irA = useNavigate();
  const { registrar } = useAutenticacion();
  // Un solo objeto guarda lo que se escribio en los cuatro campos
  const [campos, setCampos] = useState({ usuario: "", correo: "", clave: "", clave2: "" });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");

  function cambiar(nombre, valor) {
    setCampos({ ...campos, [nombre]: valor });
  }

  function enviar(evento) {
    evento.preventDefault();
    const nuevosErrores = {
      usuario: validarUsuario(campos.usuario),
      correo: validarCorreo(campos.correo),
      clave: validarClave(campos.clave),
      clave2: validarConfirmacion(campos.clave, campos.clave2),
    };
    setErrores(nuevosErrores);
    setErrorGeneral("");
    if (hayErrores(nuevosErrores)) return;

    const nombre = campos.usuario.trim();
    const resultado = registrar(nombre, campos.correo.trim());
    if (!resultado.ok) {
      setErrorGeneral(resultado.error);
      return;
    }
    irA("/", { state: { aviso: "Cuenta creada. Bienvenido, " + nombre + "." } });
  }

  return (
    <section className="TarjetaFormulario">
      <div className="EncabezadoVista">
        <h1>Crear cuenta</h1>
        <p>Tu cuenta tendrá el rol de aprendiz.</p>
      </div>
      <form className="Formulario" onSubmit={enviar} noValidate>
        <CampoTexto
          id="RegistroUsuario"
          etiqueta="Usuario"
          ayuda="De 3 a 50 caracteres: letras, números, punto, guion o guion bajo."
          valor={campos.usuario}
          alCambiar={(valor) => cambiar("usuario", valor)}
          error={errores.usuario}
          maxLength={50}
          autoComplete="username"
        />
        <CampoTexto
          id="RegistroCorreo"
          etiqueta="Correo electrónico"
          tipo="email"
          valor={campos.correo}
          alCambiar={(valor) => cambiar("correo", valor)}
          error={errores.correo}
          maxLength={150}
          autoComplete="email"
        />
        <CampoTexto
          id="RegistroClave"
          etiqueta="Contraseña"
          ayuda="Mínimo 8 caracteres."
          tipo="password"
          valor={campos.clave}
          alCambiar={(valor) => cambiar("clave", valor)}
          error={errores.clave}
          maxLength={100}
          autoComplete="new-password"
        />
        <CampoTexto
          id="RegistroClave2"
          etiqueta="Confirmar contraseña"
          tipo="password"
          valor={campos.clave2}
          alCambiar={(valor) => cambiar("clave2", valor)}
          error={errores.clave2}
          maxLength={100}
          autoComplete="new-password"
        />
        <MensajeError texto={errorGeneral} />
        <p className="NotaFormulario">Versión de prueba: la cuenta vive solo mientras la página está abierta. La contraseña se guardará con el backend.</p>
        <div className="AccionesFormulario">
          <Boton variante="texto" a="/entrar">Ya tengo cuenta</Boton>
          <Boton tipo="submit">Crear cuenta</Boton>
        </div>
      </form>
    </section>
  );
}
