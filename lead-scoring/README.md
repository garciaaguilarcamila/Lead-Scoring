# 🎯 Lead Scoring Automático
**Automatización #3 — Sagatech**

Sistema que puntúa y clasifica cada lead entrante como 🔥 Caliente, 🌡️ Templado o ❄️ Frío — sin intervención humana.

---

## ¿Qué problema resuelve?

Cuando llegan muchos leads, todos parecen iguales. El comercial no sabe a quién llamar primero y pierde tiempo con contactos de bajo potencial mientras los buenos se enfrían.

Este sistema asigna una puntuación automática a cada lead según 5 criterios de negocio y le dice al comercial exactamente a quién contactar hoy.

---

## ¿Cómo funciona?

```
Cliente rellena Tally → n8n recibe el lead → calcula el score
→ guarda en Google Sheets → notifica al comercial por email
```

Cada lead se puntúa sobre **120 puntos** según estos criterios:

| Criterio | Máx. puntos |
|---|---|
| Origen del lead | 25 |
| Presupuesto estimado | 30 |
| Urgencia | 25 |
| Tipo de servicio | 20 |
| Tamaño de empresa | 20 |

Y se clasifica automáticamente:

| Clasificación | Puntuación | Acción |
|---|---|---|
| 🔥 Caliente | 80 – 120 pts | Llamar hoy |
| 🌡️ Templado | 50 – 79 pts | Seguimiento esta semana |
| ❄️ Frío | 0 – 49 pts | Nurturing automático |

---

## Stack

| Herramienta | Uso | Coste |
|---|---|---|
| [n8n](https://n8n.io) | Motor de automatización | Gratis (self-hosted) |
| [Google Sheets](https://sheets.google.com) | Base de datos + dashboard | Gratis |
| [Tally](https://tally.so) | Formulario de captación | Gratis |
| Gmail | Notificaciones | Gratis |

---

## Estructura del repositorio

```
lead-scoring-sagatech/
├── README.md
├── workflow/
│   └── lead-scoring-workflow.json   ← Importar en n8n
├── config/
│   └── config.example.json          ← Copiar y rellenar con tus datos
├── scripts/
│   └── scoring-engine.js            ← Motor de scoring (testeable)
├── test-data/
│   ├── test-leads.json              ← Leads de prueba
│   └── curl-examples.sh             ← Comandos para probar el webhook
└── docs/
    ├── guia-replicacion.md          ← Cómo instalarlo para un cliente
    ├── guia-tally.md                ← Configurar el formulario
    ├── errores-y-logs.md            ← Errores comunes y soluciones
    └── documentacion-interna.md    ← Documentación técnica completa
```

---

## Instalación rápida

**1. Importar el workflow**
```
n8n → Workflows → Import → workflow/lead-scoring-workflow.json
```

**2. Configurar**
```bash
cp config/config.example.json config/config.json
# Edita config.json con tu Spreadsheet ID y email
```

**3. Conectar credenciales en n8n**
- Google Sheets OAuth2
- Gmail OAuth2

**4. Activar y conectar Tally**

Consulta [`docs/guia-replicacion.md`](docs/guia-replicacion.md) para el proceso completo paso a paso.

---

## Probar sin formulario

```bash
curl -X POST https://TU-N8N.com/webhook/lead-scoring \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "María López",
    "empresa": "TechCorp",
    "email": "maria@techcorp.com",
    "origen": "referido",
    "presupuesto": "mas_10k",
    "urgencia": "inmediata",
    "servicio": "consultoria",
    "tamanyo_empresa": "enterprise"
  }'
```

Resultado esperado: `score_total: 120 → Caliente`

También puedes ejecutar el motor de scoring directamente:
```bash
node scripts/scoring-engine.js
```

---

## Ahorro de tiempo estimado

| Tarea | Sin automatización | Con automatización |
|---|---|---|
| Clasificar y priorizar leads | 30–45 min/día | 0 min |
| Registrar en CRM | 5 min/lead | 0 min |
| **Semana con 20 leads** | **~5 horas** | **~0 horas** |

---

## Personalización

Las reglas de puntuación se modifican en el nodo **Code** del workflow o en `config/config.example.json`. Puedes cambiar los criterios, los pesos y los umbrales de clasificación para adaptarlos a cualquier negocio.

---

*Sagatech — Automatizaciones para empresas*
