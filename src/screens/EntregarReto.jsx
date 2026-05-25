import React, { useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const EntregarReto = ({ onNavigate }) => {
  const [repoUrl, setRepoUrl] = useState('https://github.com/valeriamendoza/aws-microservices-challenge');
  const [comments, setComments] = useState('He refactorizado la monolambda en una estructura modular usando Express en Node.js, configurando un archivo Dockerfile optimizado multi-stage y cacheando las conexiones de PostgreSQL fuera del handler de ejecución.');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate AI grading/loading delay
    setTimeout(() => {
      setIsSubmitting(false);
      onNavigate('projects/8068769561520388150/screens/979fca2b56f444d2a156deb3a602ea2d'); // Navigate to FeedbackAI
    }, 2000);
  };

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Header and Back navigation */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <button
          onClick={() => onNavigate('projects/8068769561520388150/screens/1baed8113d0c40958f517905331ce56d')} // Back to detail
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          aria-label="Volver a los detalles del reto"
        >
          <span className="material-symbols-outlined text-[14px]">arrow_back</span>
          Volver a Detalle del Reto
        </button>

        <div className="bg-amber-500/10 text-amber-600 px-3 py-1.5 rounded-lg border border-amber-500/20 text-xs font-bold flex items-center gap-1.5 shadow-sm">
          <span className="material-symbols-outlined text-[16px] animate-spin">schedule</span>
          Tiempo restante simulado: 54m 12s
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-3xl text-secondary tracking-tighter">
            Entregar Reto
          </h1>
          <p className="text-sm text-on-surface-variant">
            Sube tu código fuente, enlaza tu repositorio y detalla tus decisiones técnicas para ser evaluado por Cancha AI.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 soft-shadow space-y-6">
          
          {/* Repository Link */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="repo-url">
              URL del Repositorio Público (GitHub / GitLab)
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                link
              </span>
              <input
                type="url"
                id="repo-url"
                required
                className="w-full pl-10 pr-4 py-3 bg-surface-bright border border-outline-variant rounded-lg text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-mono"
                placeholder="https://github.com/tuusuario/turepositorio"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
              />
            </div>
            <p className="text-[10px] text-on-surface-variant font-medium">
              Asegúrate de que el repositorio sea público para que nuestro calificador de código automatizado pueda auditar tus commits.
            </p>
          </div>

          {/* Simulated File Upload Drag & Drop Area */}
          <div className="space-y-2">
            <span className="block text-xs font-bold text-on-surface uppercase tracking-wider">
              Subir Archivos Suplementarios (Opcional)
            </span>
            <div className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center space-y-3 bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer group">
              <span className="material-symbols-outlined text-outline text-4xl group-hover:text-primary transition-colors">
                cloud_upload
              </span>
              <div className="text-center space-y-1">
                <p className="text-sm font-bold text-on-surface leading-tight">
                  Arrastra y suelta tus archivos de configuración aquí
                </p>
                <p className="text-xs text-on-surface-variant">
                  Formatos permitidos: .zip, .rar, .json, .yaml (Max: 50MB)
                </p>
              </div>
              <span className="inline-block bg-white border border-outline-variant text-on-surface font-semibold text-xs rounded-lg px-4 py-2 hover:bg-surface-container-low">
                Examinar Archivos
              </span>
            </div>
          </div>

          {/* Technical Documentation / Comments */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="technical-notes">
              Notas de Refactorización y Arquitectura
            </label>
            <textarea
              id="technical-notes"
              rows="5"
              className="w-full p-4 bg-surface-bright border border-outline-variant rounded-lg text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all leading-relaxed"
              placeholder="Explica qué patrones implementaste, cómo lograste optimizar el rendimiento y de qué manera aseguraste las variables del sistema..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />
          </div>

          {/* Action Button */}
          <div className="pt-4 border-t border-outline-variant/60 flex items-center justify-between">
            <span className="text-[10px] text-on-surface-variant font-medium max-w-sm">
              Al presionar enviar, Cancha AI analizará tu repositorio en tiempo real. Este proceso toma de 2 a 3 segundos.
            </span>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="font-bold py-3 uppercase tracking-wider soft-shadow min-w-[200px]"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Evaluando...</span>
                </div>
              ) : (
                'Enviar Entrega'
              )}
            </Button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default EntregarReto;
