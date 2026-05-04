# Control de Errores y Logs
### Sistema de Scoring Automático de Leads — Sagatech

---

## Dónde ver los logs en n8n

**Executions:** n8n → pestaña `Executions` del workflow.
- 🟢 Verde = ejecución correcta
- 🔴 Rojo = ejecución fallida — haz clic para ver el nodo exacto donde falló y el mensaje de error

---

## Errores más comunes y cómo resolverlos

---

### ❌ Error: "Score total = 0 en todos los criterios"

**Síntoma:** El lead se guarda en Sheets pero todos los Pts_ son 0 y el score es 0.

**Causa:** Los valores de los campos (origen, presupuesto, etc.) no coinciden con las claves del objeto RULES.

**Cómo diagnosticar:**
1. En n8n → Executions → abre la ejecución
2. Haz clic en el nodo "Calcular Score" → pestaña OUTPUT
3. Mira qué valores tienen `origen`, `presupuesto`, etc.
4. Compáralos con las claves del objeto RULES (deben ser idénticos, en minúsculas, sin espacios)

**Solución:** Corrige los valores en el formulario Tally (campo Value de cada opción) para que coincidan exactamente con las claves del RULES.

---

### ❌ Error: "Cannot read properties of undefined (reading 'fields')"

**Síntoma:** El nodo de parseo falla con este mensaje.

**Causa:** El body del webhook no tiene la estructura esperada. Puede ser que el POST venga de una fuente diferente a Tally o con un formato distinto.

**Solución:** 
El nodo "Parsear Origen" ya detecta automáticamente si viene de Tally o de un POST directo. Si sigue fallando, abre la ejecución → nodo Webhook → OUTPUT y mira la estructura exacta que está llegando.

---

### ❌ Error: "The document was not found" (Google Sheets)

**Síntoma:** El nodo de Google Sheets falla con error de documento no encontrado.

**Causa:** El Spreadsheet ID configurado en el nodo es incorrecto o la credencial no tiene acceso a ese documento.

**Solución:**
1. Verifica que el Spreadsheet ID es correcto (URL de Sheets → `/d/ESTE_ES_EL_ID/edit`)
2. Asegúrate de que la cuenta de Google de la credencial tiene acceso de edición al Sheets
3. Vuelve a seleccionar el documento desde el desplegable del nodo (no escribas el ID a mano)

---

### ❌ Error: "Sheet 'Leads_DB' not found"

**Síntoma:** El nodo de Sheets falla porque no encuentra la pestaña.

**Causa:** La pestaña no existe o tiene un nombre diferente (mayúsculas, espacios, tildes).

**Solución:** Ve al Sheets → verifica que la pestaña se llama exactamente `Leads_DB` (sin espacios, sin tildes, con guión bajo).

---

### ❌ Error: Gmail — "Unauthorized" o "Invalid credentials"

**Síntoma:** El nodo de Gmail falla al enviar el email.

**Causa:** La credencial de Gmail ha caducado o el token OAuth ha expirado.

**Solución:** 
1. En n8n → Credentials → abre la credencial de Gmail
2. Haz clic en "Reconnect" y vuelve a autorizar con Google
3. Reintenta la ejecución

---

### ❌ Tally envía el formulario pero n8n no recibe nada

**Síntoma:** El formulario de Tally muestra "Enviado" pero no hay ninguna ejecución nueva en n8n.

**Causas posibles:**
1. El workflow no está activo (toggle en gris)
2. La URL del webhook en Tally es la Test URL en lugar de la Production URL
3. n8n está en localhost y no es accesible desde internet

**Solución:**
1. Activa el workflow (toggle verde)
2. En Tally → Integrations → Webhooks → verifica que la URL es la Production URL
3. Si n8n está en localhost, necesitas ngrok: `ngrok http 5678`

---

### ❌ Los campos llegan vacíos desde Tally

**Síntoma:** El lead se guarda pero los campos de origen, presupuesto, etc. están vacíos o como "undefined".

**Causa:** Los nombres de los campos en el script del nodo Code no coinciden exactamente con los títulos de los campos en Tally.

**Cómo diagnosticar:**
1. En n8n → Executions → nodo "Parsear Origen" → OUTPUT
2. Mira qué nombres tienen los campos en el array `fields` que llega de Tally
3. Compáralos con los nombres en el script (`f['Nombre completo']`, etc.)

**Solución:** Copia exactamente el título del campo de Tally (incluyendo tildes, signos de interrogación, mayúsculas) al script del nodo Code.

---

## Logs recomendados para añadir al workflow

Si quieres tener más visibilidad sobre lo que ocurre, añade un nodo **Set** después del nodo "Calcular Score" que guarde en una variable de log:

```javascript
// Añadir al final del nodo Code, antes del return:
console.log(`[SCORING] ${lead.nombre} | Score: ${score_total} | ${clasificacion} | ${new Date().toISOString()}`);
```

Los logs de `console.log` aparecen en los logs del servidor de n8n.

---

## Cómo forzar un reintento de ejecución fallida

1. n8n → Executions → busca la ejecución fallida (icono rojo)
2. Haz clic en ella → botón **Retry** (icono de recarga)
3. n8n volverá a ejecutar el workflow con los mismos datos de entrada

---

## Monitorización recomendada

Para proyectos en producción, configura:

1. **n8n → Settings → Error Workflow:** apunta a un workflow que te envíe un email cuando cualquier ejecución falle
2. **Google Sheets → Leads_DB:** crea una alerta de Google Sheets para que te notifique si no llegan filas nuevas en más de 48h (señal de que algo puede estar roto)
