# Dirección visual: gran productor, no tienda de plantas

## 1. Idea rectora

**Escala real. Planta protagonista. Relación comercial facil.**

La impresión buscada es la de una empresa solida, reconocible y contemporánea. La vía para conseguirla no es escribir "lideres" veinte veces, sino elegir y componer bien el material: vistas de producción, olivos de porte, trabajo sobre la planta y preparación. El carácter mediterráneo proviene del lugar y las especies, no de ilustraciones de hojas, tonos pastel genéricos o frases sobre el amor por la naturaleza.

La composición debe ser ambiciosa aun sin movimiento. Primero comprobarla con animaciones desactivadas. El movimiento refuerza una página buena; no debe encubrir una plantilla corriente.

## 2. Dos aperturas para comparar antes de completar la home

Las dos rutas usan **la misma marca, el mismo mensaje y la misma oferta**. La diferencia es estructural, no cambiar verde por naranja. No producir tres webs enteras ni decidir la variante ganadora en nombre de Pablo.

### A. Inmersiva fotográfica | recomendación de partida

- Vista aérea real ocupando el ancho del primer bloque y la mayor parte del primer pantallazo. Recurso inicial: `hero-vivero.webp`. No ponerla dentro de una tarjeta redondeada.
- Logo blanco original sobre la imagen, navegación clara y CTA ámbar. Overlay oscuro local, solo donde hace falta para leer. No filtro verde global que destruya el color de las plantas.
- Mensaje anclado en la zona baja izquierda, con una caja de texto suficientemente ancha para no producir seis líneas en escritorio. Eyebrow discreto: "Vivero productor / Segorbe, Castellón". H1 descriptivo, no un poema.
- Fotografía y texto deben convivir: no oscurecer todo hasta hacer irreconocible la explotación.
- Pie del hero con una sola línea de audiencia: "Centros de jardinería, mayoristas y profesionales del paisajismo". Sin cuatro estadisticas ni una nube de logotipos.
- La siguiente sección entra con un gran ejemplar de olivo y un índice editorial de especialidades. El salto visual de escala a producto da personalidad.
- En móvil, foto visible desde el primer pantallazo, titular de tres o cuatro líneas como máximo razonable y CTA en el flujo. Ajustar recorte o usar `olivos-produccion.webp` si la aérea pierde información. No meter todo en una altura fija que recorte al aumentar texto.

**Qué debe demostrar:** parece un productor de escala, no una tienda boutique ni una landing SaaS.

### B. Portada corporativa panorámica | alternativa real

- Cabecera clara con el logo de color original a tamaño prudente, no ampliado artificialmente.
- Gran titular sans atravesando el ancho superior de la página. Debajo, una franja panorámica de producción amplia y continua; nunca el bloque texto-izquierda/foto-derecha de V1.
- Alineación de tipo retícula: mensaje fuerte, descripción breve y CTA ocupan posiciones precisas. Una marca grafica lineal verde y un acento ámbar, no muchas cajas.
- La siguiente sección combina un nombre de especialidad de gran tamaño con un recorte vertical de planta. Puede alternar anchos y alineaciones, evitando una fila de tres cards iguales.
- En móvil, titulo compacto, imagen panorámica más alta y CTA inmediato. Nada de microetiquetas ilegibles para conservar el aire de escritorio.

**Qué debe demostrar:** rigor corporativo y amplitud con una composición memorable, sin recurrir al hero fotográfico a pantalla completa.

### Entregable de esta comparación

Dos aperturas implementadas, cada una con cabecera, hero, transición a especialidades y acceso a una consulta de muestra. Capturas reales a 1440 x 1000 y 390 x 844. No decidir por una captura solo desktop. Los enlaces pueden acceder a una consulta mínima claramente provisional hasta la fase del formulario completo.

## 3. Marca y paleta: preservar, no inventar un rebranding

Pablo pide conservar colores y logo. El brief anterior proponía una paleta de apoyo, pero **no es un manual corporativo aprobado**. Para no cambiar otra vez la identidad durante la exploración, se mantiene como paleta de trabajo del prototipo, distinguiendo origen:

| Token de trabajo | Color | Procedencia y uso |
|---|---|---|
| `brand-green` | `#028866` | Muestreado del PNG original. Identidad, acentos amplios y algunos elementos graficos. |
| `brand-amber` | `#FCA502` | Muestreado del PNG original. CTA prioritario y detalles de orientación. |
| `ink` | `#182A23` | Apoyo propuesto en el brief v0; texto y superficies oscuras. No es un nuevo verde corporativo. |
| `paper` | `#F6F4EB` | Apoyo propuesto en v0; superficies claras, sin dominar todas las secciones como en V1. |
| `sage` | `#A3B7A4` | Apoyo propuesto en v0; uso escaso, no reemplazar el verde de marca. |
| `line` | `#D9DED8` | Apoyo propuesto en v0; separadores no esenciales. No asumir que basta como borde de campo. |

Blanco y negro solo como utilidades de contraste/overlay. No introducir degradados de colores nuevos, azules de plantilla, beige adicional ni una segunda paleta alternativa. Si el repositorio contiene un manual oficial no visto aquí, compararlo y comunicar la diferencia antes de reemplazar la paleta de trabajo.

### Contraste, sin cambiar los colores del logo

El muestreo `#028866` con blanco da aproximadamente **4,45:1**, por debajo de 4,5:1 para texto normal. Ámbar con blanco da aproximadamente **2,00:1**. No copiar esos pares en botones de texto pequeno. Estas cifras son calculos de colores planos, no de fotografías.

CTA inicial: ámbar con texto tinta oscuro. Texto normal: tinta sobre papel. El verde puede usarse en graficos y texto grande cuyo contraste se compruebe; no como texto pequeno sobre cualquier fondo. Comprobar foco, campos y mensajes por separado. El color no debe ser la única indicación de selección o error. No reutilizar los ratios de la auditoría anterior como si fueran de este diseño.

### Logo

`logo-blanco-original.png`: 1095 x 328, apto para cabecera sobre imagen oscura.
`logo-color-original.png`: 199 x 60; no ampliarlo por encima de su resolución natural como si fuera vectorial. En la propuesta B, usar aproximadamente 160-190 px de ancho CSS, revisar nitidez y registrar que se necesita vector para publicación.
`simbolo-original.png`: 92 x 92, solo cuando la aplicación lo justifique; no reemplaza por defecto al logo completo.

No reconstruir el nombre con una fuente parecida, ni pasar el logo por una IA, ni vectorizarlo inventando contornos. Las variantes incluidas proceden del material aportado.

## 4. Tipografía y ritmo

**Propuesta de partida:** Inter en una sola familia, pesos 400/500/600/700. No se afirma que sea la tipografía oficial. Pablo la cita como ejemplo compatible. Si el proyecto ya tiene una sans autorizada equivalente, no acumular familias: documentar y elegir una.

- H1 escritorio: explorar aproximadamente 64-88 px según ancho real, con interlineado compacto legible. En móvil, empezar en 38-46 px y ajustar por ancho, idioma y zoom; no imponer esos números si causan cortes.
- H2: aproximadamente 36-52 px escritorio, 28-34 px móvil.
- Cuerpo: 18 px escritorio y 16-18 px móvil. Campos a 16 px o más.
- Ayudas y metadatos: 14 px; no envíar información comercial importante a 10 px.
- Controles de al menos 44 px de alto como objetivo de este proyecto, con separación tactil suficiente.
- Titulos con peso 500 o 600, no todos ultra-bold. Tracking contenido; no comprimir palabras para hacerlas encajar.
- No cursiva decorativa en una segunda línea; no fuentes serif; no mayusculas como única textura tipográfica.

No copiar la escala de la auditoría como un techo artistico. Tampoco volver a 52 tamaños arbitrarios. Definir tokens de rol y pocos ajustes responsive.

## 5. Composición concreta

Retícula desktop de 12 columnas como herramienta, no como obligación de usar cards. Margenes amplios de 40-72 px según viewport; 20-24 px en móvil. Alternar ritmo: gran foto, frase breve, detalle de planta, espacio respirable y zona de consulta.

Una diferencia de tamaño debe expresar una prioridad real: los olivos pueden dominar frente a otras familias. No igualar todos los bloques por comodidad del componente.

Bordes rectos o radios pequenos; superficies sin sombras decorativas repetidas. No bento como plantilla, claymorphism, mockups de dashboard, iconos de hoja genéricos, pastillas por todas partes, estrellas falsas ni bloques "Por que elegirnos" con tres afirmaciones intercambiables.

Las cards no están prohibidas si resuelven una tarea; **lo que se prohíbe es usar la misma card como respuesta a cada sección**. Corregir composición antes de pulir sombras.

## 6. Movimiento con una función

| Recurso | Propuesta | Versión móvil / movimiento reducido |
|---|---|---|
| Entrada del hero | Texto visible de base; transición breve y desplazamiento leve. | Sin retrasar H1/CTA. Si se solicita reducir movimiento, estado final inmediato. |
| Fotos | Reencuadre o escala muy leve, nunca zoom continuo de toda la página. | Preferir foto estática y buen recorte. |
| Especialidades | Cambio de imagen con transición de 250-450 ms al elegir una familia. | Controles visibles, tactiles y por teclado. Sin depender de hover. |
| Secuencia de vivero | Un tramo sticky desktop con 2-3 escenas: cultivo, selección, preparación. | Escenas en flujo normal; sin scroll bloqueado. |
| Carrusel editorial | Opcional, solo fotografías complementarias. | Arrastre/scroll nativo y botones; si hay autoavance, control visible de pausa. |
| Formulario | Transición corta entre pasos, conservando foco y datos. | Sin saltos de viewport ni campos ocultos que sigan validando. |

Para el tramo sticky, limitar el recorrido a lo necesario para dos cambios; como punto de partida, no más de unas 2,5 alturas de viewport para toda la secuencia. No interceptar `wheel`, no falsificar la rueda, no atrapar al usuario. El footer y contacto siguen siendo alcanzables con teclado. Se puede omitir el efecto si no aporta una mejora visible.

No cargar GSAP, Motion y Lenis juntos. Preferencia inicial: CSS, `IntersectionObserver` y una pequena función de progreso para el bloque sticky. Solo añadir una biblioteca de movimiento si queda justificada por esa sección y después de aprobar la composición.

## 7. Fotos y video

Ver `assets/atlas-seleccion.jpg` antes de escribir componentes. `assets/manifest.json` ofrece los originales, dimensiones, puntos focales propuestos y límites de uso. Los puntos focales son de partida, no recortes aprobados automáticamente.

No hay un MP4/WebM listo en los archivos inspeccionados. No poner un reproductor vacío ni cargar el GIF de aproximadamente 34 MB como fondo. Empezar con foto real; la futura sustitución por video puede ser un cambio de media, no un bloqueo de diseño.

No usar fotos generadas para inventar instalaciones, ampliaciones o ejemplares propios. No convertir fotos en supuestas referencias de stock. El paquete incluye recursos suficientes para una demo; no autoriza por sí mismo publicación externa.

## 8. Prueba anti-plantilla

Antes de presentar las aperturas: ocultar provisionalmente el logo y preguntarse si siguen pareciendo un gran vivero productor gracias a las fotos, las especialidades, el lenguaje y la composición. Si con cambiar el nombre serviría para una agencia, una app o una inmobiliaria, revisar la estructura.

Una página correcta pero indistinguible no está terminada. Una página muy animada pero incomprensible tampoco.
