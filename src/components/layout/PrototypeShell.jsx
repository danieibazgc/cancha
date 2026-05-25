import React, { useState, useEffect } from 'react';
import Button from '../common/Button';

export const PrototypeShell = ({
  children,
  activeScreen,
  onScreenChange,
  screens
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeRole, setActiveRole] = useState('candidate'); // 'candidate' | 'employer'

  // Filter screens by role for organization
  const candidateScreens = screens.filter(s => s.role === 'candidate');
  const employerScreens = screens.filter(s => s.role === 'employer');

  // Close sidebar on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectScreen = (screenId) => {
    onScreenChange(screenId);
    setIsSidebarOpen(false);
  };

  const getScreenTitle = () => {
    const screen = screens.find(s => s.id === activeScreen);
    return screen ? screen.title : 'Cancha';
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      {/* Skip Navigation Link for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded-md z-[100] font-semibold">
        Saltar al contenido principal
      </a>

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 h-16 bg-surface/85 backdrop-blur-md border-b border-outline-variant/60 px-6 flex justify-between items-center soft-shadow">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => setIsSidebarOpen(true)}
            ariaLabel="Abrir menú de navegación"
            className="flex items-center justify-center p-2 text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined font-bold text-2xl">menu</span>
          </Button>
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-extrabold text-primary tracking-tighter select-none">CANCHA</span>
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 hidden sm:inline-block">PROTOTIPO</span>
          </div>
        </div>

        {/* Current Screen Indicator in middle (desktop) */}
        <div className="hidden md:block">
          <h2 className="font-display font-bold text-sm text-secondary tracking-wide uppercase bg-surface-container-low px-4 py-1.5 rounded-full border border-outline-variant/30">
            {getScreenTitle()}
          </h2>
        </div>

        {/* Role Toggle Switch & User Profile */}
        <div className="flex items-center gap-4">
          <div className="flex bg-surface-container p-1 rounded-full border border-outline-variant/50 max-w-fit">
            <button
              onClick={() => setActiveRole('candidate')}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
                activeRole === 'candidate'
                  ? 'bg-primary text-white soft-shadow'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
              aria-pressed={activeRole === 'candidate'}
            >
              <span className="material-symbols-outlined text-[14px]">school</span>
              <span className="hidden xs:inline">Talento</span>
            </button>
            <button
              onClick={() => setActiveRole('employer')}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
                activeRole === 'employer'
                  ? 'bg-primary text-white soft-shadow'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
              aria-pressed={activeRole === 'employer'}
            >
              <span className="material-symbols-outlined text-[14px]">work</span>
              <span className="hidden xs:inline">Empresa</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <img
              alt="Avatar de usuario de prueba"
              className="w-8 h-8 rounded-full border border-outline-variant bg-surface-container-high"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2_zzaLzDh4L_najd5AxMGx7TlUUq2AcqFbXpGwRC6GJWd6n-bTKlqMiJ2M-5gm2AVF3Wm4sk_R8LnKrN3HDFrINx8NxWbiXu_depgqadOcCusxHoFTmWS4BEZBLIzCBPAlF_d4iMTCgOxJHtQY-rBhtMUDjZ0eHxuZ-xhLc10O8nfT1gAEw-UEvt_QRLjJCs9wPcZtJJVqYuX6aLfPr0YiOyRdyvCLw83UZfCDgCwPHpS8XRlRJXuytV1Ut2-7DogxgOJsf-jTeo"
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" className="flex-grow pt-16 min-h-screen flex flex-col focus:outline-none" tabIndex="-1">
        {children}
      </main>

      {/* Navigation Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-secondary/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Navigation Drawer Content */}
      <nav
        className={`fixed top-0 left-0 w-80 h-full bg-surface-container-lowest border-r border-outline-variant shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Panel de navegación del prototipo"
      >
        <div className="p-6 border-b border-outline-variant flex justify-between items-center">
          <div>
            <h3 className="font-display font-bold text-lg text-primary select-none">Explorar Prototipo</h3>
            <p className="text-xs text-on-surface-variant">Cambia de pantalla con un clic</p>
          </div>
          <Button variant="icon" onClick={() => setIsSidebarOpen(false)} ariaLabel="Cerrar panel de navegación">
            <span className="material-symbols-outlined">close</span>
          </Button>
        </div>

        <div className="flex-grow overflow-y-auto px-4 py-6 space-y-6">
          {/* Candidate Screens Section */}
          <div className="space-y-2">
            <h4 className="px-3 text-[10px] font-bold tracking-widest text-on-surface-variant/80 uppercase flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[14px] text-primary">school</span>
              Vista Candidato (Talento)
            </h4>
            <div className="space-y-1">
              {candidateScreens.map((s) => (
                <button
                  key={s.id}
                  onClick={() => selectScreen(s.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-3 transition-colors ${
                    activeScreen === s.id
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface border border-transparent'
                  }`}
                  aria-current={activeScreen === s.id ? 'page' : undefined}
                >
                  <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                  <span className="truncate">{s.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Employer Screens Section */}
          <div className="space-y-2">
            <h4 className="px-3 text-[10px] font-bold tracking-widest text-on-surface-variant/80 uppercase flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[14px] text-primary">work</span>
              Vista Empleador (Empresa)
            </h4>
            <div className="space-y-1">
              {employerScreens.map((s) => (
                <button
                  key={s.id}
                  onClick={() => selectScreen(s.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-3 transition-colors ${
                    activeScreen === s.id
                      ? 'bg-primary/10 text-primary border border-primary/20'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface border border-transparent'
                  }`}
                  aria-current={activeScreen === s.id ? 'page' : undefined}
                >
                  <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                  <span className="truncate">{s.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-outline-variant bg-surface-container-low text-[10px] text-on-surface-variant font-medium flex justify-between">
          <span>Google DeepMind Pair Programming</span>
          <span>v1.0.0</span>
        </div>
      </nav>
    </div>
  );
};

export default PrototypeShell;
