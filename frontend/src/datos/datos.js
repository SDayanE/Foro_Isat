// Datos de ejemplo del foro. Cuando exista la API (tarea T-06) este archivo se elimina.
// Los campos se llaman como en la base de datos: estado en minuscula, fecha y cuerpo.

// Los temas. "id" es lo que aparece en la direccion (#/tema/sql)
export const TEMAS = [
  { id: "apis", nombre: "APIs" },
  { id: "backend", nombre: "Backend" },
  { id: "bases-de-datos", nombre: "Bases de datos" },
  { id: "frontend", nombre: "Frontend" },
  { id: "git", nombre: "Git" },
  { id: "html-css", nombre: "HTML y CSS" },
  { id: "javascript", nombre: "JavaScript" },
  { id: "logica", nombre: "Lógica" },
  { id: "python", nombre: "Python" },
  { id: "sql", nombre: "SQL" },
];

// Los cinco motivos que acepta el CHECK de la tabla reportes
export const MOTIVOS_REPORTE = [
  "Spam o autopromocion",
  "Contenido ofensivo",
  "Informacion peligrosa o privada",
  "No corresponde al tema",
  "Otro motivo",
];

// Cuentas de prueba: sirven para probar Entrar y para detectar usuarios repetidos
const NOMBRES_DE_PRUEBA = [
  "laura.dev", "mateo.codes", "dayana_sql", "andres.db", "niko.dev", "pixelconcafe", "santi_git",
  "vale.builds", "maria.query", "joaquin_db", "devprincipiante", "logica_en_proceso", "cata.alg",
];

export const USUARIOS_PRUEBA = NOMBRES_DE_PRUEBA.map((nombre, indice) => ({
  id: indice + 1,
  usuario: nombre,
  email: nombre + "@ejemplo.com",
}));

// Una fecha de hace N minutos, para que las preguntas de ejemplo tengan fecha real
function haceMinutos(minutos) {
  return new Date(Date.now() - minutos * 60000).toISOString();
}

// Las preguntas. "temas" guarda los nombres de los temas de cada pregunta.
export const PREGUNTAS = [
  {
    id: 1,
    titulo: "¿Cuándo conviene usar async/await en lugar de then()?",
    cuerpo: "Estoy empezando a consumir una API y veo ejemplos con .then() y otros con async/await. ¿Hay alguna regla para decidir cuál usar?",
    estado: "abierta",
    fecha: haceMinutos(24),
    usuario: "laura.dev",
    temas: ["JavaScript", "APIs", "Lógica"],
    respuestas: [
      { id: 1, usuario: "mateo.codes", fecha: haceMinutos(15), cuerpo: "Las dos usan promesas. async/await suele ser más fácil de leer cuando hay varias llamadas seguidas, y los errores se manejan con try/catch." },
    ],
  },
  {
    id: 2,
    titulo: "¿Por qué necesito una tabla intermedia en una relación muchos a muchos?",
    cuerpo: "Una publicación puede tener varias etiquetas y una etiqueta puede estar en muchas publicaciones. ¿Cómo se representa eso en MySQL?",
    estado: "resuelta",
    fecha: haceMinutos(70),
    usuario: "dayana_sql",
    temas: ["Bases de datos", "SQL"],
    respuestas: [
      { id: 1, usuario: "andres.db", fecha: haceMinutos(54), cuerpo: "Crea una tabla como contenido_etiquetas con contenido_id y etiquetas_id. Juntos forman la clave primaria, así no se repite la misma etiqueta en una publicación." },
      { id: 2, usuario: "niko.dev", fecha: haceMinutos(42), cuerpo: "Para consultarlo haces un JOIN entre las tres tablas." },
    ],
  },
  {
    id: 3,
    titulo: "Mi diseño se desborda en el celular pero en el computador se ve bien",
    cuerpo: "Hice una tarjeta con CSS Grid. Cuando la pantalla baja de 500 px aparece una barra de desplazamiento horizontal. ¿Qué debo revisar primero?",
    estado: "abierta",
    fecha: haceMinutos(132),
    usuario: "pixelconcafe",
    temas: ["Frontend", "HTML y CSS"],
    respuestas: [],
  },
  {
    id: 4,
    titulo: "¿Cómo resuelvo un conflicto de merge en Git sin perder cambios?",
    cuerpo: "Dos personas modificamos el mismo archivo y Git muestra un conflicto. No quiero perder los cambios de ninguna rama.",
    estado: "resuelta",
    fecha: haceMinutos(310),
    usuario: "santi_git",
    temas: ["Git"],
    respuestas: [
      { id: 1, usuario: "vale.builds", fecha: haceMinutos(284), cuerpo: "Abre el archivo, busca las marcas del conflicto y deja la versión correcta. Luego usa git add y termina el merge." },
    ],
  },
  {
    id: 5,
    titulo: "Diferencia entre INNER JOIN y LEFT JOIN",
    cuerpo: "Si tengo usuarios y publicaciones, ¿cómo consulto también a los usuarios que todavía no han publicado nada?",
    estado: "abierta",
    fecha: haceMinutos(490),
    usuario: "maria.query",
    temas: ["Bases de datos", "SQL"],
    respuestas: [
      { id: 1, usuario: "joaquin_db", fecha: haceMinutos(400), cuerpo: "INNER JOIN solo muestra lo que coincide en las dos tablas. LEFT JOIN muestra todo lo de la tabla izquierda; si no hay coincidencia, queda NULL. Usa usuarios LEFT JOIN contenido." },
    ],
  },
  {
    id: 6,
    titulo: "¿Cómo organizo los archivos de un proyecto pequeño de JavaScript?",
    cuerpo: "Estoy pasando de un solo HTML a separar estilos y lógica. ¿Qué estructura sencilla me recomiendan?",
    estado: "abierta",
    fecha: haceMinutos(720),
    usuario: "devprincipiante",
    temas: ["JavaScript", "Frontend"],
    respuestas: [],
  },
  {
    id: 7,
    titulo: "No entiendo cuándo termina una función recursiva",
    cuerpo: "Veo una función que se llama a sí misma, pero me cuesta encontrar el caso base. ¿Cómo lo identifico?",
    estado: "abierta",
    fecha: haceMinutos(1120),
    usuario: "logica_en_proceso",
    temas: ["Lógica", "Python"],
    respuestas: [
      { id: 1, usuario: "cata.alg", fecha: haceMinutos(940), cuerpo: "El caso base es la situación más simple, que se resuelve sin volver a llamar la función. Cada llamada debe acercarse a ese caso." },
    ],
  },
];

// Busca el id de un tema a partir de su nombre (para armar los enlaces)
export function idDelTema(nombre) {
  const tema = TEMAS.find((t) => t.nombre === nombre);
  return tema ? tema.id : "";
}
