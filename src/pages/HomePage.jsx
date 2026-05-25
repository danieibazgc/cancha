import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { companies } from '../data/companies';
import { generateBadgeSVG, badgeSVGToDataURL } from '../services/badgeGenerator';
import { demoCandidateProfile } from '../data/submissions';
import { usePitchStore } from '../store/pitchStore';

// Demo badges for the hero section
const heroBadges = [
  { id: 'hero-1', companyName: 'Interbank', level: 'oro', companyLogo: null },
  { id: 'hero-2', companyName: 'Yape', level: 'platino', companyLogo: null },
  { id: 'hero-3', companyName: 'Rappi', level: 'plata', companyLogo: null },
  { id: 'hero-4', companyName: 'BCP', level: 'oro', companyLogo: null },
  { id: 'hero-5', companyName: 'Wally', level: 'bronce', companyLogo: null },
  { id: 'hero-6', companyName: 'Tottus', level: 'plata', companyLogo: null },
];

const stats = [
  { value: '47.7%', label: 'de jóvenes sin acceso por falta de experiencia', icon: 'block', source: 'Infobae 2025' },
  { value: '65%', label: 'de empresas con dificultad para encontrar talento', icon: 'search_off', source: 'Zety' },
  { value: '70.7%', label: 'de trabajadores peruanos en informalidad', icon: 'warning', source: 'INEI' },
  { value: '15.4%', label: 'tasa de desempleo juvenil en Lima', icon: 'trending_down', source: 'INEI 2024' },
];

const steps = [
  {
    number: '01',
    title: 'Explora retos',
    description: 'Empresas reales publican desafíos de 60-120 minutos en marketing, ventas, datos y más.',
    icon: 'explore',
    color: '#3B82F6'
  },
  {
    number: '02',
    title: 'Demuestra lo que sabes',
    description: 'Entrega tu solución y recibe feedback instantáneo de IA con score y áreas de mejora.',
    icon: 'edit_note',
    color: '#F59E0B'
  },
  {
    number: '03',
    title: 'Gana tu credencial',
    description: 'Un badge verificable con el logo de la empresa — visible para cualquier reclutador.',
    icon: 'military_tech',
    color: '#00D084'
  },
];

export default function HomePage() {
  const { pitchMode } = usePitchStore();
  const badgeImages = useMemo(() => {
    return heroBadges.map(b => {
      const svg = generateBadgeSVG(b, 140);
      return { ...b, src: badgeSVGToDataURL(svg) };
    });
  }, []);

  const demoBadgeImages = useMemo(() => {
    return demoCandidateProfile.badges.slice(0, 4).map(b => {
      const svg = generateBadgeSVG(b, 120);
      return { ...b, src: badgeSVGToDataURL(svg) };
    });
  }, []);

  return (
    <div className="animate-page-enter">
      {pitchMode && (
        <div className="bg-cancha-surface/95 border-b border-cancha-green/30 py-4 px-4 text-center glass-dark relative z-20 animate-page-enter">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20">
                <span className="material-symbols-outlined text-cancha-green text-2xl">trending_up</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wider">Métrica de Negocio (TAM)</h4>
                <p className="text-xs text-text-secondary max-w-xl">
                  Mercado Direccionable (TAM) en LATAM: <strong className="text-text-primary">$1.2 Billones USD</strong> anuales en reclutamiento de entrada. En el Perú (SOM), la informalidad juvenil alcanza el <strong className="text-text-primary">74.9%</strong>.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-cancha-green/10 text-cancha-green text-[10px] font-mono rounded border border-cancha-green/20">TAM: $1.2B USD</span>
              <span className="px-3 py-1 bg-cancha-green/10 text-cancha-green text-[10px] font-mono rounded border border-cancha-green/20">K-Factor: 1.4</span>
            </div>
          </div>
        </div>
      )}
      {/* ═══════════════════════════ HERO ═══════════════════════════ */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-cancha-dark via-cancha-surface to-cancha-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,208,132,0.12),transparent)]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,208,132,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,208,132,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cancha-green/10 border border-cancha-green/20 rounded-full text-cancha-green text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                Hackathon BCP 2026
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text-primary tracking-tight leading-[1.1]">
                Tu primer empleo empieza con lo que{' '}
                <span className="text-cancha-green">sabes hacer</span>,
                <br className="hidden sm:block" />
                no con lo que dices que sabes.
              </h1>

              <p className="text-lg text-text-secondary max-w-xl leading-relaxed">
                El <strong className="text-text-primary">47% de jóvenes</strong> en Perú no consigue empleo formal porque les piden experiencia. Cancha lo cambia: completa retos de empresas reales, recibe feedback de IA y gana credenciales verificables.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/retos"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cancha-green text-cancha-dark rounded-xl text-base font-bold hover:bg-cancha-green/90 transition-all animate-pulse-glow hover:shadow-lg hover:shadow-cancha-green/20"
                >
                  Ver retos disponibles
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </Link>
                <Link
                  to="/employer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-cancha-border text-text-secondary rounded-xl text-base font-medium hover:border-cancha-green/30 hover:text-text-primary transition-all"
                >
                  ¿Eres una empresa? Publica un reto
                </Link>
              </div>

              <p className="text-xs text-text-muted">
                Sin registro · Sin CV · Sin experiencia previa
              </p>
            </div>

            {/* Right: Badge Gallery */}
            <div className="hidden lg:flex flex-wrap justify-center gap-4 py-8">
              {badgeImages.map((badge, i) => (
                <div
                  key={badge.id}
                  className={`animate-badge-appear badge-stagger-${i + 1} hover:scale-110 transition-transform cursor-pointer`}
                  style={{ animationDelay: `${(i + 1) * 0.12}s` }}
                >
                  <img
                    src={badge.src}
                    alt={`Badge ${badge.companyName} - ${badge.level}`}
                    className="w-[120px] h-[120px] drop-shadow-lg"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ STATS ═══════════════════════════ */}
      <section id="stats-section" className={`py-20 px-4 sm:px-6 border-t transition-all duration-500 ${pitchMode ? 'border-cancha-green/30 bg-cancha-green/5' : 'border-cancha-border/50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            {pitchMode && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cancha-green/15 text-cancha-green text-[10px] font-bold uppercase rounded-full tracking-wider mb-3">
                <span className="material-symbols-outlined text-[12px]">analytics</span>
                Punto de Apertura: Problema de Señalización
              </div>
            )}
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-3">
              El problema es real
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Millones de jóvenes peruanos atrapados en un círculo vicioso: necesitan experiencia para trabajar, pero necesitan trabajar para tener experiencia.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, i) => (
              <div
                key={i}
                className={`bg-cancha-surface border rounded-2xl p-6 text-center hover-lift group transition-all duration-300 ${pitchMode ? 'border-cancha-green/30 shadow-lg shadow-cancha-green/5' : 'border-cancha-border'}`}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-error/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-error">{stat.icon}</span>
                </div>
                <div className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-2">
                  {stat.value}
                </div>
                <p className="text-text-secondary text-sm leading-snug">{stat.label}</p>
                <p className="text-text-muted text-[10px] mt-2 uppercase tracking-wider font-mono">{stat.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ HOW IT WORKS ═══════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 bg-cancha-surface/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-3">
              ¿Cómo funciona?
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Tres pasos para convertir tus habilidades en credenciales que las empresas no pueden ignorar.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                {/* Connector line (not on last item) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-cancha-border to-transparent" />
                )}

                <div className="bg-cancha-dark border border-cancha-border rounded-2xl p-8 hover-lift h-full">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${step.color}15` }}
                  >
                    <span className="material-symbols-outlined text-3xl" style={{ color: step.color }}>
                      {step.icon}
                    </span>
                  </div>

                  <span className="font-mono text-xs text-text-muted tracking-wider">{step.number}</span>
                  <h3 className="font-display font-bold text-xl text-text-primary mt-1 mb-3">{step.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ SOCIAL PROOF ═══════════════════════════ */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text-primary mb-3">
              Así se ve tu perfil después de 3 retos
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Ana García completó 5 retos en 3 semanas. Ahora tiene un portafolio de evidencia que ningún CV puede igualar.
            </p>
          </div>

          <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-8 sm:p-12 max-w-3xl mx-auto">
            {/* Profile Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cancha-green to-emerald-600 flex items-center justify-center text-cancha-dark font-display font-bold text-xl">
                AG
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-text-primary">Ana García Quispe</h3>
                <p className="text-text-secondary text-sm">5 retos completados · 4 empresas · Score promedio: 67</p>
              </div>
            </div>

            {/* Badge Grid */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {demoBadgeImages.map((badge, i) => (
                <div
                  key={badge.id}
                  className={`animate-badge-appear hover:scale-105 transition-transform`}
                  style={{ animationDelay: `${(i + 1) * 0.15}s` }}
                >
                  <img
                    src={badge.src}
                    alt={`Badge ${badge.companyName}`}
                    className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px]"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {['Marketing (2)', 'Comunicación (3)', 'Análisis de datos (1)', 'Atención al cliente (1)', 'Ventas (1)'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-cancha-dark border border-cancha-border rounded-full text-xs text-text-secondary font-medium">
                  {skill}
                </span>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/candidato/demo"
                className="inline-flex items-center gap-2 text-cancha-green text-sm font-semibold hover:underline"
              >
                Ver perfil completo de Ana
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ COMPANIES ═══════════════════════════ */}
      <section className="py-16 px-4 sm:px-6 border-t border-cancha-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-text-muted text-xs uppercase tracking-widest font-mono mb-8">Empresas que publican retos en Cancha</p>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10">
            {companies.slice(0, 7).map((company) => (
              <div
                key={company.id}
                className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
              >
                <img src={company.logo} alt={company.name} className="w-8 h-8 rounded-lg" loading="lazy" />
                <span className="text-text-secondary text-sm font-medium hidden sm:block">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ FINAL CTA ═══════════════════════════ */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-text-primary mb-6">
            Empieza ahora — sin registro,<br />sin CV, sin experiencia previa
          </h2>
          <p className="text-text-secondary text-lg mb-10 max-w-xl mx-auto">
            Tu primer reto está a un clic. Demuestra lo que sabes hacer y deja que tu trabajo hable por ti.
          </p>
          <Link
            to="/retos"
            className="inline-flex items-center gap-3 px-10 py-5 bg-cancha-green text-cancha-dark rounded-2xl text-lg font-bold hover:bg-cancha-green/90 transition-all animate-pulse-glow hover:shadow-xl hover:shadow-cancha-green/20"
          >
            Ver retos disponibles
            <span className="material-symbols-outlined text-[24px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cancha-border py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-cancha-green">🏟️</span>
            <span className="font-display font-bold text-lg text-text-primary">CANCHA</span>
            <span className="text-text-muted text-xs">© 2026</span>
          </div>
          <div className="flex gap-6 text-text-muted text-xs">
            <span>Hackathon BCP — Patronato BCP, Perú</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
