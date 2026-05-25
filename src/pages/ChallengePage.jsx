import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCompanyById } from '../data/companies';
import { evaluateSubmission, clarifyChallenge } from '../services/claudeApi';
import { generateBadgeSVG, badgeSVGToDataURL } from '../services/badgeGenerator';
import { useTimer } from '../hooks/useTimer';
import useStore from '../store/useStore';
import { usePitchStore } from '../store/pitchStore';

export default function ChallengePage() {
  const { pitchMode } = usePitchStore();
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const challenges = useStore(s => s.challenges);
  const challenge = useMemo(() => challenges.find(c => c.id === challengeId), [challenges, challengeId]);
  const company = challenge ? getCompanyById(challenge.companyId) : null;

  const { startChallenge, activeChallenge, challengeStartTime, submitChallenge, setLastSubmissionResult, isChallengeCompleted } = useStore();

  const [textResponse, setTextResponse] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTimeExpiredModal, setShowTimeExpiredModal] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatCount, setChatCount] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  const textareaRef = useRef(null);

  // Check if challenge was already started
  useEffect(() => {
    if (activeChallenge?.id === challengeId) {
      setIsStarted(true);
    }
  }, [activeChallenge, challengeId]);

  // Load draft from localStorage
  useEffect(() => {
    const draft = localStorage.getItem(`draft-${challengeId}`);
    if (draft) setTextResponse(draft);
  }, [challengeId]);

  // Save draft every 30 seconds
  useEffect(() => {
    if (!textResponse) return;
    const timeout = setTimeout(() => {
      localStorage.setItem(`draft-${challengeId}`, textResponse);
    }, 30000);
    return () => clearTimeout(timeout);
  }, [textResponse, challengeId]);

  const handleTimeExpired = useCallback(() => {
    setShowTimeExpiredModal(true);
  }, []);

  const timer = useTimer(
    challenge?.maxDurationMinutes || 90,
    isStarted,
    handleTimeExpired
  );

  const wordCount = useMemo(() => {
    return textResponse.trim() ? textResponse.trim().split(/\s+/).length : 0;
  }, [textResponse]);

  if (!challenge) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-page-enter">
        <span className="material-symbols-outlined text-5xl text-text-muted">error</span>
        <p className="text-text-secondary">Reto no encontrado</p>
      </div>
    );
  }

  const alreadyCompleted = isChallengeCompleted(challengeId);

  const handleStart = () => {
    startChallenge(challenge);
    setIsStarted(true);
  };

  const handleSubmit = async () => {
    if (!textResponse.trim() || isSubmitting) return;

    setIsSubmitting(true);
    timer.stop();

    const submission = {
      id: `sub-${Date.now()}`,
      challengeId: challenge.id,
      candidateId: 'cand-user',
      textResponse,
      attachmentUrl,
      timeUsedMinutes: timer.timeUsedMinutes,
      submittedAt: new Date().toISOString(),
    };

    try {
      // Evaluate with AI
      const aiEvaluation = await evaluateSubmission(challenge, submission);

      // Generate badge
      const badge = {
        id: `badge-${Date.now()}`,
        candidateId: 'cand-user',
        challengeId: challenge.id,
        companyId: challenge.companyId,
        companyName: challenge.companyName,
        companyLogo: company?.logo,
        challengeTitle: challenge.title,
        skills: challenge.skills,
        level: aiEvaluation.rarityLevel,
        score: aiEvaluation.score,
        percentile: aiEvaluation.percentile,
        issuedAt: new Date().toISOString(),
        verificationUrl: `https://cancha.pe/verify/badge-${Date.now()}`,
      };

      // Save to store
      submitChallenge(submission, aiEvaluation, badge);
      setLastSubmissionResult({ submission, aiEvaluation, badge, challenge });

      // Clean up draft
      localStorage.removeItem(`draft-${challengeId}`);

      // Navigate to success page
      navigate(`/retos/${challengeId}/exito`);
    } catch (error) {
      console.error('Error submitting:', error);
      setIsSubmitting(false);
    }
  };

  const handleChatSend = async () => {
    if (!chatInput.trim() || isChatLoading || chatCount >= 5) return;

    const question = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', content: question }]);
    setIsChatLoading(true);
    setChatCount(c => c + 1);

    try {
      const response = await clarifyChallenge(
        challenge,
        question,
        chatMessages.map(m => ({ role: m.role, content: m.content }))
      );
      setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Error de conexión. Intenta de nuevo.' }]);
    }
    setIsChatLoading(false);
  };

  // Before starting: show challenge overview
  if (!isStarted && !alreadyCompleted) {
    return (
      <div id="workspace-section" className="animate-page-enter max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {pitchMode && (
          <div className="bg-cancha-surface/90 border border-cancha-green/30 rounded-2xl p-5 mb-6 glass-dark animate-page-enter">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20 shrink-0">
                <span className="material-symbols-outlined text-cancha-green text-3xl">gavel</span>
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wide">
                  Prevención de Plagio por IA y Calibración
                </h4>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Para mitigar la copia con LLMs, Cancha diseña retos de contexto propietario y marcas locales. El timer visible de <strong className="text-text-primary">{challenge.maxDurationMinutes} minutos</strong> acota el tiempo de investigación y previene abusos, garantizando la autenticidad del talento.
                </p>
              </div>
            </div>
          </div>
        )}
        {/* Challenge Overview */}
        <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-8 sm:p-12">
          <div className="flex items-center gap-4 mb-6">
            <img src={company?.logo} alt={challenge.companyName} className="w-14 h-14 rounded-xl" />
            <div>
              <p className="text-text-primary font-semibold">{challenge.companyName}</p>
              <p className="text-text-muted text-sm">{company?.industry}</p>
            </div>
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl text-text-primary mb-4">{challenge.title}</h1>

          <div className="flex flex-wrap gap-2 mb-6">
            {challenge.skills.map(s => (
              <span key={s} className="px-3 py-1 bg-cancha-dark border border-cancha-border rounded-full text-xs text-text-secondary font-medium">{s}</span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-cancha-dark rounded-xl p-4 text-center">
              <span className="material-symbols-outlined text-2xl text-warning mb-1 block">schedule</span>
              <p className="font-mono text-lg text-text-primary font-bold">{challenge.maxDurationMinutes} min</p>
              <p className="text-text-muted text-xs">Tiempo máximo</p>
            </div>
            <div className="bg-cancha-dark rounded-xl p-4 text-center">
              <span className="material-symbols-outlined text-2xl text-info mb-1 block">signal_cellular_alt</span>
              <p className="text-text-primary font-semibold capitalize">{challenge.difficulty}</p>
              <p className="text-text-muted text-xs">Dificultad</p>
            </div>
            <div className="bg-cancha-dark rounded-xl p-4 text-center">
              <span className="material-symbols-outlined text-2xl text-cancha-green mb-1 block">group</span>
              <p className="font-mono text-lg text-text-primary font-bold">{challenge.totalSubmissions}</p>
              <p className="text-text-muted text-xs">Entregas</p>
            </div>
          </div>

          <div className="prose prose-sm text-text-secondary mb-6">
            <h3 className="text-text-primary font-display font-bold text-base mb-2">Criterios de evaluación</h3>
            <ul className="space-y-2">
              {challenge.evaluationCriteria.map((c, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-cancha-green text-[16px] mt-0.5">check_circle</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleStart}
            className="w-full sm:w-auto px-8 py-4 bg-cancha-green text-cancha-dark rounded-xl text-base font-bold hover:bg-cancha-green/90 transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
            Empezar reto — el timer comienza ahora
          </button>
        </div>
      </div>
    );
  }

  if (alreadyCompleted) {
    return (
      <div className="animate-page-enter max-w-2xl mx-auto px-4 sm:px-6 py-12 text-center">
        <span className="material-symbols-outlined text-6xl text-cancha-green mb-4 block">check_circle</span>
        <h2 className="font-display font-bold text-2xl text-text-primary mb-2">Ya completaste este reto</h2>
        <p className="text-text-secondary mb-6">Tu credencial fue emitida. Puedes verla en tu perfil.</p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => navigate('/candidato/me')} className="px-6 py-3 bg-cancha-green text-cancha-dark rounded-xl font-bold">Ver mi perfil</button>
          <button onClick={() => navigate('/retos')} className="px-6 py-3 border border-cancha-border text-text-secondary rounded-xl font-medium hover:text-text-primary">Explorar más retos</button>
        </div>
      </div>
    );
  }

  // Active challenge workspace
  return (
    <div id="workspace-section" className="animate-page-enter">
      {pitchMode && (
        <div className="bg-cancha-surface/95 border-b border-cancha-green/30 py-3.5 px-4 text-center glass-dark relative z-20 animate-page-enter">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <span className="material-symbols-outlined text-cancha-green text-2xl">science</span>
              <div>
                <h4 className="font-display font-bold text-xs text-text-primary uppercase tracking-wider">Mecánica del Simulador de IA</h4>
                <p className="text-[11px] text-text-secondary max-w-xl">
                  Al presionar "Entregar", el motor local evalúa el texto del candidato buscando terminología técnica del sector, extensión de respuesta y archivos adjuntos para emitir un score en 15 segundos.
                </p>
              </div>
            </div>
            <div className="text-[10px] text-cancha-green bg-cancha-green/10 border border-cancha-green/20 px-3 py-1 rounded font-mono">
              Evaluación Heurística en Cliente
            </div>
          </div>
        </div>
      )}
      {/* Timer Bar */}
      <div className={`sticky top-16 z-40 glass-dark border-b border-cancha-border px-4 sm:px-6 py-3 flex items-center justify-between ${timer.isLastFiveMinutes ? 'animate-timer-pulse' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[20px]" style={{ color: timer.color }}>timer</span>
          <span className="font-mono text-xl font-bold" style={{ color: timer.color }}>
            {timer.formattedTime}
          </span>
          <span className="text-text-muted text-xs hidden sm:block">restantes</span>
        </div>

        {/* Progress bar */}
        <div className="flex-1 max-w-xs mx-4 hidden sm:block">
          <div className="w-full h-1.5 bg-cancha-dark rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${timer.progress * 100}%`,
                backgroundColor: timer.color,
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-text-muted text-xs">
          <span className="material-symbols-outlined text-[14px]">edit</span>
          {wordCount} palabras
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* LEFT: Briefing (collapsible on mobile) */}
          <div className="lg:col-span-2">
            <details className="lg:open bg-cancha-surface border border-cancha-border rounded-2xl overflow-hidden" open>
              <summary className="lg:hidden px-6 py-4 font-display font-bold text-base text-text-primary cursor-pointer flex items-center justify-between">
                Briefing del reto
                <span className="material-symbols-outlined text-text-muted">expand_more</span>
              </summary>

              <div className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <img src={company?.logo} alt={challenge.companyName} className="w-10 h-10 rounded-xl" />
                  <div>
                    <p className="text-text-primary text-sm font-semibold">{challenge.companyName}</p>
                    <p className="text-text-muted text-xs">{company?.industry}</p>
                  </div>
                </div>

                <h2 className="font-display font-bold text-lg text-text-primary">{challenge.title}</h2>

                <div className="text-text-secondary text-sm leading-relaxed whitespace-pre-line max-h-80 overflow-y-auto pr-2">
                  {challenge.description}
                </div>

                <div>
                  <h4 className="text-text-primary text-xs font-bold uppercase tracking-wider mb-2">Criterios de evaluación</h4>
                  <ul className="space-y-1.5">
                    {challenge.evaluationCriteria.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <span className="material-symbols-outlined text-cancha-green text-[14px] mt-0.5">check</span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {challenge.skills.map(s => (
                    <span key={s} className="px-2 py-1 bg-cancha-dark border border-cancha-border rounded-full text-[11px] text-text-secondary">{s}</span>
                  ))}
                </div>
              </div>
            </details>

            {/* AI Clarification Button */}
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="mt-4 w-full px-4 py-3 bg-cancha-surface border border-cancha-border rounded-xl text-sm text-text-secondary hover:text-cancha-green hover:border-cancha-green/20 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">smart_toy</span>
              ¿Tienes dudas del enunciado? Pregunta a Cancha IA
              <span className="text-text-muted text-xs ml-auto">{chatCount}/5</span>
            </button>

            {/* Chat Panel */}
            {isChatOpen && (
              <div className="mt-2 bg-cancha-surface border border-cancha-border rounded-xl overflow-hidden animate-page-enter">
                <div className="max-h-60 overflow-y-auto p-4 space-y-3">
                  {chatMessages.length === 0 && (
                    <p className="text-text-muted text-xs text-center py-4">
                      Pregúntame sobre el enunciado del reto. No puedo resolverlo por ti, pero puedo ayudarte a entender qué se pide.
                    </p>
                  )}
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2 rounded-xl text-sm ${
                        msg.role === 'user'
                          ? 'bg-cancha-green/10 text-cancha-green border border-cancha-green/20'
                          : 'bg-cancha-dark text-text-secondary border border-cancha-border'
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {isChatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-cancha-dark border border-cancha-border rounded-xl px-3 py-2 flex gap-1">
                        <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                </div>

                {chatCount < 5 ? (
                  <div className="p-3 border-t border-cancha-border flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleChatSend()}
                      placeholder="Escribe tu pregunta..."
                      className="flex-1 bg-cancha-dark border border-cancha-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/30"
                    />
                    <button
                      onClick={handleChatSend}
                      disabled={!chatInput.trim() || isChatLoading}
                      className="px-3 py-2 bg-cancha-green text-cancha-dark rounded-lg text-sm font-bold disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-3 border-t border-cancha-border text-center text-text-muted text-xs">
                    Has alcanzado el límite de 5 preguntas
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT: Workspace */}
          <div className="lg:col-span-3 space-y-4">
            {/* Textarea */}
            <div className="bg-cancha-surface border border-cancha-border rounded-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-cancha-border flex items-center justify-between">
                <h3 className="font-display font-bold text-sm text-text-primary">Tu propuesta</h3>
                <span className={`text-xs font-mono ${wordCount < 50 ? 'text-warning' : 'text-text-muted'}`}>
                  {wordCount} {wordCount === 1 ? 'palabra' : 'palabras'}
                  {wordCount < 50 && wordCount > 0 && ' · mínimo recomendado: 200'}
                </span>
              </div>

              <textarea
                ref={textareaRef}
                value={textResponse}
                onChange={(e) => setTextResponse(e.target.value)}
                placeholder="Escribe tu propuesta aquí... Estructura tu respuesta con claridad. Los criterios de evaluación están en el briefing."
                className="w-full min-h-[400px] lg:min-h-[500px] p-6 bg-transparent text-text-primary text-sm leading-relaxed placeholder:text-text-muted/50 resize-y focus:outline-none"
              />
            </div>

            {/* Attachment URL */}
            <div className="bg-cancha-surface border border-cancha-border rounded-xl px-4 py-3 flex items-center gap-3">
              <span className="material-symbols-outlined text-text-muted text-[20px]">link</span>
              <input
                type="url"
                value={attachmentUrl}
                onChange={(e) => setAttachmentUrl(e.target.value)}
                placeholder="¿Archivo adjunto? Pega aquí el link (Google Drive, Figma, Notion...)"
                className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!textResponse.trim() || isSubmitting}
              className="w-full py-4 bg-cancha-green text-cancha-dark rounded-xl text-base font-bold hover:bg-cancha-green/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-cancha-dark/30 border-t-cancha-dark rounded-full animate-spin" />
                  Cancha IA está evaluando tu entrega...
                </>
              ) : (
                <>
                  Entregar reto
                  <span className="material-symbols-outlined text-[20px]">send</span>
                </>
              )}
            </button>

            {wordCount > 0 && wordCount < 50 && (
              <p className="text-warning text-xs text-center">
                💡 Tip: Respuestas más detalladas suelen recibir mejor evaluación. Apunta a 200+ palabras.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Time Expired Modal */}
      {showTimeExpiredModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-8 max-w-md w-full animate-page-enter text-center">
            <span className="material-symbols-outlined text-5xl text-warning mb-4 block">timer_off</span>
            <h3 className="font-display font-bold text-xl text-text-primary mb-2">¡Se acabó el tiempo!</h3>
            <p className="text-text-secondary text-sm mb-6">
              Puedes entregar lo que tienes hasta ahora o continuar sin badge.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => { setShowTimeExpiredModal(false); handleSubmit(); }}
                disabled={!textResponse.trim()}
                className="px-6 py-3 bg-cancha-green text-cancha-dark rounded-xl font-bold disabled:opacity-40"
              >
                Entregar lo que tengo
              </button>
              <button
                onClick={() => { setShowTimeExpiredModal(false); navigate('/retos'); }}
                className="px-6 py-3 border border-cancha-border text-text-secondary rounded-xl font-medium hover:text-text-primary"
              >
                Salir sin badge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
