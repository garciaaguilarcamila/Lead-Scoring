# 🎯 Sistema de Scoring Automático de Leads
### Producto Sagatech — Automatización #3

---

## ¿Qué hace este sistema?

Puntúa automáticamente cada lead que entra (por formulario Tally o cualquier webhook) según 5 criterios de negocio, lo clasifica como **Frío / Templado / Caliente** y notifica al comercial por email. Todo queda registrado y ordenado por prioridad en Google Sheets.

**Sin este sistema:** el comercial llama a los leads en el orden que llegan, perdiendo tiempo con leads de baja calidad mientras los calientes se enfrían.

**Con este sistema:** en menos de 2 segundos cada lead tiene su puntuación y el comercial sabe exactamente a quién llamar primero.

---

## Problema que resuelve

Empresas que reciben más de 10 leads semanales no pueden atenderlos todos con la misma urgencia. Sin priorización, se pierde tiempo con leads de bajo potencial y se pierden oportunidades con los de alto valor.

---

## Ahorro de tiempo estimado

| Tarea | Sin automatización | Con automatización |
|---|---|---|
| Revisar y clasificar leads | 30–45 min/día | 0 min |
| Decidir a quién llamar primero | Subjetivo / aleatorio | Instantáneo |
| Registrar lead en CRM | 5 min/lead | 0 min |
| **Total semana (20 leads)** | **~5 horas** | **~0 horas** |

**Ahorro estimado: 4–5 horas semanales por comercial.**

---

## Precio orientativo

| Versión | Precio | Incluye |
|---|---|---|
| **Mínima funcional** | 300 € | Workflow n8n + Sheets básico |
| **Preparada para vender** | 800 – 1.200 € | Formulario Tally + scoring + notificaciones + dashboard + formación |
| **Con mantenimiento** | +150 €/mes | Soporte, ajuste de reglas, nuevos criterios |

---

## Tipo de empresa objetivo

- Agencias de marketing, diseño o desarrollo web
- Consultoras y despachos profesionales
- Empresas B2B con ciclo de venta largo
- Negocios que reciben leads por formulario web o campañas de publicidad
- **Cualquier empresa con más de 10 leads/semana y un equipo comercial**

---

## Stack tecnológico

| Herramienta | Uso | Coste |
|---|---|---|
| **n8n** | Motor de automatización | Gratis (self-hosted) / desde 20€/mes (cloud) |
| **Google Sheets** | Base de datos + dashboard | Gratis |
| **Tally** | Formulario de captación | Gratis |
| **Gmail** | Notificaciones al comercial | Gratis |

---

## Estructura del repositorio

```
lead-scoring-sagatech/
│
├── README.md                        ← Este archivo
├── workflow/
│   └── lead-scoring-workflow.json   ← Workflow n8n importable
├── config/
│   └── config.example.json          ← Configuración de ejemplo
├── test-data/
│   ├── test-leads.json              ← Leads de prueba
│   └── curl-examples.sh             ← Comandos cURL para probar
├── scripts/
│   └── scoring-engine.js            ← Motor de scoring aislado
└── docs/
    ├── guia-replicacion.md          ← Guía para replicar en otro cliente
    ├── guia-tally.md                ← Configuración del formulario Tally
    └── errores-y-logs.md            ← Control de errores
```

---

## Instalación rápida

### Prerequisitos
- n8n instalado (cloud o self-hosted)
- Cuenta de Google con acceso a Sheets
- Cuenta gratuita en Tally (tally.so)

### Pasos

**1. Importar el workflow en n8n**
```
n8n → Workflows → Import → selecciona workflow/lead-scoring-workflow.json
```

**2. Configurar credenciales**
- Añade credencial **Google Sheets OAuth2** en n8n
- Añade credencial **Gmail OAuth2** en n8n

**3. Crear el Google Sheets**
- Crea una hoja nueva llamada `Lead Scoring CRM`
- Pestaña 1: `Leads_DB` con las columnas del config.example.json
- Pestaña 2: `Dashboard` (ver guia-replicacion.md)

**4. Actualizar el workflow**
- Abre el nodo Google Sheets y apunta al Spreadsheet ID de tu hoja
- Actualiza el email de notificación en el nodo Gmail

**5. Conectar Tally**
- Crea el formulario siguiendo docs/guia-tally.md
- En Tally → Integrations → Webhooks → pega la Production URL del workflow

**6. Activar**
- Toggle Active en n8n → verde

---

## Criterios de scoring (personalizables)

| Criterio | Máx. puntos |
|---|---|
| Origen del lead | 25 |
| Presupuesto estimado | 30 |
| Urgencia | 25 |
| Tipo de servicio | 20 |
| Tamaño de empresa | 20 |
| **TOTAL** | **120** |

### Clasificación
- 🔥 **Caliente**: 80–120 pts → Llamar hoy
- 🌡️ **Templado**: 50–79 pts → Seguimiento esta semana
- ❄️ **Frío**: 0–49 pts → Secuencia de nurturing

---

## Personalización para otro cliente

Las reglas de puntuación se modifican en el nodo **Code** del workflow. Ver `config/config.example.json` para la estructura y `docs/guia-replicacion.md` para el proceso completo.

---

## Autor

**Sagatech** — Automatizaciones para empresas  
Producto: Sistema de Scoring Automático de Leads  
Versión: 1.0.0
