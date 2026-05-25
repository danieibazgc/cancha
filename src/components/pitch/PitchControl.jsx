// PitchControl.jsx — Panel de control interactivo para el Modo Pitch Inversionista
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePitchStore, PITCH_STEPS } from '../../store/pitchStore';

export default function PitchControl() {
  const { pitchMode, currentStep, setPitchMode, setCurrentStep, nextStep, prevStep } = usePitchStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMinimized, setIsMinimized] = useState(false);

  const activeStepConfig = PITCH_STEPS[currentStep - 1];

  // Sync route path when step changes internally
  const handleStepNavigation = (stepConfig) => {
    if (stepConfig && location.pathname !== stepConfig.path) {
      navigate(stepConfig.path);
    }
  };

  const handleNext = () => {
    const next = nextStep();
    if (next) handleStepNavigation(next);
  };

  const handlePrev = () => {
    const prev = prevStep();
    if (prev) handleStepNavigation(prev);
  };

  const handleGoToStep = (stepNumber) => {
    setCurrentStep(stepNumber);
    handleStepNavigation(PITCH_STEPS[stepNumber - 1]);
  };

  // Sync step number if user naturally navigates to a route in pitch mode
  useEffect(() => {
    if (pitchMode) {
      const match = PITCH_STEPS.find(s => s.path === location.pathname);
      if (match && match.step !== currentStep) {
        setCurrentStep(match.step);
      }
    }
  }, [location.pathname, pitchMode]);

  if (!pitchMode) {
    return (
      <div className="fixed bottom-6 right-6 z-50 animate-bounce">
        <button
          onClick={() => {
            setPitchMode(true);
            setIsMinimized(false);
            handleStepNavigation(PITCH_STEPS[0]);
          }}
          className="flex items-center gap-2 px-5 py-3.5 bg-cancha-green text-cancha-dark font-display font-bold rounded-full shadow-lg shadow-cancha-green/20 hover:scale-105 hover:bg-cancha-green/90 transition-all border border-white/10"
        >
          <span className="material-symbols-outlined text-[20px]">bolt</span>
          Modo Pitch VC
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[420px] z-50 transition-all duration-300">
      {isMinimized ? (
        <div className="flex items-center justify-between p-4 bg-cancha-dark/95 border border-cancha-green/40 rounded-2xl shadow-xl backdrop-blur-md animate-pulse">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cancha-green animate-ping" />
            <span className="font-display font-bold text-xs text-text-primary tracking-wide">PITCH ACTIVO · PASO {currentStep}/8</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsMinimized(false)}
              className="px-3 py-1 bg-cancha-green/10 text-cancha-green text-xs font-bold rounded-lg border border-cancha-green/20 hover:bg-cancha-green/20 transition-all"
            >
              Maximizar
            </button>
            <button 
              onClick={() => setPitchMode(false)}
              className="text-text-muted hover:text-error transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-pitch border-glow-green rounded-3xl p-6 shadow-2xl animate-page-enter">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cancha-border/60 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cancha-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cancha-green"></span>
              </span>
              <span className="font-display font-black text-xs text-cancha-green uppercase tracking-widest">VC Pitch Panel</span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsMinimized(true)}
                className="text-text-muted hover:text-text-primary transition-colors"
                title="Minimizar panel"
              >
                <span className="material-symbols-outlined text-[20px]">minimize</span>
              </button>
              <button 
                onClick={() => setPitchMode(false)}
                className="text-text-muted hover:text-error transition-colors"
                title="Desactivar modo pitch"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
          </div>

          {/* Stepper progress indicator */}
          <div className="flex justify-between gap-1 mb-4">
            {PITCH_STEPS.map((s) => (
              <button
                key={s.step}
                onClick={() => handleGoToStep(s.step)}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  s.step === currentStep 
                    ? 'bg-cancha-green w-4 shadow-sm shadow-cancha-green' 
                    : s.step < currentStep 
                      ? 'bg-cancha-green/50' 
                      : 'bg-cancha-border'
                }`}
                title={`Ir al paso ${s.step}: ${s.title}`}
              />
            ))}
          </div>

          {/* Body Content */}
          <div className="space-y-4">
            <div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-text-muted font-bold mb-1">
                Paso actual del Jurado
              </div>
              <h4 className="font-display font-bold text-lg text-text-primary leading-snug">
                {activeStepConfig?.title}
              </h4>
            </div>

            {/* Metric highlight box */}
            <div className="px-4 py-3 bg-cancha-green/10 border border-cancha-green/20 rounded-xl flex items-center justify-between">
              <span className="text-xs text-text-secondary font-medium">Métrica de Impacto VC:</span>
              <span className="font-mono text-sm font-bold text-cancha-green">{activeStepConfig?.metric}</span>
            </div>

            {/* Insight Text */}
            <p className="text-sm text-text-secondary leading-relaxed bg-cancha-surface/30 p-3 rounded-xl border border-cancha-border/40">
              {activeStepConfig?.insight}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-cancha-border/60">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-cancha-border text-xs font-bold transition-all ${
                currentStep === 1
                  ? 'opacity-40 cursor-not-allowed text-text-muted'
                  : 'text-text-secondary hover:border-text-secondary/30 hover:text-text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              Atrás
            </button>

            <span className="font-mono text-xs text-text-muted font-semibold">
              {currentStep} / {PITCH_STEPS.length}
            </span>

            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-cancha-green text-cancha-dark font-display font-black text-xs rounded-xl shadow-lg shadow-cancha-green/10 hover:bg-cancha-green/90 transition-all"
            >
              {currentStep === PITCH_STEPS.length ? 'Finalizar' : 'Siguiente'}
              <span className="material-symbols-outlined text-[16px]">
                {currentStep === PITCH_STEPS.length ? 'check' : 'arrow_forward'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
