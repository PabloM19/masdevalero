# Plan de trabajo con Codex

## No envíar todo como un único encargo

El problema anterior no se resuelve con un prompt más largo que vuelva a pedir "haz una web completa". Este paquete conserva el contexto, pero divide la implementación en resultados que se pueden ver y corregir.

| Fase | Prompt | Resultado esperado | Límite |
|---|---|---|---|
| 1. Dirección | `prompts/01_INICIO.txt` | Dos aperturas A/B implementadas, desktop y móvil. | Detenerse para elegir; no home completa. |
| 2. Home | `prompts/02_HOME_COMPLETA.txt` | Página completa con la dirección seleccionada y navegación. | Sin tienda ni backend; formulario aún puede ser provisional identificado. |
| 3. Consulta | `prompts/03_CONSULTA_E_IDIOMAS.txt` | Ramas, confirmación y email simulados; ES/EN/FR completos. | Ningun dato sale a servicios externos. |
| 4. Acabado | `prompts/04_ACABADO_Y_QA.txt` | Movimiento cuidado, optimización, pruebas y paquete listo para enseñar. | No despliegue automático ni funciones futuras. |

## Cómo elegir tras la fase 1

Pablo puede escribir, por ejemplo: "Me quedo con A. Mantén la composición fotográfica, pero acorta el titular y da más peso al CTA móvil. Registra eso como dirección elegida y aplica el prompt 02".

La elección puede incluir cambios concretos. No hace falta dar por cerrado cada color o cada pixel antes de continuar. Si ninguna propuesta convence, usar el prompt 05 para corregir la exploración, no avanzar por cansancio.

## Cómo responder a una entrega genérica

En vez de "hazlo más moderno", identificar el tramo y el problema: "la página vuelve a parecer una tienda porque el producto se presenta como una cuadrícula de referencias; quiero una escena de oferta con los olivos protagonistas y consulta, sin cesta".

`prompts/05_REORIENTAR_SI_SE_DESVIA.txt` convierte esa crítica en una corrección acotada. No obliga a cambiar todo lo ya validado.

## Cómo mantener contexto entre sesiones

`AGENTS.md` guarda reglas duraderas; `DECISIONES.md`, elecciones; `ESTADO.md`, fase y comprobaciones recientes. Los demas documentos se leen según tarea. No hace falta pegar 60 respuestas en cada turno ni confiar en que un enlace de chat sea accesible desde cualquier entorno.

Formato de `ESTADO.md`, cuando Codex lo cree:

```text
Fase actual:
Concepto elegido y cambios aprobados:
Ultimo resultado visible:
Comandos realmente ejecutados:
Pruebas completadas:
Pendientes reales:
Siguiente paso:
Limitaciones de entorno:
```

No más de una página salvo necesidad concreta. No sustituye al código ni declara aprobaciones inexistentes. `prompts/06_REANUDAR_EN_OTRA_SESION.txt` sirve para continuar sin reconstruir el encargo.

## Qué no hace falta

No instalar Figma ni otra herramienta nueva para empezar. No crear una skill. No contratar servicios de email o analítica. No pedir acceso al sistema interno del vivero. La documentación y los recursos locales bastan para esta propuesta.

Esto no garantiza por sí solo un diseño excelente: exige mirar las aperturas, elegir con criterio y corregir la ejecución. La diferencia es que ahora Codex tiene una dirección concreta, fuentes reales y límites, no libertad para convertir una landing en otro producto.
