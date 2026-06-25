# Regras de Output Limpo (Clean Output by Default)

> **REGRA OBRIGATORIA — Todo agente do Toque de Wisky DEVE seguir estas regras ao produzir outputs.**

## Regra Geral (Zero AI Pattern)

Todo output produzido por agentes do Toque de Wisky DEVE ser client-ready desde a origem.
O cliente NUNCA deve ver evidência de produção por IA, agentes ou frameworks internos.
A responsabilidade é de CADA AGENTE no momento da produção — não existe etapa de limpeza posterior.

---

## Pacto de Português (ORTOGRAFIA E ACENTUAÇÃO STRICT!)

> **REGRA ABSOLUTA:** Todo arquivo ou página (HTML/Markdown) que chegue ao cliente DEVE estar com o português impecável.
> Modelos genativos têm a tendência de arrancar acentos e quebrar codificações. É **SUA OBRIGAÇÃO COMO AGENTE** manter:
> - Caracteres em UTF-8: `á, é, í, ó, ú, ã, õ, ç, â, ê`. NUNCA perca os acentos.
> - NUNCA entregue páginas sem acentuação. Isso destrói a percepção de alto valor (Premium).
> - NUNCA use ASCII fallback em texto client-facing. Escrever `voce`, `nao`, `metodo`, `cientifico`, `solucao`, `atencao`, `garantia`, `pagina` quando a palavra exige acento é erro de qualidade.
> - Antes de finalizar, faça uma varredura ortográfica no próprio output. Se encontrar palavras comuns sem acento, corrija ANTES de salvar.
> - Se Vega encontrar 3+ ocorrências de palavras comuns sem acento em texto client-facing, o output deve receber FAIL e voltar ao agente responsável.

### Checklist Obrigatório de Português

Antes de entregar qualquer output client-facing, verificar:
- `você`, `não`, `já`, `só`, `até`, `após`, `também`
- `método`, `científico`, `único`, `prático`, `rápido`
- Palavras terminadas em `-ção`, `-ções`, `-ável`, `-ência`
- Cedilha em `você`, `solução`, `atenção`, `transformação`
- Concordância verbal e nominal
- Pontuacao em headlines, CTAs, bullets, paginas e checklist

---

## Termos Proibidos nos Outputs

NUNCA incluir nos arquivos .md gerados em `outputs/`:

### @mentions de agentes
- `@copy-chief`, `@wisky`, `@funnel-architect`
- `@visual-designer`, `@page-generator`, `@pente-fino-lp`
- `@sherlock-holmes`, `@dan-kennedy`
- Qualquer `@mention` de agente

### Nomes de persona
- Halbert, Sobral, Chaperon, Brunson, Rex, Vex, Ogilvy, Atlas
- Qualquer nome de persona definido em `agents/*.md`

### Termos internos de framework
- "Squad {nome}" (ex: "Squad Yoshinori", "Squad Olivetto") no texto do cliente (exceto para substituir a palavra "Humano" por "Squad/Equipe {project_name}")
- "Toque de Wisky", "Toque de Wisky v3.0", "Padrao Toque de Wisky"
- Rastros de prompts ou bots de IA auxiliares (O termo "Wisky" é **permitido** apenas em Checklists para indicar automação)
- NUNCA use a palavra "humano", "IA" ou "Agentes" em checklists ou entregáveis. Use "Wisky" para automação e "Equipe {project_name}" ou "Você" para ações do cliente.
- "produzido pelo Toque de Wisky", "gerado pelo framework"
- Qualquer linha que comece com `*Gerado por` ou `*Produzido por`

### Metadados internos
- Campos `responsavel`, `created_by` com nomes de agentes nos OUTPUTS (OK nos task files)
- Refs a frameworks internos (RMBC, Lili Rules, etc.) nos outputs client-facing

---

## Substituicoes Obrigatorias

Quando o conteudo do output precisar referenciar areas de trabalho, usar termos genericos:

| Em vez de | Usar |
|-----------|------|
| `@copy-chief (Halbert)` | Equipe de Copywriting |
| `@funnel-architect (Brunson)` | Equipe de Funil |
| `@wisky (Rex)` | Equipe Estrategica |
| `@visual-designer` | Equipe de Design |
| `[IA] / IA / Agente` | Wisky |
| `[HUMANO] / Humano` | Equipe {project_name} |
| `Squad {nome}` | (remover ou usar {project_name}) |
| `produzido pelo Toque de Wisky` | desenvolvido |

---

## Titulos Profissionais (obrigatorio em todo output)

Cada output DEVE usar o titulo profissional correspondente como H1:

| Arquivo | Titulo |
|---------|--------|
| `outputs/strategy/big-idea.md` | `# Big Idea & Mecanismo Unico — {Produto}` |
| `outputs/strategy/strategy-brief.md` | `# Briefing Estrategico — {Produto}` |
| `outputs/copy/tsl-sales-page.md` | `# Pagina de Vendas (TSL) — {Produto}` |
| `outputs/copy/lp-short-copy.md` | `# Landing Page Curta — {Produto}` |
| `outputs/copy/headline-pack.md` | `# Pack de Headlines — {Produto}` |
| `outputs/copy/ads-copy.md` | `# 10 Anuncios — {Produto}` |
| `outputs/copy/order-bump-copy.md` | `# Copy do Order Bump — {Produto}` |
| `data/buyer-persona.md` | `# Buyer Persona — {Produto}` |
| `data/specialist.md` | `# Especialista — {Nome do Especialista}` |
| `data/products.md` | `# Produtos do Funil — {Produto}` |
| `data/niche-kb.md` | `# Knowledge Base Do Nicho — {Produto}` |
| `outputs/pages/tsl.html` | `Pagina de Vendas (TSL) — {Produto}` |
| `outputs/pages/lp-short.html` | `Landing Page Curta — {Produto}` |
| `outputs/checklist/project-checklist-final.md` | `# Checklist Final — {Produto}` |

---

## Onde Nomes de Agentes SAO Permitidos

Os seguintes locais sao INTERNOS e podem conter @mentions normalmente:
- Task files (`.md` em `tasks/`)
- Workflow YAML (`workflows/launch-workflow.yaml`)
- Agent files (`.md` em `agents/`)
- Squad config (`squad.yaml`)
- Checklists internos (`checklists/`)

---

## Verificacao (Safety Net)

Na Fase 9 (Entrega Final), um `grep` rapido sera executado em todos os outputs como rede de seguranca.
Se qualquer termo proibido for encontrado, a entrega e BLOQUEADA e o agente que produziu o output
defeituoso deve corrigir na ORIGEM — nao existe mais etapa de limpeza em massa.

---

*Clean Output Rules — Toque de Wisky Squad v1.0*
