// aiSimulator.js — Motor simulador de IA local para evaluación de retos en la Hackathon BCP
import { getChallengeById } from '../data/challenges';

// Umbrales de score para las rarezas de los badges
// bronce (0-69) -> plata (70-84) -> oro (85-94) -> platino (95-100)
function getLevelFromScore(score) {
  if (score >= 95) return 'platino';
  if (score >= 85) return 'oro';
  if (score >= 70) return 'plata';
  return 'bronce';
}

export function evaluateSubmission(challengeId, textResponse, fileLink) {
  const challenge = getChallengeById(challengeId);
  if (!challenge) {
    return {
      score: 60,
      level: 'bronce',
      feedback: {
        overview: 'Evaluación general del reto.',
        strengths: ['Intento de solución entregado dentro del plazo.'],
        weaknesses: ['Información incompleta sobre el reto.'],
        details: 'El sistema no pudo identificar el reto proporcionado.'
      }
    };
  }

  const text = (textResponse || '').toLowerCase();
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  // Factores básicos de calidad
  let score = 50; // Base
  const matchedKeywords = [];

  // Configuración de palabras clave por reto
  const challengeKeywords = {
    'reto-001': ['push', 'debito', 'inactivo', 'presupuesto', 'segmento', 'delivery', 'streaming', 'retencion', 'creativo'],
    'reto-002': ['p2p', 'comercios', 'servicios', 'priorizacion', 'flujo', 'oportunidad', 'impacto', 'esfuerzo', 'matriz'],
    'reto-003': ['empatia', 'reclamo', 'compensacion', 'disculpas', 'reembolso', 'protocolo', 'fidelidad', 'seguimiento'],
    'reto-004': ['funnel', 'onboarding', 'dni', 'android', 'selfie', 'abandono', 'proceso', 'completa', 'optimizacion'],
    'reto-005': ['tiktok', 'instagram', 'inversion', 'colaboracion', 'viral', 'organico', 'influencer', 'contenido'],
    'reto-006': ['nps', 'caja', 'delivery', 'negativo', 'priorizacion', 'nps', 'comentario', 'retencion', 'insatisfecho'],
    'reto-007': ['whatsapp', 'postpago', 'netflix', 'guion', 'objecion', 'llamada', 'kpi', 'persuasion', 'cierre'],
    'reto-008': ['siniestro', 'ajustador', 'operaciones', 'ahorro', 'proceso', 'cuello', 'botella', 'roadmap', 'riesgo']
  };

  const keywords = challengeKeywords[challengeId] || [];
  keywords.forEach(kw => {
    if (text.includes(kw)) {
      score += 5;
      matchedKeywords.push(kw);
    }
  });

  // Factor de longitud
  if (wordCount > 350) score += 10;
  else if (wordCount > 180) score += 5;
  else if (wordCount < 40) score -= 15; // penalización por respuesta muy corta

  // Factor de enlace de archivo adjunto (demuestra seriedad)
  if (fileLink && fileLink.trim().length > 5) {
    score += 8;
  }

  // Acotar score a límites [10, 100]
  score = Math.max(10, Math.min(100, score));

  // Generar feedback detallado según el reto y el desempeño
  const level = getLevelFromScore(score);
  const strengths = [];
  const weaknesses = [];
  let overview = '';
  let details = '';

  switch (challengeId) {
    case 'reto-001': // Interbank Marketing
      overview = `Tu propuesta para reactivar a los usuarios inactivos de la tarjeta de débito Interbank demuestra ${score >= 85 ? 'una visión estratégica excepcional' : 'un buen entendimiento de los canales de comunicación juvenil'}.`;
      if (text.includes('push') || text.includes('notificacion')) {
        strengths.push('Excelente aprovechamiento de las notificaciones push como canal ágil para jóvenes.');
      } else {
        weaknesses.push('Podrías profundizar más en el uso de canales mobile-push que eviten fricción.');
      }
      if (text.includes('delivery') || text.includes('streaming')) {
        strengths.push('Excelente vinculación de los beneficios de la campaña a categorías de gasto clave (delivery, streaming).');
      } else {
        weaknesses.push('Te recomendamos alinear la campaña a los datos reales de uso como categorías de ocio y streaming.');
      }
      if (text.includes('presupuesto') || text.includes('s/.')) {
        strengths.push('Asignación de presupuesto estructurada coherente con el fondo de S/. 50,000.');
      } else {
        weaknesses.push('Faltó detallar con precisión cómo distribuirías el presupuesto propuesto.');
      }
      details = 'La campaña presenta tácticas viables enfocadas en el público objetivo. Se recomienda añadir metas cuantitativas de conversión para el negocio.';
      break;

    case 'reto-002': // Yape Datos
      overview = `El análisis de transacciones de Yape y tu matriz de priorización muestran ${score >= 85 ? 'un gran potencial en desarrollo de producto y criterio analítico' : 'un enfoque adecuado de priorización impacto/esfuerzo'}.`;
      if (text.includes('p2p')) {
        strengths.push('Identificación correcta del comportamiento de la funcionalidad core (P2P) y su escalamiento.');
      }
      if (text.includes('matriz') || text.includes('impacto')) {
        strengths.push('Estructuración rigurosa mediante la matriz de impacto vs esfuerzo para justificar el roadmap.');
      } else {
        weaknesses.push('Te faltó esquematizar la priorización mediante una matriz clara de esfuerzo técnico.');
      }
      if (wordCount < 150) {
        weaknesses.push('Faltó mayor nivel de detalle en el flujo paso a paso de la funcionalidad ganadora.');
      } else {
        strengths.push('Flujo de usuario detallado paso a paso para la funcionalidad priorizada de mayor valor.');
      }
      details = 'La priorización técnica es coherente. Un gran acierto haber diseñado un flujo claro reduciendo los clics del usuario.';
      break;

    case 'reto-003': // Rappi Atención al Cliente
      overview = `El manejo de la crisis de atención al cliente de Rappi refleja ${score >= 85 ? 'un asombroso nivel de empatía corporativa y madurez comercial' : 'un tono servicial y profesional de atención'}.`;
      if (text.includes('empatia') || text.includes('disculpa') || text.includes('siento')) {
        strengths.push('Uso de un tono altamente empático, asumiendo responsabilidad de inmediato sin excusas.');
      } else {
        weaknesses.push('El tono inicial de disculpa podría sonar un poco frío o automático; añade más personalización.');
      }
      if (text.includes('reembolso') || text.includes('compensacion') || text.includes('cupon')) {
        strengths.push('Resolución comercial contundente mediante una compensación atractiva e inmediata.');
      } else {
        weaknesses.push('Es crucial ofrecer una compensación monetaria o cupón para retener a clientes de alto valor.');
      }
      if (text.includes('protocolo') || text.includes('prevenir')) {
        strengths.push('Diseño inteligente de un protocolo de alerta temprana para prevenir la salida del cliente.');
      } else {
        weaknesses.push('Faltaron ideas sistémicas para evitar que esto pase en la cocina o despacho antes de que el pedido salga.');
      }
      details = 'Excelente redacción para el chat inmediato. Has sabido calibrar el valor de vida del cliente (LTV) frente al costo de retención.';
      break;

    case 'reto-004': // BCP Operaciones
      overview = `Tu propuesta de optimización para el onboarding digital del BCP demuestra ${score >= 85 ? 'un profundo dominio de diseño de procesos UX y conversión digital' : 'una correcta identificación de las barreras en el embudo digital'}.`;
      if (text.includes('android') || text.includes('gama')) {
        strengths.push('Brillante diagnóstico del cuello de botella en dispositivos Android de gama baja enfocado en la compresión local de fotos.');
      } else {
        weaknesses.push('No tomaste en cuenta la restricción de hardware en dispositivos Android de gama baja que genera rebotes.');
      }
      if (text.includes('dni') || text.includes('foto')) {
        strengths.push('Propuestas de retroalimentación en tiempo real para la captura correcta del DNI.');
      }
      if (score >= 90) {
        strengths.push('Diseño completo de flujos alternativos simplificados de validación biométrica.');
      }
      if (text.includes('selfie')) {
        strengths.push('Optimización del paso de selfie mediante guías visuales animadas.');
      } else {
        weaknesses.push('Faltó proponer mejoras para el paso crítico de verificación facial.');
      }
      details = 'Tu plan ataca directamente los dos pasos con mayor fricción (DNI y selfie). Las proyecciones de conversión son sólidas y viables.';
      break;

    default:
      overview = `Tu entrega para el reto muestra ${score >= 85 ? 'un nivel profesional alto con respuestas completas y estructuradas' : 'un esfuerzo valioso en resolver la problemática'}.`;
      strengths.push('Completación del reto enfocándose en las preguntas detonantes.');
      if (matchedKeywords.length > 3) {
        strengths.push('Incorporación de conceptos técnicos relevantes del sector.');
      } else {
        weaknesses.push('Recomendamos enriquecer la entrega con más terminología de negocio y métricas de impacto.');
      }
      if (wordCount < 120) {
        weaknesses.push('La entrega es concisa; expandir los argumentos le daría más robustez técnica.');
      }
      details = 'Propuesta de trabajo adecuada. En un entorno real, añadir benchmarks de competidores agregaría peso estratégico.';
      break;
  }

  // Si no se cubrieron suficientes fortalezas/debilidades por defecto
  if (strengths.length === 0) strengths.push('Estructura clara del entregable.', 'Responde a todas las preguntas del desafío.');
  if (weaknesses.length === 0) weaknesses.push('Se podría enriquecer el análisis con ejemplos reales de la industria peruana.');

  const percentile = Math.min(99, Math.max(10, Math.round(score * 0.94 + Math.random() * 6)));

  return {
    score,
    percentile,
    rarityLevel: level,
    strengths,
    improvements: weaknesses,
    summary: `${overview} ${details}`,
    standoutComment: score >= 80 ? "¡Felicidades! Tu entrega demuestra un nivel de madurez técnica que destaca especialmente dentro del grupo de participantes. El logo oficial de la marca ha sido inyectado en tu credencial." : undefined
  };
}
