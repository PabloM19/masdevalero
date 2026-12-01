# Estado de la propuesta

**1 de diciembre de 2026 · Apertura A, inmersiva · Catálogo integrado**

[Abrir demo local](http://127.0.0.1:5173/) · [Ir a la consulta](http://127.0.0.1:5173/#consulta). La home reúne especialidades interactivas, fotografías del vivero, carrusel de especies destacadas y una consulta de tres pasos. La interfaz completa está en español, inglés y francés.

[Página pilar de olivos](http://127.0.0.1:5173/olivos/) con fotografías de cultivo, ejemplar y preparación. El CTA de disponibilidad abre el formulario de la home con «Olivos» y «Disponibilidad» preseleccionados. El footer compartido da acceso a la consulta, Olivos, Especialidades y El vivero.

El footer es blanco. Los controles fijos de ambas páginas muestran solo el icono en reposo y revelan «Volver arriba» o «Asistente» al expandirse. El asistente funciona con reglas locales. La portada, Especialidades, el vivero y la consulta tienen animaciones propias con retardos escalonados.

## Ampliación actual del catálogo

[Ver catálogo](http://127.0.0.1:5173/catalogo/) · [Especies destacadas](http://127.0.0.1:5173/#destacadas) · [Ficha de olivo](http://127.0.0.1:5173/catalogo/?especie=olea-europaea).

Selección de 16 fichas, 99 formatos publicados y 13 fotografías del [catálogo real de Viveros Valero](https://www.viverosvalero.com/es/catalogo/). La edición visible es 2024–2025. Tres grupos no tienen fotografía publicada. Los formatos son referencias; no se anuncia stock actual. Sempreflora queda descartada.

El listado combina búsqueda de nombres y variedades con selección múltiple por tipo, contenedor y fotografía. En escritorio hay tres secciones plegables de forma independiente. En móvil se abren en un panel inferior. Los filtros activos se pueden quitar uno a uno y se conservan al volver de una ficha. «Limpiar filtros» mantiene el texto de búsqueda.

En cada ficha, el selector y la consulta van seguidos de «Formatos de referencia», que abre la tabla publicada en una ventana. Las fotos llenan el encuadre. La sección de destacados mantiene acceso al listado y a las fichas en ES/EN/FR.

- Capturas de esta revisión en `capturas/catalogo/revision/`.
- TypeScript, build y nueve pruebas de lógica correctos. En Chrome se verificaron selección múltiple, contadores, limpieza, navegación de vuelta, enlace de consulta y apertura y cierre de la tabla con teclado. Se revisó la tabla en los tres idiomas entre 320 y 1440 px.
- La auditoría automática con axe no detectó incidencias en el listado, el panel móvil de filtros ni la ventana de formatos revisados. Pruebas visuales en Chrome con móvil emulado.

- Siguiente paso: revisión visual de Pablo. No se ha desplegado ni conectado un backend.

## Capturas de Chrome

- Home completa en [escritorio](capturas/demo/home-escritorio.png) y [móvil](capturas/demo/home-movil.png).
- Olivos en [escritorio](capturas/ampliacion/olivos-escritorio.png) y [móvil](capturas/ampliacion/olivos-movil.png). [Footer de olivos](capturas/ampliacion/footer-olivos-escritorio.png) · [Consulta preseleccionada en móvil](capturas/ampliacion/consulta-olivos-movil.png).
- [Portada en francés](capturas/demo/apertura-fr-movil.png), [menú móvil](capturas/demo/menu-movil.png) y [galería del vivero](capturas/demo/vivero-escritorio.png).
- [Perfil profesional](capturas/demo/consulta-profesional.png), [particular](capturas/demo/consulta-particular.png), [error de correo en francés](capturas/demo/error-fr-movil.png) y [confirmación con vista previa del correo](capturas/demo/confirmacion-y-correo.png).
- [Asistente en escritorio](capturas/interaccion/asistente-escritorio.png) y [móvil](capturas/interaccion/asistente-movil.png). [Footer blanco](capturas/interaccion/footer-escritorio.png) · [Secuencia en cultivo](capturas/interaccion/cultivo.png) y [preparación](capturas/interaccion/preparacion.png).
- [Controles cerrados en móvil](capturas/interaccion/iconos-movil.png), [flecha expandida](capturas/interaccion/hover-volver-arriba.png) y [asistente expandido](capturas/interaccion/hover-asistente.png).

## Arranque local

Verificado con Node 22.17.1 y npm 10.9.2.

```bash
cd "/Users/bleras/Downloads/MasDeValero_Codex_Propuesta"
npm ci
npm run dev
```

Para repetir las pruebas y revisar la salida estática:

```bash
npm test
npm run typecheck
npm run build
npm run preview
```

Vite sirve la vista previa de `dist/` en el puerto 4173. El HTML lleva `noindex, nofollow`.

## Verificación y pendientes

- Ocho pruebas de lógica y comprobación en Chrome de los controles fijos, la secuencia, el modo de movimiento reducido y la navegación del asistente en ES, EN y FR. Las preguntas se procesaron en memoria. Las consultas llegaron con motivo y familia editables y la red registró solo cargas GET locales.
- Se verificaron los cuadrados de 50 × 50 px, el anclaje al expandirse y la apertura por toque o teclado. Se comprobó la animación de portada, Especialidades, el cambio de escena del vivero, la entrada de la consulta y el pie.

- En la ampliación se comprobó el recorrido desde Especialidades hasta Olivos y vuelta a la consulta en ES, EN y FR a 1440, 768, 390 y 320 px, con familia y motivo editables. Se revisó el acceso directo a ambas páginas del build, el cambio de idioma, la navegación de vuelta y el menú móvil.
- La revisión tipográfica de A redujo de 12 a 6 tamaños computados en el contenido principal a 1440 px. A 390 px, la portada queda en 38,6 px, los títulos de sección en 30 px y los subtítulos en 22 px. La revisión se hizo sobre la home en español con el formulario inicial. Se retiraron los nueve subrayados permanentes visibles en escritorio. [Captura del bloque de consulta](capturas/demo/como-consultar-escritorio.png).

- Cinco pruebas de lógica y seis recorridos en Chrome 157 sobre el build. Se comprobaron garden, mayorista, paisajismo, particular, visita, validación, edición, cambios de perfil y canal, conservación del borrador al cambiar de idioma, y recarga sin datos persistentes. Las interacciones solo registraron peticiones GET locales.
- Revisión a 1440, 1280, 768, 390 y 320 px en los tres idiomas. Se comprobó teclado, movimiento reducido y texto al 200 % en móvil emulado. Prueba en dispositivo físico pendiente.
- Contraste muestreado sobre la fotografía de la home en cuatro anchos y tres idiomas después del ajuste tipográfico. Mínimos de 3,53:1 para el titular grande y 4,89:1 para el texto normal. Tinta sobre ámbar de 7,55:1. El JavaScript compartido con el asistente y las animaciones quedó en 86,81 kB gzip.
- La consulta, la visita y el correo son simulaciones locales. El teléfono se omite hasta confirmar el número comercial. Las traducciones son borradores de demo. El plazo orientativo, los datos comerciales y los permisos de imagen quedan para una eventual publicación.

La paginación del catálogo se verificó en Chrome a 1440 y 390 px con nueve fichas en la primera página, siete en la segunda y regreso a la primera al buscar.

## Portal B2B

[Acceso al portal](http://127.0.0.1:5173/portal/) con un formulario de inicio de sesión simulado. 129 referencias de planta y 753 formatos en el inventario de demostración. La cesta, el stock simulado y los pedidos se conservan en el navegador. El acceso representa un inicio de sesión de prueba.

Verificado en Chrome el recorrido desde la home, el límite de stock, la persistencia tras recargar, la entrega de prueba, el historial, el re-pedido, la importación CSV y el acceso con datos de prueba. Revisado entre 320 y 1440 px en ES/EN/FR.
