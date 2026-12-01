# Registro de decisiones | 13-11-2026

## Decisiones de Pablo, vigentes

- Es una propuesta/demo para una reunión la semana siguiente; no web de producción.
- Rehacer el enfoque de la V1. Objetivo: presupuestos y consultas comerciales B2B.
- Priorización propuesta: gardens y mayoristas; otros profesionales después. No es aún una segmentación aprobada por Mas de Valero.
- Distinguir profesionales/particulares y tipo de necesidad mediante un formulario guiado.
- Conservar identidad cromatica y logo; tipografía sans moderna y seria.
- Dirección: industrial mediterránea + corporativa contemporánea. Muy visual; poco texto.
- Olivos como gran protagonista, con palmeras y yuccas relevantes.
- Animación suave y alguna secuencia de scroll ambiciosa; prioridad móvil.
- ES/EN/FR. Sin catálogo ni área privada en esta propuesta inicial.
- Simular, no integrar. No analítica ni trabajo comercial de producción ahora.

## Propuestas de este paquete, no aprobaciones del cliente

- Stack: Vite + React + TypeScript + CSS propio.
- Dos aperturas para elegir; recomendación inicial: A, inmersiva fotográfica.
- Tipografía de partida: Inter, sin serif ni cursiva decorativa.
- Paleta de trabajo conservada del brief v0, con origen de tonos de apoyo explicado en el documento visual.
- Estructura de home y copy de `docs/04_LANDING_Y_COPY.md`.
- Formulario de tres pasos y ramas de `docs/05_FORMULARIO_Y_DEMO.md`.

## Puerta visual

- **A · Inmersiva** — implementada y capturada. Aérea de Segorbe a sangre, logo blanco original y transición oscura hacia un olivo de gran porte.
- **B · Panorámica** — implementada y capturada. Titular a dos líneas en escritorio, logo de color original y panorama de parcelas de olivos. La transición combina el nombre de la familia con un recorte vertical.
- **Elección de Pablo** — A · Inmersiva, confirmada en el chat. La home se desarrolla a partir de esta apertura.

Las capturas de ambas aperturas quedan como referencia de la fase 1.

## Implementación de la demo

- La demo activa presenta la apertura A. Conserva el primer encuadre y la jerarquía del olivo. Añade tres escenas reales de cultivo, selección y preparación, accesos por actividad, consulta y pie.
- Inter Variable se sirve en local desde Fontsource, con licencia OFL 1.1. [Distribución de Inter](https://fontsource.org/fonts/inter/use).
- Verde `#028866` y ámbar `#FCA502` proceden del logo. Tinta `#182A23`, papel `#F6F4EB` y línea `#D9DED8` son tonos de apoyo de la propuesta. Los tres PNG de marca coinciden con sus originales.
- La consulta integrada usa tres pasos y mantiene el borrador en memoria. Los accesos desde Especialidades, el vivero y Cómo consultar preseleccionan opciones editables. ES, EN y FR comparten el borrador.
- La galería mantiene visibles las tres escenas con una composición asimétrica. El movimiento se aplica a la entrada, el cambio de foto y los pasos del formulario. La preferencia de movimiento reducido desactiva esas animaciones.
- El pie muestra dirección y correo archivados como referencia. Se omite el teléfono hasta confirmar cuál de los dos números documentados debe aparecer. El logo de color de 199 × 60 px se muestra a 174 px en escritorio. La marca vectorial sigue pendiente para publicación.

## Datos no bloqueantes para el prototipo

Mínimos, precios, condiciones logisticas, capacidades cuantificadas, número comercial definitivo, disponibilidad, operativa de Latinoamérica, plazo de respuesta contractual y vigencia de certificados. No inventarlos; no convertirlos en un nuevo cuestionario antes de trabajar.

## Revisión tipográfica de la apertura A

- Se conserva Inter y se usan seis roles tipográficos compartidos, con pesos 400, 500 y 600 para el texto. Se da más aire a los titulares con mayor interlineado y menor compresión entre letras.
- Se retiran los subrayados permanentes de la interfaz. Las acciones principales usan ámbar, las secundarias se distinguen por su contorno o flecha y el idioma activo tiene un fondo propio. El subrayado queda como respuesta al puntero en enlaces y controles de familias. El teclado conserva el contorno de foco.
- «Qué incluir en tu consulta» presenta los pasos como lista numerada y diferencia los accesos por perfil con botones. «Consulta de suministro» identifica el formulario. Los dos títulos se actualizaron también en inglés y francés.

## Primera ampliación de la demo

- Pablo autorizó la primera iteración propuesta. Se incorpora la página pilar `/olivos/` en ES, EN y FR, con el ejemplar, el cultivo y la preparación para la carga. Las fotografías son del material aportado.
- «Ver olivos» abre la página pilar. «Consultar olivos» mantiene el acceso directo a la consulta por familia. El CTA de disponibilidad llega con familia y motivo editables y conserva el idioma.
- El footer compartido reúne marca, ubicación, contacto y enlaces para seguir explorando. La página pilar tiene un CTA de cierre. «Qué incluir en tu consulta» enumera planta y formato, cantidad orientativa y destino.

## Footer blanco, movimiento y asistente

- Pablo pidió que los dos controles flotantes se vean como cuadrados con icono en reposo. La flecha queda abajo a la izquierda y el bocadillo abajo a la derecha. Cada botón se ensancha hacia dentro y muestra su texto al pasar el puntero o recibir foco de teclado. El footer usa el logo de color original sobre blanco.
- La portada combina un alejamiento de la foto con entradas escalonadas de titular y acciones. Especialidades combina un revelado lateral de la foto con entradas sucesivas de los selectores. En escritorio, las escenas del vivero se revelan sobre la anterior al hacer scroll o seleccionar otra etapa. En móvil, se revelan las fotos de la galería. El proceso de consulta, el formulario y el pie tienen ritmos propios. La preferencia de movimiento reducido conserva el contenido estático.
- El asistente de abajo a la derecha ofrece temas rápidos y reconoce preguntas en ES, EN y FR mediante reglas locales. Resuelve ubicación y navegación y prepara consultas con el motivo y la familia detectados. Usa las secciones existentes y respuestas de la demo.

## Selección del catálogo público · 1 de diciembre de 2026

- Pablo autoriza incorporar una selección de especies y sus fotografías del catálogo real de Viveros Valero. La fuente definitiva es [catálogo público](https://www.viverosvalero.com/es/catalogo/), con edición visible 2024–2025. Se descarta la URL de Sempreflora. La exclusión inicial de catálogo queda sustituida para esta ampliación.
- Se integran 16 fichas y 13 fotografías, conservando variedades, litros y medidas tal como se publican. Las tres fichas sin foto se identifican con texto. No se convierte una imagen de grupo en garantía de un ejemplar o formato concreto. No se inventan precios, stock ni disponibilidad.
- «Especies destacadas» sustituye «Qué incluir en tu consulta». Su carrusel enlaza con las fichas y el catálogo, cuyo buscador reconoce nombres y variedades. Los filtros se combinan por familia, contenedor y fotografía; la URL conserva la búsqueda.
- La dirección sigue A, con Inter, colores de marca, superficies planas y fotografía protagonista. El listado adopta la claridad de una hoja de suministro y la ficha presenta formatos tabulados; se descartan el aspecto de tienda y las recomendaciones genéricas de cuidado.
- Cada ficha permite llevar especie y formato a la consulta existente, sin envío externo. ES/EN/FR conservan el idioma y los nombres botánicos. Se mantienen el footer blanco, las animaciones y los controles flotantes.

### Revisión del catálogo y las fichas

- En escritorio, el panel lateral muestra tres secciones que se pueden plegar por separado. En móvil se abre desde el botón «Filtros» y muestra el número de resultados. La selección múltiple suma opciones dentro de cada sección y combina las secciones entre sí.
- Los filtros activos se pueden quitar uno a uno. «Limpiar filtros» aparece con una selección activa y conserva el texto de búsqueda. El enlace de vuelta desde una ficha conserva los filtros y la búsqueda.
- «Formatos de referencia» abre la tabla completa en una ventana desde la ficha, debajo de la acción de consulta. La fotografía ocupa todo el encuadre con recorte centrado.

- El catálogo muestra nueve fichas por página con la numeración centrada. La búsqueda y los filtros regresan a la primera página. Se retiran el aviso de edición del listado y de la ficha y la mención a «publicada» en el encabezado de medidas.

## Portal B2B de demostración

- El enlace «Portal privado» usa ámbar y un candado en la navegación pública. El portal abre un login con campos opcionales y una sola cuenta de prueba. Los campos se descartan al entrar. La cesta y el historial se conservan en el navegador.
- Se toma como referencia el recorrido de catálogo, cesta y re-pedido de Sempreflora. El diseño usa Inter, los colores y las fotografías de Mas de Valero.
- El inventario parte de los formatos del catálogo público de Mas de Valero, con códigos, unidades y precios de demostración. Los pedidos guardados descuentan unidades simuladas. El historial, la duplicación y la importación por CSV respetan el stock restante.
