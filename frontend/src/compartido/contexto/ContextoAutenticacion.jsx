// Sesion compartida entre modulos: quien entro y las cuentas de prueba.
import { createContext, useContext, useState } from "react";
import { USUARIOS_PRUEBA } from "../../datos/datos.js";

const Contexto = createContext(null);

export function ProveedorAutenticacion({ children }) {
  const [cuentas, setCuentas] = useState(USUARIOS_PRUEBA);
  const [usuario, setUsuario] = useState(null); // null = nadie ha entrado

  // La contrasena no se guarda ni se verifica: eso lo hara el backend (tarea T-07)
  function registrar(nombre, correo) {
    const usuarioRepetido = cuentas.some((c) => c.usuario.toLowerCase() === nombre.toLowerCase());
    if (usuarioRepetido) return { ok: false, error: "Ese usuario ya existe." };

    const correoRepetido = cuentas.some((c) => c.email.toLowerCase() === correo.toLowerCase());
    if (correoRepetido) return { ok: false, error: "Ya existe una cuenta con ese correo." };

    const nueva = { id: cuentas.length + 1, usuario: nombre, email: correo };
    setCuentas([...cuentas, nueva]);
    setUsuario(nueva);
    return { ok: true };
  }

  function entrar(dato) {
    const buscado = dato.trim().toLowerCase();
    const encontrada = cuentas.find((c) => c.usuario.toLowerCase() === buscado || c.email.toLowerCase() === buscado);
    if (!encontrada) return { ok: false, error: "No encontramos esa cuenta. Puedes crearla en Registrarse." };

    setUsuario(encontrada);
    return { ok: true, usuario: encontrada.usuario };
  }

  function salir() {
    setUsuario(null);
  }

  return <Contexto.Provider value={{ usuario, registrar, entrar, salir }}>{children}</Contexto.Provider>;
}

export function useAutenticacion() {
  return useContext(Contexto);
}
