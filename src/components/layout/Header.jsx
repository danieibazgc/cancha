import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePitchStore } from '../../store/pitchStore';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { pitchMode } = usePitchStore();

  const navLinks = [
    { to: '/retos', label: 'Ver retos', icon: 'emoji_events' },
    { to: '/employer', label: '¿Eres empresa?', icon: 'business' },
    { to: '/candidato/demo', label: 'Mi perfil', icon: 'person' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16 glass-dark px-4 sm:px-6 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsMobileMenuOpen(false)}>
        <span className="text-cancha-green text-2xl">🏟️</span>
        <span className="font-display text-xl sm:text-2xl font-bold text-text-primary tracking-tighter group-hover:text-cancha-green transition-colors">
          CANCHA
        </span>
        {pitchMode && (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-cancha-green/10 border border-cancha-green/30 text-[10px] font-bold text-cancha-green tracking-wider uppercase animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-cancha-green" />
            Pitch
          </span>
        )}
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
              location.pathname === link.to || (link.to !== '/' && location.pathname.startsWith(link.to))
                ? 'text-cancha-green bg-cancha-green/10'
                : 'text-text-secondary hover:text-text-primary hover:bg-cancha-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Desktop CTA */}
      <div className="hidden md:flex items-center gap-3">
        {pitchMode && (
          <div className="text-xs text-text-secondary font-semibold bg-cancha-surface/60 border border-cancha-border px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            🏆 BCP Hackathon 2026
          </div>
        )}
        <Link
          to="/retos"
          className="px-5 py-2 bg-cancha-green text-cancha-dark rounded-lg text-sm font-bold hover:bg-cancha-green/90 transition-all hover:shadow-lg hover:shadow-cancha-green/20"
        >
          Empezar ahora →
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
      >
        <span className="material-symbols-outlined text-2xl">
          {isMobileMenuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <nav className="fixed top-16 left-0 right-0 bg-cancha-surface border-b border-cancha-border z-50 md:hidden animate-page-enter">
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-3 transition-colors ${
                    location.pathname === link.to
                      ? 'text-cancha-green bg-cancha-green/10'
                      : 'text-text-secondary hover:text-text-primary hover:bg-cancha-dark'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-cancha-border">
                <Link
                  to="/retos"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full block text-center px-5 py-3 bg-cancha-green text-cancha-dark rounded-lg text-sm font-bold"
                >
                  Empezar ahora →
                </Link>
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
