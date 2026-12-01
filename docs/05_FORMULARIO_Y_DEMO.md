# Consulta guiada: concreta, condicional y simulada

## 1. Objetivo

Que la persona receptora pueda distinguir un garden, mayorista, paisajista u otro profesional de un particular, y entender que solicita. No crear una herramienta de scoring ni decidir automáticamente quien merece respuesta. No exigir explorar un catálogo previo.

**Regla de Pablo:** todos los campos presentados para el recorrido activo son obligatorios. La solución no es mostrar veinte campos para todos: es mostrar pocos y pertinentes. Los campos ocultos no se validan y no se incluyen en el resumen. "Por definir" es una respuesta válida cuando la información aún no existe.

## 2. Flujo de tres pasos

Indicador textual "Paso 1 de 3", no solo circulos. Botones Anterior / Continuar. Conservar datos al retroceder. Envíar solo desde el último paso. No scroll interior del formulario. Cada paso tiene un titulo y un grupo pequeno de campos.

### Paso 1. Sobre ti

| Campo | A quien se muestra | Regla |
|---|---|---|
| Perfil: profesional / particular | Todos | Obligatorio, sin preselección salvo entrada explicita desde un CTA de perfil. |
| Actividad: centro de jardinería; mayorista/distribuidor; paisajismo/proyecto; otro profesional | Profesional | Obligatorio. |
| Empresa o nombre profesional | Profesional | Obligatorio. Aceptar nombre comercial de autónomo; no pedir CIF. |

Para "otro profesional", la actividad puede aclararse en la descripción de la consulta; no abrir por defecto una cadena de campos extras.

**Mensaje a particular:** "Nuestro trabajo se orienta principalmente al suministro profesional. Cuéntanos tu necesidad para que podamos valorar la consulta."

No mostrar "no vendemos a particulares" ni bloquear por perfil. Pablo no ha confirmado esa politica.

### Paso 2. Lo qué necesitas

| Campo | Regla |
|---|---|
| Motivo | Presupuesto / Disponibilidad / Condiciones profesionales / Visita al vivero / Otra consulta. Obligatorio. |
| Familia de interés | Olivos / Palmeras / Yuccas / Otras familias / Varias o por definir. Obligatorio. Permitir selección multiple con una opción válida sin decidir. |
| Destino | Localidad y país en un campo libre con ayuda clara. Obligatorio, admite "por definir" para una consulta preliminar. |
| Tu consulta | Texto obligatorio no vacío. Ayuda según motivo. No imponer 100 caracteres ni un briefing largo. |

"Condiciones profesionales" aparece solo para profesional. Si el perfil cambia a particular, se limpia un motivo incompatible y se pide elegir otro. En "Visita", destino sigue describiendo el destino previsto de la planta; la ayuda lo aclara y admite "por definir". No pedir una dirección postal completa.

**Ayudas por motivo:**
- Presupuesto/disponibilidad: "Indica especies, formatos y cantidades orientativas. Puedes escribir qué necesitas concretar."
- Condiciones: "Cuéntanos tu actividad y las condiciones qué necesitas consultar."
- Visita: "Indica qué te interesa ver y, si lo sabes, cuándo te vendría bien. Esta consulta no confirma una cita."
- Otra: "Describe brevemente qué necesitas consultar al vivero."

**No añadir:** selector de stock, precio, SKU, una lista de 139 grupos, un mínimo numerico inventado, calendario de disponibilidad, subida real de Excel o varios datos de facturación. Los números que escriba el usuario son su solicitud, no una reserva.

El CTA "Consultar olivos" preselecciona familia Olivos. No inventa cantidad, perfil ni motivo. Los CTA de perfil pueden preseleccionar profesional+actividad sin bloquear la edición.

### Paso 3. Cómo contactar contigo

| Campo | Regla |
|---|---|
| Nombre de contacto | Obligatorio para todos. |
| Email | Obligatorio y validado con reglas razonables; se necesita para el acuse previsto. |
| Via preferida: email / teléfono | Obligatoria. |
| Teléfono | Se muestra y exige solo al elegir teléfono. Aceptar formato internacional; no restringir a nueve digitos espanoles. |

Resumen compacto de perfil, empresa si aplica, motivo, interés y destino. Botón Editar para regresar sin perder datos.

**Nota de demo visible:** "Utiliza datos ficticios. No se envíará esta consulta ni se guardaran tus datos."

**Botón final propuesto:** "Simular envío de consulta". En el sitio de producción seria "Envíar consulta". No ocultar esa diferencia para que la demo parezca un sistema ya conectado.

No incluir una casilla de marketing por defecto ni un texto de consentimiento inventado. La versión real requerirá su tratamiento de privacidad. El prototipo no transmite datos; no necesita fingir una politica de producción. Puede ofrecer una nota informativa de demostración que explique exactamente su comportamiento.

## 3. Estados y validación

- **Inicial:** campos visibles con labels permanentes, no solo placeholders.
- **Incompleto:** mensaje junto al campo y foco en el primer error; no borrar el resto. No marcar error al cargar ni antes de que intente avanzar.
- **Rama modificada:** limpiar campos que dejan de aplicar, conservar los compatibles. Un particular no hereda empresa ni actividad profesional en el resumen.
- **Preparando confirmación:** estado breve y determinista si hace falta; el texto debe decir "Preparando vista prevía", no "Contactando con el servidor".
- **Completado:** resumen y confirmación simulada, claramente rotulada.
- **Reiniciar:** volver a consulta vacía mediante acción explicita. Una recarga puede limpiar el estado; no persistir datos personales en `localStorage`.

No inventar errores aleatorios de backend. La demo puede validar errores de usuario; no tiene un servidor de envío que falle.

## 4. Pantalla final y vista prevía del correo

Encabezado de estado de la demo:

> Simulación completada.
> No se ha envíado ninguna solicitud. Esta es la confirmación prevista para la web final.

**Vista prevía de confirmación al cliente:**

> Gracias por contactar con Mas de Valero.
> Hemos recibido tu consulta. Nuestro equipo se pondra en contacto contigo por la vía indicada en un plazo orientativo de 24-48 horas.

El plazo procede de la descripción de Pablo. Su confirmación como promesa pública queda pendiente. No añadir "respuesta garantizada", horarios laborables ni excepciones que nadie ha confirmado.

Botones: **Ver correo de confirmación** y **Volver al inicio**. El correo es un panel desplegable o vista local, no un envío real.

**Asunto propuesto:** Hemos recibido tu consulta | Mas de Valero

**Cuerpo propuesto:**

> Hola, [nombre]:
>
> Gracias por contactar con Mas de Valero. Hemos recibido tu consulta sobre [motivo] y nuestro equipo revisará la información que nos has facilitado.
>
> Nos pondremos en contacto contigo por la vía indicada en un plazo orientativo de 24-48 horas.
>
> Resumen de tu consulta: [resumen de los campos activos].
>
> Mas de Valero

Antes del cuerpo mostrar siempre "Vista prevía / correo no envíado". Escapar el contenido escrito por el usuario; no usar `dangerouslySetInnerHTML` para construir la vista prevía.

## 5. Contrato de datos mínimo, no modelo de CRM

Modelo de estado orientativo:

```ts
type Profile = 'professional' | 'private';
type ProfessionalType = 'garden' | 'wholesale' | 'landscaping' | 'other';
type Reason = 'quote' | 'availability' | 'terms' | 'visit' | 'other';
type Family = 'olives' | 'palms' | 'yuccas' | 'other' | 'undecided';
type ContactChannel = 'email' | 'phone';

type InquiryDraft = {
  profile: Profile | null;
  professionalType?: ProfessionalType;
  company?: string;
  reason: Reason | null;
  families: Family[];
  destination: string;
  description: string;
  contactName: string;
  email: string;
  preferredChannel: ContactChannel | null;
  phone?: string;
};
```

Es un contrato de interacción, no un componente implementado. Mantenerlo simple. Al generar resumen, incluir solo datos pertinentes de la rama activa. Si se elige "Varias o por definir", no obligar a escoger también una familia concreta.

No llamadas `fetch`/XHR a endpoints de formulario, no servicios de email, no CRM, no autenticación, no claves API. Una función local genera el resumen y el estado de exito simulado.

## 6. Escenarios que deben funcionar

| Escenario | Resultado esperado |
|---|---|
| Garden que consulta olivos | Empresa y actividad presentes; familia preseleccionable; presupuesto/disponibilidad elegibles. |
| Mayorista con varias familias y destino internacional | Puede describir varias necesidades y un país no español sin que la web prometa transporte. |
| Paisajista sin cantidades definidas | Puede declarar lo pendiente y completar consulta sin inventar números. |
| Particular con compra de volumen | No bloqueado; sin campo empresa obligatorio; necesidad descrita y perfil claramente identificado. |
| Particular de una unidad | Consulta diferenciada, sin inventar mínimo ni afirmar que será aceptada. |
| Cambio profesional -> particular | Se retiran empresa/actividad y motivo incompatible; no quedan errores ocultos. |
| Preferencia teléfono -> email | El teléfono deja de ser obligatorio y no se incluye por accidente si se limpia. |
| Entrada desde yuccas | Familia preseleccionada, editable; no producto reservado. |
| Solicitud de visita | No se confirma fecha ni aparece una agenda real. |
| Cambio ES -> FR a mitad de formulario | Datos y paso conservados; labels, ayudas y errores cambian de idioma. |
| Email incorrecto / espacios vacíos | Error útil en el campo; el resto del trabajo no se pierde. |
| Completar y recargar | No se envían correos y no reaparecen datos personales almacenados de forma persistente. |
