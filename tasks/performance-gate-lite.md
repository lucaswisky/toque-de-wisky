---
task: performance-gate-lite
responsavel: "@page-generator"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/pages/tsl.html
  - outputs/pages/lp-short.html
Saida: |
  - outputs/audit/performance-lite-report.md
human_approval:
  required: false
  checkpoint: "Performance gate automatico"
---

# Task: Performance Gate Lite

## Objetivo

Garantir que as duas paginas Lite estejam prontas para deploy.

## Checks

- Todas as imagens em WebP
- Pagina < 800KB
- Lazy loading em imagens below-the-fold
- Google Fonts com preconnect/display swap
- Zero JS pesado
- Zero dependencia externa exceto Google Fonts e UTMify
- UTMify carregando sem `setTimeout` no latest.js
- Mobile-first

## Output

`outputs/audit/performance-lite-report.md`

## Success Criteria

- Todas as checks PASS
- Paginas corrigidas se necessario
- Pre-QA Lite PASS
