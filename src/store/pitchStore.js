// pitchStore.js — Zustand store para gestionar el estado del Modo Pitch Inversionista
import { create } from 'zustand';

export const PITCH_STEPS = [
  {
    step: 1,
    title: "1. El Problema de Señalización en LATAM",
    path: "/",
    metric: "47.7% desempleo/informalidad",
    insight: "El CV tradicional es obsoleto y está plagado de asimetrías. Cancha reemplaza declaraciones auto-reportadas con Proof of Work (evidencia real) para perfiles junior.",
    highlightArea: "stats-section"
  },
  {
    step: 2,
    title: "2. La Solución: Micro-Retos Reales",
    path: "/retos",
    metric: "68% Tasa de Completación",
    insight: "Retos ágiles de 60-120 minutos que eliminan la fatiga de postulación. La gamificación incentiva a los jóvenes a coleccionar reputación en lugar de enviar CVs masivos.",
    highlightArea: "challenges-feed"
  },
  {
    step: 3,
    title: "3. Workspace y Defensa contra Fraude por IA",
    path: "/retos/reto-004", // Reto BCP Onboarding
    metric: "Cero Plagio con Contexto Local",
    insight: "Mitigamos el plagio de LLMs mediante retos de contexto propietario y defensas de video (v2). El temporizador visible crea un entorno estructurado y limpio.",
    highlightArea: "workspace-section"
  },
  {
    step: 4,
    title: "4. Evaluación Instantánea con IA",
    path: "/retos/reto-004", // Ejecutado al entregar
    metric: "Feedback en 15 segundos",
    insight: "Nuestro motor evalúa de forma objetiva sobre criterios específicos. El feedback estructurado motiva al candidato a aprender y reintentar, aumentando el engagement.",
    highlightArea: "feedback-section"
  },
  {
    step: 5,
    title: "5. Psicología del Coleccionismo (Badges)",
    path: "/retos/reto-004/exito", // Se puede forzar navegación con query params
    metric: "+82% Retención (Switching Cost)",
    insight: "Badges coleccionables premium inspirados en medallas de Counter-Strike. Con cada badge con logotipo oficial obtenido, el costo de cambiar de plataforma para el usuario se dispara.",
    highlightArea: "badge-reveal-section"
  },
  {
    step: 6,
    title: "6. Adquisición Orgánica y Efecto Viral",
    path: "/candidato/demo", // Perfil de Ana
    metric: "K-Factor = 1.4 (Orgánico B2B)",
    insight: "Cada candidato que presume sus badges oficiales de Interbank o Yape en LinkedIn actúa como un vector viral gratuito, captando otros candidatos y marcas B2B sin costo de marketing.",
    highlightArea: "candidate-showcase"
  },
  {
    step: 7,
    title: "7. Dashboard de Reclutamiento B2B",
    path: "/employer",
    metric: "Costo de Contratación: $800 -> $50",
    insight: "Reducción del 90% en costo y tiempo de selección (de 21 a 3 días). Los reclutadores filtran cientos de submissions calificadas en minutos, visualizando código/respuestas al instante.",
    highlightArea: "employer-panel"
  },
  {
    step: 8,
    title: "8. Monetización y Proyecciones Año 1",
    path: "/verify/badge-demo-001",
    metric: "$67,400 USD ARR (Conservador)",
    insight: "Modelo híbrido de suscripción SaaS ($99/mes) + Fee de contratación (5-8%). Licenciamiento futuro de API de verificación para bolsas de empleo masivas en LATAM.",
    highlightArea: "verification-panel"
  }
];

export const usePitchStore = create((set, get) => ({
  pitchMode: false,
  currentStep: 1,
  
  setPitchMode: (mode) => set({ pitchMode: mode }),
  
  setCurrentStep: (step) => {
    const validStep = Math.max(1, Math.min(PITCH_STEPS.length, step));
    set({ currentStep: validStep });
  },
  
  nextStep: () => {
    const { currentStep } = get();
    if (currentStep < PITCH_STEPS.length) {
      set({ currentStep: currentStep + 1 });
      return PITCH_STEPS[currentStep]; // Returns next step config
    }
    return null;
  },
  
  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 1) {
      set({ currentStep: currentStep - 1 });
      return PITCH_STEPS[currentStep - 2]; // Returns prev step config
    }
    return null;
  }
}));
