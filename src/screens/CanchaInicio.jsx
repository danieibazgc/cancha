import React from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const CanchaInicio = ({ onNavigate }) => {
  return (
    <div className="bg-background text-on-surface w-full min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary to-background pt-20 pb-16 px-gutter text-center border-b border-outline-variant/30">
        {/* Animated backdrop grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0600c80d_1px,transparent_1px),linear-gradient(to_bottom,#0600c80d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <Badge variant="oro" icon="military_tech" className="mx-auto uppercase tracking-widest text-xs font-extrabold px-4 py-1.5 shadow-md">
            El nexo de talento élite de Latinoamérica
          </Badge>
          
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tighter leading-none">
            Cancha: Tu Talento <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-primary-container via-indigo-300 to-white bg-clip-text text-transparent">Habla por Ti</span>
          </h1>
          
          <p className="text-body-lg text-slate-300 max-w-2xl mx-auto font-medium">
            Desafía tus límites de codificación. Resuelve retos reales diseñados por empresas de élite, obtén retroalimentación con inteligencia artificial y califica directamente para empleos globales.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto font-bold uppercase tracking-wider py-3.5 px-8 hover-lift"
              onClick={() => onNavigate('projects/8068769561520388150/screens/19d81187c6b94222b7d7c48eb373d221')} // Explorar Retos
            >
              Explorar Retos Activos
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10"
              onClick={() => onNavigate('projects/8068769561520388150/screens/f1b175fcedfd4865a495174678b49572')} // Panel Empleador
            >
              Soy Reclutador
            </Button>
          </div>
        </div>
      </section>

      {/* Two-Sided Value Cards */}
      <section className="py-12 px-gutter max-w-container-max mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
          {/* Candidate Value Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 soft-shadow hover-glow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">sports_esports</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-secondary">Para Desarrolladores</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Olvídate de los currículums vacíos. Demuestra tu calibre técnico en AWS, Node.js y algoritmos. Compite en "Canchas" interactivas con ranking global y gana credenciales acreditadas de Oro, Plata y Platino que avalan tu talento directamente ante empresas patrocinadoras.
              </p>
            </div>
            <ul className="space-y-2 text-xs font-semibold text-on-surface-variant pt-4 border-t border-outline-variant">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[16px]">check_circle</span>
                Retos prácticos basados en escenarios reales de startups y bancos.
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[16px]">check_circle</span>
                Retroalimentación instantánea de Cancha AI con refactorización de código.
              </li>
            </ul>
          </div>

          {/* Employer Value Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 soft-shadow hover-glow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
                <span className="material-symbols-outlined text-3xl">token</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl text-secondary">Para Reclutadores</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Reduce el tiempo de contratación en un 60%. Crea desafíos técnicos específicos en nuestra plataforma en menos de 5 minutos, obtenga reportes automatizados de seguridad y optimización generados por nuestra IA y revise el código de sus postulantes en un dashboard interactivo de alta precisión.
              </p>
            </div>
            <ul className="space-y-2 text-xs font-semibold text-on-surface-variant pt-4 border-t border-outline-variant">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500 text-[16px]">check_circle</span>
                Creador de retos wizard guiado por inteligencia artificial.
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500 text-[16px]">check_circle</span>
                Métricas de desempeño técnico 100% validadas sin sesgo cognitivo.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Gamified Levels Showcase */}
      <section className="bg-surface-container py-12 px-gutter border-y border-outline-variant/60">
        <div className="max-w-container-max mx-auto w-full text-center space-y-8">
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="font-display font-extrabold text-3xl text-secondary">El Ecosistema de Tiers</h2>
            <p className="text-sm text-on-surface-variant">Gana retos para desbloquear medallas exclusivas de nivel profesional</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col items-center space-y-2 soft-shadow">
              <Badge variant="bronce" icon="military_tech">Tier Bronce</Badge>
              <p className="text-xs text-on-surface-variant font-medium pt-2">Habilidades básicas y primeros pasos</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col items-center space-y-2 soft-shadow">
              <Badge variant="plata" icon="military_tech">Tier Plata</Badge>
              <p className="text-xs text-on-surface-variant font-medium pt-2">Proyectos funcionales con buenas prácticas</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col items-center space-y-2 soft-shadow">
              <Badge variant="oro" icon="stars">Tier Oro</Badge>
              <p className="text-xs text-on-surface-variant font-medium pt-2">Optimización y estándares de alta seguridad</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col items-center space-y-2 soft-shadow">
              <Badge variant="platino" icon="auto_awesome">Tier Platino</Badge>
              <p className="text-xs text-on-surface-variant font-medium pt-2">Liderazgo y el 1% élite de LATAM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials/Metrics Section */}
      <section className="py-12 px-gutter max-w-container-max mx-auto w-full space-y-8">
        <div className="flex flex-col md:flex-row gap-8 items-center bg-secondary text-white rounded-2xl p-8 md:p-12 soft-shadow relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
          
          <div className="flex-shrink-0 w-24 h-24 rounded-full overflow-hidden border-4 border-primary-container shadow-2xl relative z-10">
            <img
              alt="Testimonio de Valeria Mendoza"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFsxVRhcT4yOCz7O7inK_lFwABe6glPTMF_P0GnG3O_qPCJBOcC2Xt9cKa7B15BsoXna_vfSqbQIZ3BgiYSr1dQlEq4O15HFdmX1ZtqGozqyeCX5JCK_NWUoQnvjkDZiqC_BopLaF_rVHGmT1O6nXcB6SuK3t3Ns8h-dszxuTB71k68Vc8345Y5iMpY9y8KpOjrjhot4Nvh0o6y9hq0502JqznuRol6Bdtvk8l5y-Txs6Kdj03N1qIkxLf_7NU-AzpbMJgVMCU_Qw"
            />
          </div>
          
          <div className="space-y-4 relative z-10">
            <span className="text-primary-container text-xs font-bold uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full">Testimonio de Éxito</span>
            <p className="font-display font-bold text-lg md:text-xl italic leading-relaxed text-slate-100">
              "Resolver el reto de AWS de Interbank fue desafiante pero la IA de Cancha me dio recomendaciones de código exactas. Al completar el reto con Tier Oro, fui contactada por el equipo de TI en menos de 48 horas y hoy trabajo como Lead Developer."
            </p>
            <div>
              <h4 className="font-display font-bold text-base text-white">Valeria Mendoza</h4>
              <p className="text-xs text-slate-300">Lead Cloud Engineer @ Interbank Latam</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CanchaInicio;
