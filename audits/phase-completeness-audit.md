# Auditoria: Paridade Operacional do Toque de Wisky

Data: 2026-06-22
Escopo: verificar se o Toque de Wisky possui as regras, templates, SOPs,
checklists e knowledge necessarios para entregar TSL e LP Short em padrao alto,
e identificar fases ainda resumidas.

## Conclusao Executiva

O principal gap de pagina foi corrigido: o Toque de Wisky agora possui seu
pacote completo de paginas dentro do proprio squad, sem precisar puxar regras
externas em tempo de execucao.

Antes desta correcao, o Toque tinha regras de pagina em formato muito reduzido.
Isso explica a diferenca percebida entre operar por fluxos mais completos e
operar pelo Toque de Wisky antes da paridade: faltava contexto de pagina,
visual, copy, auditoria e SOP dentro do proprio pacote.

Na rodada seguinte, as fases que ainda estavam resumidas foram corrigidas:
avatar, oferta, estrategia, copy principal e criativos de ads passaram a ter
agentes nativos, SOP de copy, regras de output/voz, frameworks de copy,
compliance Meta e referencias de criativos dentro do proprio Toque de Wisky.

## Pacote De Paginas Trazido Para O Toque De Wisky

Arquivos completos incorporados ao Toque de Wisky:

- `rules/landing-page-rules.md`
- `templates/tsl-page-framework.md`
- `templates/lp-short-framework.md`
- `templates/visual-assets-framework.md`
- `sops/ai/SOP-AI-004-page-generation.md`
- `checklists/pente-fino-checklist.md`
- `knowledge/tsl-competitive-analysis/`

O diretorio `knowledge/tsl-competitive-analysis/` foi trazido com 25 arquivos,
incluindo:

- `pipeline-10-passos.md`
- `frameworks-copy.md`
- `frameworks-oferta.md`
- `frameworks-design.md`
- `frameworks-visual.md`
- `benchmarks-kpi.md`
- `relatorio-definitivo-copy-visual.md`
- analises originais dos times de curadoria e analise completa.

## Bindings Operacionais Adicionados

O pacote nao ficou apenas copiado: ele foi conectado ao workflow.

- `squad.yaml` registra regras, templates, SOP, checklist e knowledge.
- `wisky.md` exige que briefings de fases que afetam paginas carreguem o pacote completo.
- `pre-qa-lite.md` bloqueia TSL, LP Short, oferta, visual e HTML incompletos.
- `visual-asset-design-lite.md` exige 18+ ativos e Scroll Test 8/8.
- `generate-pages-lite.md` exige TSL e LP Short contra frameworks completos.
- `audit-lp-lite.md` audita contra frameworks completos e checklist Pente Fino.
- `performance-gate-lite.md` preserva secoes obrigatorias durante otimizacao.
- `checklist-final-lite.md` confirma TSL, LP Short, visual, auditoria e performance PASS.

## Ajustes De Escopo Lite No Pacote Herdado

Os arquivos trazidos foram harmonizados com as regras do Toque de Wisky:

- Checkout e rastreamento: Ticto + UTMify v4.0.
- Proibido `fbq(` e Meta Pixel direto.
- Hero da pagina pode manter antes/depois.
- Criativos de anuncio continuam sem antes/depois.
- Paginas permitidas: apenas `tsl.html` e `lp-short.html`.
- Paginas removidas: VSL, TSL+VSL, upsell, downsell, obrigado e apresentacao.
- Imagens finais de pagina em WebP.
- SOP de pagina reescrita para duas paginas, nao seis.
- Checklist Pente Fino adaptado para TSL/LP Short Lite, sem auditoria de upsell/downsell.

## Auditoria Fase A Fase

| Fase | Status Atual | Paridade/Observacao | Risco |
|---|---|---|---|
| 01 - Onboarding | Adequada para Lite | Nao e fase central de pagina. Cumpre criacao de squad filho e `project_root`. | Baixo |
| 02 - Avatar | Corrigida | `agents/sherlock-holmes.md` agora esta dentro do Toque e a task exige o framework de 100+ dimensoes. | Baixo |
| 03 - Oferta | Corrigida | `agents/copy-sub-squad/dan-kennedy.md` agora esta dentro do Toque e a task exige 10 nomes, preco, reason why, garantia, bonus, depoimentos, modulos, stack e mecanismo. | Baixo/Medio |
| 04 - Validacao | Adequada | Mantem GO/NO-GO humano. Depende da qualidade das fases 02 e 03. | Medio |
| 05 - Estrategia | Corrigida | Copy Chief, Eugene Schwartz, Todd Brown e Stefan Georgi agora estao nativos e obrigatorios via SOP-AI-002. | Baixo/Medio |
| 06 - Copy | Corrigida com override Lite | Copy Chief, Stefan Georgi, Hormozi Hooks e Dan Kennedy agora estao nativos; TSL, headlines, ads e bump seguem SOP-AI-002. A diferenca intencional e 10 ads, nao 50. | Baixo/Medio |
| 07 - LP Short | Corrigida | LP Short agora usa Stefan Georgi, Hormozi Hooks, SOP-AI-002 e framework completo de 11 secoes. | Baixo |
| 08 - Visual | Corrigida para paginas | Framework visual completo, agente nativo e Scroll Test 8/8. | Baixo |
| 09 - Criativos Ads | Corrigida com override Lite | Referencia de criativos, benchmarks, exemplos visuais, Dan Kennedy e Visual Designer estao no Toque. A diferenca intencional e 10 criativos, nao 16+. | Baixo/Medio |
| 10 - HTML Das Paginas | Corrigida | Agora usa landing-page rules, TSL framework, LP Short framework, visual framework, SOP e knowledge. | Baixo |
| 11 - Auditoria | Corrigida para paginas Lite | Agora audita TSL/LP Short contra frameworks completos. Mantem escopo Lite, sem transformar a auditoria em fluxo full-funnel. | Medio |
| 12 - Performance | Melhorada | Agora preserva framework e checa WebP, lazy load, UTMify, zero `fbq(` e zero formatos proibidos. Falta tornar obrigatorio browser/Lighthouse automatizado se o executor tiver ambiente. | Medio |
| 13 - Deploy | Adequada para Lite | Escopo de deploy e simples: Cloudflare Pages e URLs publicas. | Baixo |
| 14 - Handoff | Melhorada | Confirma paginas, visual, auditoria e performance. Nao gera apresentacao/PDFs por escolha do Lite. | Baixo |

## Gaps Corrigidos Na Rodada De Paridade

1. Avatar ganhou agente nativo completo e task ligada ao framework de 100+
dimensoes.

2. Oferta ganhou agente Dan Kennedy nativo e workflow completo de 10 nomes,
preco, reason why, garantia, bonus, depoimentos, modulos, stack e mecanismo.

3. Big Idea ganhou Copy Chief e sub-agentes Eugene Schwartz, Todd Brown e
Stefan Georgi como contrato operacional.

4. Copy principal ganhou SOP-AI-002, data/copywriting-frameworks, clean output,
pacto de voz, compliance Meta e sub-squad nativo.

5. Criativos de ads ganharam creative reference, benchmarks e 7 exemplos visuais
locais.

6. Pre-QA e workflow agora cobram os novos criterios.

## Residual Intencional Do Lite

As diferencas remanescentes sao escolhas de escopo:

- 10 ads em vez de 50.
- 10 criativos em vez de 16+.
- Apenas TSL e LP Short.
- Sem VSL, TSL+VSL, upsell, downsell, obrigado, emails, analytics, apresentacao ou PDFs finais.

## Residual Tecnico Recomendado

Os gates ainda sao declarativos. Para reduzir ainda mais erro, vale criar
validadores programaticos: contagem de palavras da TSL, contagem de secoes,
busca por `fbq(`, busca por PNG/JPG, existencia de UTMify, existencia de assets
obrigatorios e diff entre paginas geradas e frameworks.

## Prioridade Recomendada Para Proxima Rodada

1. Criar validadores automaticos antes da Fase 11 e antes do deploy.

2. Opcional: transformar os gates declarativos do Pre-QA Lite em scripts de
checagem local.

## Veredito

O problema das paginas nao era apenas execucao. O Toque de Wisky realmente
estava sem uma parte importante do contrato operacional que faz paginas de alta
conversao performarem melhor.

Com a rodada de paridade, o pacote completo de pagina e as fases anteriores
foram trazidos para dentro do Toque de Wisky. O risco principal agora nao e
falta de regra; e apenas garantir que o executor rode os gates programaticos na
hora de produzir um projeto real.
