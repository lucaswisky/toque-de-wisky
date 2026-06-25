# Toque de Wisky

Toque de Wisky e um squad Lite autonomo para criacao rapida de funis
low-ticket. Ele ja traz seus proprios agentes, regras, skills, tasks e
workflow para preservar a disciplina de estrategia, copy, visual, paginas,
auditoria e deploy sem deixar o projeto pesado demais para uma oferta simples
de entrada.

O objetivo e sair de um briefing inicial para um funil publicavel com:

- Avatar profundo.
- Oferta low-ticket.
- Big Idea e mecanismo unico.
- TSL.
- LP Short.
- 10 anuncios Meta Ads.
- 10 criativos visuais.
- Duas paginas HTML: `tsl.html` e `lp-short.html`.
- Auditoria Pente Fino Lite.
- Performance gate.
- Deploy em Cloudflare Pages.
- Checklist final de handoff.

## Quando Usar

Use o Toque de Wisky quando o projeto precisa de velocidade, clareza e escopo
controlado. Ele e ideal para:

- Produtos low-ticket de ate aproximadamente R$97.
- Ofertas com checkout na Ticto.
- Testes rapidos de nicho, promessa, mecanismo e criativos.
- Funis que precisam de TSL e LP Short, mas nao precisam de VSL completa.
- Projetos onde 10 bons anuncios sao melhores do que um pacote grande demais.
- Squads filhos que devem seguir um contrato padrao, sem improvisar fases.

Nao use este squad quando o projeto exige:

- Funnel Design completo.
- VSL standalone.
- Pagina TSL+VSL.
- Upsell, downsell ou obrigado como paginas obrigatorias.
- Sequencias de email.
- Traffic Plan completo.
- Analytics GO/NO-GO.
- Apresentacao final HTML.
- Conversao de todos os outputs para PDF.
- Pacote de 50 anuncios.

Para esses casos, use um squad de funil completo ou crie outro fluxo adequado.

## Autonomia Do Squad

Toque de Wisky foi desenhado para funcionar como um pacote independente. O
contrato do squad define os papeis dos agentes, as regras de execucao, as
skills necessarias, as tasks atomicas, o workflow completo e o gate automatico
de qualidade.

O pacote inclui:

- Manifesto operacional em `squad.yaml`.
- Workflow oficial em `workflows/toque-de-wisky-workflow.yaml`.
- Regras canonicas em `rules/toque-de-wisky-rules.md`.
- Tasks de execucao em `tasks/`.
- Orquestrador nativo em `agents/wisky.md`.
- Gate automatico em `agents/pre-qa-lite.md`.
- Agentes nativos de avatar, oferta, copy, visual, pagina e auditoria.
- Copy Sub-Squad nativo para awareness, Big Idea, RMBC, hooks e direct response.
- SOPs de copy e paginas.
- Knowledge local de compliance Meta, criativos low-ticket e benchmarks.
- Skills e criterios de qualidade descritos nas tasks e regras.

O arquivo principal `squad.yaml` declara o contrato operacional do squad. O
workflow e as regras deste pacote vencem qualquer memoria, habito ou fase de
um fluxo externo mais amplo.

## Como Instalar

O squad deve existir neste caminho canonico quando usado dentro de uma base com
varios squads:

```text
squads/Toque-de-Wisky/
```

Estrutura essencial:

```text
squads/Toque-de-Wisky/
├── README.md
├── squad.yaml
├── agents/
│   ├── wisky.md
│   ├── pre-qa-lite.md
│   ├── sherlock-holmes.md
│   ├── copy-chief.md
│   ├── visual-designer.md
│   ├── page-generator.md
│   ├── pente-fino-lp.md
│   └── copy-sub-squad/
├── rules/
│   ├── toque-de-wisky-rules.md
│   ├── clean-output-rules.md
│   ├── first-person-voice-rule.md
│   └── landing-page-rules.md
├── data/
│   └── copywriting-frameworks.md
├── sops/
│   └── ai/
│       ├── SOP-AI-002-copy-pipeline.md
│       └── SOP-AI-004-page-generation.md
├── knowledge/
│   ├── meta-ads-compliance-guide.md
│   ├── creative-reference-dr-lowtick.md
│   ├── benchmarks-dr-lowtick.md
│   └── tsl-competitive-analysis/
├── tasks/
│   ├── onboarding-create-child-squad-lite.md
│   ├── avatar-deep-research-lite.md
│   ├── offer-engineering-lite.md
│   ├── create-big-idea-lite.md
│   ├── copy-creation-lite.md
│   ├── copy-creation-short-lite.md
│   ├── visual-asset-design-lite.md
│   ├── ad-creative-production-lite.md
│   ├── generate-pages-lite.md
│   ├── audit-lp-lite.md
│   ├── performance-gate-lite.md
│   ├── deploy-pages-lite.md
│   └── checklist-final-lite.md
└── workflows/
    └── toque-de-wisky-workflow.yaml
```

## Como Iniciar Um Projeto

O gatilho operacional e:

```text
Iniciar Toque de Wisky para [NOME DO PROJETO]
```

Variacoes aceitas:

```text
Iniciar workflow Toque de Wisky
Criar Toque de Wisky para [NOME DO PROJETO]
Novo projeto Toque de Wisky
Bora criar um Toque de Wisky
```

Ao receber o gatilho, o `Wisky` deve iniciar a Fase 01 e conduzir o
onboarding com uma pergunta por vez. O primeiro resultado concreto nao e copy,
pagina ou criativo. O primeiro resultado e sempre a criacao de um squad filho.

## Orquestrador Wisky

Wisky e o orquestrador nativo do Toque de Wisky. Ele substitui qualquer
necessidade de maestro externo: recebe o gatilho, conduz o onboarding, cria ou
reutiliza o squad filho, aciona os agentes especializados, controla dependencias
e interpreta os veredictos do Pre-QA Lite.

Wisky e responsavel por:

- Fazer uma pergunta por vez no onboarding.
- Criar `squads/{project_slug}/` antes de qualquer fase operacional.
- Preparar o briefing de cada agente especializado.
- Acionar as fases na ordem do workflow oficial.
- Validar o GO/NO-GO da Fase 04 com o usuario.
- Resolver `CONCERNS` do Pre-QA Lite.
- Bloquear qualquer output fora do escopo Lite.
- Gerar o checklist final de handoff.

## Regra Mais Importante

Todo projeto real deve ser executado em um squad filho:

```text
squads/{project_slug}/
```

O squad filho deve estender o Toque de Wisky:

```yaml
extends: squads/Toque-de-Wisky/squad.yaml
```

Ele nunca deve estender um squad externo diretamente quando estiver sendo
executado como projeto Toque de Wisky.

Isso garante que o projeto filho receba:

- Workflow Lite.
- Regras canonicas do Toque de Wisky.
- Pre-QA Lite automatico.
- Bloqueio contra fases removidas.
- Volume reduzido de ads e criativos.
- Escopo restrito a TSL, LP Short e handoff simples.

## O Que A Fase 01 Coleta

O onboarding faz perguntas objetivas, uma por vez:

1. Qual nome vamos dar ao projeto?
2. Qual o nome do produto?
3. Qual a ideia de produto, transformacao e publico que voce quer atacar?
4. Tera um especialista real por tras do produto ou vamos criar um especialista ficticio?
5. Qual faixa de preco voce imagina para o produto principal?
6. O checkout sera na Ticto? Ja existe link ou sera criado depois?

Se a resposta estiver vaga, o agente deve aprofundar antes de seguir.

Saidas da Fase 01:

```text
squads/{project_slug}/squad.yaml
squads/{project_slug}/data/specialist.md
squads/{project_slug}/data/funnel-specs.md
```

## Ciclo De Execucao

O workflow oficial e:

```text
squads/Toque-de-Wisky/workflows/toque-de-wisky-workflow.yaml
```

Ele possui 14 fases:

| Fase | Nome | Agente principal | Saidas principais |
| --- | --- | --- | --- |
| 01 | Onboarding e squad filho | `Wisky` | `squad.yaml`, `specialist.md`, `funnel-specs.md` |
| 02 | Avatar | `sherlock-holmes` | `buyer-persona.md`, `avatar-language-bank.md` |
| 03 | Oferta | `dan-kennedy` | `products.md` |
| 04 | Validacao GO/NO-GO | `Wisky` | `niche-kb.md`, specs revisadas |
| 05 | Big Idea | `copy-chief` | `big-idea.md`, `strategy-brief.md` |
| 06 | Copy Lite | `copy-chief` | TSL, headlines, 10 ads, order bump |
| 07 | LP Short Copy | `copy-chief` | `lp-short-copy.md` |
| 08 | Ativos visuais | `visual-designer` | WebPs de pagina e specs visuais |
| 09 | Criativos de ads | `visual-designer` | 10 criativos visuais |
| 10 | Paginas HTML | `page-generator` | `tsl.html`, `lp-short.html` |
| 11 | Auditoria LP | `pente-fino-lp` | `pente-fino-lite-report.md` |
| 12 | Performance | `page-generator` | `performance-lite-report.md` |
| 13 | Deploy | `page-generator` | `live-urls.md` |
| 14 | Checklist final | `Wisky` | checklist final em MD e PDF |

Apenas a Fase 04 exige aprovacao humana formal de GO/NO-GO antes de produzir
copy e paginas. As demais fases operacionais seguem com Pre-QA Lite automatico.

## Como O Pre-QA Lite Funciona

O agente `pre-qa-lite` e o gate automatico de qualidade do squad. Ele roda apos
cada fase operacional.

Veredictos:

| Veredito | Efeito |
| --- | --- |
| `PASS` | Avanca automaticamente para a proxima fase |
| `CONCERNS` | Pausa e pede decisao do `Wisky` |
| `FAIL` | Bloqueia e devolve para o agente responsavel corrigir |

O Pre-QA Lite falha imediatamente quando encontra:

- Mais ou menos que 10 anuncios.
- Mais ou menos que 10 criativos visuais.
- Paginas alem de `tsl.html` e `lp-short.html`.
- TSL que nao siga `templates/tsl-page-framework.md`.
- LP Short que nao siga `templates/lp-short-framework.md`.
- Ativos visuais que nao sigam `templates/visual-assets-framework.md`.
- VSL, TSL+VSL, upsell, downsell, obrigado, emails ou analytics.
- Termos internos visiveis ao cliente.
- Terceira pessoa em textos de venda que deveriam estar na voz do especialista.
- Emojis em paginas, labels ou entregaveis client-facing.
- Meta Pixel direto com `fbq(`.
- Plataforma de checkout diferente de Ticto.
- Antes/depois em criativos de anuncio.

Excecao importante:

- Hero de pagina pode usar antes/depois quando isso estiver alinhado ao produto
  e ao compliance do projeto.

## Outputs Esperados

Ao final de um projeto completo, o squad filho deve conter:

```text
data/
├── specialist.md
├── funnel-specs.md
├── buyer-persona.md
├── avatar-language-bank.md
├── products.md
└── niche-kb.md

outputs/
├── strategy/
│   ├── big-idea.md
│   └── strategy-brief.md
├── copy/
│   ├── tsl-sales-page.md
│   ├── headline-pack.md
│   ├── ads-copy.md
│   ├── order-bump-copy.md
│   └── lp-short-copy.md
├── visual/
│   ├── hero-image.webp
│   ├── proof-grid.webp
│   ├── pain-image-bw.webp
│   ├── offer-stack-cluster.webp
│   └── visual-assets-spec.md
├── creatives/
│   ├── creative-text-briefs.md
│   ├── tipo-a-desejo/
│   ├── tipo-b-dor/
│   └── creative-specs.md
├── pages/
│   ├── tsl.html
│   └── lp-short.html
├── audit/
│   ├── pente-fino-lite-report.md
│   └── performance-lite-report.md
├── deploy/
│   └── live-urls.md
└── checklist/
    ├── project-checklist-final.md
    └── project-checklist-final.pdf
```

O diretorio `deploy/` na raiz do squad filho deve conter os arquivos prontos
para publicacao no Cloudflare Pages.

## Regras De Copy

Todo texto client-facing deve:

- Estar em primeira pessoa, na voz do especialista.
- Evitar falar do especialista em terceira pessoa.
- Ter portugues revisado.
- Nao conter placeholders.
- Nao mencionar agentes, squads, Toque de Wisky ou bastidores.
- Respeitar compliance Meta Ads quando for usado em anuncio ou pagina de trafego.
- Usar Ticto como plataforma de checkout.

Na Fase 06, os 10 anuncios devem seguir esta distribuicao:

- 4 Direto.
- 3 Dor.
- 2 Autoridade.
- 1 Contraste.

Cada anuncio deve conter:

```markdown
### AD-001 - {CATEGORIA} - {HOOK}
[DIRECAO CRIATIVA]
[HOOK]
[BODY]
[CTA]
```

## Regras Visuais

Ativos de pagina:

- Devem ser WebP.
- Devem ser mobile-first.
- Devem parecer realistas e coerentes com o nicho.
- Podem usar antes/depois somente no Hero da pagina.

Criativos de anuncio:

- Exatamente 10 imagens.
- 5 Tipo A: desejo + stack.
- 5 Tipo B: dor + preco.
- Texto na imagem ate 20% da area.
- Zero antes/depois.
- Zero claims absolutos.
- Zero atributos pessoais diretos.
- Naming recomendado:

```text
TDW-IMG-{NUM}-{CATEGORIA}-{HOOK}-V1
```

## Regras Das Paginas

Antes de qualquer geracao, auditoria, performance ou handoff de pagina, os
agentes devem carregar integralmente:

```text
rules/landing-page-rules.md
templates/tsl-page-framework.md
templates/lp-short-framework.md
templates/visual-assets-framework.md
sops/ai/SOP-AI-004-page-generation.md
checklists/pente-fino-checklist.md
knowledge/tsl-competitive-analysis/
```

Esses arquivos sao contrato operacional, nao material opcional. O README nao
substitui esses arquivos e nao autoriza resumo.

O page-generator deve gerar apenas:

```text
outputs/pages/tsl.html
outputs/pages/lp-short.html
```

Requisitos obrigatorios:

- HTML standalone.
- Mobile-first.
- UTMify v4.0 no `<head>`.
- Zero `fbq(`.
- Google Fonts permitido.
- Zero emojis.
- Zero placeholders.
- CTAs para checkout Ticto.
- Imagens em WebP.
- TSL completa contra `templates/tsl-page-framework.md`.
- LP Short completa contra `templates/lp-short-framework.md`.
- Ativos visuais completos contra `templates/visual-assets-framework.md`.
- SOP de pagina Lite aplicada, sem VSL, upsell, downsell ou obrigado.

Primeira dobra recomendada:

1. Sobrancelha curta.
2. Headline.
3. Subheadline.
4. Hero Image.
5. Frase segmentadora.
6. CTA principal.

## Anti-Atropelo

Este squad existe para impedir que agentes executem fases de funil completo por
habito. O contrato anti-atropelo e simples:

- O workflow do Toque de Wisky e a fonte da verdade.
- As tasks Lite vencem tasks externas ou memorias de outro fluxo.
- `pre-qa-lite` bloqueia qualquer output fora do escopo.
- Nenhuma fase removida pode ser reintroduzida sem mudanca formal do squad.
- Squads filhos carregam regras do Toque de Wisky, nao regras de squads
  externos diretamente.

Outputs proibidos:

```text
outputs/funnel/
outputs/traffic/
outputs/emails/
outputs/analytics/
outputs/pdfs/
outputs/copy/vsl-script.md
outputs/copy/tsl-vsl-sales-page.md
outputs/copy/upsell-copy.md
outputs/copy/downsell-copy.md
outputs/copy/upsell-downsell-copy.md
outputs/pages/tsl-vsl.html
outputs/pages/upsell-oto.html
outputs/pages/downsell.html
outputs/pages/obrigado.html
outputs/pages/thank-you.html
outputs/pages/apresentacao.html
```

## Exemplo De Uso

Usuario:

```text
Iniciar Toque de Wisky para Metodo Sono Leve
```

Fluxo esperado:

1. `Wisky` pergunta nome do projeto, produto, publico, especialista, preco e Ticto.
2. `Wisky` cria `squads/metodo-sono-leve/`.
3. O squad filho estende `squads/Toque-de-Wisky/squad.yaml`.
4. `sherlock-holmes` cria avatar e banco de linguagem.
5. `dan-kennedy` estrutura produto, preco, garantia e bump.
6. `Wisky` faz GO/NO-GO.
7. `copy-chief` cria estrategia, TSL, LP Short, headlines, ads e bump.
8. `visual-designer` cria ativos de pagina e 10 criativos de ads.
9. `page-generator` gera as duas paginas HTML.
10. `pente-fino-lp` audita copy, UX e compliance.
11. `page-generator` roda performance e deploy.
12. `Wisky` gera checklist final de handoff.

## Checklist De Uso Correto

Antes de iniciar:

- O pacote Toque de Wisky esta disponivel na base de squads.
- Toque de Wisky esta em `squads/Toque-de-Wisky/`.
- Produto sera low-ticket.
- Checkout sera Ticto.
- Usuario aceita escopo Lite.

Durante execucao:

- Criar squad filho primeiro.
- Fazer uma pergunta por vez no onboarding.
- Rodar somente fases do workflow Lite.
- Aplicar regras canonicas antes de cada entrega.
- Usar Pre-QA Lite apos cada fase operacional.

Antes do deploy:

- TSL e LP Short abrem no navegador.
- TSL foi conferida contra `templates/tsl-page-framework.md`.
- LP Short foi conferida contra `templates/lp-short-framework.md`.
- Ativos visuais foram conferidos contra `templates/visual-assets-framework.md`.
- CTAs apontam para Ticto.
- UTMify esta no `<head>`.
- Nao existe `fbq(`.
- Paginas estao abaixo de 800KB.
- Imagens finais estao em WebP.
- Mobile carrega em menos de 3 segundos.

Antes do handoff:

- Existem 10 ads.
- Existem 10 criativos.
- Existem URLs publicas das duas paginas.
- Checklist final lista pendencias humanas.
- Nenhum output client-facing contem termos internos.

## Como Adaptar

Mudancas permitidas:

- Ajustar criterios de nicho.
- Ajustar perguntas de onboarding.
- Ajustar rubricas de Pre-QA Lite.
- Ajustar layout das paginas.
- Ajustar distribuicao interna dos 10 ads, se o total continuar sendo 10.

Mudancas que exigem revisao formal do squad:

- Aumentar volume de ads.
- Adicionar VSL.
- Adicionar emails.
- Adicionar upsell ou downsell como fase obrigatoria.
- Trocar Ticto por outra plataforma.
- Reintroduzir analytics, traffic plan, apresentacao ou PDFs finais.

## Arquivos Principais

- `squad.yaml`: manifesto e contrato do squad.
- `workflows/toque-de-wisky-workflow.yaml`: fonte da verdade operacional.
- `rules/toque-de-wisky-rules.md`: regras canonicas que squads filhos carregam.
- `rules/clean-output-rules.md`: output limpo e portugues client-ready desde a origem.
- `rules/first-person-voice-rule.md`: pacto de primeira pessoa na voz do especialista.
- `rules/landing-page-rules.md`: lei de landing pages do Toque de Wisky.
- `data/copywriting-frameworks.md`: biblioteca de frameworks de copy do squad.
- `sops/ai/SOP-AI-002-copy-pipeline.md`: pipeline de copy, TSL, LP Short, 10 ads e bump.
- `templates/tsl-page-framework.md`: estrutura completa da TSL.
- `templates/lp-short-framework.md`: estrutura completa da LP Short.
- `templates/visual-assets-framework.md`: ativos visuais obrigatorios.
- `sops/ai/SOP-AI-004-page-generation.md`: pipeline tecnico de HTML Lite.
- `checklists/pente-fino-checklist.md`: checklist de auditoria Pente Fino.
- `knowledge/tsl-competitive-analysis/`: knowledge completo de copy, oferta, design e visual.
- `knowledge/meta-ads-compliance-guide.md`: compliance Meta local do Toque.
- `knowledge/creative-reference-dr-lowtick.md`: padroes visuais validados para criativos.
- `knowledge/benchmarks-dr-lowtick.md`: benchmarks de anuncios, pagina, checkout e financeiro.
- `audits/phase-completeness-audit.md`: auditoria de paridade das fases.
- `agents/wisky.md`: orquestrador nativo do squad.
- `agents/pre-qa-lite.md`: gate automatico de qualidade.
- `agents/sherlock-holmes.md`: avatar profundo e 100+ dimensoes.
- `agents/copy-chief.md`: orquestracao do Copy Sub-Squad.
- `agents/copy-sub-squad/`: especialistas de awareness, Big Idea, RMBC, hooks e direct response.
- `tasks/*.md`: definicoes atomicas de execucao por fase.

## Resumo

Toque de Wisky e para produzir rapido sem virar bagunca. Ele obriga o projeto a
ficar pequeno, publicavel e controlado. A regra central e sempre a mesma:

```text
Criar squad filho -> seguir workflow Lite -> validar com Pre-QA -> publicar TSL e LP Short -> entregar checklist final.
```
