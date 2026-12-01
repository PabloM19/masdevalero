# Criterios de revisión y entrega de la demo

## 1. Dos clases de revisión, distintas

**Revisión visual:** la decide Pablo viendo las propuestas. Una compilación correcta no la sustituye.

**Revisión funcional:** comprueba que lo mostrado funciona dentro de los límites declarados. No demuestra que la web vaya a convertir más ni sustituye un proyecto de producción.

No se parte de cero en contexto, pero si en pruebas: el JSON de verificación de V1 no cubre esta nueva demo.

## 2. Puerta visual antes de completar

En la fase 1 deben verse dos aperturas de verdad, en navegador y con los recursos reales. Revisar:

- Se entiende "productor de planta ornamental para profesionales" sin hacer scroll.
- La escala del vivero se percibe mediante fotografía, no mediante una cifra inventada.
- Hay un CTA visible de consulta, no un CTA dominante a un catálogo inexistente.
- A y B no son la misma retícula con otra paleta.
- Tipografía sans, logo intacto y colores de trabajo preservados.
- En móvil se ven planta/instalaciones y mensaje; no solo texto antes de la foto.
- No se ha disimulado una plantilla SaaS o una tienda con imágenes de plantas.

La respuesta de Pablo puede ser A, B, una combinación concreta o rechazo de ambas. Registrar exactamente la decisión. No interpretar "esta mejor" como aprobación de todo el proyecto.

## 3. Capturas a producir por Codex

Primera fase: cada apertura a 1440 x 1000 y 390 x 844, más vista de su transición inmediata.

Entrega final: home completa a 1440 px y 390 px; verificación adicional a 1280, 768 y 320 px. Capturar también menu móvil, formulario profesional, formulario particular, error de campo y confirmación simulada. Revisar al menos el estado de mayor longitud en francés.

No inventar screenshots ni ofrecer capturas de V1 como evidencia de V2. Si no hay navegador disponible, indicar "pendiente de comprobación visual" y dar una ruta para que Pablo lo abra; no escribir "verificado" solo porque `build` funciona.

## 4. Matriz funcional

| ID | Prueba | Criterio |
|---|---|---|
| F01 | Menu desktop y móvil | Cada enlace lleva al contenido correcto; menu abre, cierra y devuelve foco. |
| F02 | Teclado | Tab, Enter y Escape permiten operar controles sin trampas. |
| F03 | Especialidades | Cambia imagen/texto accesiblemente; estado seleccionado no depende solo de color. |
| F04 | CTA de especialidad | Abre consulta con familia correcta y editable; no crea cesta. |
| F05 | Profesional | Solicita actividad y empresa/nombre profesional. |
| F06 | Particular | No exige empresa ni actividad; no rechaza automáticamente. |
| F07 | Cambio de perfil | Campos ocultos no producen errores ni permanecen en el resumen. |
| F08 | Motivo profesional incompatible | Al pasar a particular, se limpia "Condiciones profesionales" y se pide otro motivo. |
| F09 | Cantidad o formato por definir | Se permite declararlo sin inventar cifras. |
| F10 | Canal email/teléfono | Teléfono obligatorio solo en su rama; email siempre validado. |
| F11 | Errores | Primer error recibe foco; mensajes legibles; no se borran datos. |
| F12 | Estado al retroceder | Anterior/Editar conservan datos compatibles. |
| F13 | Envío simulado | Ningun POST/fetch/XHR ni proveedor recibe datos. |
| F14 | Confirmación | Explica que es una simulación; el correo es vista prevía, no envíado. |
| F15 | Persistencia | No datos personales en almacenamiento persistente; recarga limpia el borrador. |
| F16 | Visitas | No confirma una fecha ni finge disponibilidad de agenda. |
| F17 | ES/EN/FR | Toda la interfaz cambia; datos de consulta se conservan; no mezcla idiomas. |
| F18 | Recursos | Sin imágenes rotas, fuentes fallidas, rutas muertas o errores de consola no explicados. |
| F19 | Build | TypeScript/build terminan y la salida se prueba con preview. |
| F20 | Publicación | Noindex presente; ninguna publicación externa realizada sin autorización. |

Usar datos ficticios, por ejemplo "Garden Demo" y `alex@example.com`. No probar envíos con contactos reales del vivero.

## 5. Móvil y accesibilidad práctica

Sin scroll horizontal accidental a 320 px. No tapar la CTA ni los campos con cabecera fija. Prueba con teclado virtual y alto reducido si el entorno lo permite. Formularios con labels y ayudas, no placeholders como única etiqueta.

Zoom de texto o navegador al 200 %: leer y operar sin contenido solapado. Alturas de hero y secciones deben poder crecer, no cortar el H1 para conservar el encuadre. Nombres de familia y textos franceses pueden envolver líneas.

Revisar contraste de todos los pares finales, incluidos texto sobre foto, estados hover/focus, bordes de input y errores. El calculo de un color plano no prueba el contraste sobre una foto. No reducir colores de marca sin indicarlo; elegir combinaciones accesibles.

`prefers-reduced-motion`: hero y secciones visibles, sin zoom o sticky narrativo obligatorio; todos los CTA accesibles. Carrusel automático, si se incluye, con control de pausa visible y funcionamiento por teclado. En el modo reducido preferir movimiento manual o nulo.

Conservar el mensaje y pruebas de confianza principales en móvil. Se pueden eliminar duplicados decorativos o reagrupar contenido, no vacíar la versión móvil de la información útil que contiene escritorio.

## 6. Rendimiento

No afirmaciones de rendimiento sin medición. Registrar peso real de recursos, entorno de prueba y observacíones. Los presupuestos de `docs/06_TECNICA_Y_LIMITES.md` son objetivos de trabajo, no resultados medidos.

Comprobar que la foto inicial no se carga como lazy, que el resto no monopoliza el primer render, que los originales enormes no se sirven indiscriminadamente y que las imágenes tienen dimensiones. No cargar videos, widget de Google Reviews, chatbots o redes para aparentar riqueza de la demo.

## 7. Prueba de contenido y alcance

Buscar manualmente cualquier afirmación de stock, número de hectáreas, envío mundial, mínimos, certificación vigente, reseñas, porcentajes o premios nacionales. Debe tener respaldo y encaje; en caso contrario, retirarla.

No pantallas nuevas de carrito, cuenta, checkout, facturas, filtros o producto. No placeholders de estas funciones que distraigan de la home. Los botones del futuro portal solo se incluyen si Pablo los pide expresamente después, con alcance de demo identificado.

Ninguna conclusión de negocio se presenta como aprobada por el cliente solo porque figura en este paquete.

## 8. Entrega final a Pablo

Entregar: archivos del proyecto, lockfile, instrucciones reales de arranque/build/preview, capturas actuales, resumen breve de pruebas hechas y pendientes, y `ESTADO.md` actualizado. No entregar `node_modules`, cachés, secretos ni archivos de fuentes del sistema operativo.

No usar el navegador de desarrollo como única prueba: comprobar la salida de build. No publicar automáticamente.

**Terminado para reunión** significa que hay una dirección visual elegida, la home es coherente, los recorridos simulados funcionan y se sabe lo que no está conectado. No significa que la empresa haya aprobado cada frase, que el SEO este validado o que exista una plataforma comercial operativa.
