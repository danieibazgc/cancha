import React from 'react';
import Badge from './Badge';

/**
 * Reusable ChallengeCard component representing professional challenges.
 */
export const ChallengeCard = ({
  challenge, // { id, title, company, companyLogo, difficulty, duration, skills, xp, filledCupos, totalCupos, status }
  onClick,
  className = ''
}) => {
  const {
    title,
    company,
    difficulty, // 'Básico' | 'Intermedio' | 'Avanzado'
    duration,
    skills = [],
    xp = 100,
    filledCupos = 0,
    totalCupos = 50,
    status = 'active'
  } = challenge;

  const difficultyColors = {
    'Básico': 'text-slate-600',
    'Intermedio': 'text-primary',
    'Avanzado': 'text-error'
  };

  const difficultyIcons = {
    'Básico': 'fitness_center',
    'Intermedio': 'psychology',
    'Avanzado': 'local_fire_department'
  };

  const progressPercent = Math.min(100, Math.round((filledCupos / totalCupos) * 100));

  return (
    <article
      onClick={onClick}
      className={`bg-surface-container-lowest border-2 border-outline-variant hover:border-primary rounded-xl p-stack-md soft-shadow transition-all duration-300 group cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(13,13,43,0.12)] ${className}`}
      style={{ contentVisibility: 'auto' }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container/10 border border-outline-variant flex items-center justify-center relative font-display font-bold text-primary">
            {company ? company.charAt(0) : 'C'}
            {/* Premium Gold Tier Indicator */}
            {difficulty === 'Avanzado' && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-500 rounded-full border-2 border-surface-container-lowest flex items-center justify-center">
                <span className="material-symbols-outlined text-[8px] text-white font-bold">star</span>
              </div>
            )}
          </div>
          <div>
            <p className="font-semibold text-xs text-on-surface-variant leading-tight">{company || 'Empresa'}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className={`material-symbols-outlined text-[14px] ${difficultyColors[difficulty]}`}>
                {difficultyIcons[difficulty] || 'star'}
              </span>
              <span className={`text-xs font-bold ${difficultyColors[difficulty]}`}>{difficulty}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="bg-surface-container-low px-2 py-1 rounded text-on-surface-variant font-bold text-xs flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">timer</span> {duration}m
          </div>
          <span className="text-xs font-bold text-amber-500 tracking-wider">+{xp} XP</span>
        </div>
      </div>

      <h3 className="font-display font-bold text-lg text-on-surface mb-2 group-hover:text-primary transition-colors line-clamp-2">
        {title}
      </h3>
      
      <p className="text-xs text-on-surface-variant mb-4 line-clamp-2">
        Demuestra tu dominio técnico resolviendo este reto real diseñado por los expertos de la industria.
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {skills.map((skill, index) => (
          <Badge key={index} variant="grey">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="mt-auto pt-3 border-t border-outline-variant/50">
        <div className="flex justify-between items-center text-xs text-on-surface-variant mb-1.5 font-medium">
          <span>Cupos disponibles</span>
          <span>{filledCupos}/{totalCupos}</span>
        </div>
        <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-primary h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </article>
  );
};

export default ChallengeCard;
