---
task: visual-asset-design-lite
responsavel: "@visual-designer"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/strategy/big-idea.md
  - outputs/copy/tsl-sales-page.md
  - outputs/copy/lp-short-copy.md
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/visual/
  - outputs/visual/visual-assets-spec.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos ativos visuais"
---

# Task: Visual Asset Design Lite

## Objetivo

Criar a direcao e os ativos visuais obrigatorios das paginas do Toque de Wisky.

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Visual Designer deve:

1. Ler a fase `phase-08-visual` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, templates e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-08-visual-execution-compliance.md`:
   - arquivos consultados;
   - assets criados/especificados;
   - casamento copy-imagem;
   - Scroll Test;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-08-visual-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/visual-assets-framework.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-visual.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/relatorio-definitivo-copy-visual.md`

## Ativos Obrigatorios

Gerar ou especificar TODOS os ativos exigidos por
`templates/visual-assets-framework.md`. O minimo operacional e 18+ ativos:

- `outputs/visual/hero-image.webp`
- `outputs/visual/proof-grid.webp`
- `outputs/visual/pain-image-bw.webp`
- `outputs/visual/offer-stack-cluster.webp`
- `outputs/visual/app-mockup.webp`
- `outputs/visual/bio-photo.webp`
- `outputs/visual/cost-of-inaction.webp`
- `outputs/visual/mec-step1.webp`
- `outputs/visual/mec-step2.webp`
- `outputs/visual/mec-step3.webp`
- `outputs/visual/mec-step4.webp` quando aplicavel
- `outputs/visual/jornada-fase1.webp`
- `outputs/visual/jornada-fase2.webp`
- `outputs/visual/jornada-fase3.webp`
- `outputs/visual/prod-principal.webp`
- `outputs/visual/prod-bonus1.webp`
- `outputs/visual/prod-bonus2.webp`
- `outputs/visual/prod-bonus3.webp`
- `outputs/visual/visual-assets-spec.md`

## Regras Visuais

- Hero da pagina pode usar antes/depois.
- Criativos de anuncio nao podem usar antes/depois.
- Todas as imagens finais devem ser WebP.
- Visual deve ser mobile-first.
- Evitar aparencia generica de IA.
- Prova visual deve parecer realista e coerente com o nicho.
- Cada secao da TSL e da LP Short deve ter um elemento visual dedicado.
- Imagens de dor devem ser P&B ou dessaturadas.
- Imagens de desejo/resultado devem ser coloridas e aspiracionais.
- Expert real exige foto real; expert ficticio exige fotografia realista.
- `visual-assets-spec.md` deve documentar casamento copy-imagem por secao.
- O Scroll Test de 8 mensagens do framework visual deve receber PASS.

## Proibido

- Criar pacote de criativos de anuncio nesta task.
- Criar imagens para VSL, upsell, downsell, obrigado ou apresentacao.
- Usar PNG/JPG como formato final de pagina.
- Entregar apenas prompt ou descricao sem arquivo/spec acionavel.
- Reutilizar a mesma imagem em secoes diferentes.
- Gerar HTML antes dos ativos visuais estarem completos.

## Success Criteria

- Ativos obrigatorios do framework visual gerados ou especificados
- Minimo 18+ ativos visuais cobertos
- Hero antes/depois pronto para pagina
- `visual-assets-spec.md` orienta page-generator com clareza
- Scroll Test visual 8/8 PASS
- Pre-QA Lite PASS
