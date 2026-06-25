# Frameworks de Design DR — Knowledge Base LP Short

> Fonte: Time 2 + Time 3 — Pixel (Page Generator), Uma (UX)

---

## 1. Regras de Design DR (Inviolaveis)

1. **Zero navegacao** — Sem menu, sidebar, header fixo ou links internos
2. **CTA always verde/cyan** — NUNCA na cor primaria da marca
3. **CTA above the fold mobile** — Visivel sem scroll na primeira tela
4. **Mobile-first obrigatorio** — 70%+ do trafego Meta Ads e mobile
5. **CSS inline** — Sem dependencias de CDN para estilos
6. **JS vanilla minimo** — Apenas countdown timer e sticky CTA
7. **PageSpeed > 90** — Imagens WebP, lazy loading, max 100KB cada
8. **Texto > imagem** — O copy e o design. Nao substituir por imagens de texto
9. **Checkout externo** — CTA aponta para Hotmart/Kiwify/Eduzz
10. **Pixel no head** — Meta Pixel no `<head>`, nao no `<body>`

---

## 2. Componentes Visuais Obrigatorios

| Componente | Funcao | Frequencia Observada |
|-----------|--------|---------------------|
| Hero (headline + subheadline + CTA) | Primeiro impacto | 7/7 |
| Grid antes/depois (3-6 pares) | Prova social visual | 6/7 |
| Mockups de produto em device | Tangibilizar digital | 7/7 |
| Icones/numeracao nos passos | Organizar solucao | 7/7 |
| Tabela de stack (valores riscados) | Ancoragem | 7/7 |
| Trust badges junto CTA | Reduzir fricao | 7/7 |
| Box de autoridade com foto | Validar a decisao | 7/7 |
| FAQ (acordeao) | Resolver objecoes | 6/7 |

---

## 3. Oportunidades Tecnicas (0/7 paginas implementavam)

| Tecnica | Impacto | Implementacao |
|---------|---------|--------------|
| **Sticky CTA bar (mobile)** | +10-15% cliques | Aparece apos 300px scroll, verde, full-width |
| **Countdown timer** | +5-10% urgencia | Timer de 24-48h no topo e/ou junto ao preco |
| **Micro-animacao CTA (pulse)** | +3-5% atencao | CSS animation: scale + glow |
| **Lazy loading imagens** | -50% load time | `loading="lazy"` |
| **Preload de fontes** | Evita FOUT | `<link rel="preload">` |

---

## 4. Paletas de Cor por Nicho

| Nicho | Cor Primaria | Cor CTA |
|-------|-------------|---------|
| Fitness feminino | Verde/Teal/Cyan | Verde |
| Marketing digital | Azul/Roxo | Cyan/Verde |
| Musculacao | Preto/Verde neon | Verde |
| Instagram/Social | Rosa/Roxo | Verde |

---

## 5. Fluxo Emocional do Usuario (10 Etapas)

```
ESPERANCA → IDENTIFICACAO → DOR → CULPA → ALIVIO
→ CONFIANCA → DESEJO → IMPULSO → SEGURANCA → ACAO
```

## 6. 4 Gates de Decisao

| Gate | Secao | Pergunta Interna | Acao do Design |
|------|-------|-----------------|---------------|
| G1 | Hero | "E para mim?" | Segmentacao na headline |
| G2 | Prova | "Funciona?" | Antes/depois com numeros |
| G3 | Preco | "Posso pagar?" | Parcela < R$ 10 |
| G4 | Checkout | "E seguro?" | Trust badges |
