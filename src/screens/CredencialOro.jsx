import React, { useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const CredencialOro = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('https://cancha.la/verify/credential/gold-ibk-valeria');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6 flex flex-col justify-center relative overflow-hidden">
      
      {/* Background glowing particles simulation (Aesthetic WOW element) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Back navigation */}
      <div className="relative z-10 flex justify-between items-center w-full">
        <button
          onClick={() => onNavigate('projects/8068769561520388150/screens/979fca2b56f444d2a156deb3a602ea2d')} // Back to AI feedback
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <span className="material-symbols-outlined text-[14px]">arrow_back</span>
          Volver a Feedback de Cancha AI
        </button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onNavigate('projects/8068769561520388150/screens/a5e10f59e6654eb6801960b7c1df89bf')} // Go to Valeria Mendoza Profile
        >
          Ver Mi Perfil
        </Button>
      </div>

      {/* Main celebrate wrapper */}
      <div className="relative z-10 max-w-lg mx-auto w-full text-center space-y-8 py-6">
        
        {/* Celebration Title */}
        <div className="space-y-2">
          <Badge variant="oro" icon="military_tech" className="uppercase tracking-widest text-xs font-bold px-4 py-1">
            CREDENCIAL ACREDITADA
          </Badge>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-secondary tracking-tighter leading-none">
            ¡Has ganado tu <br />
            <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">Credencial de Oro</span>!
          </h1>
          <p className="text-sm text-on-surface-variant max-w-sm mx-auto pt-1 leading-relaxed">
            Tu solución ha sido verificada criptográficamente e inscrita en nuestra blockchain de habilidades.
          </p>
        </div>

        {/* The Golden Credential Card (Physical Medal Stamp Effect) */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-8 soft-shadow border border-amber-500/30 relative overflow-hidden flex flex-col items-center justify-between min-h-[400px] shadow-[0_20px_50px_rgba(245,166,35,0.15)] animate-lift">
          {/* Subtle overlay lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
          
          {/* Badge Top Header */}
          <div className="w-full flex justify-between items-center relative z-10 text-[10px] uppercase font-bold tracking-widest text-amber-500/80">
            <span>CANCHA PLATFORM</span>
            <span>VERIFIED ID: 8068-1F86</span>
          </div>

          {/* Stamped Medallion */}
          <div className="my-8 relative z-10 flex items-center justify-center">
            {/* Outer Ring */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-yellow-500 via-amber-400 to-orange-600 p-1 flex items-center justify-center shadow-lg relative animate-pulse">
              <div className="absolute inset-0.5 rounded-full border border-white/30" />
              {/* Inner Medal Ring */}
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center flex-col relative">
                <span className="material-symbols-outlined text-[54px] text-amber-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
                  military_tech
                </span>
                <span className="text-[8px] font-extrabold text-amber-400/90 tracking-widest uppercase mt-0.5">
                  TIER ORO
                </span>
              </div>
            </div>
          </div>

          {/* Badge Credential Content */}
          <div className="space-y-2 relative z-10 w-full">
            <h3 className="font-display font-extrabold text-lg text-white leading-tight">
              AWS Microservices Specialist
            </h3>
            <p className="text-xs text-slate-300 font-semibold tracking-wide">
              Otorgado a: <span className="text-amber-400">Valeria Mendoza</span>
            </p>
            <div className="h-[1px] bg-slate-800/80 w-full my-3" />
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-medium">
              <span>Sponsor: Interbank Latam</span>
              <span>Fecha: 24 May 2026</span>
            </div>
          </div>
        </div>

        {/* Share and Action Buttons */}
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              size="md"
              className="flex-1 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              onClick={handleCopy}
            >
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
              {copied ? '¡Copiado!' : 'Copiar Enlace'}
            </Button>
            
            <Button
              variant="secondary"
              size="md"
              className="flex-1 font-bold text-xs bg-[#0077b5] text-white hover:opacity-95 uppercase tracking-wider flex items-center justify-center gap-2 border-none"
              onClick={() => window.open('https://linkedin.com')}
            >
              <span className="material-symbols-outlined text-[16px]">share</span>
              Compartir en LinkedIn
            </Button>
          </div>
          
          {copied && (
            <div className="text-xs text-amber-600 font-bold bg-amber-500/10 p-2 rounded-lg border border-amber-500/20 max-w-fit mx-auto transition-opacity duration-300">
              ¡Enlace de verificación copiado al portapapeles!
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default CredencialOro;
