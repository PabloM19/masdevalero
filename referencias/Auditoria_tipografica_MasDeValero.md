# Auditoría tipográfica de la web de Mas de Valero

La primera versión tenía 270 declaraciones de tamaño de letra con 52 valores CSS distintos. Cargaba DM Sans e Instrument Serif con seis variantes de fuente. En móvil, las etiquetas de las fichas podían quedarse en 6 px y el pie en 7 px. En escritorio ancho, el titular de portada podía llegar a 88 px. Los tamaños corresponden a reglas CSS, algunas limitadas a un ancho concreto.

| Zona | Hallazgo | Cambio aplicado |
|---|---|---|
| Portada | Titular partido en un eslogan y una línea en cursiva. El texto describía la oferta después de dos llamadas introductorias. | Titular directo sobre el vivero y el público profesional. Un solo párrafo de oferta y dos acciones con nombre propio. |
| Cabecera | Barra de propuesta de 7–9 px y enlaces de 11–12 px. El acceso para clientes quedaba fuera de la navegación. | Navegación de 16 px en escritorio y menú móvil. Acceso al área privada junto al catálogo y al contacto. |
| Familias de planta | Enlaces en serif de 20–24 px y textos de apoyo de 10–11 px. Dos niveles competían por dirigir la atención. | Familias con nombres directos y un enlace por familia. Filtros de 14 px en la página de catálogo. |
| Catálogo | Título de hasta 78 px. El volumen del encabezado retrasaba el acceso al buscador y a los productos. | Título de página entre 30 y 42 px. Buscador, filtros y resultados agrupados justo debajo. |
| Tarjetas | Etiquetas de especialidad de 5–7 px, nombres de 24–34 px y categorías en mayúsculas. El botón de añadir bajaba a 27 px en móvil. | Sin etiquetas superpuestas. Nombre de 20 px en escritorio y 16 px en móvil. Categoría y nombre común de 14 px. Botón de 44 px. |
| Ficha | Nombre de especie de hasta 74 px. Etiquetas, disponibilidad y tabla con tamaños de 7–12 px. | Nombre de especie con la escala de página. Controles de 16 px y tabla de 14 px. La consulta pública y el pedido tienen acciones diferenciadas. |
| Contacto y visita | Encabezado con otro eslogan en dos líneas. Etiquetas y campos de 10–12 px. | Contacto comercial, datos de la consulta o datos de la visita. Texto y controles de 16 px, ayuda de 14 px. |
| Lista y confirmación | La información útil quedaba en 8–10 px frente a títulos de 35–54 px. | Formatos, cantidades y estados con tamaños de 14–16 px. Títulos de sección con la misma escala que el resto de la web. |
| Pie | Texto legal y de ubicación entre 7 y 11 px según pantalla. | Dirección y datos legales de 14 px, con enlaces y texto que pueden ocupar varias líneas. |

La escala nueva tiene siete tamaños por función. Usa DM Sans en toda la interfaz. La cursiva decorativa y las frases de campaña repetidas se han eliminado. Se mantienen las fotografías del vivero y el logotipo. Los titulares admiten saltos en nombres botánicos largos y los controles usan el tamaño base de 16 px. En la escala del navegador al 100 % y con tamaño base de 16 px, los valores son estos.

| Función | Tamaño |
|---|---:|
| Metadatos, pies de foto y filtros | 14 px |
| Texto, botones y campos | 16 px |
| Texto introductorio de portada y nombre común en ficha | 18 px |
| Título de tarjeta o subsección | 20 px |
| Título de sección | 22–28 px |
| Título de página | 30–42 px |
| Titular de portada | 32–50 px |

La revisión incluye las siete páginas, el menú móvil, las fichas, el formulario, la lista y los estados del pedido. La escala usa unidades relativas y el diseño reorganiza sus columnas a 700 y 900 px. En pantallas pequeñas el catálogo conserva dos columnas y la ficha y el pedido pasan a una.

## Contraste comprobado

La paleta ofrece 15,16:1 para el texto principal sobre el fondo general. El texto secundario da 6,35:1 sobre el fondo general y 5,80:1 sobre el verde claro. El botón principal da 10,28:1 y el texto del pie 9,24:1. El borde de campo sobre blanco da 3,17:1. Son mediciones de los pares de colores del CSS.

La escala y los estilos se comprobaron en el código. El panel de Codex cargó la vista local. La herramienta de control del navegador no estaba disponible para esta revisión, por lo que queda pendiente la comprobación visual interactiva de la nueva versión en móvil y con zoom.
