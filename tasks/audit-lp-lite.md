---
task: audit-lp-lite
responsavel: "@pente-fino-lp"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/pages/tsl.html
  - outputs/pages/lp-short.html
  - outputs/copy/tsl-sales-page.md
  - outputs/copy/lp-short-copy.md
Saida: |
  - outputs/audit/pente-fino-lite-report.md
human_approval:
  required: false
  checkpoint: "Auditoria automatica Pente Fino Lite"
---

# Task: Audit LP Lite

## Objetivo

Auditar TSL e LP Short antes de performance/deploy.

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Pente Fino LP deve:

1. Ler a fase `phase-11-audit` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, templates, checklists e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-11-audit-execution-compliance.md`:
   - arquivos consultados;
   - hard gates executados;
   - issues encontradas;
   - correcoes exigidas/feitas;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-11-audit-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de auditar, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/templates/visual-assets-framework.md`
- `squads/Toque-de-Wisky/checklists/pente-fino-checklist.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-copy.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-oferta.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-design.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-visual.md`

## Agentes Envolvidos

- Stefan Georgi: RMBC e estrutura de copy
- Dan Kennedy: urgencia, oferta, CTA
- Hormozi Advisor: value equation
- Hormozi Closer: CLOSER
- Uma: UX, mobile, visual
- Alex: consolidacao

## Hard Gates

- Zero `fbq(`
- Zero emojis
- Zero placeholders
- UTMify presente
- Precos iguais aos de `data/products.md`
- CTAs Ticto
- Hero antes/depois permitido conforme regra canonica do Toque de Wisky
- Nenhum antes/depois usado como criativo de anuncio dentro da pagina
- Portugues revisado
- Apenas `outputs/pages/tsl.html` e `outputs/pages/lp-short.html` existem como paginas do workflow
- TSL contem as secoes obrigatorias do framework TSL
- LP Short contem as secoes obrigatorias do framework LP Short
- Primeira dobra esta na ordem canonica
- Ativos visuais obrigatorios do framework visual foram usados
- Imagens finais sao WebP
- Nao ha `.png`, `.jpg` ou `.jpeg` em `src` ou `background-image`
- Nao ha Tailwind, Bootstrap, React, jQuery ou page builder
- CTA principal aparece above the fold no mobile
- Nao ha links de teste ou URLs placeholder

## Output

`outputs/audit/pente-fino-lite-report.md`

## Relatorio Obrigatorio

O relatorio deve conter:

- Checklist da TSL contra `templates/tsl-page-framework.md`
- Checklist da LP Short contra `templates/lp-short-framework.md`
- Checklist visual contra `templates/visual-assets-framework.md`
- Hard gates programaticos
- Issues HIGH/MEDIUM/LOW
- Correcoes exigidas antes da Fase 12

## Success Criteria

- Issues HIGH corrigidos
- Relatorio consolidado gerado
- TSL e LP Short aprovadas contra frameworks completos
- Pre-QA Lite PASS
