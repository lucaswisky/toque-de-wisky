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

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Page Generator deve:

1. Ler a fase `phase-12-performance` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, SOP e checklist listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-12-performance-execution-compliance.md`:
   - arquivos consultados;
   - checks executadas;
   - otimizacoes feitas;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-12-performance-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de auditar performance, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/sops/ai/SOP-AI-004-page-generation.md`
- `squads/Toque-de-Wisky/checklists/pente-fino-checklist.md`

Performance nao pode corrigir pagina removendo secoes obrigatorias dos
frameworks. Otimizacao deve preservar TSL, LP Short e ativos visuais completos.

## Checks

- Todas as imagens em WebP
- Pagina < 800KB
- Lazy loading em imagens below-the-fold
- Google Fonts com preconnect/display swap
- Zero JS pesado
- Zero dependencia externa exceto Google Fonts e UTMify
- UTMify carregando sem `setTimeout` no latest.js
- Mobile-first
- Zero `.png`, `.jpg` ou `.jpeg` em `src` e `background-image`
- Zero `fbq(`
- CTA principal above the fold preservado

## Output

`outputs/audit/performance-lite-report.md`

## Success Criteria

- Todas as checks PASS
- Paginas corrigidas se necessario
- Pre-QA Lite PASS
