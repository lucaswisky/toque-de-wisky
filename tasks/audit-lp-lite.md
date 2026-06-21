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

## Output

`outputs/audit/pente-fino-lite-report.md`

## Success Criteria

- Issues HIGH corrigidos
- Relatorio consolidado gerado
- Pre-QA Lite PASS
