import React, { useMemo, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { generateBadgeSVG, badgeSVGToDataURL, getRarityLabel } from '../services/badgeGenerator';
import useStore from '../store/useStore';
import { usePitchStore } from '../store/pitchStore';

const rarityStyles = {
  bronce:  { bg: 'bg-badge-bronze/10', text: 'text-badge-bronze', border: 'border-badge-bronze/20' },
  plata:   { bg: 'bg-badge-silver/10', text: 'text-badge-silver', border: 'border-badge-silver/20' },
  oro:     { bg: 'bg-badge-gold/10', text: 'text-badge-gold', border: 'border-badge-gold/20' },
  platino: { bg: 'bg-badge-platinum/10', text: 'text-badge-platinum', border: 'border-badge-platinum/20' },
};

function ConfettiEffect() {
  const colors = ['#FFD700', '#FF6B6B', '#00D084', '#6C63FF', '#FF9F43', '#E5E4E2'];
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: 4 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            animationDelay: `${p.delay}s`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export default function SubmitSuccessPage() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const lastSubmissionResult = useStore(s => s.lastSubmissionResult);
  const [showConfetti, setShowConfetti] = useState(false);
  const [shareText, setShareText] = useState('');
  const [copied, setCopied] = useState(false);
  const { pitchMode } = usePitchStore();

  const result = lastSubmissionResult;

  useEffect(() => {
    if (!result) {
      navigate('/retos');
      return;
    }
    // Confetti for gold and platinum
    if (result.badge.level === 'oro' || result.badge.level === 'platino') {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    // Generate share text
    setShareText(
      `Acabo de completar el reto "${result.challenge.title}" de ${result.badge.companyName} en Cancha y obtuve una credencial de nivel ${getRarityLabel(result.badge.level)}. Mi score: ${result.badge.score}/100. Esto es lo que el CV no puede mostrar — evidencia real de lo que sé hacer. 💪\n\n#Cancha #empleo #habilidades #Peru #trabajo`
    );
  }, [result, navigate]);

  const badgeImage = useMemo(() => {
    if (!result) return null;
    const svg = generateBadgeSVG(result.badge, 400);
    return badgeSVGToDataURL(svg);
  }, [result]);

  if (!result) return null;

  const { aiEvaluation, badge } = result;
  const rs = rarityStyles[badge.level] || rarityStyles.bronce;

  const handleCopyShare = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="badge-reveal-section" className="animate-page-enter max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
      {showConfetti && <ConfettiEffect />}

      {pitchMode && (
        <div className="bg-cancha-surface/90 border border-cancha-green/30 rounded-2xl p-5 mb-8 glass-dark animate-page-enter">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20 shrink-0">
              <span className="material-symbols-outlined text-cancha-green text-3xl">military_tech</span>
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wide">
                Fidelización: Psicología del Logro (Badges)
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                Las credenciales no son meramente cosméticas. Al asociarse con marcas de renombre (como BCP o Interbank) y categorizarse en niveles de rareza metálicos con shimmer (Bronce → Plata → Oro → Platino), activamos dinámicas de gamificación similares a juegos competitivos (ej: Counter-Strike). Cada credencial ganada eleva el **Switching Cost** (costo de cambio) del candidato, blindando la retención de la plataforma en más del <strong className="text-text-primary">82%</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Badge Reveal */}
      <div className="text-center mb-12">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-2">
          ¡Conseguiste tu Credencial Cancha!
        </h1>
        <p className={`text-lg font-bold ${rs.text}`}>
          Nivel {getRarityLabel(badge.level)}
        </p>
      </div>

      {/* Badge Image */}
      <div className="flex justify-center mb-12">
        <div className="animate-badge-reveal">
          <img
            src={badgeImage}
            alt={`Badge ${badge.companyName} - ${badge.level}`}
            className="w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Score */}
      <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-6 sm:p-8 mb-6 text-center">
        <div className="flex items-center justify-center gap-8 flex-wrap">
          <div>
            <p className="font-mono text-4xl font-bold text-text-primary">{aiEvaluation.score}</p>
            <p className="text-text-muted text-xs uppercase tracking-wider">puntos</p>
          </div>
          <div className="w-px h-12 bg-cancha-border hidden sm:block" />
          <div>
            <p className="font-mono text-4xl font-bold text-cancha-green">{aiEvaluation.percentile}%</p>
            <p className="text-text-muted text-xs uppercase tracking-wider">percentil</p>
          </div>
          <div className="w-px h-12 bg-cancha-border hidden sm:block" />
          <div>
            <p className={`font-display text-xl font-bold ${rs.text}`}>{getRarityLabel(badge.level)}</p>
            <p className="text-text-muted text-xs uppercase tracking-wider">nivel</p>
          </div>
        </div>
        <p className="text-text-secondary text-sm mt-4">
          Mejor que el <strong className="text-text-primary">{aiEvaluation.percentile}%</strong> de los candidatos que completaron este reto
        </p>
      </div>

      {/* AI Feedback */}
      <div className="bg-cancha-surface border border-cancha-border rounded-2xl overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-cancha-border flex items-center gap-2">
          <span className="material-symbols-outlined text-cancha-green text-[20px]">smart_toy</span>
          <h3 className="font-display font-bold text-base text-text-primary">Feedback de Cancha IA</h3>
        </div>

        <div className="p-6 space-y-6">
          {/* Summary */}
          <p className="text-text-secondary text-sm leading-relaxed">{aiEvaluation.summary}</p>

          {/* Standout comment for gold/platinum */}
          {aiEvaluation.standoutComment && (
            <div className={`p-4 rounded-xl border ${rs.bg} ${rs.border}`}>
              <p className={`text-sm font-medium ${rs.text}`}>
                💬 Comentario de {badge.companyName}: "{aiEvaluation.standoutComment}"
              </p>
            </div>
          )}

          {/* Strengths */}
          <div>
            <h4 className="text-text-primary text-sm font-bold flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-success text-[16px]">thumb_up</span>
              Fortalezas de tu entrega
            </h4>
            <ul className="space-y-2">
              {aiEvaluation.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="text-success mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div>
            <h4 className="text-text-primary text-sm font-bold flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-warning text-[16px]">lightbulb</span>
              Áreas de mejora
            </h4>
            <ul className="space-y-2">
              {aiEvaluation.improvements.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                  <span className="text-warning mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Share on LinkedIn */}
      <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-6 mb-6">
        <h3 className="font-display font-bold text-base text-text-primary mb-3 flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px] text-info">share</span>
          Compartir en LinkedIn
        </h3>
        <div className="bg-cancha-dark rounded-xl p-4 mb-3">
          <p className="text-text-secondary text-sm whitespace-pre-line">{shareText}</p>
        </div>
        <button
          onClick={handleCopyShare}
          className="px-4 py-2 bg-info/10 text-info border border-info/20 rounded-lg text-sm font-medium hover:bg-info/20 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[16px]">{copied ? 'check' : 'content_copy'}</span>
          {copied ? '¡Copiado!' : 'Copiar texto'}
        </button>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate('/candidato/me')}
          className="flex-1 px-6 py-4 bg-cancha-green text-cancha-dark rounded-xl font-bold text-base flex items-center justify-center gap-2"
        >
          Ver mi perfil
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
        <button
          onClick={() => navigate('/retos')}
          className="flex-1 px-6 py-4 border border-cancha-border text-text-secondary rounded-xl font-medium hover:text-text-primary hover:border-cancha-border-light transition-all flex items-center justify-center gap-2"
        >
          Explorar más retos
        </button>
      </div>
    </div>
  );
}
