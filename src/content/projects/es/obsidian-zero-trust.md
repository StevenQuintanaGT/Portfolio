---
title: Notas privadas con Zero Trust
summary: Acceso móvil seguro a un vault privado de Obsidian desplegando Quartz v5 en Cloudflare Workers detrás de Cloudflare Access por correo único y reconstrucciones automáticas vía Deploy Hook.
category: Cloud · Seguridad
cover: /projects/obsidian-zero-trust.webp
problem: Quería consultar mis notas de Obsidian desde el celular con búsqueda y enlaces entre notas, pero sin exponer mi vault privado a internet.
result: Publiqué el vault con Quartz v5 en Cloudflare Workers detrás de Cloudflare Access (política restringida a un solo correo), con las URLs públicas de Workers desactivadas y builds automáticos mediante un Deploy Hook y un token de GitHub de solo lectura.
tools: [Cloudflare Workers, Cloudflare Access, Quartz, GitHub Webhooks, Obsidian]
shortTags: [Cloudflare, Zero Trust]
order: 1
article: notes-obsidian-quartz
repo: https://github.com/StevenQuintanaGT/notes-web
---
