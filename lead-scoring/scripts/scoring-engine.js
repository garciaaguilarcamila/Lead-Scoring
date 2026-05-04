// ─────────────────────────────────────────────────────────────────────
// MOTOR DE SCORING — scoring-engine.js
// Sagatech — Sistema de Scoring Automático de Leads
//
// Este archivo contiene el motor de puntuación aislado.
// Puedes usarlo:
//   - Directamente en el nodo Code de n8n (copia la función scoreLead)
//   - Para tests unitarios fuera de n8n
//   - Para integrarlo en cualquier otro sistema Node.js
// ─────────────────────────────────────────────────────────────────────

// ── Tabla de reglas ───────────────────────────────────────────────────
const RULES = {
  origen: {
    'referido':   25,
    'evento':     20,
    'seo':        15,
    'linkedin':   15,
    'publicidad': 10,
  },
  presupuesto: {
    'mas_10k':   30,
    '5k_10k':    20,
    '1k_5k':     10,
    'menos_1k':  5,
  },
  urgencia: {
    'inmediata':    25,
    '1_3meses':     15,
    '3_6meses':     10,
    'sin_definir':  5,
  },
  servicio: {
    'consultoria': 20,
    'desarrollo':  15,
    'marketing':   15,
    'diseno':      10,
  },
  empresa: {
    'enterprise': 20,
    'mediana':    15,
    'pequena':    10,
    'autonomo':   5,
  }
};

const UMBRALES = {
  caliente: 80,
  templado: 50,
};

// ── Helper ────────────────────────────────────────────────────────────
function getPoints(tabla, valor) {
  const key = (valor || '').toLowerCase().trim();
  return tabla[key] ?? 0;
}

// ── Función principal de scoring ──────────────────────────────────────
/**
 * Calcula la puntuación de un lead y lo clasifica.
 *
 * @param {Object} lead - Objeto con los datos del lead
 * @param {string} lead.nombre
 * @param {string} lead.empresa
 * @param {string} lead.email
 * @param {string} lead.origen       - referido | evento | seo | linkedin | publicidad
 * @param {string} lead.presupuesto  - mas_10k | 5k_10k | 1k_5k | menos_1k
 * @param {string} lead.urgencia     - inmediata | 1_3meses | 3_6meses | sin_definir
 * @param {string} lead.servicio     - consultoria | desarrollo | marketing | diseno
 * @param {string} lead.tamanyo_empresa - enterprise | mediana | pequena | autonomo
 *
 * @returns {Object} Lead enriquecido con puntuación y clasificación
 */
function scoreLead(lead) {
  const pts_origen      = getPoints(RULES.origen,      lead.origen);
  const pts_presupuesto = getPoints(RULES.presupuesto, lead.presupuesto);
  const pts_urgencia    = getPoints(RULES.urgencia,    lead.urgencia);
  const pts_servicio    = getPoints(RULES.servicio,    lead.servicio);
  const pts_empresa     = getPoints(RULES.empresa,     lead.tamanyo_empresa);

  const score_total = pts_origen + pts_presupuesto + pts_urgencia
                    + pts_servicio + pts_empresa;

  let clasificacion, prioridad, accion;

  if (score_total >= UMBRALES.caliente) {
    clasificacion = 'Caliente';
    prioridad     = 'ALTA';
    accion        = 'Llamar hoy — no esperar';
  } else if (score_total >= UMBRALES.templado) {
    clasificacion = 'Templado';
    prioridad     = 'MEDIA';
    accion        = 'Seguimiento esta semana';
  } else {
    clasificacion = 'Frio';
    prioridad     = 'BAJA';
    accion        = 'Secuencia nurturing';
  }

  return {
    // Datos originales
    id:              new Date().getTime().toString(),
    nombre:          lead.nombre,
    empresa:         lead.empresa,
    email:           lead.email,
    origen:          lead.origen,
    presupuesto:     lead.presupuesto,
    urgencia:        lead.urgencia,
    servicio:        lead.servicio,
    tamanyo_empresa: lead.tamanyo_empresa,
    // Puntos por criterio
    pts_origen,
    pts_presupuesto,
    pts_urgencia,
    pts_servicio,
    pts_empresa,
    // Resultado
    score_total,
    clasificacion,
    prioridad,
    accion,
    fecha_entrada:    new Date().toLocaleString('es-ES'),
    estado_comercial: 'Nuevo',
  };
}

// ── Uso para n8n (pegar en nodo Code) ────────────────────────────────
// const lead = $input.first().json;
// return [{ json: scoreLead(lead) }];

// ── Tests rápidos (ejecutar con: node scoring-engine.js) ─────────────
if (typeof require !== 'undefined' && require.main === module) {
  const testLeads = [
    {
      nombre: 'María López', empresa: 'TechCorp', email: 'maria@test.com',
      origen: 'referido', presupuesto: 'mas_10k', urgencia: 'inmediata',
      servicio: 'consultoria', tamanyo_empresa: 'enterprise'
    },
    {
      nombre: 'Ana Martínez', empresa: 'StartupX', email: 'ana@test.com',
      origen: 'linkedin', presupuesto: '5k_10k', urgencia: '1_3meses',
      servicio: 'marketing', tamanyo_empresa: 'pequena'
    },
    {
      nombre: 'Sara García', empresa: 'Freelance', email: 'sara@test.com',
      origen: 'publicidad', presupuesto: 'menos_1k', urgencia: 'sin_definir',
      servicio: 'diseno', tamanyo_empresa: 'autonomo'
    },
  ];

  console.log('─── Tests de scoring ───────────────────────────\n');
  testLeads.forEach(lead => {
    const result = scoreLead(lead);
    const emoji = result.clasificacion === 'Caliente' ? '🔥'
                : result.clasificacion === 'Templado' ? '🌡️' : '❄️';
    console.log(`${emoji} ${result.nombre}`);
    console.log(`   Score: ${result.score_total}/120 → ${result.clasificacion}`);
    console.log(`   Origen(${result.pts_origen}) + Presupuesto(${result.pts_presupuesto}) + Urgencia(${result.pts_urgencia}) + Servicio(${result.pts_servicio}) + Empresa(${result.pts_empresa})`);
    console.log('');
  });
}

module.exports = { scoreLead, RULES, UMBRALES };
