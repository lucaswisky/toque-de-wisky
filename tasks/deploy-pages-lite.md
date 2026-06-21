---
task: deploy-pages-lite
responsavel: "@page-generator"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/pages/tsl.html
  - outputs/pages/lp-short.html
Saida: |
  - deploy/
  - outputs/deploy/live-urls.md
human_approval:
  required: false
  checkpoint: "Deploy automatico das paginas Lite"
---

# Task: Deploy Pages Lite

## Objetivo

Preparar `deploy/` e publicar as duas paginas do Toque de Wisky no Cloudflare Pages.

## Processo

1. Criar `deploy/`.
2. Copiar `outputs/pages/tsl.html`.
3. Copiar `outputs/pages/lp-short.html`.
4. Copiar assets necessarios.
5. Deploy no Cloudflare Pages.
6. Registrar URLs em `outputs/deploy/live-urls.md`.

## URLs Esperadas

- `https://main.{project-name}.pages.dev/tsl.html`
- `https://main.{project-name}.pages.dev/lp-short.html`

## Success Criteria

- URLs acessiveis
- UTMify carrega em producao
- Mobile carrega em menos de 3s
- Pre-QA Lite PASS
