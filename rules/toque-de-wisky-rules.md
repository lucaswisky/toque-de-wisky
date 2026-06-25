# Regras Canonicas Do Toque de Wisky

> Estas sao as regras que squads filhos do Toque de Wisky devem carregar.
> Nao usar squads externos como contrato operacional do projeto filho.

## Fonte De Execucao

- O workflow oficial e `squads/Toque-de-Wisky/workflows/toque-de-wisky-workflow.yaml`.
- O `squad.yaml` oficial e `squads/Toque-de-Wisky/squad.yaml`.
- Todo squad filho deve usar `extends: squads/Toque-de-Wisky/squad.yaml`.
- Nenhum squad filho deve estender squads externos diretamente.
- A Fase 01 define `project_root: squads/{project_slug}`.
- Da Fase 02 em diante, todo caminho relativo em `data/`, `outputs/` e
  `deploy/` deve ser lido e escrito dentro do `project_root`.
- O pacote `squads/Toque-de-Wisky/` e somente fonte de regras, agentes, tasks e
  workflow; ele nao deve receber outputs de projetos filhos.

## Escopo Lite

Produzir somente:

- Avatar profundo
- Oferta low-ticket
- Big Idea e mecanismo unico
- TSL
- LP Short
- 10 anuncios Meta Ads
- 10 criativos visuais
- 2 paginas HTML: `tsl.html` e `lp-short.html`
- Auditoria Pente Fino Lite
- Performance gate
- Deploy Cloudflare Pages
- Checklist final

Nao produzir:

- Funnel Design completo
- Traffic Plan
- 50 anuncios
- VSL
- TSL+VSL
- Upsell
- Downsell
- Obrigado
- Emails
- Analytics
- Apresentacao final
- PDFs finais

## Copy E Voz

- Textos client-facing devem estar em primeira pessoa, na voz do especialista.
- Aplicar integralmente `rules/clean-output-rules.md`.
- Aplicar integralmente `rules/first-person-voice-rule.md`.
- Aplicar integralmente `data/copywriting-frameworks.md` nas fases de estrategia e copy.
- Aplicar `sops/ai/SOP-AI-002-copy-pipeline.md` nas fases 05, 06 e 07.
- Copy Chief deve orquestrar os sub-agentes nativos em `agents/copy-sub-squad/`.
- Proibido falar do especialista em terceira pessoa em anuncios, paginas, TSL,
  LP Short, order bump e CTAs.
- Portugues deve estar revisado, com acentos corretos e UTF-8 preservado.
- Proibido deixar termos internos, nomes de agentes, nomes de squads,
  metodologias internas, rastros de IA ou placeholders nos outputs.

## Anuncios Meta Ads

- Gerar exatamente 10 anuncios.
- 100% trafego frio.
- Proibido remarketing e abandono no escopo Lite.
- Proibido antes/depois em criativos de anuncio.
- Proibido claims absolutos, atributos pessoais diretos e termos medicos
  sensiveis quando aplicavel.
- Usar metaforas e linguagem cultural quando necessario para compliance.
- Cada anuncio deve conter `[DIRECAO CRIATIVA]`, `[HOOK]`, `[BODY]`, `[CTA]`.

## Criativos Visuais

- Gerar exatamente 10 criativos visuais.
- 5 Tipo A: desejo + stack.
- 5 Tipo B: dor + preco.
- Texto na imagem deve ser <= 20% da area.
- Criativos de anuncio nao podem usar antes/depois.
- Naming: `TDW-IMG-{NUM}-{CATEGORIA}-{HOOK}-V1`.

## Paginas

- Gerar somente `outputs/pages/tsl.html` e `outputs/pages/lp-short.html`.
- Aplicar integralmente `rules/landing-page-rules.md`.
- Aplicar integralmente `templates/tsl-page-framework.md` para a TSL.
- Aplicar integralmente `templates/lp-short-framework.md` para a LP Short.
- Aplicar integralmente `templates/visual-assets-framework.md` para ativos visuais.
- Aplicar `sops/ai/SOP-AI-004-page-generation.md` na execucao de HTML.
- Consultar `knowledge/tsl-competitive-analysis/` para copy, design, visual,
  oferta e benchmarks antes de gerar ou auditar paginas.
- Mobile-first.
- Primeira dobra deve seguir: sobrancelha, headline, subheadline, Hero Image,
  frase segmentadora e CTA principal.
- Hero da pagina pode usar antes/depois.
- Imagens devem ser WebP.
- UTMify v4.0 deve estar no `<head>`.
- Proibido `fbq(` ou Meta Pixel direto.
- CTAs devem apontar para checkout Ticto.
- Zero emojis, placeholders e dependencias desnecessarias.
- Zero Tailwind, Bootstrap, React, jQuery ou page builder.
- TSL e LP Short nao podem ser geradas a partir de estrutura resumida.
- Nenhuma secao obrigatoria dos frameworks pode ser removida por conveniencia.
- Qualquer conflito entre regra resumida e framework completo deve ser resolvido
  em favor do framework completo e da regra de landing page.

## Pre-QA Lite

- `pre-qa-lite` valida automaticamente cada fase operacional.
- `PASS` avanca.
- `FAIL` retorna ao agente responsavel.
- `CONCERNS` escala ao `Wisky`.
- Qualquer output fora do escopo Lite deve falhar.

## Anti-Atropelo

- Agentes operacionais devem seguir o workflow do Toque de Wisky, nao memoria
  de fluxos completos.
- Se uma task externa ou memoria de outro fluxo conflitar com o Toque de Wisky,
  prevalece a task Lite, este arquivo de regras e o `pre-qa-lite`.
- Nenhum agente pode executar fase, task ou output removido do Lite.
