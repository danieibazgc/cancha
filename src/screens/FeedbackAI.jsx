import React from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import AIFeedback from '../components/common/AIFeedback';
import { mockAIFeedback } from '../data/mockData';

export const FeedbackAI = ({ onNavigate }) => {
  const { overallScore, metrics, suggestions } = mockAIFeedback;

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Navigation and congrats label */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <button
          onClick={() => onNavigate('projects/8068769561520388150/screens/19d81187c6b94222b7d7c48eb373d221')} // Go to Explorar
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[14px]">arrow_back</span>
          Volver a Explorar Retos
        </button>

        <Badge variant="oro" icon="emoji_events">¡Felicidades Valeria!</Badge>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Dynamic Score Ring & Metrical Progress */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow text-center flex flex-col items-center space-y-4">
            <h2 className="font-display font-extrabold text-sm text-on-surface-variant uppercase tracking-wider">
              Calificación Cancha AI
            </h2>

            {/* Score Ring */}
            <div className="w-36 h-36 rounded-full border-8 border-primary/20 flex flex-col items-center justify-center relative shadow-inner">
              {/* Gold outer border overlay for premium feel */}
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-500 animate-spin" style={{ animationDuration: '3s' }} />
              
              <span className="font-display font-extrabold text-5xl text-secondary leading-none">
                {overallScore}
              </span>
              <span className="text-[10px] font-bold text-on-surface-variant/80 tracking-widest uppercase mt-1">
                PUNTOS
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-bold text-base text-secondary">
                ¡Nivel Profesional Desbloqueado!
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Tu solución cumple con creces con los criterios de latencia y código modular. Has ganado el **Tier Oro**.
              </p>
            </div>

            <Button
              variant="primary"
              className="w-full font-bold py-3 uppercase tracking-wider shadow-md hover-lift"
              onClick={() => onNavigate('projects/8068769561520388150/screens/ea6a1bb7e99e42e68f7ea2173bb7d072')} // Go to CredencialOro
            >
              Ver Credencial Obtenida
            </Button>
          </div>

          {/* Metric list */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <h3 className="font-display font-extrabold text-sm text-secondary">Métricas Evaluadas</h3>
            
            <div className="space-y-4">
              {metrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-on-surface">
                    <span>{metric.name}</span>
                    <span>{metric.score}%</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden border border-outline-variant/30">
                    <div
                      className={`h-2 rounded-full ${metric.color} transition-all duration-1000`}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: AI Refactoring suggestions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-1">
            <h2 className="font-display font-extrabold text-xl text-secondary tracking-tighter">
              Sugerencias de Refactorización de Cancha AI
            </h2>
            <p className="text-xs text-on-surface-variant">
              Revisión estricta de variables de entorno, fugas de memoria y arranques en frío.
            </p>
          </div>

          <div className="space-y-6">
            {suggestions.map((suggestion, index) => (
              <AIFeedback
                key={index}
                title={suggestion.title}
                codeSnippet={suggestion.snippet}
                language="javascript"
              >
                {suggestion.description}
              </AIFeedback>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default FeedbackAI;
