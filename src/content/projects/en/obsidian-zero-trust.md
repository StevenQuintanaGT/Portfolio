---
title: Private notes behind Zero Trust
summary: Exposed a private Obsidian vault to mobile devices without public access by deploying Quartz v5 on Cloudflare Workers behind single-email Cloudflare Access and automated GitHub Deploy Hooks.
category: Cloud · Security
cover: /projects/obsidian-zero-trust.webp
problem: I wanted to browse my Obsidian notes from my phone with search and wikilinks intact, without exposing my private vault to the public internet.
result: Deployed Quartz v5 on Cloudflare Workers behind Cloudflare Access (single-email policy), disabled default workers.dev and preview URLs, and automated rebuilds via a Deploy Hook with a read-only fine-grained GitHub token.
tools: [Cloudflare Workers, Cloudflare Access, Quartz, GitHub Webhooks, Obsidian]
shortTags: [Cloudflare, Zero Trust]
order: 1
article: notes-obsidian-quartz
repo: https://github.com/StevenQuintanaGT/notes-web
---
