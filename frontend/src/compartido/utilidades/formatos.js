// Funciones pequenas para mostrar textos: plurales, fechas y estados de una pregunta.

// "1 pregunta" o "3 preguntas"
export function plural(numero, uno, varios) {
  return numero + " " + (numero === 1 ? uno : varios);
}

// Convierte una fecha en "hace 5 min", "hace 2 h", etc.
export function haceCuanto(fecha) {
  const minutos = Math.floor((Date.now() - new Date(fecha).getTime()) / 60000);
  if (minutos < 1) return "hace un momento";
  if (minutos < 60) return "hace " + minutos + " min";
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return "hace " + horas + " h";
  const dias = Math.floor(horas / 24);
  return "hace " + dias + (dias === 1 ? " día" : " días");
}

// La base guarda el estado en minuscula; en pantalla se muestra con mayuscula
export function textoEstado(estado) {
  return estado === "resuelta" ? "Resuelta" : "Abierta";
}

export function claseEstado(estado) {
  return estado === "resuelta" ? "EstadoResuelta" : "EstadoAbierta";
}
