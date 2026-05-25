// Demo submissions for the employer dashboard
// 12 simulated submissions for the Interbank challenge (reto-001)

export const demoSubmissions = [
  {
    id: "sub-001",
    challengeId: "reto-001",
    candidateId: "cand-demo",
    candidateName: "Ana García Quispe",
    textResponse: "Mi propuesta de campaña se centra en el concepto 'Tu tarjeta te extraña'. Usando notificaciones push personalizadas que muestran el ahorro acumulado que el cliente dejó de ganar, crearemos urgencia emocional. La campaña incluye 3 fases: awareness (redes sociales con memes financieros), engagement (retos de ahorro semanales), y reactivación (cashback progresivo del 3% al 8% durante 30 días). Presupuesto distribuido: 40% digital ads, 30% cashback, 30% producción de contenido.",
    attachmentUrl: "",
    timeUsedMinutes: 72,
    submittedAt: "2026-05-10T15:30:00Z",
    aiEvaluation: {
      score: 82,
      percentile: 78,
      rarityLevel: "oro",
      strengths: ["Concepto creativo memorable y diferenciado", "Estructura de campaña por fases bien pensada", "Distribución de presupuesto justificada"],
      improvements: ["Incluir métricas de éxito concretas por fase", "Falta segmentación por sub-grupo de edad"],
      summary: "Entrega destacada que demuestra pensamiento estratégico claro. La candidata muestra comprensión real del comportamiento del consumidor joven y propone una campaña ejecutable con el presupuesto dado."
    },
    employerReview: { status: "destacada", comment: "Excelente propuesta. El concepto 'Tu tarjeta te extraña' es original.", reviewedAt: "2026-05-11T09:00:00Z" },
    badge: { id: "badge-001", level: "oro", verificationUrl: "https://cancha.pe/verify/badge-001", issuedAt: "2026-05-11T09:05:00Z" }
  },
  {
    id: "sub-002",
    challengeId: "reto-001",
    candidateId: "cand-002",
    candidateName: "Carlos Mendoza Rivera",
    textResponse: "Propongo una estrategia de gamificación donde los clientes inactivos reciban puntos por reactivar su tarjeta. Cada compra suma puntos canjeables por experiencias exclusivas (conciertos, cenas). Fase 1: email + push con mensaje '¿Recuerdas lo fácil que era pagar con un toque?'. Fase 2: sistema de racha de compras (3 compras en 7 días = bonus de 500 puntos). Fase 3: leaderboard social.",
    attachmentUrl: "",
    timeUsedMinutes: 85,
    submittedAt: "2026-05-10T16:45:00Z",
    aiEvaluation: {
      score: 75,
      percentile: 62,
      rarityLevel: "plata",
      strengths: ["Enfoque de gamificación interesante", "Comprensión del segmento joven"],
      improvements: ["Costos de experiencias no detallados", "Falta timeline concreto", "La mecánica de leaderboard puede generar frustración"],
      summary: "Buena propuesta con ideas creativas. La gamificación es relevante para el público objetivo, aunque la ejecución necesita más detalle financiero."
    },
    employerReview: { status: "aprobada" },
    badge: { id: "badge-002", level: "plata", verificationUrl: "https://cancha.pe/verify/badge-002", issuedAt: "2026-05-11T10:00:00Z" }
  },
  {
    id: "sub-003",
    challengeId: "reto-001",
    candidateId: "cand-003",
    candidateName: "María Fernanda López",
    textResponse: "Mi campaña 'Modo Ahorro Activado' se basa en mostrar al cliente cuánto dinero dejó de ganar en cashback durante sus meses de inactividad. Usando data analytics, creamos un resumen visual personalizado por email y WhatsApp. La campaña tiene 4 pilares: 1) Notificación de 'dinero perdido', 2) Oferta de reactivación con el doble de cashback la primera semana, 3) Alianzas con Rappi y Uber para cashback extra en estas apps, 4) Referral program: 'Reactiva a un amigo y ambos ganan S/. 10'.",
    attachmentUrl: "https://docs.google.com/presentation/example",
    timeUsedMinutes: 68,
    submittedAt: "2026-05-11T09:20:00Z",
    aiEvaluation: {
      score: 88,
      percentile: 85,
      rarityLevel: "oro",
      strengths: ["Uso inteligente de data analytics para personalización", "Alianzas estratégicas bien pensadas", "Referral program como multiplicador orgánico"],
      improvements: ["Presupuesto de alianzas con Rappi/Uber no especificado"],
      summary: "Entrega excepcional. La candidata demuestra pensamiento estratégico avanzado con propuestas concretas y medibles. La combinación de personalización por data + alianzas + referral crea un flywheel de reactivación."
    },
    employerReview: { status: "destacada", comment: "La mejor propuesta recibida. Considerar para entrevista.", reviewedAt: "2026-05-11T14:00:00Z" },
    badge: { id: "badge-003", level: "oro", verificationUrl: "https://cancha.pe/verify/badge-003", issuedAt: "2026-05-11T14:05:00Z" }
  },
  {
    id: "sub-004",
    challengeId: "reto-001",
    candidateId: "cand-004",
    candidateName: "Diego Ramírez Arias",
    textResponse: "Descuentos del 20% en todas las compras durante 1 mes para clientes inactivos. Enviar emails y notificaciones recordando los beneficios de la tarjeta.",
    attachmentUrl: "",
    timeUsedMinutes: 25,
    submittedAt: "2026-05-11T10:00:00Z",
    aiEvaluation: {
      score: 35,
      percentile: 15,
      rarityLevel: "bronce",
      strengths: ["Entrega dentro del tiempo límite"],
      improvements: ["Propuesta demasiado genérica sin diferenciación", "No hay estructura ni análisis", "Falta timeline, presupuesto y métricas"],
      summary: "Entrega básica que no profundiza en el problema. La propuesta de descuentos genéricos es exactamente lo que el brief pedía evitar."
    },
    employerReview: { status: "descartada" },
    badge: { id: "badge-004", level: "bronce", verificationUrl: "https://cancha.pe/verify/badge-004", issuedAt: "2026-05-11T10:05:00Z" }
  },
  {
    id: "sub-005",
    challengeId: "reto-001",
    candidateId: "cand-005",
    candidateName: "Lucía Torres Vilca",
    textResponse: "Propuesta 'Tarjeta Challenge': una serie de retos semanales donde usar la tarjeta en categorías específicas desbloquea contenido exclusivo de Interbank (cursos de finanzas personales, ebooks). Semana 1: 3 compras en delivery = curso 'Cómo ahorrar sin sufrir'. Semana 2: 5 compras en transporte = ebook de inversiones. Semana 3: compra en un comercio nuevo = acceso a webinar con experto. Presupuesto: S/. 20K en contenido, S/. 15K en marketing digital, S/. 15K en producción. KPIs: tasa de reactivación, compras semanales promedio, engagement con contenido.",
    attachmentUrl: "",
    timeUsedMinutes: 78,
    submittedAt: "2026-05-11T11:30:00Z",
    aiEvaluation: {
      score: 76,
      percentile: 65,
      rarityLevel: "plata",
      strengths: ["Concepto innovador de vincular educación financiera con reactivación", "Presupuesto bien distribuido con justificación"],
      improvements: ["Podría incluir A/B testing para medir qué tipo de contenido genera más reactivación", "Falta plan de contingencia si la tasa de reactivación no llega a la meta"],
      summary: "Entrega sólida con un enfoque diferente. La idea de vincular educación financiera con el uso de la tarjeta es original y crea valor real para el cliente."
    },
    employerReview: { status: "aprobada" },
    badge: { id: "badge-005", level: "plata", verificationUrl: "https://cancha.pe/verify/badge-005", issuedAt: "2026-05-11T12:00:00Z" }
  },
  {
    id: "sub-006",
    challengeId: "reto-001",
    candidateId: "cand-006",
    candidateName: "Jorge Huamán Pérez",
    textResponse: "Mi propuesta combina behavioral nudges con una estética de storytelling. El concepto es '90 días sin ti' — una serie de correos narrados en primera persona desde la perspectiva de la tarjeta. Mail 1: 'Me dejaste en la billetera, ¿qué hice mal?' Mail 2: 'Mientras no estabas, tu cashback se fue acumulando...' Mail 3: 'Última oportunidad: tengo S/. 25 de cashback esperándote'. Complementado con campañas de Instagram Stories con filtros interactivos y alianza con 3 microinfluencers locales de finanzas personales.",
    attachmentUrl: "",
    timeUsedMinutes: 82,
    submittedAt: "2026-05-12T08:15:00Z",
    aiEvaluation: {
      score: 71,
      percentile: 55,
      rarityLevel: "plata",
      strengths: ["Storytelling creativo y memorable", "Secuencia de emails bien construida"],
      improvements: ["Presupuesto no detallado", "Falta medición de impacto por canal", "Los nudges podrían percibirse como spam si no se calibran bien"],
      summary: "Propuesta con identidad creativa fuerte. El enfoque narrativo es diferente y memorable, aunque necesita más rigor en la parte financiera."
    },
    employerReview: { status: "aprobada" },
    badge: { id: "badge-006", level: "plata", verificationUrl: "https://cancha.pe/verify/badge-006", issuedAt: "2026-05-12T09:00:00Z" }
  },
  {
    id: "sub-007",
    challengeId: "reto-001",
    candidateId: "cand-007",
    candidateName: "Valentina Castillo Rojas",
    textResponse: "Estrategia omnicanal de retención enfocada en micro-momentos. Identificamos 3 micro-momentos clave del día para la generación Z: 1) 7am - revisar redes, 2) 12pm - pedir delivery, 3) 9pm - streaming. Para cada micro-momento, creamos un trigger de uso de tarjeta con beneficio inmediato. 7am: stories patrocinadas mostrando el saldo de cashback. 12pm: push notification con 'Paga tu Rappi con tu tarjeta y gana 5% extra'. 9pm: 'Renueva tu Netflix con tu tarjeta y recibe 1 mes gratis'. Budget: S/. 30K en partnerships, S/. 15K en paid social, S/. 5K en analytics. Métricas: MAU reactivados, frecuencia de transacciones semanales, LTV a 6 meses.",
    attachmentUrl: "",
    timeUsedMinutes: 95,
    submittedAt: "2026-05-12T14:00:00Z",
    aiEvaluation: {
      score: 80,
      percentile: 73,
      rarityLevel: "oro",
      strengths: ["Enfoque de micro-momentos muy relevante para Gen Z", "Budget detallado y realista", "Métricas bien elegidas (LTV a 6 meses)"],
      improvements: ["Excedió tiempo recomendado (95 vs 90 min)", "Podría segmentar más por tipo de usuario inactivo"],
      summary: "Propuesta sofisticada que demuestra comprensión profunda del comportamiento del usuario. El enfoque de micro-momentos es estratégicamente sólido."
    },
    employerReview: { status: "destacada", comment: "Buen perfil analítico." },
    badge: { id: "badge-007", level: "oro", verificationUrl: "https://cancha.pe/verify/badge-007", issuedAt: "2026-05-12T15:00:00Z" }
  },
  {
    id: "sub-008",
    challengeId: "reto-001",
    candidateId: "cand-008",
    candidateName: "Roberto Sánchez Medina",
    textResponse: "Propuesta: hacer un evento presencial en Lima para clientes inactivos con sorteos y descuentos. Invitar influencers y hacer un live en Instagram.",
    attachmentUrl: "",
    timeUsedMinutes: 18,
    submittedAt: "2026-05-13T09:00:00Z",
    aiEvaluation: {
      score: 28,
      percentile: 8,
      rarityLevel: "bronce",
      strengths: ["Pensamiento en experiencias presenciales"],
      improvements: ["Propuesta extremadamente corta", "No hay presupuesto, timeline ni métricas", "Un evento presencial no es escalable para miles de clientes inactivos"],
      summary: "Entrega insuficiente. No desarrolla la idea ni la conecta con los datos del brief."
    },
    employerReview: { status: "descartada" },
    badge: { id: "badge-008", level: "bronce", verificationUrl: "https://cancha.pe/verify/badge-008", issuedAt: "2026-05-13T09:05:00Z" }
  },
  {
    id: "sub-009",
    challengeId: "reto-001",
    candidateId: "cand-009",
    candidateName: "Sofía Quispe Vargas",
    textResponse: "Campaña 'Vuelve y Suma': programa de recompensas progresivo donde cada transacción post-reactivación multiplica los puntos. Día 1-7: x2 puntos. Día 8-14: x3 puntos. Día 15-30: x5 puntos. Comunicación vía WhatsApp Business con chatbot interactivo que muestra el progreso en tiempo real. Social media: serie de TikToks con jóvenes reales contando qué hacen con sus puntos. Alianza con Spotify para regalo de 1 mes premium al reactivar. Presupuesto: S/. 25K en puntos/rewards, S/. 15K en contenido, S/. 10K en Spotify partnership.",
    attachmentUrl: "",
    timeUsedMinutes: 79,
    submittedAt: "2026-05-13T11:00:00Z",
    aiEvaluation: {
      score: 74,
      percentile: 60,
      rarityLevel: "plata",
      strengths: ["Sistema de multiplicador progresivo crea urgencia positiva", "Uso inteligente de WhatsApp Business"],
      improvements: ["Costo de puntos multiplicados podría ser mayor al presupuesto en escenarios de alta reactivación", "Falta análisis de CAC vs LTV"],
      summary: "Propuesta bien estructurada con mecánica clara. El sistema de multiplicador progresivo es inteligente para crear hábito."
    },
    employerReview: { status: "aprobada" },
    badge: { id: "badge-009", level: "plata", verificationUrl: "https://cancha.pe/verify/badge-009", issuedAt: "2026-05-13T12:00:00Z" }
  },
  {
    id: "sub-010",
    challengeId: "reto-001",
    candidateId: "cand-010",
    candidateName: "Fernando Díaz Chávez",
    textResponse: "Mi campaña combina push notifications con un sistema de streaks. Cada día consecutivo que el cliente usa su tarjeta, desbloquea un nivel de beneficios. 3 días: acceso a ofertas exclusivas. 7 días: cashback del 5%. 14 días: regalo sorpresa (voucher de S/.20 en comercio aliado). 30 días: acceso a fila preferencial en agencias + tarjeta premium gratis por 6 meses. Canal principal: app + push + WhatsApp. Inversión: S/.20K en rewards, S/.20K en marketing digital (Instagram Reels + TikTok), S/.10K en alianzas con comercios. Timeline: semana 1 awareness, semana 2-3 activación, semana 4 consolidación. KPIs: DAU tarjeta, transacciones/semana, tasa de streak completado.",
    attachmentUrl: "",
    timeUsedMinutes: 88,
    submittedAt: "2026-05-14T10:30:00Z",
    aiEvaluation: {
      score: 77,
      percentile: 67,
      rarityLevel: "plata",
      strengths: ["Sistema de streaks adictivo y bien pensado", "Escalado de beneficios inteligente", "KPIs claros y medibles"],
      improvements: ["La tarjeta premium gratis por 6 meses podría no ser viable financieramente", "Considerar segmentación por frecuencia de uso previa"],
      summary: "Sólida propuesta con mecánica de gamificación bien calibrada. El candidato muestra buen entendimiento del comportamiento de usuarios."
    },
    employerReview: { status: "aprobada" },
    badge: { id: "badge-010", level: "plata", verificationUrl: "https://cancha.pe/verify/badge-010", issuedAt: "2026-05-14T11:00:00Z" }
  },
  {
    id: "sub-011",
    challengeId: "reto-001",
    candidateId: "cand-011",
    candidateName: "Camila Herrera Paz",
    textResponse: "Investigué que en el 2025 el programa de recompensas de Nu Bank en Brasil logró reactivar al 40% de sus usuarios inactivos. Propongo un sistema similar adaptado al mercado peruano con 3 diferenciadores clave...",
    attachmentUrl: "",
    timeUsedMinutes: 55,
    submittedAt: "2026-05-14T14:00:00Z",
    aiEvaluation: {
      score: 68,
      percentile: 48,
      rarityLevel: "plata",
      strengths: ["Benchmarking con caso exitoso real", "Conocimiento del mercado fintech LATAM"],
      improvements: ["Propuesta incompleta — no desarrolla los 3 diferenciadores", "Falta aplicación concreta al caso de Interbank"],
      summary: "Muestra potencial analítico pero la entrega quedó incompleta. El benchmarking con Nu Bank es inteligente pero necesita adaptación al contexto."
    },
    employerReview: { status: "aprobada" },
    badge: { id: "badge-011", level: "plata", verificationUrl: "https://cancha.pe/verify/badge-011", issuedAt: "2026-05-14T15:00:00Z" }
  },
  {
    id: "sub-012",
    challengeId: "reto-001",
    candidateId: "cand-012",
    candidateName: "Andrés Villanueva Torres",
    textResponse: "No sé mucho de marketing pero intento hacer mi mejor esfuerzo. Creo que Interbank podría enviar emails a los clientes diciéndoles que vuelvan a usar la tarjeta. También podrían poner anuncios en la tele y en internet. Tal vez ofrecer algún descuento ayudaría.",
    attachmentUrl: "",
    timeUsedMinutes: 30,
    submittedAt: "2026-05-15T08:00:00Z",
    aiEvaluation: {
      score: 42,
      percentile: 22,
      rarityLevel: "bronce",
      strengths: ["Honestidad sobre nivel de conocimiento", "Identifica canales básicos"],
      improvements: ["Propuesta muy genérica sin aplicar datos del brief", "No hay estructura, timeline ni métricas", "Invertir en TV no es viable con S/. 50K"],
      summary: "Entrega que muestra disposición pero falta profundidad. El candidato debería estudiar los datos del brief antes de proponer soluciones."
    },
    employerReview: { status: "descartada" },
    badge: { id: "badge-012", level: "bronce", verificationUrl: "https://cancha.pe/verify/badge-012", issuedAt: "2026-05-15T08:05:00Z" }
  }
];

// Demo candidate profile for Ana García Quispe (the showcase candidate)
export const demoCandidateProfile = {
  id: "cand-demo",
  name: "Ana García Quispe",
  avatar: null,
  title: "Estudiante de Administración · Universidad del Pacífico",
  bio: "Estudiante de 7mo ciclo apasionada por el marketing digital y el análisis de datos. Busco mi primera experiencia profesional.",
  badges: [
    {
      id: "badge-001",
      candidateId: "cand-demo",
      challengeId: "reto-001",
      companyId: "interbank",
      companyName: "Interbank",
      challengeTitle: "Campaña de retención de clientes",
      skills: ["Marketing", "Comunicación", "Análisis de comportamiento"],
      level: "oro",
      score: 82,
      percentile: 78,
      issuedAt: "2026-05-11T09:05:00Z",
      verificationUrl: "https://cancha.pe/verify/badge-001"
    },
    {
      id: "badge-demo-2",
      candidateId: "cand-demo",
      challengeId: "reto-003",
      companyId: "rappi",
      companyName: "Rappi",
      challengeTitle: "Plan de respuesta para cliente insatisfecho",
      skills: ["Atención al cliente", "Comunicación", "Resolución de conflictos"],
      level: "plata",
      score: 74,
      percentile: 62,
      issuedAt: "2026-05-05T14:00:00Z",
      verificationUrl: "https://cancha.pe/verify/badge-demo-2"
    },
    {
      id: "badge-demo-3",
      candidateId: "cand-demo",
      challengeId: "reto-005",
      companyId: "wally",
      companyName: "Wally",
      challengeTitle: "Estrategia de captación en redes sociales",
      skills: ["Marketing digital", "Redes sociales", "Estrategia de contenido"],
      level: "plata",
      score: 71,
      percentile: 55,
      issuedAt: "2026-04-28T11:30:00Z",
      verificationUrl: "https://cancha.pe/verify/badge-demo-3"
    },
    {
      id: "badge-demo-4",
      candidateId: "cand-demo",
      challengeId: "reto-007",
      companyId: "claro",
      companyName: "Claro",
      challengeTitle: "Guión de llamada de ventas",
      skills: ["Ventas", "Comunicación", "Persuasión"],
      level: "bronce",
      score: 58,
      percentile: 38,
      issuedAt: "2026-04-20T16:00:00Z",
      verificationUrl: "https://cancha.pe/verify/badge-demo-4"
    },
    {
      id: "badge-demo-5",
      candidateId: "cand-demo",
      challengeId: "reto-006",
      companyId: "tottus",
      companyName: "Tottus",
      challengeTitle: "Análisis de feedback de clientes",
      skills: ["Análisis cualitativo", "Experiencia del cliente", "Gestión de datos"],
      level: "bronce",
      score: 52,
      percentile: 30,
      issuedAt: "2026-04-15T10:00:00Z",
      verificationUrl: "https://cancha.pe/verify/badge-demo-5"
    }
  ],
  completedChallenges: 5,
  avgScore: 67,
  joinedAt: "2026-04-01T00:00:00Z"
};
