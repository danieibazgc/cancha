import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { categories, difficulties } from '../data/challenges';
import { getCompanyById } from '../data/companies';
import useStore from '../store/useStore';
import { usePitchStore } from '../store/pitchStore';

const difficultyColors = {
  basico: { bg: 'bg-success/10', text: 'text-success', border: 'border-success/20' },
  intermedio: { bg: 'bg-warning/10', text: 'text-warning', border: 'border-warning/20' },
  avanzado: { bg: 'bg-error/10', text: 'text-error', border: 'border-error/20' },
};

function ChallengeCard({ challenge }) {
  const company = getCompanyById(challenge.companyId);
  const isChallengeCompleted = useStore(s => s.isChallengeCompleted);
  const completed = isChallengeCompleted(challenge.id);
  const dc = difficultyColors[challenge.difficulty] || difficultyColors.basico;
  const { pitchMode } = usePitchStore();

  return (
    <Link
      to={`/retos/${challenge.id}`}
      className={`block bg-cancha-surface border rounded-2xl p-6 hover-lift hover-glow-green group relative overflow-hidden transition-all duration-300 ${pitchMode ? 'border-cancha-green/20 hover:border-cancha-green/45' : 'border-cancha-border'}`}
    >
      {completed && (
        <div className="absolute top-3 right-3 px-2 py-1 bg-cancha-green/10 border border-cancha-green/20 rounded-full text-cancha-green text-[10px] font-bold flex items-center gap-1">
          <span className="material-symbols-outlined text-[12px]">check_circle</span>
          Completado
        </div>
      )}

      {pitchMode && (
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-cancha-green/10 border border-cancha-green/30 rounded text-[9px] font-mono font-bold text-cancha-green">
          CAC: $0 Orgánico
        </div>
      )}

      {/* Company */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={company?.logo}
          alt={challenge.companyName}
          className="w-10 h-10 rounded-xl"
          loading="lazy"
        />
        <div>
          <p className="text-text-primary text-sm font-semibold">{challenge.companyName}</p>
          <p className="text-text-muted text-xs">{company?.industry}</p>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-base text-text-primary mb-3 leading-snug group-hover:text-cancha-green transition-colors line-clamp-2">
        {challenge.title}
      </h3>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {challenge.skills.map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-1 bg-cancha-dark border border-cancha-border rounded-full text-[11px] text-text-secondary font-medium"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-text-muted pt-3 border-t border-cancha-border/50">
        <span className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">schedule</span>
          {challenge.durationMinutes} min
        </span>
        <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${dc.bg} ${dc.text} ${dc.border} border font-medium`}>
          {challenge.difficulty === 'basico' ? 'Básico' : challenge.difficulty === 'intermedio' ? 'Intermedio' : 'Avanzado'}
        </span>
        <span className="flex items-center gap-1 ml-auto">
          <span className="material-symbols-outlined text-[14px]">group</span>
          {challenge.totalSubmissions}
        </span>
      </div>
    </Link>
  );
}

export default function ChallengesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const challenges = useStore(s => s.challenges);
  const { pitchMode } = usePitchStore();

  const filteredChallenges = useMemo(() => {
    return challenges.filter(c => {
      if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
      if (selectedDifficulty !== 'all' && c.difficulty !== selectedDifficulty) return false;
      return true;
    });
  }, [selectedCategory, selectedDifficulty]);

  return (
    <div id="challenges-feed" className="animate-page-enter max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {pitchMode && (
        <div className="bg-cancha-surface/90 border border-cancha-green/30 rounded-2xl p-5 mb-8 glass-dark animate-page-enter">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20 shrink-0">
              <span className="material-symbols-outlined text-cancha-green text-3xl">psychology</span>
            </div>
            <div className="space-y-2">
              <h4 className="font-display font-black text-sm text-text-primary uppercase tracking-wide flex items-center gap-2">
                La Solución: Incentivo Bilateral
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                Cancha reduce la fatiga de postulación. Un ATS tradicional retiene solo el <strong className="text-text-primary">15%</strong> de aplicantes; en Cancha, la tasa de completación de retos alcanza el <strong className="text-text-primary">68%</strong> gracias a la motivación intrínseca del coleccionismo y la recompensa inmediata en feedback de IA.
              </p>
              <div className="flex flex-wrap gap-3 text-xs pt-1">
                <span className="text-text-muted">💡 <strong>Incentivo:</strong> Badges oficiales emitidos por empresas conocidas.</span>
                <span className="text-text-muted">⚡ <strong>Métrica:</strong> 68% Tasa de completación.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-2">
          Explorar Retos
        </h1>
        <p className="text-text-secondary">
          Elige un reto, demuestra tus habilidades y gana tu credencial verificable.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4 mb-8">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                selectedCategory === cat.id
                  ? 'bg-cancha-green/10 text-cancha-green border border-cancha-green/20'
                  : 'bg-cancha-surface border border-cancha-border text-text-secondary hover:text-text-primary hover:border-cancha-border-light'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Difficulty filter */}
        <div className="flex gap-2">
          {difficulties.map((diff) => (
            <button
              key={diff.id}
              onClick={() => setSelectedDifficulty(diff.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedDifficulty === diff.id
                  ? 'bg-text-primary text-cancha-dark'
                  : 'bg-cancha-surface border border-cancha-border text-text-secondary hover:text-text-primary'
              }`}
            >
              {diff.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-text-muted text-sm mb-6">
        {filteredChallenges.length} {filteredChallenges.length === 1 ? 'reto disponible' : 'retos disponibles'}
      </p>

      {/* Challenge Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </div>

      {filteredChallenges.length === 0 && (
        <div className="text-center py-20">
          <span className="material-symbols-outlined text-5xl text-text-muted mb-4 block">search_off</span>
          <p className="text-text-secondary">No hay retos con estos filtros.</p>
          <button
            onClick={() => { setSelectedCategory('all'); setSelectedDifficulty('all'); }}
            className="mt-4 text-cancha-green text-sm font-semibold hover:underline"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
