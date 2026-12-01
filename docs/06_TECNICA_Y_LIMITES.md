# Implementación deliberadamente pequena

## 1. Stack propuesto

**Vite + React + TypeScript + CSS propio.** Build estático. Unicamente estado local de interfaz. No Next.js, SSR, servidor de negocio, base de datos, autenticación, panel de administración ni CMS para esta demo.

Esta es una decisión de simplicidad y encaje con la petición de Pablo, no una afirmación de que React sea necesario para cualquier landing. Tampoco es un diagnóstico del proyecto anterior, cuyo código no está incluido.

Usar versiones estables compatibles con el entorno de Codex; revisar los requisitos de Node del Vite elegido. No escribir números de versión inventados ni ejecutar migraciones en el proyecto previo. Mantener un solo gestor de paquetes y su lockfile.

## 2. Arranque sin destruir material

La carpeta entregada contiene documentación y assets, pero no `package.json`. No ejecutar un generador que vacie el directorio por estar ocupado. Crear la configuración mínima manualmente o generar un scaffold temporal y copiar solo los archivos nuevos necesarios, conservando `AGENTS.md`, `docs/`, `assets/`, `referencias/` y decisiones.

Si se trabaja dentro de un repositorio existente, comprobar primero su estado y las instrucciones aplicables. Crear una carpeta separada de propuesta, no reescribir la V1. No eliminar su servidor porque se llame Python.

## 3. Estructura orientativa, no arquitectura empresarial

```text
AGENTS.md
DECISIONES.md
ESTADO.md
package.json
package-lock.json
index.html
vite.config.ts
src/
  main.tsx
  App.tsx
  content/
    es.ts
    en.ts
    fr.ts
  components/
    Header.tsx
    Hero.tsx
    Specialties.tsx
    NurserySequence.tsx
    InquiryForm.tsx
    InquiryConfirmation.tsx
    Footer.tsx
  styles/
    tokens.css
    global.css
    sections.css
public/
  media/
tests/
  inquiry.spec.ts
  navigation.spec.ts
docs/
assets/
referencias/
```

Es una guía. No crear todos estos archivos vacíos en la fase 1 ni un design system generalizable para diez clientes. Evitar una arquitectura de cientos de componentes. Usar HTML semantico antes de componentes de biblioteca.

`assets/` es material de trabajo. Copiar a `public/media/` solo los recursos utilizados y sus variantes optimizadas. **No publicar `referencias/`, los informes, el ZIP de investigación ni todas las fotos** como si fueran recursos de la home. No incluir fuentes tipograficas del sistema operativo.

## 4. Comandos esperados cuando Codex implemente

```bash
npm install
npm run dev
npm run build
npm run preview
```

Crear scripts reales y documentar los que existan. Incluir un chequeo de TypeScript y pruebas de las ramas del formulario si se implementan. No declarar que `npm run test` funciona antes de haber creado ese script.

La salida de `npm run build` debe ser `dist/`. `npm run preview` sirve para comprobar esa salida localmente; no es un servidor de producción. La demo puede servirse como archivos estaticos, sin Python ni un backend propio. Fuente técnica: Vite, documentación de despliegue estático, consultada el 13-11-2026.

## 5. Rutas y navegación

Una home con anclas basta. Para comparar A/B, usar un mecanismo local ligero, por ejemplo un parametro de URL para elegir la apertura. No instalar un router solo para tener dos previews internas.

Tras elegir dirección, retirar de la navegación del comprador la variante descartada. Puede conservarse como artefacto local de revisión, sin mezclarse en la demo principal.

Si se utiliza una vista independiente para el formulario, asegurar que el botón Volver y el historial funcionan, sin requerir un servidor con reglas complejas. No crear rutas de catálogo, ficha, cuenta ni pedidos.

## 6. Idiomas

Diccionarios locales ES/EN/FR. No API de traducción ni plugin externo. Contenido y componentes separados para no duplicar tres webs. Cambiar `lang` del documento y textos de accesibilidad; conservar el estado pertinente de la consulta.

No afirmar SEO internacional completo: es una demo no indexable. No implementar `hreflang` apuntando a URLs que no existen. La futura publicación tendrá su configuración específica.

## 7. Movimiento y rendimiento

Comenzar con CSS, estados locales y APIs del navegador. La secuencia sticky puede usar progreso de scroll sin interceptar eventos de rueda. Si una biblioteca es realmente necesaria, elegir una, explicar su función y no importar tres motores de animación.

Solo la imagen principal se carga con prioridad alta. Imágenes secundarias con dimensiones declaradas, formatos adecuados y carga diferida. Generar variantes por ancho y `srcset`; no envíar la imagen desktop de 2000 px a todos los móviles.

El paquete contiene fotos seleccionadas, **no una garantía de peso final optimizado**. Los puntos focales requieren revisión visual. No importar el GIF grande, un iframe de YouTube al inicio ni video antes de tener un archivo apropiado y permiso.

Objetivos internos de demo, no requisitos contractuales ni resultados ya obtenidos:
- Mantener la primera carga móvil lo más cerca posible o por debajo de 1 MB transferido, sin video.
- Hero móvil idealmente por debajo de 250 KB y desktop por debajo de 450 KB, ajustando calidad sin destruir textura.
- JS de la entrada idealmente por debajo de 200 KB comprimidos; justificar desvíaciones.
- Evitar desplazamientos de layout al cargar imágenes o fuentes. Texto principal visible sin esperar animaciones.

Medir con herramientas disponibles, registrar entorno y limitaciones. No prometer un 100 de Lighthouse ni falsificar métricas.

## 8. Honestidad de la demo

Formulario sin endpoint, sin email real, sin persistencia de datos personales y sin llamadas a servicios externos. Mostrar aviso antes de completar y en confirmación. Las llamadas o emails de contacto no se disparan automáticamente; en modo demo los controles pueden explicar el comportamiento final sin iniciarlo.

No recoger credenciales, introducir claves API o instalar un CRM. No generar facturas ni supuestos pedidos. La ampliación futura no debe poder activarse con un simple flag: no está implementada.

Noindex en la demo. **Noindex no equivale a acceso privado.** No publicar ni compartir una URL pública sin petición expresa y revisión de permisos de recursos.

## 9. No hay trabajo de producción escondido

No instalar WordPress, WooCommerce, taxonomías, schemas de inventario, sincronización ERP, SMTP, captcha real, consent manager de marketing, GA4, Tag Manager, chatbots ni calendarios externos.

Si surge una idea valiosa que no cabe en una demo visual, anotarla en `docs/11_FUTURO_NO_CONSTRUIR.md` y seguir. No usarla como excusa para reconstruir el backend que Pablo ha pedido evitar.
