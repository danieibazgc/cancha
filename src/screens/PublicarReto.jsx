import React, { useState } from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const PublicarReto = ({ onNavigate }) => {
  const [title, setTitle] = useState('Refactorización de Microservicios AWS');
  const [skills, setSkills] = useState(['AWS', 'Node.js']);
  const [newSkill, setNewSkill] = useState('');
  const [duration, setDuration] = useState(90);
  const [spots, setSpots] = useState(50);
  const [difficulty, setDifficulty] = useState('Intermedio');
  const [problemDescription, setProblemDescription] = useState('Describe el problema técnico en detalle...');

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // Simulate saving and returning to Dashboard
    onNavigate('projects/8068769561520388150/screens/f1b175fcedfd4865a495174678b49572');
  };

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Back button */}
      <button
        onClick={() => onNavigate('projects/8068769561520388150/screens/f1b175fcedfd4865a495174678b49572')} // Back to Employer Dashboard
        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
      >
        <span className="material-symbols-outlined text-[14px]">arrow_back</span>
        Volver a Panel de Control
      </button>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Wizard Form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 4-Step Wizard Header */}
          <div className="flex items-center justify-between border-b border-outline-variant/60 pb-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs">1</span>
              <span className="text-xs font-bold hidden sm:inline">Info básica</span>
            </div>
            <div className="h-[2px] bg-outline-variant flex-grow mx-4"></div>
            <div className="flex items-center gap-2 text-primary border-b-2 border-primary pb-2">
              <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">2</span>
              <span className="text-xs font-bold hidden sm:inline">El reto</span>
            </div>
            <div className="h-[2px] bg-outline-variant flex-grow mx-4"></div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs">3</span>
              <span className="text-xs font-bold hidden sm:inline">Criterios</span>
            </div>
            <div className="h-[2px] bg-outline-variant flex-grow mx-4"></div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs">4</span>
              <span className="text-xs font-bold hidden sm:inline">Preview</span>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="font-display font-extrabold text-2xl text-secondary tracking-tighter">
              Detalles del Reto
            </h1>
            <p className="text-xs text-on-surface-variant">
              Define el problema técnico, el contexto y los requerimientos clave para los candidatos.
            </p>
          </div>

          {/* Form container */}
          <form onSubmit={handleSave} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 soft-shadow space-y-6">
            
            {/* Title */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="challenge-title">
                Título del Reto
              </label>
              <input
                type="text"
                id="challenge-title"
                required
                className="w-full p-3 bg-surface-bright border border-outline-variant rounded-lg text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-semibold"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Skills tags */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-on-surface uppercase tracking-wider">
                Habilidades Evaluadas
              </span>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold flex items-center gap-1 shadow-sm"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="material-symbols-outlined text-[14px] hover:text-red-300"
                    >
                      close
                    </button>
                  </span>
                ))}
              </div>

              {/* Add skill control */}
              <div className="flex gap-2">
                <input
                  type="text"
                  className="p-2.5 bg-surface-bright border border-outline-variant rounded-lg text-xs text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all flex-grow font-semibold"
                  placeholder="Agregar habilidad (ej: Docker, Python)..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="font-bold text-xs uppercase"
                  onClick={handleAddSkill}
                >
                  Agregar
                </Button>
              </div>
            </div>

            {/* Problem Description */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="problem-desc">
                Descripción del Problema Técnico
              </label>
              <textarea
                id="problem-desc"
                rows="4"
                className="w-full p-3 bg-surface-bright border border-outline-variant rounded-lg text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all leading-relaxed"
                value={problemDescription}
                onChange={(e) => setProblemDescription(e.target.value)}
              />
            </div>

            {/* Duration & Spots Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <span className="block text-xs font-bold text-on-surface uppercase tracking-wider">
                  Duración Máxima
                </span>
                <div className="flex bg-surface-container p-1 rounded-lg border border-outline-variant/40">
                  {[60, 90, 120].map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${
                        duration === d
                          ? 'bg-white text-primary soft-shadow'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                      onClick={() => setDuration(d)}
                    >
                      {d} min
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="challenge-spots">
                  Cupos
                </label>
                <input
                  type="number"
                  id="challenge-spots"
                  required
                  min="5"
                  className="w-full p-3 bg-surface-bright border border-outline-variant rounded-lg text-sm text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-semibold"
                  value={spots}
                  onChange={(e) => setSpots(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Difficulty Level */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-on-surface uppercase tracking-wider">
                Nivel de Dificultad
              </span>
              <div className="grid grid-cols-3 gap-4">
                {['Básico', 'Intermedio', 'Avanzado'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all font-bold text-xs ${
                      difficulty === lvl
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-outline-variant/60 hover:border-primary text-on-surface-variant'
                    }`}
                    onClick={() => setDifficulty(lvl)}
                  >
                    <span className="material-symbols-outlined text-lg">
                      {lvl === 'Básico' ? 'fitness_center' : lvl === 'Intermedio' ? 'psychology' : 'local_fire_department'}
                    </span>
                    <span>{lvl}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Form actions */}
            <div className="pt-4 border-t border-outline-variant/60 flex justify-between items-center">
              <Button
                variant="ghost"
                className="font-bold text-xs uppercase"
                onClick={() => onNavigate('projects/8068769561520388150/screens/f1b175fcedfd4865a495174678b49572')}
              >
                Cancelar
              </Button>
              
              <Button
                type="submit"
                variant="primary"
                className="font-bold text-xs uppercase tracking-wider px-6 shadow-md hover-lift"
              >
                Guardar y Publicar Reto
              </Button>
            </div>

          </form>

        </div>

        {/* Right Side: Live preview */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
            Vista Previa de la Tarjeta de Reto
          </h2>

          <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-xl p-stack-md soft-shadow transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-primary text-xs">
                  IBK
                </div>
                <div>
                  <p className="text-[10px] font-bold text-on-surface-variant leading-tight">Interbank</p>
                  <p className="text-xs font-extrabold text-primary leading-tight">{difficulty}</p>
                </div>
              </div>
              <div className="bg-surface-variant px-2 py-1 rounded text-on-surface font-bold text-[10px] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">timer</span> {duration}m
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-on-surface mb-2 line-clamp-2">
              {title || 'Título del reto'}
            </h3>
            
            <p className="text-xs text-on-surface-variant mb-4 line-clamp-2 leading-relaxed">
              {problemDescription || 'Escribe la descripción en el formulario...'}
            </p>

            <div className="flex flex-wrap gap-1 mb-4">
              {skills.map((skill, index) => (
                <Badge key={index} variant="grey" className="text-[9px]">
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="w-full bg-surface-variant rounded-full h-1.5 mb-2">
              <div className="bg-primary h-1.5 rounded-full w-0"></div>
            </div>
            <p className="text-[9px] text-on-surface-variant text-right font-medium">0/{spots} cupos</p>
          </div>

          <div className="border-l-4 border-primary bg-[#F0F4FF] p-4 rounded-r-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-[20px]">auto_awesome</span>
              <span className="font-display font-bold text-xs text-primary uppercase tracking-wider">Sugerencia IA</span>
            </div>
            <p className="text-xs text-on-surface leading-relaxed">
              Los retos que requieren de 2 a 3 habilidades precisas (ej: AWS, Node.js) experimentan un 45% más de entregas completas de alta calidad.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default PublicarReto;
