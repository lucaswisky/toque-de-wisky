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

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Page Generator deve:

1. Ler a fase `phase-13-deploy` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Confirmar que a Fase 12 esta PASS antes do deploy.
6. Registrar evidencias em `outputs/qa/phase-13-deploy-execution-compliance.md`:
   - arquivos consultados;
   - arquivos copiados para deploy/;
   - comandos executados ou pendencias manuais;
   - URLs testadas;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-13-deploy-release-gate.md`.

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
