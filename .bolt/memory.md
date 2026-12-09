# Project memory

## Product intent & audience

- Proyecto universitario INF460: web de **promoción de una farmacia** (no granja). React + TypeScript + CSS sobre template vite-react; ver `.bolt/prompt` para instrucciones globales.
- 5 páginas: Inicio (banner promocional), Productos (categorías y precios de ejemplo), Servicios, Galería (características por foto), Contacto (formulario, horarios, mapa).
- Consigna: ≥5 páginas, ≥10 componentes reutilizables, responsive, español/inglés, 3 combinaciones de colores, tamaños de texto variables, menú en todas las páginas, banner y pie de página, formularios/listas/imágenes, mapa geográfico, y sección con API pública de salud citando la fuente.
- Sin cuentas de usuario ni panel administrativo; no inventar requisitos. Audiencia: evaluador del curso; contenido de salud orientativo, no diagnóstico.

## Brand personality & voice

- Farmacia **Farmacia Vitalia** (nombre ficticio definido): identidad profesional, confiable y cuidada; tono informativo, claro y orientativo.

## Visual design & UX direction

- Menú permanente (desktop y móvil), pie de página común con contacto/horarios/enlaces; banner solo en Inicio.
- Selector global de **3 paletas** (sin violeta): blanco/turquesa/azul oscuro; verde suave/crema/gris oscuro; celeste/amarillo suave/gris oscuro.
- **5 tamaños de texto globales** (pequeño a extragrande) y **selector global de tipografía**; selector de idioma ES/EN (textos, botones, formularios, mensajes).
- Responsive: menú adaptable, tarjetas reorganizables, imágenes proporcionales, formularios/mapa cómodos en móvil.
- Componentes planificados (≥10): encabezado, menú, banner, selector de idioma, tarjetas producto/servicio, categorías, galería, formulario, horarios, mapa, footer.

## Decisions, constraints & rationale

- Solo React + TS + CSS; sin librerías extra de UI/íconos (ver `.bolt/prompt`). Prioridad: cumplir la consigna exacta y minimizar créditos.
- Formulario de contacto persiste consultas en **Supabase**: tabla única con permiso **solo de inserción** (se corrigieron privilegios excesivos detectados en revisión).
- API pública elegida: **OpenFDA**, con indicación de fuente y estados de carga/no disponible/error.
- Estado: **implementación completa y aprobada** — las 5 vistas, navegación, controles globales (idioma, tipografía, paleta), galería, mapa, API y formulario conectado; compilación, TypeScript y lint pasan; se limpiaron 2 iconos sin uso.
- Entrega pendiente: subir a GitHub y compartir enlace para la plataforma del curso.

## Open questions & assumptions

- La implementación se verificó por compilación/lint; **sin comprobación visual interactiva** (el entorno no tiene navegador): conviene revisión visual del usuario.
- Fotos de banco de imágenes asumidas (no propias); datos de contacto/horarios ficticios ya integrados.
- Supuesto vigente: API sin clave (OpenFDA lo permite); persistencia vía Supabase sin autenticación de usuarios.