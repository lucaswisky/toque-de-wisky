---
task: checklist-final-lite
responsavel: "@dr-master"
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

## Output

- `outputs/checklist/project-checklist-final.md`
- `outputs/checklist/project-checklist-final.pdf`

## Success Criteria

- Checklist claro
- Sem termos internos
- Sem nomes de agentes
- Proximos passos objetivos
