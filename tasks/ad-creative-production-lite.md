---
task: ad-creative-production-lite
responsavel: "@visual-designer"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/copy/ads-copy.md
  - outputs/visual/visual-assets-spec.md
  - data/buyer-persona.md
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/creatives/creative-text-briefs.md
  - outputs/creatives/tipo-a-desejo/
  - outputs/creatives/tipo-b-dor/
  - outputs/creatives/creative-specs.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos criativos"
---

# Task: Ad Creative Production Lite

## Objetivo

Produzir 10 criativos visuais para os 10 anuncios do Toque de Wisky.

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Dan Kennedy e Visual Designer devem:

1. Ler a fase `phase-09-ad-creatives` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, agentes, knowledge e exemplos visuais listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-09-ad-creatives-execution-compliance.md`:
   - arquivos consultados;
   - 10 anuncios usados como fonte;
   - 10 criativos planejados e produzidos;
   - compliance Meta;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-09-ad-creatives-release-gate.md`.

## Volume

- 5 criativos Tipo A: desejo + stack
- 5 criativos Tipo B: dor + preco
- Total: 10 imagens

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/clean-output-rules.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/dan-kennedy.md`
- `squads/Toque-de-Wisky/agents/visual-designer.md`
- `squads/Toque-de-Wisky/knowledge/meta-ads-compliance-guide.md`
- `squads/Toque-de-Wisky/knowledge/creative-reference-dr-lowtick.md`
- `squads/Toque-de-Wisky/knowledge/benchmarks-dr-lowtick.md`
- `squads/Toque-de-Wisky/knowledge/creative-example-1.png`
- `squads/Toque-de-Wisky/knowledge/creative-example-2.png`
- `squads/Toque-de-Wisky/knowledge/creative-example-3.png`
- `squads/Toque-de-Wisky/knowledge/creative-example-4.png`
- `squads/Toque-de-Wisky/knowledge/creative-example-5.png`
- `squads/Toque-de-Wisky/knowledge/creative-example-6.png`
- `squads/Toque-de-Wisky/knowledge/creative-example-7.png`

Override Lite:

- Exatamente 10 criativos visuais, nao 16+.
- Criativos de anuncio continuam com zero antes/depois.
- Hero antes/depois pertence a pagina, nao aos anuncios.
- Nao criar video, remarketing, abandono ou pacote visual fora dos 10 criativos.

## Passos

1. Ler os 10 anuncios em `outputs/copy/ads-copy.md`.
2. Ler referencias visuais validadas em `knowledge/creative-reference-dr-lowtick.md`.
3. Extrair 5 dores e 5 desejos do avatar.
4. Mapear preco, ancora, beneficios e CTA a partir de `data/products.md`.
5. Criar `outputs/creatives/creative-text-briefs.md` com 10 briefs.
6. Produzir as 10 imagens.
7. Gerar `outputs/creatives/creative-specs.md`.

## Regras De Compliance

- Zero antes/depois
- Texto <= 20% da area
- Sem claims absolutos
- Sem atributos pessoais diretos
- CTA legivel
- Preco com adjetivo diminutivo quando aplicavel
- Naming: `TDW-IMG-{NUM}-{CATEGORIA}-{HOOK}-V1`

## Outputs

```yaml
outputs:
  - outputs/creatives/creative-text-briefs.md
  - outputs/creatives/tipo-a-desejo/
  - outputs/creatives/tipo-b-dor/
  - outputs/creatives/creative-specs.md
```

## Success Criteria

- 10 imagens criadas
- 5 Tipo A
- 5 Tipo B
- Specs com mapeamento ad -> criativo
- Pre-QA Lite PASS
