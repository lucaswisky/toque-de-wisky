# Analise de Metricas e CRO — Kaushik (Analytics Oracle)
## Time 3 — Completa

*Perspectiva: KPIs, benchmarks de conversao, RPV (Revenue Per Visitor), oportunidades de CRO, testes A/B prioritarios.*

---

## 1. Economia de Funil Estimada (por pagina)

### Formula Base:
```
RPV = Preco x Taxa de Conversao da Sales Page x Taxa de Checkout
```

| Pagina | Preco | Conv. Estimada (TSL) | Conv. Checkout | RPV Estimado | CPA Max |
|--------|-------|---------------------|---------------|-------------|---------|
| Adrian | R$ 67 | 3-5% | 60% | R$ 1,20-2,01 | R$ 35 |
| Lili | R$ 67 | 4-6% | 65% | R$ 1,74-2,61 | R$ 35 |
| Mari | R$ 67 | 3-5% | 60% | R$ 1,20-2,01 | R$ 35 |
| Maxxima T | R$ 97 | 3-4% | 65% | R$ 1,89-2,52 | R$ 50 |
| Maxxima Bio | R$ 37 | 5-8% | 70% | R$ 1,30-2,07 | R$ 20 |
| Maxxima Kit | R$ 89 | 3-5% | 60% | R$ 1,60-2,67 | R$ 45 |
| Menega | R$ 97 | 4-6% | 65% | R$ 2,52-3,78 | R$ 50 |

> **ANALISE:** Menega tem o RPV potencial mais alto (R$ 2,52-3,78) por combinar preco alto (R$ 97) com provavel conversao alta (copy forte). InstaBio compensa preco baixo com conversao alta.

## 2. KPIs Benchmark para TSL Low-Ticket

| KPI | Benchmark | Aplicacao |
|-----|-----------|-----------|
| Conv. Sales Page | 3-6% (media: 4%) | Se abaixo de 2%: headline ou prova com problema |
| Conv. Checkout | 60-75% | Se abaixo de 50%: fricao no checkout |
| Bounce Rate | 40-60% | Se acima de 70%: hero section fraca |
| Time on Page | 2-5 minutos | Se abaixo de 1 min: copy nao engaja |
| CTA CTR | 3-8% dos visitantes | Se abaixo de 2%: CTA invisivel ou fraco |
| Mobile % | 70-80% | Otimizacao mobile e OBRIGATORIA |

## 3. Testes A/B Prioritarios (ICE Score)

| Teste | Impact | Confidence | Ease | ICE | Prioridade |
|-------|--------|-----------|------|-----|-----------|
| Sticky CTA bar (mobile) | 9 | 8 | 9 | **648** | IMPLEMENTAR YA |
| Headline A/B (original vs hooks otimizados) | 10 | 7 | 8 | **560** | PROXIMO |
| Countdown timer no topo | 7 | 7 | 9 | **441** | PROXIMO |
| Antes/depois no hero (vs sem) | 8 | 8 | 6 | **384** | BACKLOG |
| Video testimonial vs foto | 8 | 6 | 5 | **240** | BACKLOG |
| CTA text "EU QUERO" vs "SIM, QUERO" | 6 | 5 | 10 | **300** | BACKLOG |

> **TOP 3 TESTES por ICE:**
> 1. Sticky CTA bar (ICE: 648) — facil, alto impacto, alta confianca
> 2. Headline A/B (ICE: 560) — impacto maximo, test de hook
> 3. Countdown timer (ICE: 441) — facil de implementar, urgencia comprovada

## 4. Dashboard de Monitoramento Recomendado

```
┌─────────────────────────────────────────────┐
│           NORTH STAR: RPV                    │
│           R$ ?.??  (meta: R$ 3.00+)         │
├─────────────────┬───────────────────────────┤
│ ACQUISITION     │ ACTIVATION              │
│ CPC: R$ ?.??    │ Conv TSL: ?.?%          │
│ CTR: ?.?%       │ Conv Checkout: ?.?%     │
│ CPA: R$ ?.??    │ Conv Upsell: ?.?%       │
│ ROAS: ?.?x      │ AOV: R$ ?.??            │
├─────────────────┴───────────────────────────┤
│ ALERTAS (verde/amarelo/vermelho)            │
│ [ ] RPV > R$ 2.00                           │
│ [ ] ROAS > 1.5x                             │
│ [ ] Conv TSL > 3%                           │
│ [ ] CPA < R$ 35                             │
└─────────────────────────────────────────────┘
```

---

*— Kaushik, Oracle*
*"Sem medicao, otimizacao e adivinhacao."*
