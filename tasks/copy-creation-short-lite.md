---
task: copy-creation-short-lite
responsavel: "@copy-chief"
responsavel_type: agent
atomic_layer: task
elicit: false
squad: "Toque de Wisky"
Entrada: |
  - outputs/strategy/big-idea.md
  - outputs/strategy/strategy-brief.md
  - outputs/copy/tsl-sales-page.md
  - data/buyer-persona.md
  - data/products.md
Saida: |
  - outputs/copy/lp-short-copy.md
human_approval:
  required: false
  checkpoint: "Pre-QA Lite automatico apos LP Short"
---

# Task: Copy Creation Short Lite

## Objetivo

Criar a copy da LP Short do Toque de Wisky, mantendo a mesma promessa da TSL
em uma estrutura mais direta para trafego frio.

## Governanca Obrigatoria da Task

Antes de produzir qualquer output, Copy Chief deve:

1. Ler a fase `phase-07-lp-short` em `workflows/toque-de-wisky-workflow.yaml`.
2. Ler esta task inteira.
3. Confirmar `project_root` ativo e resolver todos os caminhos dentro dele.
4. Ler todos os inputs declarados na task.
5. Ler regras, agentes, SOP, templates e knowledge listados em "Regras Canonicas Obrigatorias".
6. Registrar evidencias em `outputs/qa/phase-07-lp-short-execution-compliance.md`:
   - arquivos consultados;
   - subagentes acionados;
   - hooks gerados;
   - outputs criados;
   - criterios atendidos.

Wisky so pode liberar a proxima fase depois do `release_gate` do Pre-QA Lite em
`outputs/qa/phase-07-lp-short-release-gate.md`.

## Regras Canonicas Obrigatorias

Antes de produzir, aplicar:

- `squads/Toque-de-Wisky/rules/toque-de-wisky-rules.md`
- `squads/Toque-de-Wisky/rules/clean-output-rules.md`
- `squads/Toque-de-Wisky/rules/first-person-voice-rule.md`
- `squads/Toque-de-Wisky/agents/copy-chief.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/stefan-georgi.md`
- `squads/Toque-de-Wisky/agents/copy-sub-squad/hormozi-hooks.md`
- `squads/Toque-de-Wisky/sops/ai/SOP-AI-002-copy-pipeline.md`
- `squads/Toque-de-Wisky/data/copywriting-frameworks.md`
- `squads/Toque-de-Wisky/rules/landing-page-rules.md`
- `squads/Toque-de-Wisky/templates/lp-short-framework.md`
- `squads/Toque-de-Wisky/templates/visual-assets-framework.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/pipeline-10-passos.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-copy.md`
- `squads/Toque-de-Wisky/knowledge/tsl-competitive-analysis/frameworks-oferta.md`

Esses arquivos devem ser carregados integralmente. LP Short nao significa copy
rasa: significa TSL compacta, obedecendo o framework proprio.

## Estrutura Obrigatoria

## Processo Obrigatorio

1. Stefan Georgi le TSL aprovada, strategy brief, oferta e framework LP Short.
2. Hormozi Hooks gera 10 hooks e escolhe top 3.
3. Stefan condensa a mensagem em 800-1500 palavras sem remover mecanismo, prova, stack ou FAQ.
4. Copy Chief revisa e consolida `lp-short-copy.md`.

Gerar `outputs/copy/lp-short-copy.md` com:

1. HOOK: sobrancelha, headline vencedora e subheadline anti-objecao.
2. PROOF: prova visual/social compativel com compliance.
3. PAIN: pergunta diagnostica e sintomas.
4. CAUSE: causas do problema.
5. REFRAME: eliminacao de culpa e falsa solucao.
6. SOLUTION: mecanismo/metodo em 3-4 passos.
7. STACK: oferta, bonus/componentes e value stack.
8. PRICE: ancora, preco real e condicao.
9. AUTHORITY: bio numerica do especialista.
10. FAQ: 4-6 perguntas, garantia e objecoes.
11. CLOSE: CTA final e P.S.

Tambem gerar:

- 10 hooks para LP Short.
- Top 3 hooks selecionados.
- Headline vencedora marcada.
- Brief visual do Hero com antes/depois permitido na pagina.

## Proibido

- Transformar LP Short em VSL.
- Criar upsell, downsell, obrigado ou emails.
- Inserir claims absolutos ou promessas fora do compliance.

## Success Criteria

- LP Short completa contra `templates/lp-short-framework.md`
- 11 secoes completas
- Copy entre 800 e 1.500 palavras
- 10 hooks, top 3 e headline vencedora definidos
- Two-Part Mechanism presente
- Stack de oferta com ancora 7x+
- Primeira pessoa mantida
- Portugues revisado
- CTAs Ticto
- Pre-QA Lite PASS
