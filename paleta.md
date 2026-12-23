# Paleta — msquintana.com

Paleta monocromática **Atlas Técnico (Modo Espacio)** y **Obsidiana y Luz Estelar** de la identidad **Ligadura Editorial SQ**. Los valores del sitio viven en [`src/styles/global.css`](src/styles/global.css).

## Fondos y superficies (Modo Espacio)

| Rol | Variable (sitio) | Token de marca | Color | Uso |
| --- | --- | --- | --- | --- |
| Fondo principal | `--bg-primary` | `--mq-bg` | `#000000` | Fondo negro puro de página y lienzo estelar |
| Superficie | `--bg-surface` | `--mq-surface` | `#0C0C0D` (`#0A0A0C`) | Bloques de código, metadatos técnicos y paneles mínimos |
| Superficie hover | `--bg-surface-hover` | — | `rgba(255, 255, 255, 0.04)` | Realce sutil al pasar el cursor en filas y botones |
| Superficie secundaria | — | `--mq-surface-2` | `#141418` | Elevación sutil en recursos de marca y badges |
| Borde sutil | `--border-subtle` | — | `rgba(255, 255, 255, 0.14)` | Líneas `1px` editoriales, separadores `+ ─── +` y divisores |
| Borde fuerte | `--border-strong` | `--mq-border` | `rgba(255, 255, 255, 0.30)` (`#26262C`) | Bordes de énfasis, botones activos y foco |

## Texto y acento

| Rol | Variable (sitio) | Token de marca | Color | Uso |
| --- | --- | --- | --- | --- |
| Texto principal | `--text-primary` | `--mq-text` | `#EAEAE6` (`#F4F4F5`) | Blanco hueso cálido para títulos y párrafos (evita fatiga visual) |
| Texto secundario | `--text-secondary` | `--mq-text-muted` | `#A6A6A2` (`#8E8E98`) | Gris lunar de alto contraste (~8.5:1) para descripciones y subtítulos |
| Texto atenuado | `--text-muted` | `--mq-text-subtle` | `#6E6E6A` (`#52525B`) | Índices (`01`–`04`), metadatos decorativos y cruces `+` |
| Acento único | `--accent` | `--mq-text-strong` | `#FFFFFF` | Blanco puro exclusivo para estados activos, hover y foco |

> **Regla cromática:** cero neones, cero degradados de color saturado y cero estética de terminal con colores fluorescentes. La jerarquía se construye únicamente con tipografía, contraste luminoso y líneas `1px`.

## Semánticos sobrios (solo estados de UI / callouts)

| Rol | Token de marca | Color | Uso |
| --- | --- | --- | --- |
| Éxito | `--mq-success` | `#4ADE80` | Confirmaciones puntuales o callouts de éxito |
| Advertencia | `--mq-warning` | `#EAB308` | Callouts de advertencia técnica en artículos |
| Peligro | `--mq-danger` | `#F87171` | Errores críticos o alertas en documentación |

## Tipografía

| Uso | Variable | Stack web |
| --- | --- | --- |
| Títulos / Display editorial | `--font-serif` | `'Newsreader', Georgia, serif` |
| Texto de lectura y UI | `--font-sans` | `'Inter', system-ui, -apple-system, sans-serif` |
| Índices, etiquetas, fechas y código | `--font-mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` |

## Sobre fondo claro (CV, documentos y PDF)

| Rol | Token de marca | Color |
| --- | --- | --- |
| Fondo claro | `--mq-light-bg` | `#FAFAFA` |
| Superficie clara | `--mq-light-surface` | `#FFFFFF` |
| Borde claro | `--mq-light-border` | `#E4E4E7` |
| Texto tinta | `--mq-light-ink` | `#09090B` |
| Texto secundario | `--mq-light-muted` | `#52525B` |
| Texto atenuado | `--mq-light-subtle` | `#A1A1AA` |
