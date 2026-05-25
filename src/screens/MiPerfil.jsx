import React from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { mockCandidateProfile } from '../data/mockData';

export const MiPerfil = ({ onNavigate }) => {
  const { name, role, level, xp, xpNextLevel, badges, skills, portfolio } = mockCandidateProfile;
  const progressPercent = Math.round((xp / xpNextLevel) * 100);

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Upper Profile Brief Card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 soft-shadow flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left relative overflow-hidden">
        {/* Iridescent background splash */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none" />

        {/* User image with tier glow */}
        <div className="flex-shrink-0 w-24 h-24 rounded-full overflow-hidden border-4 border-amber-500 shadow-xl relative animate-lift">
          <img
            alt={`Foto de perfil de ${name}`}
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFsxVRhcT4yOCz7O7inK_lFwABe6glPTMF_P0GnG3O_qPCJBOcC2Xt9cKa7B15BsoXna_vfSqbQIZ3BgiYSr1dQlEq4O15HFdmX1ZtqGozqyeCX5JCK_NWUoQnvjkDZiqC_BopLaF_rVHGmT1O6nXcB6SuK3t3Ns8h-dszxuTB71k68Vc8345Y5iMpY9y8KpOjrjhot4Nvh0o6y9hq0502JqznuRol6Bdtvk8l5y-Txs6Kdj03N1qIkxLf_7NU-AzpbMJgVMCU_Qw"
          />
        </div>

        <div className="flex-grow space-y-4">
          <div className="space-y-1">
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <h1 className="font-display font-extrabold text-2xl text-secondary">{name}</h1>
              <Badge variant="oro" icon="stars" className="self-center md:self-auto text-[10px]">
                TOP 1% LATAM
              </Badge>
            </div>
            <p className="text-sm text-on-surface-variant font-semibold">{role}</p>
            <p className="text-xs text-on-surface-variant/80">Lima, Perú • Disponible para ofertas remotas globales</p>
          </div>

          {/* XP Progress and Level */}
          <div className="max-w-md space-y-1.5 pt-2">
            <div className="flex justify-between text-xs font-bold text-on-surface-variant">
              <span>NIVEL {level}</span>
              <span>{xp.toLocaleString()} / {xpNextLevel.toLocaleString()} XP</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-2.5 overflow-hidden border border-outline-variant/30">
              <div
                className="bg-gradient-to-r from-primary to-primary-container h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-shrink-0 pt-4 md:pt-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('projects/8068769561520388150/screens/ea6a1bb7e99e42e68f7ea2173bb7d072')} // Go to gold badge
          >
            Ver Certificados Acreditados
          </Button>
        </div>
      </div>

      {/* Grid containing Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Badges & Credentials */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider border-b border-outline-variant/60 pb-2">
              Credenciales Verificadas
            </h3>
            
            <div className="space-y-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 transition-colors cursor-pointer"
                  onClick={() => badge.tier === 'oro' && onNavigate('projects/8068769561520388150/screens/ea6a1bb7e99e42e68f7ea2173bb7d072')} // Go to gold badge
                >
                  <div className="w-10 h-10 rounded-full bg-slate-900 border border-amber-500/30 flex items-center justify-center font-display font-extrabold text-xs text-amber-500">
                    {badge.logo}
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-xs font-bold text-on-surface truncate leading-tight">
                      {badge.name}
                    </h4>
                    <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                      Emitido por: {badge.company}
                    </p>
                  </div>
                  <Badge variant={badge.tier} className="text-[9px] px-2 py-0.5 leading-none">
                    {badge.tier}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Skill levels & Portfolio */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tech skills breakdown */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider border-b border-outline-variant/60 pb-2">
              Dominio Tecnológico Analizado
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-on-surface">
                    <span>{skill.name}</span>
                    <span className="text-primary">{skill.xp}%</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-primary h-1.5 rounded-full"
                      style={{ width: `${skill.xp}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio solved challenges */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider border-b border-outline-variant/60 pb-2">
              Historial en la "Cancha"
            </h3>

            <div className="divide-y divide-outline-variant/50">
              {portfolio.map((project, index) => (
                <div key={index} className="py-4 first:pt-0 last:pb-0 flex justify-between items-center">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-on-surface hover:text-primary transition-colors cursor-pointer" onClick={() => onNavigate('projects/8068769561520388150/screens/1baed8113d0c40958f517905331ce56d')}>
                      {project.title}
                    </h4>
                    <p className="text-[10px] text-on-surface-variant font-medium">
                      Scoring de Cancha AI: {project.score > 0 ? `${project.score}/100` : 'Pendiente de evaluación'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={project.status === 'Completado' ? 'oro' : 'grey'} className="text-[10px]">
                      {project.status}
                    </Badge>
                    {project.score > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs font-bold text-primary px-3 py-1 hover:bg-primary/5"
                        onClick={() => onNavigate('projects/8068769561520388150/screens/979fca2b56f444d2a156deb3a602ea2d')} // Go to feedback
                      >
                        Ver Feedback
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default MiPerfil;
