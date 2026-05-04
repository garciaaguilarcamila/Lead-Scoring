# Guía de Replicación para Otro Cliente
### Sistema de Scoring Automático de Leads — Sagatech

---

Esta guía está pensada para que puedas instalar y configurar el sistema para un cliente nuevo en menos de 2 horas, sin tener que empezar desde cero.

---

## Tiempo estimado de implementación

| Fase | Tiempo |
|---|---|
| Google Sheets + estructura | 15 min |
| Importar y configurar workflow n8n | 20 min |
| Crear formulario Tally | 20 min |
| Conectar Tally → n8n | 5 min |
| Prueba completa | 15 min |
| Formación al cliente | 30 min |
| **Total** | **~1h 45min** |

---

## Paso 1 — Recoger información del cliente

Antes de empezar, necesitas estos datos del cliente:

```
□ Email del comercial (para las notificaciones)
□ Nombre de su empresa
□ Criterios de scoring (¿cuáles son sus servicios?)
□ Rangos de presupuesto que maneja
□ ¿Cómo suelen llegar sus leads? (formulario web, LinkedIn, referidos...)
□ ¿Quieren que los leads fríos también reciban email o no?
```

---

## Paso 2 — Adaptar las reglas de scoring

Abre `config/config.example.json` y modifica los valores en la sección `scoring.reglas` según el negocio del cliente.

**Ejemplo para una clínica dental:**
```json
"servicio": {
  "ortodoncia":      20,
  "implantes":       20,
  "limpieza":        10,
  "blanqueamiento":  10
},
"empresa": {
  "particular_adulto": 20,
  "particular_menor":  15,
  "empresa_convenio":  20,
  "mutua":             10
}
```

**Regla general:** el criterio que más impacta en el negocio del cliente debe tener el peso más alto.

---

## Paso 3 — Crear el Google Sheets del cliente

1. Crea una hoja nueva en la cuenta de Google del cliente
2. Nómbrala con el nombre de su empresa + "CRM Leads"
3. Crea la pestaña `Leads_DB` con exactamente estas columnas en la fila 1:

```
A: ID | B: Nombre | C: Empresa | D: Email | E: Origen | F: Presupuesto |
G: Urgencia | H: Servicio | I: Tamaño_empresa | J: Pts_Origen |
K: Pts_Presupuesto | L: Pts_Urgencia | M: Pts_Servicio | N: Pts_Empresa |
O: Score_Total | P: Clasificacion | Q: Fecha_entrada | R: Estado_comercial
```

4. Crea la pestaña `Dashboard` y en la celda A1 pega:
```
=SORT(FILTER(Leads_DB!A2:R,Leads_DB!O2:O<>""),15,FALSE)
```

5. Copia el Spreadsheet ID de la URL (la cadena entre `/d/` y `/edit`)

---

## Paso 4 — Importar el workflow en n8n

1. En n8n → Workflows → botón `...` → Import
2. Selecciona el archivo `workflow/lead-scoring-workflow.json`
3. El workflow se importará con todos los nodos conectados

---

## Paso 5 — Configurar el workflow para el cliente

Abre cada nodo y actualiza:

**Nodo "Calcular Score":**
- Modifica el objeto `RULES` con las reglas del cliente
- Ajusta los umbrales si es necesario (por defecto: caliente≥80, templado≥50)

**Nodo "Guardar en Google Sheets":**
- Selecciona la credencial de Google del cliente
- En Document: busca y selecciona el Sheets del cliente
- En Sheet: selecciona `Leads_DB`

**Nodo "Email — Lead Caliente":**
- Cambia el email destinatario por el del comercial del cliente

**Nodo "Email — Lead Templado":**
- Igual que el anterior

---

## Paso 6 — Crear el formulario Tally del cliente

Sigue la guía `docs/guia-tally.md` adaptando:
- Los nombres de los servicios del cliente
- Los rangos de presupuesto del cliente
- El copy del formulario con el tono de la marca del cliente

**Importante:** los valores internos (Value) de cada opción de Dropdown deben coincidir exactamente con las claves del objeto `RULES` del workflow.

---

## Paso 7 — Conectar Tally con el workflow

1. En n8n, activa el workflow (toggle Active → verde)
2. Copia la Production URL del nodo Webhook
3. En Tally → Integrations → Webhooks → Add webhook → pega la URL

---

## Paso 8 — Prueba de aceptación

Envía estos 3 tests y verifica los resultados esperados:

| Test | Resultado esperado |
|---|---|
| Lead con todos los valores máximos | Score 120, Caliente, email recibido |
| Lead con valores medios | Score ~60-70, Templado, email recibido |
| Lead con todos los valores mínimos | Score ~25, Frío, sin email |

Verifica también que las 3 filas aparecen correctamente en Google Sheets → Leads_DB.

---

## Paso 9 — Formación al cliente (30 min)

Explica al cliente:

1. **Dónde ver los leads:** Google Sheets → pestaña Dashboard (ordenados por score)
2. **Qué significan los colores:** Caliente = llamar hoy, Templado = esta semana, Frío = nurturing
3. **Cómo actualizar el estado:** columna R (Estado_comercial) se edita a mano
4. **Dónde ver los emails de alerta:** en su bandeja de entrada cuando llega un lead caliente o templado
5. **Cómo compartir el formulario:** link de Tally, pueden ponerlo en emails, WhatsApp, LinkedIn

---

## Checklist de entrega al cliente

```
□ Workflow activo en n8n
□ Google Sheets con estructura correcta
□ Formulario Tally publicado y con el link compartido
□ Prueba end-to-end superada (3 leads de prueba en Sheets)
□ Cliente recibe emails de alerta correctamente
□ Dashboard ordenado por score
□ Formación realizada
□ Config.json del cliente guardado en tu sistema
□ Accesos documentados (Sheets ID, Tally URL, n8n webhook URL)
```
