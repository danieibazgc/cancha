import React, { useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import AIFeedback from '../components/common/AIFeedback';

export const RevisionCandidato = ({ onNavigate }) => {
  const [securityScore, setSecurityScore] = useState(85);
  const [performanceScore, setPerformanceScore] = useState(90);
  const [qualityScore, setQualityScore] = useState(78);
  const [recruiterComments, setRecruiterComments] = useState('Impresionante trabajo de refactorización modular. La lógica de conexiones compartidas a Postgres reduce el tiempo de ejecución en frío de manera sobresaliente. Se aprueba la entrega con Tier Oro.');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onNavigate('projects/8068769561520388150/screens/f1b175fcedfd4865a495174678b49572'); // Return to Employer Dashboard
    }, 1500);
  };

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => onNavigate('projects/8068769561520388150/screens/f1b175fcedfd4865a495174678b49572')} // Back to Employer Dashboard
        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
      >
        <span className="material-symbols-outlined text-[14px]">arrow_back</span>
        Volver a Panel de Control
      </button>

      {/* Header briefing */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-3xl text-secondary tracking-tighter">
            Revisión de Candidato: Valeria Mendoza
          </h1>
          <p className="text-sm text-on-surface-variant font-medium">
            Evalúa la entrega técnica para el reto: <span className="font-semibold text-secondary">Refactorización de Microservicios AWS</span>
          </p>
        </div>

        <Badge variant="oro" icon="stars">Tier Oro Recomendado</Badge>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Code Submission and AI feedback */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Submitted Files & Code Preview */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <div className="flex justify-between items-center border-b border-outline-variant/60 pb-2">
              <h3 className="font-display font-bold text-sm text-secondary">Código Fuente Entregado</h3>
              <a
                href="https://github.com/valeriamendoza/aws-microservices-challenge"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-primary font-bold hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">link</span>
                Ver en GitHub
              </a>
            </div>

            {/* Code editor preview */}
            <div className="rounded-xl bg-slate-900 text-white p-4 font-mono text-xs overflow-x-auto shadow-inner border border-outline/20">
              <div className="flex justify-between items-center text-[10px] text-slate-400 pb-2 mb-3 border-b border-slate-800 font-sans uppercase font-bold">
                <span>handler.js</span>
                <span>JavaScript</span>
              </div>
              <pre className="text-left leading-relaxed">
                <code>{`const { Client } = require('pg');

// Conexión cached externamente para mitigar Cold Starts
const client = new Client({
  connectionString: process.env.DATABASE_URL
});
let isConnected = false;

exports.handler = async (event) => {
  console.log("Evento recibido para cálculo de tasas");
  
  if (!isConnected) {
    await client.connect();
    isConnected = true;
  }

  const { score, applicantId } = JSON.parse(event.body);
  // Algoritmo modular
  const rate = score > 80 ? 0.12 : 0.18;

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ applicantId, rate, success: true })
  };
};`}</code>
              </pre>
            </div>
          </div>

          {/* AI Audits */}
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider">
              Auditoría Automatizada Cancha AI
            </h3>

            <AIFeedback
              title="Arrranques en Frío: Excelente"
              icon="bolt"
              className="bg-green-50 border-green-500"
            >
              La lógica de conexión a la base de datos ha sido refactorizada adecuadamente fuera del handler principal. Latencias simuladas promedio se mantienen en <span className="font-bold text-green-700">110ms</span> (Óptimo).
            </AIFeedback>

            <AIFeedback
              title="Fuga de Variables de Entorno: Crítico"
              icon="warning"
              className="bg-red-50 border-red-500"
            >
              Se detectó que <span className="font-mono text-red-700">DATABASE_URL</span> está expuesta como variable estática. La candidata debe implementar cifrado en reposo usando AWS Systems Manager (SSM) o Secrets Manager.
            </AIFeedback>
          </div>

        </div>

        {/* Right Side: Recruiter Grading workbench */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-6">
            <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider border-b border-outline-variant/60 pb-2">
              Panel de Calificación
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Slider 1 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-on-surface">
                  <span>Seguridad & IAM</span>
                  <span className="text-primary">{securityScore} / 100</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                  value={securityScore}
                  onChange={(e) => setSecurityScore(Number(e.target.value))}
                />
              </div>

              {/* Slider 2 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-on-surface">
                  <span>Rendimiento & Latencia</span>
                  <span className="text-primary">{performanceScore} / 100</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                  value={performanceScore}
                  onChange={(e) => setPerformanceScore(Number(e.target.value))}
                />
              </div>

              {/* Slider 3 */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-on-surface">
                  <span>Calidad de Código</span>
                  <span className="text-primary">{qualityScore} / 100</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="w-full h-1.5 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary"
                  value={qualityScore}
                  onChange={(e) => setQualityScore(Number(e.target.value))}
                />
              </div>

              {/* Recruiter feedback notes */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="comments">
                  Comentarios y Feedback Profesional
                </label>
                <textarea
                  id="comments"
                  rows="4"
                  required
                  className="w-full p-3 bg-surface-bright border border-outline-variant rounded-lg text-xs text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all leading-relaxed"
                  value={recruiterComments}
                  onChange={(e) => setRecruiterComments(e.target.value)}
                />
              </div>

              {/* Actions button */}
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full font-bold py-3 uppercase tracking-wider shadow-md hover-lift"
              >
                {isSubmitting ? 'Guardando...' : 'Guardar Evaluación y Emitir Badge'}
              </Button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
};

export default RevisionCandidato;
