// Reglas de validacion de los formularios. Cada funcion devuelve el texto del error,
// o "" si el dato es correcto. Los limites son los del plan tecnico y la base de datos.

const PATRON_USUARIO = /^[A-Za-z0-9._-]{3,50}$/;
const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Devuelve el error si el texto (sin espacios sobrantes) no tiene el largo permitido
function validarLargo(texto, minimo, maximo, mensaje) {
  const largo = texto.trim().length;
  return largo < minimo || largo > maximo ? mensaje : "";
}

export function validarUsuario(texto) {
  return PATRON_USUARIO.test(texto.trim())
    ? ""
    : "El usuario debe tener de 3 a 50 caracteres: letras, números, punto, guion o guion bajo.";
}

export function validarCorreo(texto) {
  const correo = texto.trim();
  if (correo === "") return "Escribe tu correo.";
  if (correo.length > 150 || !PATRON_CORREO.test(correo)) return "Escribe un correo válido.";
  return "";
}

export function validarClave(texto) {
  return texto.length < 8 ? "La contraseña debe tener al menos 8 caracteres." : "";
}

export function validarConfirmacion(clave, confirmacion) {
  if (confirmacion === "") return "Confirma tu contraseña.";
  return clave === confirmacion ? "" : "Las contraseñas no coinciden.";
}

// Para los campos que solo deben estar llenos (por ejemplo, los de Entrar)
export function validarObligatorio(texto, descripcion) {
  return texto.trim() === "" ? "Escribe " + descripcion + "." : "";
}

export function validarTitulo(texto) {
  return validarLargo(texto, 12, 150, "El título debe tener de 12 a 150 caracteres.");
}

export function validarCuerpo(texto) {
  return validarLargo(texto, 20, 4000, "La descripción debe tener de 20 a 4000 caracteres.");
}

export function validarRespuesta(texto) {
  return validarLargo(texto, 5, 2500, "La respuesta debe tener de 5 a 2500 caracteres.");
}

// Una pregunta lleva de 1 a 5 temas
export function validarTemas(elegidos) {
  return elegidos.length < 1 || elegidos.length > 5 ? "Elige de 1 a 5 temas." : "";
}

export function validarMotivo(motivo, motivosPermitidos) {
  return motivosPermitidos.includes(motivo) ? "" : "Selecciona un motivo.";
}

// true si algun campo del objeto de errores tiene un mensaje
export function hayErrores(errores) {
  return Object.values(errores).some((mensaje) => mensaje !== "");
}
