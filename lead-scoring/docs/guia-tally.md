# Guía de Configuración del Formulario Tally
### Sistema de Scoring Automático de Leads — Sagatech

---

## Campos del formulario

Crea los siguientes campos en Tally en este orden:

| # | Título visible | Tipo | Requerido | Campo interno |
|---|---|---|---|---|
| 1 | Nombre completo | Short answer | Sí | nombre |
| 2 | Email | Email | Sí | email |
| 3 | Nombre de tu empresa | Short answer | Sí | empresa |
| 4 | ¿Cómo nos has conocido? | Dropdown | Sí | origen |
| 5 | ¿Cuál es tu presupuesto aproximado? | Dropdown | Sí | presupuesto |
| 6 | ¿Con qué urgencia necesitas el servicio? | Dropdown | Sí | urgencia |
| 7 | ¿Qué servicio te interesa? | Dropdown | Sí | servicio |
| 8 | ¿Cuál es el tamaño de tu empresa? | Dropdown | Sí | tamanyo_empresa |

---

## Opciones de cada Dropdown

### Campo 4 — ¿Cómo nos has conocido?
| Texto visible | Value (interno) |
|---|---|
| Me lo recomendó alguien | referido |
| Te conocí en un evento o feria | evento |
| Te encontré en Google | seo |
| Por LinkedIn u otras redes | linkedin |
| Vi un anuncio | publicidad |

### Campo 5 — ¿Cuál es tu presupuesto aproximado?
| Texto visible | Value (interno) |
|---|---|
| Más de 10.000 € | mas_10k |
| Entre 5.000 € y 10.000 € | 5k_10k |
| Entre 1.000 € y 5.000 € | 1k_5k |
| Menos de 1.000 € | menos_1k |

### Campo 6 — ¿Con qué urgencia necesitas el servicio?
| Texto visible | Value (interno) |
|---|---|
| Lo necesito esta semana | inmediata |
| En 1 a 3 meses | 1_3meses |
| En 3 a 6 meses | 3_6meses |
| Todavía no lo tengo claro | sin_definir |

### Campo 7 — ¿Qué servicio te interesa?
| Texto visible | Value (interno) |
|---|---|
| Consultoría estratégica | consultoria |
| Desarrollo web o app | desarrollo |
| Marketing digital | marketing |
| Diseño gráfico o branding | diseno |

### Campo 8 — ¿Cuál es el tamaño de tu empresa?
| Texto visible | Value (interno) |
|---|---|
| Gran empresa o corporación | enterprise |
| Mediana empresa | mediana |
| Pequeña empresa o startup | pequena |
| Autónomo o freelance | autonomo |

---

## Configuración del Webhook en Tally

1. Formulario → pestaña **Integrations**
2. Busca **Webhooks** → **Add webhook**
3. Endpoint URL: pega la Production URL de n8n
4. Guarda

---

## Link para compartir

Formulario → pestaña **Share** → copia la URL pública.

Formato: `https://tally.so/r/XXXXXX`
