#!/bin/bash
# ─────────────────────────────────────────────────────────────────────
# COMANDOS DE PRUEBA — Sistema de Scoring de Leads
# Sagatech — Automatización #3
#
# Uso: cambia WEBHOOK_URL por tu URL real y ejecuta el comando
# que quieras probar.
# ─────────────────────────────────────────────────────────────────────

WEBHOOK_URL="https://TU-N8N.com/webhook/lead-scoring"

# ─────────────────────────────────────────────────────────────────────
# PRUEBA 1 — Lead CALIENTE (120 pts)
# Esperado: clasificacion=Caliente, score_total=120
# ─────────────────────────────────────────────────────────────────────
echo "Enviando lead CALIENTE..."
curl -s -X POST "$WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "María López",
    "empresa": "TechCorp S.A.",
    "email": "maria@techcorp.com",
    "origen": "referido",
    "presupuesto": "mas_10k",
    "urgencia": "inmediata",
    "servicio": "consultoria",
    "tamanyo_empresa": "enterprise"
  }' | python3 -m json.tool 2>/dev/null || echo "Respuesta recibida"

echo ""
sleep 2

# ─────────────────────────────────────────────────────────────────────
# PRUEBA 2 — Lead TEMPLADO (75 pts)
# Esperado: clasificacion=Templado, score_total=75
# ─────────────────────────────────────────────────────────────────────
echo "Enviando lead TEMPLADO..."
curl -s -X POST "$WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Ana Martínez",
    "empresa": "StartupX",
    "email": "ana@startupx.io",
    "origen": "linkedin",
    "presupuesto": "5k_10k",
    "urgencia": "1_3meses",
    "servicio": "marketing",
    "tamanyo_empresa": "pequena"
  }' | python3 -m json.tool 2>/dev/null || echo "Respuesta recibida"

echo ""
sleep 2

# ─────────────────────────────────────────────────────────────────────
# PRUEBA 3 — Lead FRÍO (35 pts)
# Esperado: clasificacion=Frío, score_total=35
# ─────────────────────────────────────────────────────────────────────
echo "Enviando lead FRÍO..."
curl -s -X POST "$WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Sara García",
    "empresa": "Freelance",
    "email": "sara@gmail.com",
    "origen": "publicidad",
    "presupuesto": "menos_1k",
    "urgencia": "sin_definir",
    "servicio": "diseno",
    "tamanyo_empresa": "autonomo"
  }' | python3 -m json.tool 2>/dev/null || echo "Respuesta recibida"

echo ""
echo "✅ Pruebas enviadas. Verifica en n8n → Executions y en Google Sheets → Leads_DB"
