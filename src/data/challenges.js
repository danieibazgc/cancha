// 8 pre-loaded challenges for the demo — diverse Peruvian companies
export const challenges = [
  {
    id: "reto-001",
    companyId: "interbank",
    companyName: "Interbank",
    title: "Diseña una campaña de retención para clientes que no han usado su tarjeta en 3 meses",
    description: `Interbank ha identificado que un segmento significativo de clientes jóvenes (18-30 años) dejan de usar su tarjeta de débito después de los primeros 3 meses. Tu misión es diseñar una campaña de retención que los reactive.

**Contexto:**
- El 35% de clientes jóvenes deja de usar la tarjeta tras 90 días
- Los canales más efectivos para este segmento son notificaciones push y redes sociales
- El presupuesto disponible es de S/. 50,000 para una campaña de 30 días
- Interbank quiere propuestas creativas que no sean descuentos genéricos

**Datos disponibles:**
- Promedio de transacciones mensuales antes de inactividad: 12
- Ticket promedio: S/. 45
- Categorías principales de gasto: delivery (28%), streaming (22%), transporte (18%)

Tu propuesta debe incluir: concepto creativo, canales, timeline, métricas de éxito y presupuesto estimado.`,
    skills: ["Marketing", "Comunicación", "Análisis de comportamiento"],
    category: "marketing",
    difficulty: "intermedio",
    durationMinutes: 90,
    maxDurationMinutes: 120,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text_and_link",
    evaluationCriteria: [
      "Claridad y estructura de la propuesta",
      "Viabilidad de implementación con el presupuesto dado",
      "Creatividad y diferenciación vs campañas genéricas"
    ],
    isActive: true,
    totalSubmissions: 47,
    createdAt: "2026-04-15T00:00:00Z"
  },
  {
    id: "reto-002",
    companyId: "yape",
    companyName: "Yape",
    title: "Análisis de datos de transacciones Q1 y propuesta de nuevas funcionalidades",
    description: `Yape procesa más de 2 millones de transacciones diarias. Con base en los datos del primer trimestre de 2026, necesitamos identificar patrones y proponer 3 nuevas funcionalidades.

**Contexto:**
- Yape tiene 15M de usuarios activos mensuales en Perú
- El 70% de transacciones son P2P (persona a persona)
- El 18% son pagos a comercios
- El 12% son pagos de servicios
- El ticket promedio P2P es S/. 35
- Hay un pico de uso entre 12pm-2pm y 7pm-9pm

**Tu tarea:**
1. Analiza los patrones de uso descritos e identifica 3 oportunidades de negocio
2. Para cada oportunidad, propón una funcionalidad nueva
3. Prioriza las 3 funcionalidades usando una matriz de impacto vs esfuerzo
4. Para la funcionalidad #1 (la de mayor impacto), describe el flujo de usuario paso a paso

Entrega un documento estructurado con análisis, propuestas y justificación.`,
    skills: ["Análisis de datos", "Producto", "UX"],
    category: "datos",
    difficulty: "intermedio",
    durationMinutes: 120,
    maxDurationMinutes: 150,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text_and_link",
    evaluationCriteria: [
      "Profundidad del análisis de datos",
      "Viabilidad técnica de las funcionalidades propuestas",
      "Calidad de la priorización y justificación"
    ],
    isActive: true,
    totalSubmissions: 32,
    createdAt: "2026-04-20T00:00:00Z"
  },
  {
    id: "reto-003",
    companyId: "rappi",
    companyName: "Rappi",
    title: "Plan de respuesta para cliente insatisfecho con entrega tardía",
    description: `Un cliente frecuente de Rappi (más de 50 pedidos en el último año) ha tenido su tercer problema consecutivo de entrega tardía. Esta vez, su pedido de comida llegó 45 minutos después de lo prometido, frío y con un ítem faltante. El cliente ha escrito un reclamo furioso en el chat de soporte.

**Mensaje del cliente:**
"Estoy harto. Es la TERCERA vez seguida que me llega tarde la comida. Pagué S/. 89 por un almuerzo que llegó frío y sin el postre. Llevo más de un año siendo cliente fiel y así me pagan. Si no resuelven esto en las próximas horas, me paso a PedidosYa y los público en redes."

**Tu tarea:**
1. Redacta la respuesta inmediata al cliente (máximo 150 palabras)
2. Propón un plan de resolución paso a paso (qué compensación, qué seguimiento)
3. Diseña un protocolo para prevenir esta situación con clientes de alto valor en el futuro
4. Propón métricas para medir la efectividad de tu protocolo

Recuerda: el objetivo no es solo resolver este caso, sino retener a un cliente valioso y prevenir la crisis reputacional.`,
    skills: ["Atención al cliente", "Comunicación", "Resolución de conflictos"],
    category: "atencion",
    difficulty: "basico",
    durationMinutes: 60,
    maxDurationMinutes: 90,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text",
    evaluationCriteria: [
      "Empatía y tono de la respuesta al cliente",
      "Completitud del plan de resolución",
      "Visión sistémica del protocolo preventivo"
    ],
    isActive: true,
    totalSubmissions: 84,
    createdAt: "2026-05-01T00:00:00Z"
  },
  {
    id: "reto-004",
    companyId: "bcp",
    companyName: "BCP",
    title: "Propuesta de mejora del proceso de onboarding digital",
    description: `El BCP quiere reducir la tasa de abandono en su proceso de apertura de cuenta digital para jóvenes de 18-25 años. Actualmente, el 62% de usuarios que inician el proceso lo abandonan antes de completarlo.

**Datos del funnel actual:**
- Paso 1: Ingreso de datos personales → 15% abandono
- Paso 2: Verificación de identidad (foto de DNI) → 28% abandono  
- Paso 3: Selfie de verificación → 12% abandono
- Paso 4: Firma de contrato digital → 7% abandono
- Total completado: solo 38%

**Contexto adicional:**
- El proceso tarda en promedio 12 minutos
- Los competidores (Interbank, BBVA) completan onboarding en 5-7 minutos
- El 45% de los abandonos ocurre desde dispositivos Android de gama baja
- Los errores más comunes: foto borrosa del DNI, timeout de la sesión

**Tu tarea:**
Analiza el funnel, identifica los cuellos de botella críticos y propón mejoras concretas para cada paso. Tu objetivo: llevar la tasa de completación del 38% al 65%+.`,
    skills: ["Operaciones", "UX", "Análisis de procesos"],
    category: "operaciones",
    difficulty: "intermedio",
    durationMinutes: 90,
    maxDurationMinutes: 120,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text_and_link",
    evaluationCriteria: [
      "Análisis correcto de los cuellos de botella",
      "Viabilidad técnica de las mejoras propuestas",
      "Impacto estimado en la tasa de completación"
    ],
    isActive: true,
    totalSubmissions: 28,
    createdAt: "2026-05-05T00:00:00Z"
  },
  {
    id: "reto-005",
    companyId: "wally",
    companyName: "Wally",
    title: "Estrategia de captación de nuevos usuarios en redes sociales",
    description: `Wally es una fintech de inversiones que quiere captar 5,000 nuevos usuarios en 45 días usando solo redes sociales (sin paid ads, solo orgánico + colaboraciones).

**Contexto de Wally:**
- App de inversiones desde S/. 1 — dirigida a jóvenes de 20-30 años
- 12,000 usuarios actuales
- Presencia en Instagram (3.2K seguidores), TikTok (800 seguidores), LinkedIn (1.5K)
- Presupuesto para colaboraciones: S/. 8,000
- El principal miedo de su público: "invertir es para ricos" / "voy a perder mi plata"

**Tu tarea:**
1. Define la estrategia de contenido para cada red social (tipos de posts, frecuencia, tono)
2. Propón 3 colaboraciones con creators/influencers (perfil, tipo de contenido, resultado esperado)
3. Diseña una campaña viral de 1 semana (concepto + mecánica + KPIs)
4. Timeline de 45 días con milestones semanales

La propuesta debe ser ejecutable con el presupuesto dado.`,
    skills: ["Marketing digital", "Redes sociales", "Estrategia de contenido"],
    category: "marketing",
    difficulty: "basico",
    durationMinutes: 60,
    maxDurationMinutes: 90,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text_and_link",
    evaluationCriteria: [
      "Realismo de la estrategia con presupuesto limitado",
      "Conocimiento del público joven peruano",
      "Creatividad de la campaña viral"
    ],
    isActive: true,
    totalSubmissions: 56,
    createdAt: "2026-05-08T00:00:00Z"
  },
  {
    id: "reto-006",
    companyId: "tottus",
    companyName: "Tottus",
    title: "Análisis de feedback de clientes y recomendaciones de mejora",
    description: `Tottus ha recopilado 500 comentarios de clientes del último mes en sus canales digitales (app, redes sociales, Google Reviews). Te proporcionamos un resumen categorizado.

**Resumen de feedback (500 comentarios):**
- Positivos (35%): Variedad de productos, precios competitivos, promociones de fin de semana
- Neutrales (20%): Consultas sobre disponibilidad, horarios, ubicaciones
- Negativos (45%):
  - Filas largas en caja (18% del total)
  - Productos agotados frecuentemente (12%)
  - Experiencia de delivery e-commerce lenta (8%)
  - Atención al cliente poco empática (4%)
  - Problemas con la app (3%)

**Datos adicionales:**
- NPS actual: 32 (meta: 50)
- Ticket promedio: S/. 120
- Frecuencia de compra: 2.3 veces/mes
- El 40% de clientes insatisfechos no regresa

**Tu tarea:**
1. Prioriza los 5 problemas por impacto en retención de clientes
2. Para los 3 problemas más críticos, propón una solución concreta con timeline
3. Diseña un sistema de medición para evaluar si las mejoras funcionan
4. Proyecta el impacto esperado en NPS si se implementan tus 3 propuestas`,
    skills: ["Análisis cualitativo", "Experiencia del cliente", "Gestión de datos"],
    category: "datos",
    difficulty: "intermedio",
    durationMinutes: 90,
    maxDurationMinutes: 120,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text",
    evaluationCriteria: [
      "Correcta priorización basada en impacto",
      "Viabilidad y concreción de las soluciones",
      "Calidad del sistema de medición propuesto"
    ],
    isActive: true,
    totalSubmissions: 19,
    createdAt: "2026-05-10T00:00:00Z"
  },
  {
    id: "reto-007",
    companyId: "claro",
    companyName: "Claro",
    title: "Diseño de guión de llamada de ventas para plan post-pago",
    description: `Claro quiere lanzar un nuevo plan post-pago dirigido a jóvenes profesionales (25-35 años) que trabajan de forma remota. El plan incluye datos ilimitados, llamadas ilimitadas y Netflix incluido por S/. 89/mes.

**Competencia directa:**
- Movistar: Plan similar a S/. 99/mes (sin Netflix)
- Entel: Plan a S/. 79/mes con 50GB (sin streaming)
- Bitel: Plan a S/. 59/mes con 30GB (básico)

**Perfil del cliente objetivo:**
- Profesional 25-35 años
- Trabaja remoto total o parcial
- Usa el celular como herramienta de trabajo principal
- Consume streaming diariamente
- Principal objeción: "Ya tengo prepago y me funciona bien"

**Tu tarea:**
1. Escribe el guión completo de la llamada de ventas (apertura, sondeo, presentación, manejo de objeciones, cierre)
2. Incluye al menos 3 técnicas de venta específicas y justifica cada una
3. Propón un script alternativo para contacto por WhatsApp Business
4. Define 5 KPIs para medir la efectividad del equipo de ventas`,
    skills: ["Ventas", "Comunicación", "Persuasión"],
    category: "ventas",
    difficulty: "basico",
    durationMinutes: 60,
    maxDurationMinutes: 90,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text",
    evaluationCriteria: [
      "Naturalidad y fluidez del guión",
      "Efectividad del manejo de objeciones",
      "Profesionalismo y empatía en el tono"
    ],
    isActive: true,
    totalSubmissions: 63,
    createdAt: "2026-05-12T00:00:00Z"
  },
  {
    id: "reto-008",
    companyId: "rimac",
    companyName: "Rimac Seguros",
    title: "Propuesta de reducción de costos operativos en el proceso de siniestros",
    description: `Rimac Seguros procesa 15,000 siniestros mensuales (autos + salud). El costo promedio de procesamiento por siniestro es S/. 85 y el tiempo promedio de resolución es 18 días. La meta es reducir ambos en un 25%.

**Datos del proceso actual:**
- Recepción del reclamo: 1 día (ya digitalizado)
- Asignación de ajustador: 3 días (cuello de botella — hay 45 ajustadores para 15K casos)
- Inspección/evaluación: 5 días
- Aprobación interna: 4 días (3 niveles de aprobación)
- Comunicación al cliente: 2 días
- Desembolso: 3 días

**Composición de costos por siniestro:**
- Mano de obra directa: 40%
- Sistemas y tecnología: 20%
- Comunicación y seguimiento: 15%
- Supervisión y calidad: 15%
- Otros: 10%

**Tu tarea:**
1. Identifica los 3 principales cuellos de botella en el proceso
2. Propón mejoras concretas para cada cuello de botella (puede incluir automatización, reorganización, tecnología)
3. Calcula el ahorro estimado (en S/. y en días) para cada mejora
4. Diseña un roadmap de implementación de 6 meses
5. Identifica los riesgos de cada cambio propuesto`,
    skills: ["Operaciones", "Análisis de procesos", "Gestión de costos"],
    category: "operaciones",
    difficulty: "avanzado",
    durationMinutes: 120,
    maxDurationMinutes: 150,
    compensation: "Credencial Cancha verificable",
    deliverableType: "text_and_link",
    evaluationCriteria: [
      "Precisión en la identificación de cuellos de botella",
      "Viabilidad financiera de las propuestas",
      "Realismo del roadmap de implementación"
    ],
    isActive: true,
    totalSubmissions: 11,
    createdAt: "2026-05-15T00:00:00Z"
  }
];

export const categories = [
  { id: "all", label: "Todos", icon: "apps" },
  { id: "marketing", label: "Marketing", icon: "campaign" },
  { id: "datos", label: "Análisis de datos", icon: "analytics" },
  { id: "ventas", label: "Ventas", icon: "storefront" },
  { id: "operaciones", label: "Operaciones", icon: "settings" },
  { id: "atencion", label: "Atención al cliente", icon: "support_agent" }
];

export const difficulties = [
  { id: "all", label: "Todas" },
  { id: "basico", label: "Básico" },
  { id: "intermedio", label: "Intermedio" },
  { id: "avanzado", label: "Avanzado" }
];

export function getChallengeById(id) {
  return challenges.find(c => c.id === id);
}
