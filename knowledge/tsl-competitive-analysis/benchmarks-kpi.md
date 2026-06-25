# Benchmarks de KPI — Knowledge Base LP Short

> Fonte: Time 3 — Kaushik (Analytics Oracle)

---

## North Star Metric: Revenue Per Visitor (RPV)

```
RPV = Receita Total / Visitantes Unicos na Sales Page
```

Se RPV sobe = funil melhorou. Se RPV cai = investigar por etapa.

---

## Benchmarks por Categoria

### Acquisition
| KPI | Conservador | Otimista | Alerta Vermelho |
|-----|-------------|----------|-----------------| 
| CTR Link (Meta Ads) | > 1.5% | > 2.5% | < 1.0% |
| CPC | < R$1,50 | < R$0,80 | > R$2,50 |
| CPM | < R$25 | < R$15 | > R$40 |
| CPA | < R$35 | < R$20 | > R$50 |

### Activation
| KPI | Conservador | Otimista | Alerta Vermelho |
|-----|-------------|----------|-----------------| 
| Conv. Sales Page (TSL) | 3% | 6% | < 1.5% |
| Conv. Checkout | 60% | 75% | < 40% |
| Conv. Order Bump | 30% | 45% | < 20% |
| Conv. Upsell OTO | 15% | 25% | < 8% |

### Revenue
| KPI | Conservador | Otimista | Alerta Vermelho |
|-----|-------------|----------|-----------------| 
| AOV | R$65 | R$110 | < R$50 |
| ROAS Front-End | 1.5x | 3.0x+ | < 1.0x |
| RPV | R$1,95 | R$6,60 | < R$1,00 |

---

## ICE Score para Priorizacao de Testes A/B

```
ICE = Impact (1-10) x Confidence (1-10) x Ease (1-10)
```

| Score | Prioridade |
|-------|-----------| 
| 700+ | Implementar AGORA |
| 400-699 | Proximo sprint |
| 200-399 | Backlog |
| < 200 | Ignorar |

### Top Testes Priorizados
| Teste | ICE | Prioridade |
|-------|-----|-----------|
| Sticky CTA bar (mobile) | 648 | NOW |
| Headline A/B | 560 | NEXT |
| Countdown timer | 441 | NEXT |
| Antes/depois no hero | 384 | BACKLOG |
| CTA text variation | 300 | BACKLOG |

---

## Regras de Teste

- Significancia estatistica: 95% (minimo)
- Duracao minima: 7 dias
- Amostra minima: 100 conversoes por variante
- Maximo 1 variavel por teste
