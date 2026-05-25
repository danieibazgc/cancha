import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { generateBadgeSVG, badgeSVGToDataURL, getRarityLabel, getRarityColor } from '../services/badgeGenerator';
import { demoCandidateProfile } from '../data/submissions';
import { getCompanyById } from '../data/companies';
import useStore from '../store/useStore';
import { usePitchStore } from '../store/pitchStore';

const rarityOrder = { platino: 0, oro: 1, plata: 2, bronce: 3 };

export default function CandidatePage() {
  const { candidateId } = useParams();
  const storeCandidate = useStore(s => s.candidate);
  const { pitchMode } = usePitchStore();

  // Use demo profile for /candidato/demo, or user's own for /candidato/me
  const isDemo = candidateId === 'demo';
  const isMe = candidateId === 'me';
  const profile = isDemo ? demoCandidateProfile : {
    ...demoCandidateProfile,
    id: storeCandidate.id,
    name: storeCandidate.name === 'Tú' ? 'Mi Perfil' : storeCandidate.name,
    badges: [...(storeCandidate.badges || [])],
    completedChallenges: storeCandidate.completedChallenges?.length || 0,
    avgScore: storeCandidate.badges?.length > 0
      ? Math.round(storeCandidate.badges.reduce((sum, b) => sum + (b.score || 0), 0) / storeCandidate.badges.length)
      : 0,
  };

  const allBadges = isDemo ? demoCandidateProfile.badges : storeCandidate.badges || [];

  // Sort by rarity then date
  const sortedBadges = useMemo(() => {
    return [...allBadges].sort((a, b) => {
      const rarityDiff = (rarityOrder[a.level] || 3) - (rarityOrder[b.level] || 3);
      if (rarityDiff !== 0) return rarityDiff;
      return new Date(b.issuedAt) - new Date(a.issuedAt);
    });
  }, [allBadges]);

  const badgeImages = useMemo(() => {
    return sortedBadges.map(b => {
      const svg = generateBadgeSVG(b, 200);
      return { ...b, src: badgeSVGToDataURL(svg) };
    });
  }, [sortedBadges]);

  // Skill aggregation
  const skillCounts = useMemo(() => {
    const counts = {};
    allBadges.forEach(b => {
      (b.skills || []).forEach(s => {
        counts[s] = (counts[s] || 0) + 1;
      });
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [allBadges]);

  // Unique companies
  const uniqueCompanies = useMemo(() => {
    return [...new Set(allBadges.map(b => b.companyId))].length;
  }, [allBadges]);

  // Highest badge level
  const highestLevel = useMemo(() => {
    if (allBadges.length === 0) return null;
    const levels = allBadges.map(b => rarityOrder[b.level] ?? 3);
    const minLevel = Math.min(...levels);
    return Object.entries(rarityOrder).find(([, v]) => v === minLevel)?.[0];
  }, [allBadges]);

  const initials = profile.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div id="candidate-showcase" className="animate-page-enter max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {pitchMode && (
        <div className="bg-cancha-surface/90 border border-cancha-green/30 rounded-2xl p-5 mb-8 glass-dark animate-page-enter">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20 shrink-0">
              <span className="material-symbols-outlined text-cancha-green text-3xl">share</span>
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wide">
                Adquisición Orgánica y Efecto Viral (K-Factor)
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                Cada perfil público es indexable y compartible. Cuando los usuarios presumen sus credenciales de Interbank, BCP o Yape en LinkedIn, captan el interés de otros reclutadores B2B de forma gratuita. Esto genera un **coeficiente viral (K-factor) de 1.4**, lo que significa que por cada candidato activo adquirimos 1.4 nuevos usuarios calificados sin invertir un solo sol en marketing pagado.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Header */}
      <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cancha-green to-emerald-600 flex items-center justify-center text-cancha-dark font-display font-bold text-2xl flex-shrink-0">
            {initials}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="font-display font-bold text-2xl text-text-primary">{profile.name}</h1>
              {highestLevel && (
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                  style={{
                    color: getRarityColor(highestLevel).ring,
                    borderColor: `${getRarityColor(highestLevel).ring}40`,
                    backgroundColor: `${getRarityColor(highestLevel).ring}10`
                  }}
                >
                  {getRarityLabel(highestLevel)}
                </span>
              )}
            </div>

            {isDemo && (
              <p className="text-text-secondary text-sm mb-3">{demoCandidateProfile.title}</p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">emoji_events</span>
                {allBadges.length} {allBadges.length === 1 ? 'reto completado' : 'retos completados'}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">business</span>
                {uniqueCompanies} {uniqueCompanies === 1 ? 'empresa' : 'empresas'}
              </span>
              {profile.avgScore > 0 && (
                <span className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">grade</span>
                  Score promedio: {profile.avgScore}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
            }}
            className="px-4 py-2 border border-cancha-border rounded-lg text-text-secondary text-sm font-medium hover:text-text-primary hover:border-cancha-border-light transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">share</span>
            Compartir perfil
          </button>
        </div>
      </div>

      {/* No badges state */}
      {allBadges.length === 0 && (
        <div className="text-center py-16 bg-cancha-surface border border-cancha-border rounded-2xl">
          <span className="material-symbols-outlined text-5xl text-text-muted mb-4 block">military_tech</span>
          <h3 className="font-display font-bold text-xl text-text-primary mb-2">Sin credenciales aún</h3>
          <p className="text-text-secondary mb-6">Completa tu primer reto para ganar tu primera credencial.</p>
          <Link to="/retos" className="inline-flex items-center gap-2 px-6 py-3 bg-cancha-green text-cancha-dark rounded-xl font-bold">
            Ver retos disponibles
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      )}

      {/* Badges Grid */}
      {allBadges.length > 0 && (
        <section className="mb-8">
          <h2 className="font-display font-bold text-xl text-text-primary mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-cancha-green text-[24px]">military_tech</span>
            Mis Credenciales
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {badgeImages.map((badge, i) => (
              <div
                key={badge.id}
                className="group bg-cancha-surface border border-cancha-border rounded-2xl p-4 hover-lift cursor-pointer text-center animate-badge-appear"
                style={{ animationDelay: `${i * 0.1}s` }}
                title={badge.challengeTitle}
              >
                <img
                  src={badge.src}
                  alt={`Badge ${badge.companyName} - ${badge.level}`}
                  className="w-full max-w-[140px] mx-auto group-hover:scale-105 transition-transform"
                  loading="lazy"
                />
                <p className="text-text-primary text-xs font-semibold mt-3 truncate">{badge.challengeTitle}</p>
                <p className="text-text-muted text-[10px] font-mono mt-1">
                  Score: {badge.score} · {new Date(badge.issuedAt).toLocaleDateString('es-PE')}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillCounts.length > 0 && (
        <section className="mb-8">
          <h2 className="font-display font-bold text-xl text-text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-warning text-[24px]">psychology</span>
            Habilidades demostradas
          </h2>
          <div className="flex flex-wrap gap-2">
            {skillCounts.map(([skill, count]) => (
              <span
                key={skill}
                className="px-4 py-2 bg-cancha-surface border border-cancha-border rounded-xl text-text-secondary font-medium"
                style={{ fontSize: `${Math.min(16, 12 + count * 1.5)}px` }}
              >
                {skill} ({count})
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Timeline */}
      {allBadges.length > 0 && (
        <section>
          <h2 className="font-display font-bold text-xl text-text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-info text-[24px]">timeline</span>
            Historial de retos
          </h2>
          <div className="space-y-3">
            {sortedBadges.map((badge) => {
              const company = getCompanyById(badge.companyId);
              return (
                <div key={badge.id} className="bg-cancha-surface border border-cancha-border rounded-xl p-4 flex items-center gap-4">
                  <img src={company?.logo} alt={badge.companyName} className="w-10 h-10 rounded-lg flex-shrink-0" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <p className="text-text-primary text-sm font-semibold truncate">{badge.challengeTitle}</p>
                    <p className="text-text-muted text-xs">
                      {badge.companyName} · {new Date(badge.issuedAt).toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                      style={{
                        color: getRarityColor(badge.level).ring,
                        borderColor: `${getRarityColor(badge.level).ring}40`,
                        backgroundColor: `${getRarityColor(badge.level).ring}10`
                      }}
                    >
                      {getRarityLabel(badge.level)}
                    </span>
                    <p className="text-text-muted text-[10px] font-mono mt-1">Score: {badge.score}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
