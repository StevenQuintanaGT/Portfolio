<div align="center">

<img src="public/brand/logo-full.svg" alt="Steven Quintana" width="420">

# msquintana.com

**Portafolio personal de Steven Quintana: ciberseguridad y cloud.**

[Ver el sitio](https://msquintana.com) · [Blog](https://msquintana.com/es/blog/) · [LinkedIn](https://www.linkedin.com/in/msquintana)

</div>

Sitio estático de una sola página, con un blog de artículos y write-ups técnicos. Usa la identidad **Atlas Técnico** junto a **Ligadura Editorial SQ** (paleta monocromática en negro puro `#000000`), tipografía Newsreader, Inter y JetBrains Mono, y estética astronómica editorial. Está en **inglés** (`/`) y **español** (`/es/`), y el selector ES / EN cambia de idioma en cualquier página.

## Qué tiene

| Parte | Qué hace |
| --- | --- |
| **Inicio** | Propuesta de valor, telemetría de disponibilidad, acciones directas (copiar correo, LinkedIn, GitHub), ilustración vectorial animada del agujero negro y campo estelar monocromático con cometas. |
| **Secciones** | 01 Proyectos (índice editorial *Problema → Solución → Impacto*), 02 Escritos Recientes, 03 Formación y Trayectoria (perfil, stack técnico, experiencia, educación y certificaciones) y 04 Contacto. |
| **Blog** | Artículos en Markdown en columna de lectura de `68ch`, filtro por etiquetas, tiempo de lectura, código resaltado con Shiki (`min-dark`), diagramas Mermaid monocromáticos y feed RSS. |
| **SEO** | `<title>`, descripción, `canonical`, `hreflang` y Open Graph en todas las páginas. La portada usa `public/images/og-image.png` y los artículos generan sus vistas previas (`1200×630`) en el build. |
| **Navegación** | Barra superior fija con blur, marca activa según scroll y menú desplegable en móvil. Todas las animaciones respetan `prefers-reduced-motion`. |

## Tecnologías

| Uso | Herramienta |
| --- | --- |
| Sitio | [Astro](https://astro.build) 7, HTML estático sin frameworks de interfaz |
| Contenido | Colecciones de contenido de Astro, validadas con Zod |
| Idiomas | Rutas i18n de Astro (`en` por defecto, `es` en `/es/`) |
| Código en el blog | Shiki con el tema `min-dark` |
| Feed | `@astrojs/rss` |
| Imágenes Open Graph | `satori` + `@resvg/resvg-js`, con las fuentes de `@fontsource` |
| Tipografía | Newsreader (títulos), Inter (texto) y JetBrains Mono (metadatos, etiquetas y código) |
| Hosting | Cloudflare Pages |

## Verlo en tu computadora

Requiere Node.js 22.23 o más reciente.

```bash
npm install
npm run dev       # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo; se recarga al guardar. Muestra también los borradores del blog. |
| `npm run build` | Genera el sitio publicable en `dist/`, sin borradores. |
| `npm run preview` | Sirve `dist/` para revisarlo como quedará publicado. |

## Cómo editar el contenido

| Quiero cambiar… | Archivo |
| --- | --- |
| Textos de la interfaz, experiencia, habilidades y certificaciones (en los dos idiomas) | [`src/i18n/ui.ts`](src/i18n/ui.ts) |
| Correo, GitHub, LinkedIn y Credly | [`src/config.ts`](src/config.ts) |
| Proyectos | `src/content/projects/en/*.md` y `src/content/projects/es/*.md` |
| Artículos del blog | `src/content/blog/*.md` |
| Colores, tipografía y espaciado | [`src/styles/global.css`](src/styles/global.css) |
| Estilos de lectura de los artículos | [`src/styles/prose.css`](src/styles/prose.css) |
| Diseño de las imágenes de vista previa | [`src/lib/og.ts`](src/lib/og.ts) |

### Proyectos

Cada proyecto tiene un archivo por idioma, con el mismo nombre en `en/` y en `es/`:

```md
---
title: Arch Linux Environment (Dotfiles)
category: Sistemas · Automatización   # opcional: categoría técnica
summary: Resumen editorial breve de una o dos líneas para la portada.
problem: Qué problema resuelve.
result: Qué se logró.
tools: [Arch Linux, Bash, Git]
shortTags: [LINUX, BASH]              # opcional: etiquetas cortas en la lista
order: 4                              # posición en la lista
repo: https://github.com/…            # opcional: enlace al repositorio
demo: https://…                       # opcional: enlace al sitio en vivo
article: slug-del-articulo            # opcional: enlace a una nota técnica del blog
draft: true                           # opcional: lo oculta hasta que esté listo
---
```

### Artículos del blog

El nombre del archivo es la URL: `src/content/blog/dns-cloudflare-router-claro.md` se publica en
`/blog/dns-cloudflare-router-claro/` y `/es/blog/dns-cloudflare-router-claro/`.

```md
---
title: Cómo cambiar los DNS de un router Claro a Cloudflare
description: Resumen corto; se usa en la lista, en Google y en LinkedIn.
date: 2026-10-26
updated: 2026-11-02          # opcional
tags: ["redes", "dns"]
lang: es                     # es (por defecto) o en
draft: true                  # los borradores solo se ven con npm run dev
---

## Primera sección
```

Para publicar un artículo, cambia `draft: true` a `draft: false`. Con eso aparece en el blog, en el feed RSS y en las
páginas de sus etiquetas, y se genera su imagen de vista previa.

> En los artículos de seguridad no publiques IPs reales, nombres de redes, credenciales ni datos de terceros.

### Sintaxis de Obsidian

Los artículos aceptan wikilinks de Obsidian ([`src/lib/wikilinks.mjs`](src/lib/wikilinks.mjs)):

| Escribes | Se publica como |
| --- | --- |
| `![[captura.png]]` | Imagen optimizada; tiene que estar en la carpeta del artículo |
| `![[captura.png\|Texto alternativo]]` | Imagen con ese texto alternativo (un tamaño como `\|300` se ignora) |
| `[[otro-articulo]]` | Enlace a ese artículo del blog |
| `[[otro-articulo#Un título\|texto]]` | Enlace a una sección de ese artículo, con texto propio |
| `[[nota-de-apuntes]]` | Texto normal, si la nota no es un artículo del blog |

Si una imagen `![[...]]` no está junto al `index.md`, el build se detiene y dice qué archivo falta.

Los bloques ` ```mermaid ` se dibujan como diagramas con los colores del sitio ([`src/scripts/mermaid.ts`](src/scripts/mermaid.ts)).
Mermaid solo se descarga en los artículos que tienen un diagrama.

Los *callouts* de Obsidian (`> [!note]`, `> [!tip]`, `> [!important]`, `> [!warning]`, `> [!danger]`, `> [!bug]`, incluidos los plegables `[!note]+` / `[!note]-`) se transforman automáticamente en bloques destacados con ícono y color según su tipo ([`src/lib/callouts.mjs`](src/lib/callouts.mjs)).

## Estructura

```
public/                 favicons, manifest y brand/ (logos y símbolo)
src/
├── components/         secciones de la portada (Nav, Hero, BlackHoleAtlas, Projects, Background, Contact, Footer…)
│   └── blog/           índice, metadatos, etiquetas y vista de artículo
├── content/
│   ├── blog/           artículos en Markdown
│   └── projects/       proyectos en Markdown (en/ y es/)
├── i18n/ui.ts          todos los textos en inglés y español
├── layouts/Base.astro  <head>, fuentes @fontsource, SEO y Open Graph
├── lib/                consultas del blog y proyectos, wikilinks, callouts e imágenes Open Graph
├── pages/              rutas: /, /es/, /blog, /es/blog, /rss.xml, /og/*.png, /404
├── scripts/            campo estelar con cometas, animaciones de scroll y Mermaid monocromático
└── styles/             estilos globales (global.css) y de lectura (prose.css)
```

## Publicación

El sitio se publica en **Cloudflare Pages** desde este repositorio. Cada push a `main` lo vuelve a construir solo.

| Ajuste | Valor |
| --- | --- |
| Framework preset | Astro |
| Comando de build | `npm run build` |
| Carpeta de salida | `dist` |
| Variable de entorno | `NODE_VERSION` = `22.23.4` o más reciente |

El dominio `msquintana.com` se agrega en **Custom domains** del proyecto. El correo del dominio usa registros MX y TXT
aparte, que no hay que tocar.

---

Hecho por [Steven Quintana](https://msquintana.com) · Atlas Técnico & Ligadura Editorial SQ.
