---
task: offer-engineering-lite
responsavel: "@dan-kennedy"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - data/buyer-persona.md
  - data/avatar-language-bank.md
  - data/specialist.md
Saida: |
  - data/products.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos oferta"
---

# Task: Offer Engineering Lite

## Objetivo

Engenheirar a oferta low-ticket do Toque de Wisky sem rodadas de aprovacao intermediarias.

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Dan Kennedy deve:

1. Ler a fase `phase-03-offer` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler as regras, templates e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-03-offer-execution-compliance.md`:
   - arquivos consultados;
   - decisoes de oferta;
   - precos e premissas;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-03-offer-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/clean-output-rules.md`
- `squads/Toque-de-Wisky/rules/first-person-voice-rule.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/dan-kennedy.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/tsl-page-framework.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-oferta.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/pipeline-10-passos.md`

Esses arquivos sao contrato para o offer stack das paginas. Esta task nao pode
entregar uma oferta resumida que deixe a pagina sem preco, ancora, garantia,
bonus, prova, value stack e mecanismo.

## Workflow Completo Obrigatorio

Executar a mesma profundidade do agente Dan Kennedy:

1. Ler avatar completo e banco de linguagem.
2. Analisar dores que a oferta precisa resolver.
3. Analisar objecoes que a oferta precisa quebrar.
4. Definir a transformacao principal.
5. Gerar 10 opcoes de nome para a oferta, com justificativa.
6. Recomendar range de preco low-ticket.
7. Definir preco final sugerido.
8. Escrever reason why do preco baixo.
9. Definir ancoragem minima 7x.
10. Criar garantia de 7 dias com copy persuasiva.
11. Criar 3 bonus ou 3 componentes de valor.
12. Criar 3 depoimentos modelo realistas.
13. Criar 3 modulos/partes da entrega.
14. Montar value stack completo.
15. Nomear e explicar o mecanismo unico.
16. Criar urgencia/escassez realista.
17. Criar order bump recomendado.
18. Gerar `data/products.md`.

Pre-QA Lite substitui aprovacao humana intermediaria. Se houver `CONCERNS`,
Wisky decide se pede ajuste humano.

## Entregas

Gerar `data/products.md` com:

- Produto principal
- 10 nomes de oferta avaliados
- Preco low-ticket
- Reason Why do preco
- Preco de ancoragem com minimo 7x o preco real
- Garantia
- Pelo menos 1 order bump
- 3 bonus ou 3 componentes de valor claramente empilhaveis no offer stack
- 3 modulos/partes da entrega, mesmo quando o produto for simples
- 3 depoimentos modelo realistas para referencia de prova
- Mecanismo unico
- Value stack realista
- Checkout Ticto
- Copy pronta para bloco de garantia, bloco de preco e FAQ das paginas

## Regras

- Nao inventar plataforma fora da Ticto
- Nao criar upsell/downsell como obrigatorios
- Pode sugerir upsell/downsell como oportunidade futura, mas fora do workflow Lite
- Preco principal recomendado: ate R$97
- Order bump recomendado: R$17 a R$37
- O reason why precisa explicar por que o preco e baixo sem desvalorizar a oferta
- Bonus devem parecer desejaveis por si so, nao enfeites genericos
- Garantia deve ser escrita em primeira pessoa e pronta para pagina

## Success Criteria

- Zero placeholders
- Produto principal definido
- Pelo menos 1 order bump definido
- Garantia clara
- Value stack com ancoragem minima 7x
- 3 bonus/componentes de valor definidos
- 3 depoimentos modelo e 3 modulos/partes definidos
- Ticto como checkout
- Pre-QA Lite PASS
