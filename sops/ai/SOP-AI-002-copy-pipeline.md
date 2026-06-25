# SOP-AI-002: Pipeline De Copy Do Toque De Wisky

```yaml
sop:
  id: "SOP-AI-002"
  version: "1.1.0"
  title: "Pipeline De Copy - TSL, LP Short, Headlines, 10 Ads E Order Bump"
  squad: "Toque de Wisky"
  responsible_agent: "copy-chief"
  trigger:
    type: "workflow"
    description: "Ativado nas Fases 05, 06 e 07 do workflow Toque de Wisky"
    prerequisite: "Avatar, oferta e GO/NO-GO prontos"
```

## Escopo

Gerar:

- `outputs/strategy/big-idea.md`
- `outputs/strategy/strategy-brief.md`
- `outputs/copy/tsl-sales-page.md`
- `outputs/copy/headline-pack.md`
- `outputs/copy/ads-copy.md`
- `outputs/copy/order-bump-copy.md`
- `outputs/copy/lp-short-copy.md`

Nao gerar:

- VSL.
- TSL+VSL.
- Upsell.
- Downsell.
- Obrigado.
- Emails.
- Apresentacao.
- Pacote de 50 ads.

## Contexto Obrigatorio

Antes de escrever qualquer linha, Copy Chief deve carregar:

- `data/specialist.md`
- `data/funnel-specs.md`
- `data/buyer-persona.md`
- `data/avatar-language-bank.md`
- `data/products.md`
- `data/niche-kb.md`
- `data/copywriting-frameworks.md`
- `rules/clean-output-rules.md`
- `rules/first-person-voice-rule.md`
- `rules/toque-de-wisky-rules.md`
- `rules/landing-page-rules.md`
- `templates/tsl-page-framework.md`
- `templates/lp-short-framework.md`
- `templates/visual-assets-framework.md`
- `knowledge/meta-ads-compliance-guide.md`
- `knowledge/tsl-competitive-analysis/frameworks-copy.md`
- `knowledge/tsl-competitive-analysis/frameworks-oferta.md`
- `knowledge/tsl-competitive-analysis/pipeline-10-passos.md`

Regra: nao escrever copy antes de absorver tudo.

## S001 - Diagnostico De Mercado

Executor: `eugene-schwartz`

Entregar:

- Nivel de awareness.
- Estagio de sofisticacao.
- Mass desire dominante.
- Tipo de lead recomendado.
- Estrategia de headline.
- Dores e desejos classificados por intensidade.
- Objecoes principais.
- Linguagem real do publico.

## S002 - Big Idea E Mecanismo

Executor: `todd-brown`

Entregar:

- Big Marketing Idea.
- Primary Promise.
- Primary Proof.
- Unique Mechanism.
- S.I.N. Offer inicial.
- Teste dos 5 criterios:
  - emocionalmente compelling;
  - primary promise clara;
  - primary proof;
  - unique mechanism;
  - intellectually interesting.

## S003 - Validacao RMBC

Executor: `stefan-georgi`

Entregar:

- Validacao de research.
- Validacao de mechanism.
- Two-Part Mechanism:
  - Root Cause;
  - Unique Solution.
- 3 provas do mecanismo:
  - logica/cientifica;
  - caso de sucesso plausivel ou real;
  - analogia simples.

## S004 - Consolidacao Estrategica

Executor: `copy-chief`

Gerar:

- `outputs/strategy/big-idea.md`
- `outputs/strategy/strategy-brief.md`

Os documentos devem conter:

- Big Idea.
- Mecanismo unico.
- Two-Part Mechanism.
- Awareness.
- Sofisticacao.
- Tipo de lead.
- One-liner.
- Inimigo comum.
- Tom da campanha.
- Reason why.
- Direcao para TSL.
- Direcao para LP Short.
- Direcao para visual.
- Direcao para ads.

## S005 - Headline Pack

Executor: `hormozi-hooks`

Gerar `outputs/copy/headline-pack.md` com:

- 20 headlines.
- 5 finalistas.
- 1 vencedora marcada como `Vencedor:`.
- 20 subheadlines focadas em mecanismo/metodo.
- 3 eyebrows segmentadoras.
- 10 CTAs.
- Scoring Stop Power, Relevance e Payoff.
- Value Equation aplicada aos finalistas.

## S006 - TSL Long-Form

Executor: `stefan-georgi`

Gerar `outputs/copy/tsl-sales-page.md`.

Regras:

- Seguir `templates/tsl-page-framework.md`.
- Minimo 2.500 palavras de copy pura.
- Minimo 15 fascinations.
- Minimo 5 CTAs distribuidos.
- Headline = promessa.
- Subheadline = mecanismo/metodo.
- Lead com open loop forte.
- Dor com linguagem do avatar.
- Mecanismo unico explicado e provado.
- Offer stack com ancora 7x+.
- Garantia com inversao de risco.
- FAQ respondendo objecoes reais.
- Primeira pessoa na voz do especialista.

## S007 - Ads Lite

Executor: `dan-kennedy`

Gerar `outputs/copy/ads-copy.md` com exatamente 10 ads:

- 4 Direto.
- 3 Dor.
- 2 Autoridade.
- 1 Contraste.

Cada ad deve conter:

```markdown
### AD-001 - {CATEGORIA} - {HOOK}
[DIRECAO CRIATIVA]
[HOOK]
[BODY]
[CTA]
[NOTAS DE COMPLIANCE]
```

Regras:

- 100% trafego frio.
- Zero antes/depois.
- Zero claims absolutos.
- Zero atributos pessoais diretos.
- Compliance Meta aplicado.
- Linguagem cultural/metaforica quando necessario.
- Cada ad deve mapear para Big Idea, mecanismo, dor ou desejo.

## S008 - Order Bump

Executor: `dan-kennedy`

Gerar `outputs/copy/order-bump-copy.md` com:

- 3 opcoes de bump.
- 1 recomendacao principal.
- Nome.
- Promessa.
- Preco.
- Complemento logico ao produto principal.
- Copy curta para checkbox Ticto.
- Motivo de adicionar agora.

## S009 - LP Short

Executor: `stefan-georgi` + `hormozi-hooks`

Gerar `outputs/copy/lp-short-copy.md` com:

- 11 secoes do `templates/lp-short-framework.md`.
- 800 a 1.500 palavras.
- 10 hooks.
- Top 3.
- Headline vencedora.
- Two-Part Mechanism.
- Stack com ancora 7x+.
- CTA Ticto.

## S010 - Consolidacao E Gate

Executor: `copy-chief`

Antes de entregar para Wisky:

- Conferir clean output.
- Conferir primeira pessoa.
- Conferir portugues.
- Conferir compliance Meta.
- Conferir escopo Lite.
- Conferir que nenhum output proibido foi criado.

Depois, Wisky aciona `pre-qa-lite`.

## Completion

```yaml
completion:
  message: |
    Copy Toque de Wisky pronta:
    - big-idea.md
    - strategy-brief.md
    - tsl-sales-page.md
    - headline-pack.md
    - ads-copy.md
    - order-bump-copy.md
    - lp-short-copy.md
```
