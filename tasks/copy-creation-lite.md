---
task: copy-creation-lite
responsavel: "@copy-chief"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/strategy/big-idea.md
  - outputs/strategy/strategy-brief.md
  - data/buyer-persona.md
  - data/products.md
  - data/specialist.md
Saida: |
  - outputs/copy/tsl-sales-page.md
  - outputs/copy/headline-pack.md
  - outputs/copy/ads-copy.md
  - outputs/copy/order-bump-copy.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos copy"
---

# Task: Copy Creation Lite

## Objetivo

Criar a copy central do Toque de Wisky:

- TSL
- Headline Pack
- 10 anuncios Meta Ads
- Copy de order bump

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Copy Chief deve:

1. Ler a fase `phase-06-copy` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, agentes, SOPs, data, templates e knowledge listados em "Regras Canonicas Obrigatorias".
6. Ler `knowledge/meta-ads-compliance-guide.md` antes de criar anuncios.
7. Registrar evidencias em `outputs/qa/phase-06-copy-execution-compliance.md`:
   - arquivos consultados;
   - subagentes acionados;
   - estrutura TSL aplicada;
   - contagem de anuncios;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-06-copy-release-gate.md`.

## Regras

1. Todos os textos client-facing devem estar em primeira pessoa, na voz do especialista.
2. Portugues deve estar revisado antes de entregar.
3. Nada de termos internos, agentes, squads ou metodologia interna.
4. Anuncios devem seguir compliance Meta.
5. Nao gerar VSL, TSL+VSL, upsell, downsell ou emails nesta task.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/clean-output-rules.md`
- `squads/Toque-de-Wisky/rules/first-person-voice-rule.md`
- `squads/Toque-de-Wisky/agents/copy-chief.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/stefan-georgi.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/hormozi-hooks.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/dan-kennedy.md`
- `squads/Toque-de-Wisky/sops/ai/SOP-AI-002-copy-pipeline.md`
- `squads/Toque-de-Wisky/data/copywriting-frameworks.md`
- `squads/Toque-de-Wisky/knowledge/meta-ads-compliance-guide.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/visual-assets-framework.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/pipeline-10-passos.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-copy.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-oferta.md`

Override Lite:

- Exatamente 10 anuncios, nao 50.
- Nenhum ad-batch, pacote de 50, remarketing ou abandono.
- Nenhum output de VSL, TSL+VSL, upsell, downsell, emails, analytics ou traffic plan.
- A reducao Lite afeta volume de anuncios e paginas fora do escopo, mas NAO
  autoriza encurtar ou simplificar a TSL.

## Passos

## Modelo De Delegacao Obrigatorio

Copy Chief deve delegar:

- Stefan Georgi: TSL long-form completa.
- Hormozi Hooks: headline pack, finalistas, vencedora e CTAs.
- Dan Kennedy: 10 ads Lite e order bump.

Copy Chief revisa e consolida. Nenhuma copy pode ser produzida como resposta
direta sem esse fluxo.

### Passo 0 - Carregar Template TSL

Antes de escrever qualquer copy:

- Carregar `templates/tsl-page-framework.md` integralmente.
- Confirmar que a TSL seguira a estrutura completa do framework.
- Carregar `visual-assets-framework.md` para ja escrever pensando no casamento
  copy-imagem por secao.
- Usar `frameworks-copy.md` e `frameworks-oferta.md` como base de persuasao.

### Passo 1 - TSL

Gerar `outputs/copy/tsl-sales-page.md` com:

- Estrutura completa do `templates/tsl-page-framework.md`
- Headline focada na promessa
- Subheadline focada no mecanismo unico/metodo
- Eyebrow segmentadora
- Mecanismo unico
- Two-Part Mechanism
- Dor e reframe
- Historia ou lead compativel com awareness
- Prova
- Oferta
- Offer stack com ancora 7x+
- 15+ fascinations/bullets cegos
- Garantia
- 5+ CTAs distribuidos
- CTA
- FAQ
- Minimo 2.500 palavras de copy pura, sem contar headings tecnicos

### Passo 2 - Headline Pack

Gerar `outputs/copy/headline-pack.md` com:

- 20 headlines principais
- 5 finalistas
- 1 vencedora marcada como `Vencedor:`
- 20 subheadlines focadas em mecanismo/metodo
- 3 eyebrows segmentadoras
- 10 CTAs

### Passo 3 - 10 Anuncios Meta Ads

Gerar `outputs/copy/ads-copy.md` com exatamente 10 anuncios:

- 4 Direto
- 3 Dor
- 2 Autoridade
- 1 Contraste

Cada anuncio deve conter:

```markdown
### AD-001 - {CATEGORIA} - {HOOK}
[DIRECAO CRIATIVA]
[HOOK]
[BODY]
[CTA]
```

Tambem incluir em cada anuncio:

- Categoria.
- Dor/desejo/mecanismo que ativa.
- Direcao de criativo.
- Nota de compliance Meta.
- CTA.

### Passo 4 - Order Bump

Gerar `outputs/copy/order-bump-copy.md` com:

- 3 opcoes de bump
- Recomendacao de 1 bump principal
- Nome
- Promessa
- Preco sugerido
- Copy curta para checkbox Ticto
- Motivo de adicionar agora
- Objecao que o bump reduz

## Success Criteria

- TSL completa gerada contra `templates/tsl-page-framework.md`
- TSL com minimo 2.500 palavras de copy pura
- TSL com minimo 15 fascinations
- Headline pack gerado
- Headline pack com 20 headlines, 5 finalistas e vencedora
- Exatamente 10 ads
- Order bump pronto para Ticto
- Pre-QA Lite PASS
