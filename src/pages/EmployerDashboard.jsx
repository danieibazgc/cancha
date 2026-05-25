import React, { useState, useMemo } from 'react';
import { demoSubmissions } from '../data/submissions';
import { getCompanyById } from '../data/companies';
import { getRarityLabel, getRarityColor } from '../services/badgeGenerator';
import useStore from '../store/useStore';
import { usePitchStore } from '../store/pitchStore';

const filterOptions = [
  { id: 'all', label: 'Todos' },
  { id: 'top', label: 'Top performers' },
  { id: 'marked', label: 'Marcados ⭐' },
];

export default function EmployerDashboard() {
  const { pitchMode } = usePitchStore();
  const [selectedChallenge, setSelectedChallenge] = useState('reto-001');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [expandedSubmission, setExpandedSubmission] = useState(null);
  
  // Modal states
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCategory, setFormCategory] = useState('marketing');
  const [formDifficulty, setFormDifficulty] = useState('intermedio');
  const [formDuration, setFormDuration] = useState(90);
  const [formSkills, setFormSkills] = useState('');
  const [formCompensation, setFormCompensation] = useState('Credencial Cancha verificable');
  const [formCriteria1, setFormCriteria1] = useState('');
  const [formCriteria2, setFormCriteria2] = useState('');
  const [formCriteria3, setFormCriteria3] = useState('');

  const { 
    challenges, 
    addChallenge, 
    candidate,
    employerMarkedCandidates, 
    markCandidateAsInteresting, 
    unmarkCandidate 
  } = useStore();

  const challenge = challenges.find(c => c.id === selectedChallenge);
  const company = challenge ? getCompanyById(challenge.companyId) : null;

  // Filter challenges to show only those belonging to Interbank
  const employerChallenges = useMemo(() => {
    return challenges.filter(c => c.companyId === 'interbank');
  }, [challenges]);

  // Combine static demo submissions with actual custom submissions from Zustand store
  const allSubmissions = useMemo(() => {
    const customSubmissions = (candidate.completedChallenges || [])
      .filter(s => s.challengeId === selectedChallenge)
      .map(s => ({
        id: s.id,
        challengeId: s.challengeId,
        candidateId: s.candidateId,
        candidateName: 'Tú (Candidato)',
        textResponse: s.textResponse,
        attachmentUrl: s.attachmentUrl,
        timeUsedMinutes: s.timeUsedMinutes,
        submittedAt: s.submittedAt,
        aiEvaluation: s.aiEvaluation,
        badge: s.badge
      }));

    if (selectedChallenge === 'reto-001') {
      return [...customSubmissions, ...demoSubmissions];
    }
    return customSubmissions;
  }, [selectedChallenge, candidate.completedChallenges]);

  const filteredSubmissions = useMemo(() => {
    let subs = [...allSubmissions];
    if (selectedFilter === 'top') {
      subs = subs.filter(s => s.aiEvaluation.score >= 75);
    } else if (selectedFilter === 'marked') {
      subs = subs.filter(s => employerMarkedCandidates.includes(s.id));
    }
    return subs.sort((a, b) => b.aiEvaluation.score - a.aiEvaluation.score);
  }, [selectedFilter, allSubmissions, employerMarkedCandidates]);

  // Metrics computed dynamically based on current selected challenge's submissions
  const metrics = useMemo(() => {
    if (allSubmissions.length === 0) {
      return {
        total: 0,
        avgScore: 0,
        avgTime: 0,
        distribution: { platino: 0, oro: 0, plata: 0, bronce: 0 }
      };
    }
    const scores = allSubmissions.map(s => s.aiEvaluation.score);
    const times = allSubmissions.map(s => s.timeUsedMinutes);
    const levels = allSubmissions.map(s => s.aiEvaluation.rarityLevel);

    return {
      total: allSubmissions.length,
      avgScore: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
      avgTime: Math.round(times.reduce((a, b) => a + b, 0) / times.length),
      distribution: {
        platino: levels.filter(l => l === 'platino').length,
        oro: levels.filter(l => l === 'oro').length,
        plata: levels.filter(l => l === 'plata').length,
        bronce: levels.filter(l => l === 'bronce').length,
      }
    };
  }, [allSubmissions]);

  const handlePublishChallenge = (e) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) return;

    const evaluationCriteria = [formCriteria1, formCriteria2, formCriteria3]
      .map(c => c.trim())
      .filter(Boolean);

    const newChallenge = {
      id: `reto-${Date.now()}`,
      companyId: 'interbank', // Demo focuses on Interbank
      companyName: 'Interbank',
      title: formTitle,
      description: formDescription,
      skills: formSkills.split(',').map(s => s.trim()).filter(Boolean),
      category: formCategory,
      difficulty: formDifficulty,
      durationMinutes: parseInt(formDuration),
      maxDurationMinutes: Math.round(parseInt(formDuration) * 1.2),
      compensation: formCompensation,
      deliverableType: 'text_and_link',
      evaluationCriteria: evaluationCriteria.length > 0 ? evaluationCriteria : ["Claridad y viabilidad", "Estructura lógica", "Creatividad"],
      isActive: true,
      totalSubmissions: 0,
      createdAt: new Date().toISOString()
    };

    addChallenge(newChallenge);
    setSelectedChallenge(newChallenge.id);
    setIsPublishModalOpen(false);

    // Reset Form fields
    setFormTitle('');
    setFormDescription('');
    setFormCategory('marketing');
    setFormDifficulty('intermedio');
    setFormDuration(90);
    setFormSkills('');
    setFormCompensation('Credencial Cancha verificable');
    setFormCriteria1('');
    setFormCriteria2('');
    setFormCriteria3('');
  };

  return (
    <div id="employer-panel" className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {pitchMode && (
        <div className="bg-cancha-surface/90 border border-cancha-green/30 rounded-2xl p-5 mb-8 glass-dark animate-page-enter">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cancha-green/10 flex items-center justify-center border border-cancha-green/20 shrink-0">
              <span className="material-symbols-outlined text-cancha-green text-3xl">paid</span>
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-text-primary uppercase tracking-wide">
                Dashboard de Reclutamiento B2B: Unidad Económica y ROI
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                El proceso tradicional de selección de entrada para empresas peruanas (como BCP o Interbank) tarda <strong className="text-text-primary">21 días</strong> y cuesta un promedio de <strong className="text-text-primary">$800 USD</strong> por candidato contratado debido a horas de filtración manual de CVs vacíos. En Cancha, el reclutador accede a un pool pre-calificado y con feedback de IA instantáneo, reduciendo el tiempo a <strong className="text-text-primary">3 días</strong> y el costo por contratación a solo <strong className="text-text-primary">$50 USD</strong> (ahorro del 90%+).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 border-b border-cancha-border/50 pb-6">
        <div>
          <h1 className="font-display font-bold text-3xl text-text-primary mb-1">Panel de Empleador</h1>
          <p className="text-text-secondary text-sm">Revisa las entregas de tus retos y encuentra talento real.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPublishModalOpen(true)}
            className="px-5 py-2.5 bg-cancha-green text-cancha-dark rounded-xl text-sm font-bold hover:bg-cancha-green/90 transition-all flex items-center gap-2 hover:shadow-lg hover:shadow-cancha-green/20"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Publicar Reto
          </button>

          <div className="w-px h-10 bg-cancha-border hidden sm:block" />

          <div className="flex items-center gap-3">
            <img src={company?.logo || '/logos/interbank.png'} alt="Interbank" className="w-10 h-10 rounded-xl" onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="12" fill="%23009B3A"/><text x="40" y="52" text-anchor="middle" font-family="sans-serif" font-size="28" font-weight="700" fill="white">IB</text></svg>' }} />
            <div>
              <p className="text-text-primary text-sm font-semibold">Interbank</p>
              <p className="text-text-muted text-xs">Fintech / Banca</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar: Challenge List + Metrics */}
        <div className="lg:col-span-1 space-y-4">
          {/* Challenge selector */}
          <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-4">
            <h3 className="font-display font-bold text-sm text-text-primary mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-cancha-green">list</span>
              Retos publicados
            </h3>
            <div className="space-y-2">
              {employerChallenges.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    setSelectedChallenge(ch.id);
                    setExpandedSubmission(null);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all ${
                    selectedChallenge === ch.id
                      ? 'bg-cancha-green/10 text-cancha-green border border-cancha-green/20'
                      : 'text-text-secondary hover:bg-cancha-dark border border-transparent'
                  }`}
                >
                  <p className="font-semibold truncate text-xs">{ch.title}</p>
                  <p className="text-text-muted text-[10px] mt-1">
                    {ch.id === 'reto-001' ? allSubmissions.length : allSubmissions.length} entregas
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="bg-cancha-surface border border-cancha-border rounded-2xl p-4">
            <h3 className="font-display font-bold text-sm text-text-primary mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-warning">analytics</span>
              Métricas del reto
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-text-muted text-xs">Total entregas</span>
                <span className="text-text-primary text-sm font-mono font-bold">{metrics.total}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-muted text-xs">Score promedio</span>
                <span className="text-text-primary text-sm font-mono font-bold">{metrics.avgScore}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-muted text-xs">Tiempo promedio</span>
                <span className="text-text-primary text-sm font-mono font-bold">{metrics.avgTime} min</span>
              </div>

              {metrics.total > 0 && (
                <div className="pt-3 border-t border-cancha-border">
                  <p className="text-text-muted text-xs mb-2">Distribución de niveles</p>
                  <div className="space-y-1.5">
                    {['platino', 'oro', 'plata', 'bronce'].map(level => {
                      const count = metrics.distribution[level];
                      const pct = (count / metrics.total) * 100;
                      const rc = getRarityColor(level);
                      return (
                        <div key={level} className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase w-14" style={{ color: rc.ring }}>
                            {getRarityLabel(level)}
                          </span>
                          <div className="flex-1 h-2 bg-cancha-dark rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: rc.ring }} />
                          </div>
                          <span className="text-text-muted text-[10px] font-mono w-4 text-right">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main: Submissions */}
        <div className="lg:col-span-3">
          {/* Filter bar */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              {filterOptions.map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedFilter === f.id
                      ? 'bg-cancha-green/10 text-cancha-green border border-cancha-green/20'
                      : 'bg-cancha-surface border border-cancha-border text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="text-text-muted text-xs">{filteredSubmissions.length} resultados</span>
          </div>

          {/* Submissions list */}
          <div className="space-y-3">
            {filteredSubmissions.map((sub) => {
              const isExpanded = expandedSubmission === sub.id;
              const isMarked = employerMarkedCandidates.includes(sub.id);
              const rc = getRarityColor(sub.aiEvaluation.rarityLevel);

              return (
                <div key={sub.id} className="bg-cancha-surface border border-cancha-border rounded-2xl overflow-hidden hover:border-cancha-border-light transition-all">
                  {/* Summary Row */}
                  <div
                    className="p-4 sm:p-5 flex items-center gap-4 cursor-pointer hover:bg-cancha-surface-2/50 transition-colors"
                    onClick={() => setExpandedSubmission(isExpanded ? null : sub.id)}
                  >
                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full bg-cancha-dark border border-cancha-border flex items-center justify-center text-text-muted text-xs font-bold flex-shrink-0">
                      {sub.candidateName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                    </div>

                    {/* Name + excerpt */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-text-primary text-sm font-semibold truncate">{sub.candidateName}</p>
                        {isMarked && <span className="text-warning text-[14px]">⭐</span>}
                        {sub.employerReview?.status === 'destacada' && (
                          <span className="px-1.5 py-0.5 bg-badge-gold/10 text-badge-gold border border-badge-gold/20 rounded text-[9px] font-bold uppercase">Destacada</span>
                        )}
                      </div>
                      <p className="text-text-muted text-xs truncate mt-0.5">
                        {sub.textResponse.slice(0, 80)}...
                      </p>
                    </div>

                    {/* Score + Level */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="text-right hidden sm:block">
                        <p className="font-mono text-sm font-bold text-text-primary">{sub.aiEvaluation.score}</p>
                        <p className="text-text-muted text-[10px]">{sub.timeUsedMinutes} min</p>
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                        style={{ color: rc.ring, borderColor: `${rc.ring}40`, backgroundColor: `${rc.ring}10` }}
                      >
                        {getRarityLabel(sub.aiEvaluation.rarityLevel)}
                      </span>
                      <span className="material-symbols-outlined text-text-muted text-[18px]">
                        {isExpanded ? 'expand_less' : 'expand_more'}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Detail */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-0 border-t border-cancha-border animate-page-enter">
                      <div className="pt-4 space-y-4">
                        {/* Full response */}
                        <div>
                          <h4 className="text-text-primary text-xs font-bold uppercase tracking-wider mb-2">Respuesta completa</h4>
                          <div className="bg-cancha-dark rounded-xl p-4 text-text-secondary text-sm leading-relaxed max-h-60 overflow-y-auto whitespace-pre-line font-sans border border-cancha-border">
                            {sub.textResponse}
                          </div>
                        </div>

                        {sub.attachmentUrl && (
                          <div className="flex items-center gap-2 text-xs bg-cancha-dark p-3 rounded-lg border border-cancha-border">
                            <span className="material-symbols-outlined text-[16px] text-cancha-green">link</span>
                            <span className="text-text-muted">Archivo adjunto:</span>
                            <a href={sub.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-cancha-green hover:underline truncate">
                              {sub.attachmentUrl}
                            </a>
                          </div>
                        )}

                        {/* AI Feedback */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="bg-cancha-dark/50 p-4 rounded-xl border border-cancha-border">
                            <h4 className="text-success text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-[14px]">thumb_up</span> Fortalezas
                            </h4>
                            <ul className="space-y-1.5">
                              {sub.aiEvaluation.strengths.map((s, i) => (
                                <li key={i} className="text-text-secondary text-xs flex items-start gap-1.5">
                                  <span className="text-success mt-0.5">•</span><span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="bg-cancha-dark/50 p-4 rounded-xl border border-cancha-border">
                            <h4 className="text-warning text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                              <span className="material-symbols-outlined text-[14px]">lightbulb</span> Mejoras
                            </h4>
                            <ul className="space-y-1.5">
                              {sub.aiEvaluation.improvements.map((s, i) => (
                                <li key={i} className="text-text-secondary text-xs flex items-start gap-1.5">
                                  <span className="text-warning mt-0.5">•</span><span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="p-4 bg-cancha-green/5 border border-cancha-green/10 rounded-xl">
                          <p className="text-text-secondary text-xs font-bold uppercase tracking-wider text-cancha-green mb-1">Evaluación de la IA</p>
                          <p className="text-text-secondary text-sm italic">"{sub.aiEvaluation.summary}"</p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-cancha-border">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              isMarked ? unmarkCandidate(sub.id) : markCandidateAsInteresting(sub.id);
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                              isMarked
                                ? 'bg-warning/15 text-warning border border-warning/30 hover:bg-warning/20'
                                : 'bg-cancha-dark border border-cancha-border text-text-secondary hover:text-text-primary hover:border-cancha-border-light'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[14px]">{isMarked ? 'star' : 'star_outline'}</span>
                            {isMarked ? 'Marcado interesante' : 'Marcar interesante'}
                          </button>
                          <button 
                            onClick={() => alert(`Simulación: Contactando a ${sub.candidateName} vía email...`)}
                            className="px-4 py-2 bg-cancha-green/10 text-cancha-green border border-cancha-green/20 hover:bg-cancha-green/20 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                          >
                            <span className="material-symbols-outlined text-[14px]">mail</span>
                            Contactar candidato
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredSubmissions.length === 0 && (
            <div className="text-center py-20 bg-cancha-surface border border-cancha-border rounded-2xl">
              <span className="material-symbols-outlined text-5xl text-text-muted mb-4 block">inbox</span>
              <h3 className="font-display font-bold text-lg text-text-primary mb-1">Sin entregas</h3>
              <p className="text-text-secondary text-sm max-w-xs mx-auto">Nadie ha entregado una solución para este reto todavía. ¡Vuelve más tarde!</p>
            </div>
          )}
        </div>
      </div>

      {/* ═══════════════════════════ MODAL: PUBLICAR RETO ═══════════════════════════ */}
      {isPublishModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-cancha-surface border border-cancha-border rounded-3xl max-w-2xl w-full my-8 animate-page-enter soft-shadow overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-cancha-border flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-xl text-text-primary">Publicar un Nuevo Reto</h3>
                <p className="text-xs text-text-secondary">Diseña un desafío técnico y evalúa el talento real de los postulantes.</p>
              </div>
              <button 
                onClick={() => setIsPublishModalOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-cancha-dark flex items-center justify-center text-text-secondary hover:text-text-primary transition-all"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handlePublishChallenge} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Título del Reto</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="Ej: Análisis de base de datos de usuarios inactivos"
                  className="w-full px-4 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40 transition-colors"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Descripción y Contexto</label>
                <textarea
                  required
                  rows={4}
                  value={formDescription}
                  onChange={e => setFormDescription(e.target.value)}
                  placeholder="Describe la problemática real, los datos que ofreces al candidato, y los entregables esperados..."
                  className="w-full px-4 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40 transition-colors resize-none"
                />
              </div>

              {/* Grid with fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Categoría</label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-cancha-green/40"
                  >
                    <option value="marketing">Marketing</option>
                    <option value="datos">Análisis de datos</option>
                    <option value="ventas">Ventas</option>
                    <option value="operaciones">Operaciones</option>
                    <option value="atencion">Atención al cliente</option>
                  </select>
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Dificultad</label>
                  <select
                    value={formDifficulty}
                    onChange={e => setFormDifficulty(e.target.value)}
                    className="w-full px-3 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-cancha-green/40"
                  >
                    <option value="basico">Básico (60 min)</option>
                    <option value="intermedio">Intermedio (90 min)</option>
                    <option value="avanzado">Avanzado (120 min)</option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Duración (min)</label>
                  <input
                    type="number"
                    required
                    min={20}
                    max={240}
                    value={formDuration}
                    onChange={e => setFormDuration(e.target.value)}
                    className="w-full px-3 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-cancha-green/40"
                  />
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Habilidades Evaluadas (separadas por comas)</label>
                <input
                  type="text"
                  required
                  value={formSkills}
                  onChange={e => setFormSkills(e.target.value)}
                  placeholder="Ej: SQL, Excel, Python, Lógica"
                  className="w-full px-4 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40 transition-colors"
                />
              </div>

              {/* Compensation */}
              <div>
                <label className="block text-xs font-bold text-text-primary uppercase tracking-wider mb-1">Compensación Simbólica</label>
                <input
                  type="text"
                  value={formCompensation}
                  onChange={e => setFormCompensation(e.target.value)}
                  placeholder="Ej: Credencial Cancha verificable y posibilidad de entrevista"
                  className="w-full px-4 py-2.5 bg-cancha-dark border border-cancha-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40 transition-colors"
                />
              </div>

              {/* Criteria */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-text-primary uppercase tracking-wider">Criterios de Evaluación</label>
                <input
                  type="text"
                  value={formCriteria1}
                  onChange={e => setFormCriteria1(e.target.value)}
                  placeholder="Criterio #1 (Ej: Estructura y claridad de las propuestas)"
                  className="w-full px-4 py-2 bg-cancha-dark border border-cancha-border rounded-xl text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40"
                />
                <input
                  type="text"
                  value={formCriteria2}
                  onChange={e => setFormCriteria2(e.target.value)}
                  placeholder="Criterio #2 (Ej: Viabilidad de la implementación financiera)"
                  className="w-full px-4 py-2 bg-cancha-dark border border-cancha-border rounded-xl text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40"
                />
                <input
                  type="text"
                  value={formCriteria3}
                  onChange={e => setFormCriteria3(e.target.value)}
                  placeholder="Criterio #3 (Ej: Profundidad en el análisis de datos)"
                  className="w-full px-4 py-2 bg-cancha-dark border border-cancha-border rounded-xl text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-cancha-green/40"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-cancha-border mt-6">
                <button
                  type="button"
                  onClick={() => setIsPublishModalOpen(false)}
                  className="flex-1 py-3 border border-cancha-border text-text-secondary rounded-xl text-sm font-medium hover:text-text-primary hover:border-cancha-border-light transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-cancha-green text-cancha-dark rounded-xl text-sm font-bold hover:bg-cancha-green/90 transition-all shadow-lg hover:shadow-cancha-green/10"
                >
                  Publicar en Cancha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
