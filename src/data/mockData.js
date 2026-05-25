export const mockChallenges = [
  {
    id: "1baed8113d0c40958f517905331ce56d",
    title: "Refactorización de Microservicios AWS",
    company: "Interbank",
    difficulty: "Intermedio",
    duration: 90,
    skills: ["AWS", "Node.js", "Docker"],
    xp: 350,
    filledCupos: 14,
    totalCupos: 50,
    status: "active",
    description: "Refactorizar un conjunto de lambdas monolíticos a microservicios desacoplados en ECS. Debes asegurar latencias menores a 150ms bajo picos de carga de 500 rps y seguir estándares estrictos de seguridad IAM."
  },
  {
    id: "bcp-sales-q1",
    title: "Analizar las ventas de Q1 y propón una estrategia",
    company: "BCP",
    difficulty: "Intermedio",
    duration: 60,
    skills: ["Excel", "Datos", "Estrategia"],
    xp: 200,
    filledCupos: 25,
    totalCupos: 100,
    status: "active",
    description: "Analizar la base de ventas históricas del primer trimestre, identificar cuellos de botella geográficos de captación en Lima Norte y proponer una estrategia de redirección de marketing digital."
  },
  {
    id: "rappi-last-mile",
    title: "Optimización de Algoritmo de Última Milla",
    company: "Rappi",
    difficulty: "Avanzado",
    duration: 120,
    skills: ["Python", "Algoritmos", "GIS"],
    xp: 500,
    filledCupos: 48,
    totalCupos: 50,
    status: "active",
    description: "Implementar y optimizar heurísticas de ruteo vehicular con ventanas de tiempo (VRPTW) para repartidores urbanos. Reducir costos de combustible en 12% promedio."
  },
  {
    id: "yape-microcredits",
    title: "Diseño de flujo de micro-créditos",
    company: "Yape",
    difficulty: "Básico",
    duration: 45,
    skills: ["UX/UI", "Ventas", "Figma"],
    xp: 150,
    filledCupos: 92,
    totalCupos: 200,
    status: "active",
    description: "Crear un flujo conversacional de aprobación de préstamos menores a 100 soles que sea accesible, interactivo y requiera menos de 3 clics para usuarios no bancarizados."
  }
];

export const mockCandidateProfile = {
  name: "Valeria Mendoza",
  role: "Back-End Developer Specialist",
  level: 42,
  xp: 12450,
  xpNextLevel: 15000,
  badges: [
    { id: "gold-ibk", name: "Credencial Oro - Interbank", tier: "oro", company: "Interbank", date: "24 May 2026", logo: "IBK" },
    { id: "silver-bcp", name: "Analista Plata - BCP", tier: "plata", company: "BCP", date: "15 May 2026", logo: "BCP" }
  ],
  skills: [
    { name: "AWS S3/Lambda", xp: 85 },
    { name: "Node.js & Express", xp: 90 },
    { name: "PostgreSQL & Redis", xp: 75 },
    { name: "Docker & CI/CD", xp: 60 }
  ],
  portfolio: [
    { title: "Refactorización AWS", status: "Completado", score: 84 },
    { title: "Dashboard Financiero", status: "En Proceso", score: 0 }
  ]
};

export const mockAIFeedback = {
  challengeId: "1baed8113d0c40958f517905331ce56d",
  overallScore: 84,
  metrics: [
    { name: "Seguridad & IAM", score: 85, color: "bg-green-500" },
    { name: "Rendimiento & Latencia", score: 90, color: "bg-green-500" },
    { name: "Calidad de Código & Estructura", score: 78, color: "bg-yellow-500" }
  ],
  suggestions: [
    {
      title: "Optimización de Memoria en Lambdas",
      description: "Hemos detectado una excesiva asignación de variables locales que no se liberan dentro del handler. Al reusar conexiones a Postgres externamente, reducirás el arranque en frío.",
      snippet: `// ANTES: Conexión interna recreada
exports.handler = async (event) => {
  const client = new Client();
  await client.connect();
  // ...
};

// AHORA: Conexión cached externamente
const client = new Client();
let isConnected = false;

exports.handler = async (event) => {
  if (!isConnected) {
    await client.connect();
    isConnected = true;
  }
  // ...
};`
    },
    {
      title: "Seguridad de Variables en AWS Systems Manager",
      description: "Estás exponiendo la clave de base de datos directamente en el código de entorno. Te recomendamos usar AWS Parameter Store o Secrets Manager en su lugar para mantener tus credenciales cifradas en reposo.",
      snippet: `// Sugerencia de obtención dinámica con AWS SDK
const { SSMClient, GetParameterCommand } = require("@aws-sdk/client-ssm");
const ssm = new SSMClient({ region: "us-east-1" });

async function getDbSecret() {
  const response = await ssm.send(new GetParameterCommand({
    Name: "/production/db/password",
    WithDecryption: true
  }));
  return response.Parameter.Value;
}`
    }
  ]
};
