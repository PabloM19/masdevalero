# Diagnóstico de la V1 recibida

## Alcance de esta lectura

El zip `MasDeValero_web_local_v1.zip` contiene diez JPG, `ABRIR_EN_LOCAL.txt` y `VERIFICACION_UI.json`, además de metadatos de macOS. **No contiene HTML, CSS, JavaScript, `package.json` ni `serve.py`.** El otro zip si incluye HTML/CSS de la web pública archivada, no el código de este prototipo. No confundir ambos proyectos.

Las capturas se han revisado visualmente. La nota afirma que hubo pruebas funcionales y el JSON enumera sus resultados, pero no se han reproducido. La auditoría tipográfica describe una revisión posterior que tampoco se ha ejecutado aquí.

## Lo que muestran las capturas

### 1. El recorrido equivocado para esta fase

En `01-inicio-escritorio.jpg`, la acción principal es "Explorar el catálogo" y aparece "Mi lista" con iconografia de bolsa. El recorrido continua en `02-catalogo-escritorio.jpg`, `03-ficha-escritorio.jpg` y `04-lista-interes.jpg`, con busqueda, selección, formato y cantidad.

Es un recorrido de selección de producto que puede tener valor en otra fase. **En esta propuesta anticipa el catálogo en lugar de presentar al proveedor y facilitar una consulta.** La diferencia no se arregla cambiando el texto del botón y conservando toda la arquitectura.

### 2. Personalidad distinta de la que ahora solicita Pablo

Hero 50/50: bloque de texto a la izquierda, fotografía a la derecha, fondo claro uniforme y gran serif con segunda línea en cursiva. El mismo recurso se repite en catálogo, consulta, confirmación y vivero. Tiene coherencia visual, pero esa coherencia sostiene una dirección que Pablo ha descartado.

No se afirma que una serif sea mala o que toda composición 50/50 falle. En este caso, la combinación remite más a una presentación editorial de producto que a la presencia corporativa de gran productor que se busca.

### 3. Jerarquía comercial diluida

"Planta mediterránea. Visión profesional" se acompana de una segunda promesa y de otro texto descriptivo. Se llega al CTA después de varias capas de introducción. La nueva versión debe decir desde el primer bloque que produce planta ornamental para compradores profesionales, sin convertir el titular en un parrafo.

La visita aparece como acción secundaria útil. La consulta de suministro, en cambio, no domina el primer contacto. Para la nueva propuesta, debe dominar.

### 4. Móvil con la foto demasiado tarde para el efecto deseado

En `07-inicio-movil.jpg`, la foto comienza aproximadamente en la mitad inferior de la captura de 844 px de alto, después de cabecera, titular, textos y botones. El comprador ve primero una gran acumulación tipográfica.

La alternativa debe introducir escala fotográfica desde el primer pantallazo, con titulo y CTA legibles. No hay que eliminar la información comercial: hay que componerla de otra forma.

### 5. Formulario atado al relato de selección

`05-consulta-escritorio.jpg` y `06-solicitud-preparada.jpg` muestran una consulta/visita conectada a una lista. Ese esfuerzo se orienta a preparar una selección, no a distinguir de forma protagonista garden, mayorista, paisajista y particular.

Para esta propuesta, formulario corto por pasos, con datos relevantes para cada perfil, sin requerir haber explorado fichas. Entrar desde una especialidad solo preselecciona un interés editable.

## Qué aporta y que no aporta la auditoría tipográfica

La auditoría recibida documenta 270 declaraciones de tamaño, 52 valores CSS y casos de texto muy pequeno; propone siete tamaños funcionales y DM Sans. Indica también que **la comprobación visual interactiva de la nueva versión quedaba pendiente**. Fuente: `referencias/Auditoria_tipografica_MasDeValero.md`.

Se conservan sus objetivos razonables: legibilidad, controles utilizables, jerarquía coherente y ausencia de desbordamientos. **No se hereda como dogma el tope de 50 px del hero ni se da por buena la dirección artística porque la escala sea ordenada.** Un titular puede ser mayor cuando la composición y el viewport lo soportan. Tampoco se vuelven a usar microtextos para hacerlo caber.

Los contrastes de aquella auditoría pertenecen a sus pares de colores y su CSS, no certifican una nueva paleta ni cualquier overlay sobre una foto.

## Qué conservar

Fotografías reales, logo, nombres de familias, disciplina de accesibilidad y la distinción honesta entre consulta y pedido. Las verificaciones documentadas sirven como ejemplo del tipo de rigor, no como cobertura técnica reutilizable.

## Qué no reutilizar como base

Navegación de tienda, bolsa/lista de interés, catálogo como entrada principal, tarjetas comprables, formularios ligados a fichas, patrón repetido de serif/cursiva y estructura que exige explicar demasiado antes de mostrar la escala.

## Límites del diagnóstico técnico

El hecho de que `ABRIR_EN_LOCAL.txt` invoque Python no prueba que hubiera un backend complejo. Un archivo llamado `serve.py` podría limitarse a servir archivos. Sin verlo no corresponde diagnosticar Flask, Django, APIs ni complejidad de servidor.

La propuesta de Vite no depende de ese juicio: responde a la preferencia explicita de Pablo y a un alcance estático y demostrable.
