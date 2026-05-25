// Claude API integration for submission evaluation, challenge clarification, and share text
import { evaluateSubmission as localEvaluate } from './aiSimulator';

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";

function getApiKey() {
  // For the hackathon MVP, the API key is in the client.
  // In production, this should be a server-side proxy.
  return import.meta.env.VITE_CLAUDE_API_KEY || '';
}

/**
 * Evaluate a candidate submission using Claude AI
 */
export async function evaluateSubmission(challenge, submission) {
  const apiKey = getApiKey();

  // If no API key, return a simulated evaluation
  if (!apiKey) {
    return localEvaluate(challenge.id, submission.textResponse, submission.attachmentUrl);
  }

  const systemPrompt = `Eres un evaluador experto de habilidades profesionales para la plataforma Cancha, 
una startup peruana que conecta jóvenes con empleadores a través de micro-retos verificables.

Tu rol es evaluar la entrega de un candidato joven (18-28 años) que puede estar buscando su primer empleo formal.
Debes ser constructivo, justo, específico y alentador — pero también honesto sobre las áreas de mejora.

Tu evaluación debe seguir exactamente esta estructura JSON (sin texto adicional fuera del JSON):
{
  "score": <número entre 0 y 100>,
  "percentile": <número entre 1 y 99, simula percentil vs otros candidatos>,
  "rarityLevel": <"bronce" | "plata" | "oro" | "platino">,
  "strengths": [<string>, <string>, <string máx>],
  "improvements": [<string>, <string>, <string máx>],
  "summary": "<párrafo de 2-3 oraciones evaluando la entrega de forma global>",
  "standoutComment": "<solo si rarityLevel es oro o platino: comentario especial de reconocimiento>"
}

Reglas para el rarityLevel:
- bronce: score 0-59 — entrega básica pero aceptable
- plata: score 60-79 — buena entrega, por encima del promedio
- oro: score 80-89 — entrega destacada
- platino: score 90-100 — entrega excepcional, top 5%

Evalúa contra los criterios específicos del reto. Sé generoso con candidatos sin experiencia si demuestran
pensamiento estructurado, aunque les falte experiencia técnica. Lo que más vale: claridad de pensamiento,
comprensión del problema, creatividad en la solución.`;

  const userPrompt = `Reto publicado por: ${challenge.companyName}
Título del reto: ${challenge.title}
Descripción: ${challenge.description}
Criterios de evaluación:
${challenge.evaluationCriteria.map((c, i) => `${i + 1}. ${c}`).join('\n')}
Skills a evaluar: ${challenge.skills.join(', ')}
Duración máxima: ${challenge.maxDurationMinutes} minutos
Tiempo que usó el candidato: ${submission.timeUsedMinutes} minutos

Respuesta del candidato:
---
${submission.textResponse}
---
${submission.attachmentUrl ? `\nEl candidato también adjuntó: ${submission.attachmentUrl}` : ''}

Evalúa esta entrega siguiendo exactamente el formato JSON especificado.`;

  try {
    const response = await fetch(CLAUDE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    if (!response.ok) {
      console.warn('Claude API error, using simulated evaluation');
      return simulateEvaluation(submission);
    }

    const data = await response.json();
    const rawText = data.content[0].text;
    const cleanJson = rawText.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error('Claude API error:', error);
    return simulateEvaluation(submission);
  }
}

/**
 * Chat clarification for challenge understanding
 */
export async function clarifyChallenge(challenge, userQuestion, chatHistory = []) {
  const apiKey = getApiKey();

  if (!apiKey) {
    return "En este momento el asistente de IA no está disponible. Lee el enunciado con atención y enfócate en los criterios de evaluación para guiar tu respuesta. ¡Tú puedes! 💪";
  }

  const systemPrompt = `Eres el asistente de Cancha, una plataforma de micro-retos laborales para jóvenes en Perú.
Tu rol es ayudar a candidatos a ENTENDER el enunciado del reto — NO a resolverlo.

Si el candidato te pide que resuelvas el reto, que te des ideas de solución, o que hagas el trabajo por él,
responde amablemente: "Mi trabajo es ayudarte a entender qué se pide, no a resolver el reto por ti. 
La credencial que ganas es tuya — y vale precisamente porque es tuya."

El reto que está intentando resolver es:
Empresa: ${challenge.companyName}
Título: ${challenge.title}
Descripción: ${challenge.description}
Criterios: ${challenge.evaluationCriteria.join('; ')}

Responde de forma concisa (máximo 3 oraciones). Usa un tono alentador y directo.`;

  try {
    const response = await fetch(CLAUDE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 300,
        system: systemPrompt,
        messages: [
          ...chatHistory,
          { role: "user", content: userQuestion }
        ],
      }),
    });

    if (!response.ok) {
      return "El asistente no está disponible en este momento. Intenta leer nuevamente los criterios de evaluación. ¡Confía en ti!";
    }

    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    return "Error de conexión. Intenta de nuevo en unos segundos.";
  }
}

/**
 * Simulated evaluation when API key is not available
 */
function simulateEvaluation(submission) {
  const wordCount = submission.textResponse.trim().split(/\s+/).length;
  const timeEfficiency = Math.min(1, submission.timeUsedMinutes / 60);

  // Simple heuristic scoring based on word count and time
  let score;
  if (wordCount < 50) score = 25 + Math.random() * 20;
  else if (wordCount < 100) score = 45 + Math.random() * 15;
  else if (wordCount < 200) score = 60 + Math.random() * 15;
  else if (wordCount < 400) score = 70 + Math.random() * 15;
  else score = 75 + Math.random() * 20;

  score = Math.round(Math.min(95, score));

  let rarityLevel, percentile;
  if (score >= 90) { rarityLevel = 'platino'; percentile = 92 + Math.floor(Math.random() * 7); }
  else if (score >= 80) { rarityLevel = 'oro'; percentile = 75 + Math.floor(Math.random() * 15); }
  else if (score >= 60) { rarityLevel = 'plata'; percentile = 50 + Math.floor(Math.random() * 25); }
  else { rarityLevel = 'bronce'; percentile = 10 + Math.floor(Math.random() * 30); }

  return {
    score,
    percentile,
    rarityLevel,
    strengths: [
      "Entrega completada dentro del tiempo límite",
      wordCount > 150 ? "Respuesta detallada y estructurada" : "Respuesta concisa",
      "Demuestra comprensión del problema planteado"
    ],
    improvements: [
      wordCount < 200 ? "Desarrollar más la propuesta con ejemplos concretos" : "Incluir métricas de éxito medibles",
      "Agregar un timeline de implementación más detallado",
      "Considerar posibles riesgos y plan de contingencia"
    ],
    summary: score >= 70
      ? `Buena entrega que demuestra comprensión del problema y capacidad analítica. La propuesta tiene bases sólidas con ${wordCount} palabras de desarrollo. Se recomienda profundizar en las áreas de mejora señaladas.`
      : `Entrega básica que muestra disposición pero necesita más profundidad. Con ${wordCount} palabras, la propuesta queda corta en desarrollo. Se recomienda estructurar mejor la respuesta y usar los datos del brief.`,
    standoutComment: score >= 80 ? "Tu propuesta muestra un pensamiento estratégico que nos impresionó. ¡Sigue así!" : undefined
  };
}
