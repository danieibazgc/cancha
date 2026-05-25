import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { generateBadgeSVG, badgeSVGToDataURL, getRarityLabel, getRarityColor } from '../services/badgeGenerator';
import { demoCandidateProfile, demoSubmissions } from '../data/submissions';
import { usePitchStore } from '../store/pitchStore';

export default function BadgeVerificationPage() {
  const { badgeId } = useParams();
  const { pitchMode } = usePitchStore();

  // Find badge from demo data or store
  const badge = useMemo(() => {
    // Check demo candidate badges
    const demoBadge = demoCandidateProfile.badges.find(b => b.id === badgeId);
    if (demoBadge) return demoBadge;

    // Check demo submissions
    const submission = demoSubmissions.find(s => s.badge?.id === badgeId);
    if (submission) {
      return {
        id: submission.badge.id,
        candidateId: submission.candidateId,
        candidateName: submission.candidateName,
        challengeId: submission.challengeId,
        companyName: 'Interbank', // all demo submissions are for Interbank
        companyId: 'interbank',
        challengeTitle: 'Campaña de retención de clientes',
        skills: ['Marketing', 'Comunicación', 'Análisis de comportamiento'],
        level: submission.badge.level,
        score: submission.aiEvaluation.score,
        percentile: submission.aiEvaluation.percentile,
        issuedAt: submission.badge.issuedAt,
        verificationUrl: submission.badge.verificationUrl,
      };
    }

    return null;
  }, [badgeId]);

  const badgeImage = useMemo(() => {
    if (!badge) return null;
    const svg = generateBadgeSVG(badge, 400);
    return badgeSVGToDataURL(svg);
  }, [badge]);

  if (!badge) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 animate-page-enter">
        <span className="material-symbols-outlined text-6xl text-text-muted">search_off</span>
        <h2 className="font-display font-bold text-xl text-text-primary">Badge no encontrado</h2>
        <p className="text-text-secondary text-sm">El ID de verificación no corresponde a ninguna credencial registrada.</p>
      </div>
    );
  }

  const rc = getRarityColor(badge.level);

  return (
    <div id="verification-panel" className="animate-page-enter max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {pitchMode && (
        <div className="bg-cancha-surface/90 border border-cancha-green/30 rounded-2xl p-5 mb-8 glass-dark animate-page-enter">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20 shrink-0">
              <span className="material-symbols-outlined text-cancha-green text-3xl">lock</span>
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wide">
                Legitimidad y Monetización del Ecosistema
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                En la fase final (Fase 3), cada badge es emitido y firmado digitalmente de forma inmutable. La API de Cancha permite a bolsas de empleo tradicionales (como Bumeran y Computrabajo) llamar a nuestro endpoint para verificar logros corporativos, cobrando un **micro-fee por llamada API**. Esto expande nuestro mercado potencial y consolida a Cancha como el estándar indiscutible de Proof of Work en LATAM.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Verification Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 border border-success/20 rounded-full text-success text-sm font-bold mb-6">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          VERIFICADO POR CANCHA ✓
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
          Credencial Verificada
        </h1>
      </div>

      {/* Badge */}
      <div className="flex justify-center mb-10">
        <img
          src={badgeImage}
          alt={`Badge ${badge.companyName} - ${badge.level}`}
          className="w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] drop-shadow-2xl"
        />
      </div>

      {/* Badge Details */}
      <div className="bg-cancha-surface border border-cancha-border rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-cancha-border flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-text-primary">Datos de la Credencial</h2>
          <span
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border"
            style={{
              color: rc.ring,
              borderColor: `${rc.ring}40`,
              backgroundColor: `${rc.ring}10`
            }}
          >
            {getRarityLabel(badge.level)}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Candidato</p>
              <p className="text-text-primary text-sm font-semibold">{badge.candidateName || badge.candidateId}</p>
            </div>
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Empresa</p>
              <p className="text-text-primary text-sm font-semibold">{badge.companyName}</p>
            </div>
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Reto</p>
              <p className="text-text-primary text-sm font-semibold">{badge.challengeTitle}</p>
            </div>
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Fecha de emisión</p>
              <p className="text-text-primary text-sm font-mono">
                {new Date(badge.issuedAt).toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Score</p>
              <p className="text-text-primary text-sm font-mono font-bold">{badge.score}/100</p>
            </div>
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Percentil</p>
              <p className="text-text-primary text-sm font-mono font-bold">Top {100 - badge.percentile}%</p>
            </div>
          </div>

          {badge.skills && (
            <div>
              <p className="text-text-muted text-xs uppercase tracking-wider mb-2">Habilidades evaluadas</p>
              <div className="flex flex-wrap gap-2">
                {badge.skills.map(s => (
                  <span key={s} className="px-3 py-1 bg-cancha-dark border border-cancha-border rounded-full text-xs text-text-secondary">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-cancha-border">
            <p className="text-text-muted text-xs uppercase tracking-wider mb-1">ID de verificación</p>
            <p className="text-text-primary text-xs font-mono bg-cancha-dark px-3 py-2 rounded-lg break-all">
              {badge.id}
            </p>
          </div>
        </div>
      </div>

      {/* Cancha Branding */}
      <div className="text-center mt-8">
        <p className="text-text-muted text-xs">
          Emitida y verificada por{' '}
          <span className="font-display font-bold text-text-primary">CANCHA</span>
          {' '}· Plataforma de credenciales verificables
        </p>
      </div>
    </div>
  );
}
