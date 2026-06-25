---
task: checklist-final-lite
responsavel: "@wisky"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/deploy/live-urls.md
  - outputs/copy/ads-copy.md
  - outputs/creatives/creative-specs.md
  - data/products.md
Saida: |
  - outputs/checklist/project-checklist-final.md
  - outputs/checklist/project-checklist-final.pdf
human_approval:
  required: false
  checkpoint: "Handoff final Lite"
---

# Task: Checklist Final Lite

## Objetivo

Gerar checklist final de handoff com o que foi entregue e o que ainda depende da equipe do projeto.

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Wisky deve:

1. Ler a fase `phase-14-checklist-final` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, templates e checklists listados em "Regras Canonicas Obrigatorias".
6. Verificar release gates PASS das fases anteriores exigidas.
7. Registrar evidencias em `outputs/qa/phase-14-checklist-final-execution-compliance.md`:
   - arquivos consultados;
   - entregaveis confirmados;
   - pendencias humanas;
   - checklist criado;
   - criterios atendidos.

Wisky so pode encerrar o workflow depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-14-checklist-final-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de concluir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/templates/visual-assets-framework.md`
- `squads/Toque-de-Wisky/checklists/pente-fino-checklist.md`

O handoff deve confirmar que as paginas foram entregues no padrao completo do
Toque de Wisky, nao apenas que os arquivos existem.

## Incluir

- URLs das paginas
- Produto e checkout Ticto
- Order bump
- 10 ads
- 10 criativos visuais
- Pendencias humanas:
  - cadastrar produto na Ticto
  - conferir checkout
  - configurar UTMify
  - subir campanhas Meta Ads
  - monitorar primeiras vendas
- Confirmacao de que a TSL segue o framework completo
- Confirmacao de que a LP Short segue o framework completo
- Confirmacao de que os ativos visuais seguem o framework visual completo
- Confirmacao de que a auditoria Pente Fino e o performance gate estao PASS

## Output

- `outputs/checklist/project-checklist-final.md`
- `outputs/checklist/project-checklist-final.pdf`

## Success Criteria

- Checklist claro
- Sem termos internos
- Sem nomes de agentes
- Proximos passos objetivos
