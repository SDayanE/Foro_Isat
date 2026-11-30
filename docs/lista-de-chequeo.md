# Lista de chequeo del frontend

Evidencia GA7-220501096-AA4-EV01 · Foro Web ADSO (Foro_Isat) · Aprendiz: Dayan Estiven Sánchez Orrego

## 1. Alcance y método

Se verifican cuatro módulos del plan técnico, con datos de prueba en memoria (`datos.js`) y sin backend: autenticación (RF-01), temas (RF-02), preguntas con respuestas (RF-03 y RF-04) y reportes (RF-05).

La lista se aplicó dos veces. La **1.ª revisión** se hizo leyendo el código de `develop` en la versión v0.1, antes de los cambios. La **2.ª revisión** se hace después de los cambios, con `npm run dev` y el guion de la sección 4. Cada fila tiene una observación.

## 2. Lista de chequeo

### Criterio 1. Componentes reutilizables y separación de responsabilidades

| N° | Qué se verifica | 1.ª revisión (código inicial) | Corrección | 2.ª revisión |
| --- | --- | --- | --- | --- |
| 1.1 | Un solo campo de texto reutilizable, con `tipo` como parámetro (`CampoTexto.jsx`) | No. Cada formulario repetía `label` e `input` (Registro, Entrar, NuevaPregunta y Pregunta) | C1 | Por confirmar (pasos 2, 3, 5 y 6) |
| 1.2 | Lista desplegable reutilizable (`CampoSelect.jsx`) | No. El `select` estaba escrito dentro de Reportar | C1 | Por confirmar (paso 8) |
| 1.3 | Botón reutilizable, que también sirve de enlace (`Boton.jsx`) | No. Las clases `Boton BotonPrimario` se copiaban en cada página | C1 | Por confirmar (todos los pasos) |
| 1.4 | Mensaje de error de formulario reutilizable (`MensajeError.jsx`) | No. El `<p className="ErrorFormulario">` se repetía | C1 | Por confirmar (pasos 2 y 3) |
| 1.5 | `TarjetaPregunta` se reutiliza en más de una página | Sí. La usaban Tema y Preguntas | Sin cambios (se actualizó la fecha y el estado) | Por confirmar (paso 6) |
| 1.6 | La lista con filtros y orden es un solo componente (`ListaPreguntas.jsx`) | No. Tema y Preguntas tenían la lista duplicada | C4 y C6 | Por confirmar (paso 6) |
| 1.7 | Tarjeta de respuesta y formulario de respuesta separados (T-09) | No. Estaban dentro de `Pregunta.jsx` | C7 | Por confirmar (paso 5) |
| 1.8 | Las reglas de validación no están dentro de las páginas | No. Solo había atributos HTML en cada formulario | C2 | Por confirmar (pasos 2 y 3) |
| 1.9 | Un módulo no usa componentes de otro, salvo lo que el plan permite | Sí. Con una observación: `Pregunta.jsx` usa los componentes de `respuestas`, como indica la sección 2.3 del plan | Sin cambios | Por confirmar (revisar los imports) |
| 1.10 | Nombres sin tildes, archivos con comentario inicial | Sí | Se mantuvo en los archivos nuevos | Por confirmar (revisar los archivos nuevos) |

### Criterio 2. Formularios con validaciones y navegación coherente

| N° | Qué se verifica | 1.ª revisión (código inicial) | Corrección | 2.ª revisión |
| --- | --- | --- | --- | --- |
| 2.1 | Registro valida usuario (3 a 50), correo, clave (mínimo 8) y confirmación, con error junto a cada campo | No. Solo usaba atributos HTML y el mensaje de claves distintas | C5 | Por confirmar (paso 2) |
| 2.2 | Registro rechaza usuario o correo repetidos | No. No revisaba nada | C3 y C5 | Por confirmar (paso 2) |
| 2.3 | Entrar valida los campos y que la cuenta exista | No. Terminaba siempre en `/gracias` | C3 y C5 | Por confirmar (paso 3) |
| 2.4 | Nueva pregunta valida título (12 a 150), descripción (20 a 4000) y de 1 a 5 temas | Obs. El título ya admitía 150 (PR #5); los errores salían solo para los temas | C2 y C8 | Por confirmar (paso 4) |
| 2.5 | Responder valida de 5 a 2500 caracteres | No. Solo `required` de HTML | C7 | Por confirmar (paso 5) |
| 2.6 | Reportar exige uno de los cinco motivos | Obs. Solo `required` de HTML | C9 | Por confirmar (paso 8) |
| 2.7 | Reportar sabe qué pregunta se reporta (`/reportar/:id`), como pide la tabla `reportes` | No. La ruta no llevaba el id | C9 | Por confirmar (paso 8) |
| 2.8 | Preguntar y reportar exigen haber entrado | No. Cualquiera podía publicar | C4 | Por confirmar (pasos 1 y 9) |
| 2.9 | La cabecera muestra la sesión (nombre y botón Salir) | No. Siempre mostraba Entrar y Registrarse | C4 | Por confirmar (pasos 2 y 9) |
| 2.10 | Navegación entre módulos: Temas → Tema → Pregunta → Reportar | Sí, con enlaces entre páginas | Sin cambios | Por confirmar (paso 6) |
| 2.11 | El buscador no distingue mayúsculas ni tildes | Sí | Sin cambios (ahora busca en `cuerpo`) | Por confirmar (paso 7) |
| 2.12 | Una dirección inexistente muestra "Página no encontrada" | Sí | Sin cambios | Por confirmar (paso 10) |

### Criterio 3. Estados de la aplicación y datos de prueba

| N° | Qué se verifica | 1.ª revisión (código inicial) | Corrección | 2.ª revisión |
| --- | --- | --- | --- | --- |
| 3.1 | Estado de cada formulario con `useState` | Sí, en Registro y NuevaPregunta; Entrar y Reportar no lo tenían | C5, C8 y C9 | Por confirmar (pasos 2 a 8) |
| 3.2 | Sesión compartida entre módulos (`ContextoAutenticacion`) | No. No existía la sesión | C3 | Por confirmar (pasos 2 y 3) |
| 3.3 | Preguntas, respuestas y reportes compartidos (`ContextoPreguntas`) | No. `datos.js` solo tenía constantes | C3 | Por confirmar (pasos 4 y 5) |
| 3.4 | Al publicar una pregunta, sube el conteo de sus temas | No | C3 y C6 | Por confirmar (paso 4) |
| 3.5 | Al responder, la respuesta aparece y el contador sube | No | C3 y C7 | Por confirmar (paso 5) |
| 3.6 | Los datos de prueba usan los valores de la base: `estado` en minúscula, `fecha` y `cuerpo` | No. Usaban "Abierta", "hace 24 min" y `contenido` | C3 | Por confirmar (paso 6) |
| 3.7 | Hay datos de prueba suficientes: 7 preguntas, 6 respuestas y 13 cuentas | Parcial. No había cuentas | C3 | Por confirmar (pasos 3 y 6) |
| 3.8 | La contraseña no se guarda ni se verifica | Obs. Decisión: se hará con el backend (T-07) y se avisa en pantalla | Sin cambios | Por confirmar (pasos 2 y 3) |

### Criterio 4. Verificación con lista de chequeo y corrección de hallazgos

| N° | Qué se verifica | 1.ª revisión | Corrección | 2.ª revisión |
| --- | --- | --- | --- | --- |
| 4.1 | La lista se aplicó dos veces: antes y después de corregir | Sí. 1.ª con el código v0.1 | Esta lista | Por confirmar |
| 4.2 | Cada "No" tiene una corrección con rama y commit | Sí. Los hallazgos están en las secciones 2 y 3 | C1 a C9 | Por confirmar (completar los hashes) |
| 4.3 | Todas las filas llevan observación | Sí | Esta lista | Por confirmar |

### Criterio 5. Entrega

| N° | Qué se verifica | 1.ª revisión | Corrección | 2.ª revisión |
| --- | --- | --- | --- | --- |
| 5.1 | Código en el repositorio con ramas, pull requests aprobados y etiqueta v0.2 | Pendiente | Ramas `feature/t-24-componentes-validaciones` y `feature/t-26-estado-y-modulos` | Por confirmar |
| 5.2 | Lista de chequeo diligenciada | Pendiente | `docs/lista-de-chequeo.md` | Por confirmar |
| 5.3 | Video de máximo 5 minutos, con acceso por enlace | Pendiente | Guion de la sección 4 | Por confirmar |
| 5.4 | README con el estado, la estructura y los datos de prueba | Pendiente | `README.md` actualizado | Por confirmar |

## 3. Commits de las correcciones

| Código | Rama | Mensaje del commit | Hash |
| --- | --- | --- | --- |
| C1 | feature/t-24-componentes-validaciones | feat(compartido): agregar campos, boton y mensaje de error reutilizables | de7f7a6 |
| C2 | feature/t-24-componentes-validaciones | feat(compartido): agregar validaciones y formatos de los formularios | ff30091 |
| C3 | feature/t-26-estado-y-modulos | feat(estado): agregar contextos de sesion y de preguntas con datos de prueba | e875fe1 |
| C4 | feature/t-26-estado-y-modulos | feat(compartido): agregar cabecera con sesion, ruta protegida, aviso y lista con filtros | 3047402 |
| C5 | feature/t-26-estado-y-modulos | feat(autenticacion): validar el registro y la entrada con campos reutilizables | cb5ac17 |
| C6 | feature/t-26-estado-y-modulos | feat(temas): usar el estado compartido y la lista reutilizable | ee0e95f |
| C7 | feature/t-26-estado-y-modulos | feat(respuestas): separar la tarjeta y el formulario de respuesta | d366315 |
| C8 | feature/t-26-estado-y-modulos | feat(preguntas): publicar preguntas y responder con validacion | 71e9077 |
| C9 | feature/t-26-estado-y-modulos | fix(reportes): reportar una pregunta concreta desde la ruta con id | 82e5a5d |

## 4. Guion de verificación (2.ª revisión y video)

Ejecutar `npm run dev` en la carpeta `frontend` y abrir `http://localhost:5173`. Cada paso se marca en la columna "2.ª revisión" con **Sí** o **No** y una observación.

1. En la página de inicio, pulsar **Preguntar** sin haber entrado: debe llevar a Entrar con el aviso "Entra o crea una cuenta para continuar".
2. En **Registrarse**: enviar vacío (cuatro errores); escribir datos malos (usuario de 2 letras, correo sin `@`, claves distintas); usar el usuario `laura.dev` (debe decir que ya existe); crear `dayan.test` con un correo nuevo. La cabecera debe mostrar el nombre y **Salir**.
3. **Salir** y probar **Entrar**: campos vacíos (dos errores), un usuario que no existe, y `laura.dev` con cualquier contraseña.
4. Entrar y pulsar **Preguntar**: enviar vacío (tres errores), pegar un texto de más de 150 caracteres en el título (se corta), elegir seis temas (el sexto avisa) y publicar con cinco. Debe abrir la pregunta nueva.
5. En esa pregunta, **Responder** vacío (error) y luego con texto: la respuesta aparece con el nombre de la sesión y el contador sube.
6. Volver a **Temas**: el conteo de los temas elegidos subió. Abrir el tema **Frontend** y probar las pestañas Todas, Sin respuesta y Resueltas, y el orden Más respondidas.
7. Buscar `logica` en la barra: debe encontrar resultados con "Lógica".
8. Abrir una pregunta y pulsar **Reportar**: enviar sin motivo (error) y luego con uno. Vuelve a la pregunta con un aviso.
9. **Salir** y abrir una pregunta: no hay formulario de respuesta, solo el enlace para entrar.
10. Escribir una dirección que no existe, por ejemplo `#/nada`: debe decir "Página no encontrada".

**Nota sobre el estado:** los datos viven solo mientras la página está abierta. Al recargar, vuelven a los datos de prueba.

## 5. Ajustes al plan técnico

- `usePreguntas` y `ContextoPreguntas` viven en `compartido/contexto/`, no en `modulos/preguntas/hooks/`, porque los usa también el módulo de temas. Es la regla del plan: lo que usan dos módulos se promueve a `compartido`.
- Se agregan al backlog las tareas T-24 (componentes de formulario y validaciones reutilizables) y T-26 (estado compartido, navegación protegida y módulos con formularios validados).
- El campo de las respuestas se llama `cuerpo`, igual que en la tabla `respuestas`.
