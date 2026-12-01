# Mas de Valero | Paquete de relevo para Codex
## Propuesta de landing B2B, no plataforma de producción

**Fecha:** 13 de noviembre de 2026. **Destinatario:** Pablo y su sesión de Codex.
**Objetivo inmediato:** disponer de una demo navegable, visualmente potente y creible para la reunión de la semana siguiente. La fecha exacta de la reunión no se ha indicado.

Este paquete contiene instrucciones, contenidos propuestos, diagnóstico de las capturas anteriores y recursos seleccionados. **No contiene una nueva web implementada.** La implementación debe realizarse en Codex, conforme ha solicitado Pablo.

## La decisión que manda sobre todo

No mejorar el catálogo anterior. No convertir la propuestá en un ecommerce. Hacer que un comprador profesional vea la escala, la planta y la capacidad del vivero, y encuentre una forma clara de consultar presupuesto, disponibilidad o condiciones.

**Impacto visual -> reconocimiento del proveedor adecuado -> especialidades -> confianza -> consulta guiada.**

## Cómo utilizarlo

1. Descomprime esta carpeta en una ubicación nueva, junto al proyecto anterior, no encima. Abre esta carpeta como espacio de trabajo en Codex. El proyecto anterior no se borra.
2. Pega el contenido de `prompts/01_INICIO.txt`. El archivo `AGENTS.md` contiene las reglas persistentes. No es necesario depender de un enlace a esta conversación: el contexto útil está escrito aquí.
3. La primera entrega de Codex debe mostrar **dos aperturas visuales reales**, no dos descripciones ni una web entera: A, inmersiva; B, portada corporativa panorámica. Ambas con la fotografía, marca y contenido de este paquete, en escritorio y móvil. Selecciona una cuando la veas.
4. Continua con los prompts 02, 03 y 04, en ese orden. Están separados en `prompts/` y explicados en `docs/09_PROMPTS_Y_CONTINUIDAD.md`. Cada uno produce una parte demostrable; no ejecutes todos a la vez.

Si prefieres trabajar dentro del repositorio previo, pide a Codex que cree una carpeta nueva para esta propuesta. No sustituir a ciegas un `AGENTS.md` existente: leer sus instrucciones aplicables y resolver conflictos de alcance de forma explicita. No hacer borrados ni revertir cambios ajenos.

## Qué está decidido

| Decisión | Aplicación inmediata |
|---|---|
| Propuesta para reunión | Construir y simular; no conectar sistemas reales. |
| Comprador prioritario | Gardens/centros de jardinería, después mayoristas; otros profesionales y particulares diferenciados. |
| Conversión | Consultar presupuesto, disponibilidad y condiciones. |
| Dirección visual | Industrial mediterránea + corporativa contemporánea, fotográfica, sobria y ambiciosa. |
| Marca | Logo intacto; conservar verde y ámbar. La procedencia de los tonos de apoyo está documentada. |
| Contenido | Breve, comercial y apoyado en fotos reales. No historia larga ni guías de cuidados domesticos. |
| Desarrollo | Vite + React + TypeScript + CSS propio, salida estática. Sin backend de negocio. |
| Interacción | Menu, especialidades, formulario condicional y confirmación simulada. |
| Idiomas | ES/EN/FR; primero aprobar dirección visual en ES, después completar la demo traducida. |
| Fuera | Catálogo navegable, fichas, carrito, stock, login, facturas, automatizaciones y chatbot real. |

## Mapa del paquete

- `AGENTS.md`: reglas de trabajo y límites para Codex.
- `DECISIONES.md`: registro de decisiones, pendiente de elegir A o B.
- `docs/01_BRIEF_CANONICO.md`: todas las respuestas, decisiones y matices útiles del cuestionario.
- `docs/02_DIAGNOSTICO_V1.md`: lectura de las diez capturas y de la auditoría; lo que no puede concluirse sin código.
- `docs/03_DIRECCION_VISUAL.md`: dos conceptos, composición, paleta, tipografía, ritmo y movimiento.
- `docs/04_LANDING_Y_COPY.md`: estructura concreta y primer borrador de textos, no solo recomendaciones.
- `docs/05_FORMULARIO_Y_DEMO.md`: ramas, obligatoriedad, estados, confirmación y correo simulado.
- `docs/06_TECNICA_Y_LIMITES.md`: implementación pequena, sin infraestructura innecesaria.
- `docs/07_QA_Y_ENTREGA.md`: como comprobar la demo antes de presentarla.
- `docs/08_HECHOS_Y_FUENTES.md`: hechos, hipótesis, pendientes y fuentes técnicas.
- `docs/09_PROMPTS_Y_CONTINUIDAD.md`: uso de los cuatro prompts, rescate de desvíaciones y continuidad de sesión.
- `docs/10_GUION_REUNION.md`: recorrido para presentar la propuesta.
- `docs/11_FUTURO_NO_CONSTRUIR.md`: ideas conservadas para después, sin contaminar esta fase.
- `assets/seleccion/`: 14 fotografías derivadas en WebP y 3 PNG de marca originales.
- `assets/manifest.json`: origen, dimensiones, transformaciones y uso propuesto de cada recurso.
- `assets/atlas-seleccion.jpg`: hoja de contacto de las fotos seleccionadas.
- `referencias/`: capturas anteriores, auditoría y extractos del material aportado. Son evidencia historica, no instrucciones nuevas.

**No se incluyen archivos de fuentes tipograficas.** Codex debe obtener y configurar la familia elegida desde una distribución autorizada al implementar la demo.

## Qué se ha revisado y que no

Se han revisado las diez capturas del zip `MasDeValero_web_local_v1.zip`, sus notas, la auditoría tipográfica, los textos extraidos del deck y los recursos pertinentes de la investigación. El zip de la web **no contiene el código del proyecto**. No se ha auditado su arquitectura ni ejecutado esa web. Las pruebas consignadas por el proyecto anterior no son pruebas de la nueva propuesta.

Hay fotografías suficientes para empezar. No se ha encontrado un archivo de video MP4/WebM/MOV listo para el hero; el archivo contiene referencias a YouTube y un GIF grande. El video no debe bloquear la propuesta ni sustituirse por material inventado.

## Cómo sabremos que vamos bien ahora

No se trata de demostrar resultados de marketing ni de montar analítica. Se trata de comprobar que el comprador entiende a quien se dirige el vivero, percibe su escala y puede completar una consulta simulada sin perderse. Y de que Pablo apruebe la dirección visual antes de multiplicarla por toda la página.
