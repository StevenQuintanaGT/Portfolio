# Paleta — msquintana.com

Sistema monocromático dual **Atlas Técnico** + **Ligadura Editorial SQ**: **Modo Monografía** (claro editorial en papel marfil, principal) y **Modo Observatorio** (oscuro espacial en `#000000`, seleccionable mediante el switch `☾ / ☀` en la barra de navegación). Los valores del sitio viven en [`src/styles/global.css`](src/styles/global.css).

## Modo Monografía — Principal (`:root`)

| Rol | Variable (sitio) | Token de marca | Color | Uso |
| --- | --- | --- | --- | --- |
| Fondo principal | `--bg-primary` | `--mq-light-bg` | `#F8F7F4` (`#FAFAFA`) | Papel editorial marfil cálido |
| Superficie | `--bg-surface` | `--mq-light-surface` | `#FFFFFF` | Tarjetas de proyectos, menú móvil y paneles |
| Superficie secundaria | `--bg-surface-muted` | — | `#F1EFEA` | Escenarios visuales de proyectos |
| Superficie código | `--bg-code` | — | `#141416` | Bloques de código (Shiki `min-dark`) con alto contraste |
| Borde sutil | `--border-subtle` | `--mq-light-border` | `rgba(17, 17, 19, 0.13)` | Líneas `1px` editoriales y separadores `+ ─── +` |
| Borde fuerte | `--border-strong` | — | `rgba(17, 17, 19, 0.30)` | Bordes activos, botones y foco |
| Texto principal | `--text-primary` | `--mq-light-ink` | `#141416` (`#09090B`) | Tinta grafito profunda para títulos y párrafos |
| Texto secundario | `--text-secondary` | `--mq-light-muted` | `#525250` | Descripciones y subtítulos (~7.4:1 WCAG AAA) |
| Texto atenuado | `--text-muted` | `--mq-light-subtle` | `#767570` | Metadatos, índices y cruces `+` (~4.6:1 WCAG AA) |
| Acento único | `--accent` | `--mq-light-ink` | `#09090B` | Tinta obsidiana pura para hover, foco y botón sólido |

## Modo Observatorio — Alternativo (`:root[data-theme='dark']`)

| Rol | Variable (sitio) | Token de marca | Color | Uso |
| --- | --- | --- | --- | --- |
| Fondo principal | `--bg-primary` | `--mq-bg` | `#000000` | Negro puro con campo estelar y cometas |
| Superficie | `--bg-surface` | `--mq-surface` | `#0C0C0D` (`#0A0A0C`) | Tarjetas, menú móvil y bloques de código |
| Superficie secundaria | `--bg-surface-muted` | `--mq-surface-2` | `#111113` (`#141418`) | Elevación sutil y paneles técnicos |
| Borde sutil | `--border-subtle` | — | `rgba(255, 255, 255, 0.15)` | Líneas `1px` y separadores `+ ─── +` |
| Borde fuerte | `--border-strong` | `--mq-border` | `rgba(255, 255, 255, 0.32)` | Bordes de énfasis, flechas y foco |
| Texto principal | `--text-primary` | `--mq-text` | `#EAEAE6` (`#F4F4F5`) | Blanco hueso cálido para evitar fatiga visual |
| Texto secundario | `--text-secondary` | `--mq-text-muted` | `#A6A6A2` | Gris lunar de alto contraste (~8.4:1 WCAG AAA) |
| Texto atenuado | `--text-muted` | `--mq-text-subtle` | `#82827D` | Metadatos e índices (~5.5:1 WCAG AA) |
| Acento único | `--accent` | `--mq-text-strong` | `#FFFFFF` | Blanco puro para estados activos y hover |

> **Regla cromática:** cero neones, cero degradados de color saturado y cero estética comercial. La jerarquía se construye con tipografía editorial, contraste luminoso y líneas `1px`.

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
