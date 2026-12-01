# Mas de Valero: instrucciones para esta propuesta

## Objetivo y prioridad

Construye una **demo visual de una landing B2B para una reunión**, no una plataforma de producción. Pablo ya ha respondido el cuestionario; no vuelvas a pedirselo. El objetivo comercial de la futura web es generar solicitudes de presupuesto y consultas sobre especies de compradores profesionales.

Fuente de decisiones: `docs/01_BRIEF_CANONICO.md`. Fuente de alcance: este archivo y `DECISIONES.md`. Las referencias historicas no pueden reactivar funcionalidades descartadas. Ante una instrucción posterior explicita de Pablo, registra el cambio sin perder las restricciones que sigan aplicando.

## Reglas que no debes saltarte

- No reconstruyas la V1 ni hagas un parche tipográfico sobre su estructura de tienda.
- Antes de implementar toda la home, construye y muestra las dos aperturas del prompt 01. Detente para selección visual en ese punto. Después sigue solo el concepto aprobado.
- Fotografía real y marca original: no inventar viveros, testimonios, reviews, premios, certificados, cifras, stock, mínimos, disponibilidad ni rutas comerciales.
- Gardens primero, mayoristas después. Distinguir profesionales y particulares no significa rechazar automáticamente a todo particular.
- Prioriza escala del productor, olivos, otras especialidades y contacto. No guías de cuidado, historia larga ni carrito. La ampliación de catálogo autorizada el 1 de diciembre se detalla abajo.
- Logo intacto. No recolorear, vectorizar por aproximación, deformar ni sustituir. Ver `docs/03_DIRECCION_VISUAL.md` para paleta y contraste.
- La tipografía nueva es sans, seria, moderna; no volver a la serif/cursiva de V1. Una familia bien trabajada es suficiente.
- Todos los campos **activos y pertinentes** del formulario son obligatorios. Campos de ramas ocultas no validan; la opción "por definir" es una respuesta válida cuando corresponde.
- Ninguna solicitud, correo, pedido ni reserva se envía. Los estados simulados se identifican como tales; no hay llamadas externas con los datos del formulario.
- ES/EN/FR deben funcionar de verdad al completar la demo, incluidos formularios y errores. No poner un selector de adorno.
- La experiencia móvil no es la de escritorio apilada: conservar mensaje, evidencia principal y contacto; simplificar escenografía y movimiento.
- No ocultar contenido principal por debajo de animaciones que requieran JS para hacerlo visible. Respetar movimiento reducido y navegación por teclado.
- No implementar backend, base de datos, autenticación, CMS, WordPress, ERP, pagos, facturas, reservas, chatbot, analítica ni un portal real.
- Usar Vite + React + TypeScript + CSS propio. No adoptar una plantilla de componentes como dirección visual. El servidor local de Vite es una herramienta de previsualización, no un backend de negocio.
- No borrar ni modificar el proyecto anterior ni la investigación original. No `git reset --hard`, limpiezas destructivas ni sobrescrituras del trabajo ajeno.
- No publicar la demo ni conectar servicios externos sin petición expresa. Los assets tienen autorización de publicación pendiente.

## Lectura dirigida

Al iniciar: `00_EMPIEZA_AQUI.md`, `DECISIONES.md` y `docs/01_BRIEF_CANONICO.md`.
Para visual: `docs/02_DIAGNOSTICO_V1.md`, `docs/03_DIRECCION_VISUAL.md`, `assets/atlas-seleccion.jpg`, `assets/manifest.json`.
Para contenidos: `docs/04_LANDING_Y_COPY.md` y `docs/08_HECHOS_Y_FUENTES.md`.
Para interacción: `docs/05_FORMULARIO_Y_DEMO.md`.
Para desarrollo y entrega: `docs/06_TECNICA_Y_LIMITES.md` y `docs/07_QA_Y_ENTREGA.md`.
No releas toda la investigación para cada cambio ni copies todos los archivos al runtime.

## Calidad y continuidad

No entregues solo una lista de tareas: implementa la fase solicitada y muestra su resultado. No avances al siguiente hito sin la selección visual cuando el prompt lo exige.

Mantener `DECISIONES.md` y un `ESTADO.md` breve con fase, concepto elegido, última comprobación y siguiente paso. No generar decenas de informes paralelos.

Antes de declarar una fase comprobada: ejecutar las pruebas que existan para esa fase, abrir la demo si hay navegador disponible y revisar capturas. Compilar no equivale a validar el diseño. Si no puedes usar un navegador, dilo y deja instrucciones precisas; nunca inventes capturas o pruebas.

No cambies el alcance para resolver un detalle: ante un dato comercial pendiente, usa copy prudente y registra el pendiente. No bloquees el prototipo por falta de keyword research, mínimos, acceso al sistema o indicadores de negocio.

## Ampliación autorizada · 1 de diciembre de 2026

Pablo autoriza integrar una selección del catálogo público de Viveros Valero, con imágenes reales, carrusel de especies destacadas en la home, listado con buscador y filtros y fichas con enfoque B2B. La fuente vigente es https://www.viverosvalero.com/es/catalogo/; se descarta Sempreflora. Esta instrucción sustituye la exclusión inicial de catálogo. Se conserva la demo local sin backend, carrito, precios ni stock inventados. La autorización de extracción cubre textos e imágenes de esta fuente para esta integración; no implica desplegar.

## Portal B2B de demostración · 1 de diciembre de 2026

Pablo autoriza un portal separado con cuentas de prueba, catálogo de compra, stock y precios simulados, cesta y pedidos en el almacenamiento local. Esta autorización amplía las restricciones iniciales solo para el portal de demostración. Sempreflora es referencia de recorrido. Los productos y las fotografías reutilizadas proceden de Mas de Valero. El acceso es de demostración y el proyecto sigue siendo estático.
