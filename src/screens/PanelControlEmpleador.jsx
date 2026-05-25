import React from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const PanelControlEmpleador = ({ onNavigate }) => {
  const publishedChallenges = [
    { id: "1", title: "Refactorización de Microservicios AWS", category: "TI & Cloud", spots: "14/50", avgScore: "82%" },
    { id: "2", title: "Optimización de Base de Datos Postgres", category: "TI & Database", spots: "8/30", avgScore: "78%" }
  ];

  const recentSubmissions = [
    {
      id: "sub-1",
      candidate: "Valeria Mendoza",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFsxVRhcT4yOCz7O7inK_lFwABe6glPTMF_P0GnG3O_qPCJBOcC2Xt9cKa7B15BsoXna_vfSqbQIZ3BgiYSr1dQlEq4O15HFdmX1ZtqGozqyeCX5JCK_NWUoQnvjkDZiqC_BopLaF_rVHGmT1O6nXcB6SuK3t3Ns8h-dszxuTB71k68Vc8345Y5iMpY9y8KpOjrjhot4Nvh0o6y9hq0502JqznuRol6Bdtvk8l5y-Txs6Kdj03N1qIkxLf_7NU-AzpbMJgVMCU_Qw",
      challenge: "Refactorización de Microservicios AWS",
      aiScore: 84,
      date: "Hoy, 10:45 AM",
      status: "Por Revisar"
    },
    {
      id: "sub-2",
      candidate: "Carlos Espinoza",
      avatar: "",
      challenge: "Optimización de Base de Datos Postgres",
      aiScore: 68,
      date: "Ayer, 4:20 PM",
      status: "Revisado"
    }
  ];

  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Welcome and Header controls */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="space-y-1">
          <h1 className="font-display font-extrabold text-3xl text-secondary tracking-tighter">
            Panel de Control - Empleador
          </h1>
          <p className="text-sm text-on-surface-variant font-medium">
            Administra tus vacantes técnicas activas y evalúa el código de tus candidatos.
          </p>
        </div>

        <Button
          variant="primary"
          className="font-bold py-3 uppercase tracking-wider shadow-md hover-lift flex items-center gap-2"
          onClick={() => onNavigate('projects/8068769561520388150/screens/d8e3b861e4aa4f6db26ca0406959f324')} // Navigate to PublicarReto
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Publicar Nuevo Reto
        </Button>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow flex justify-between items-center">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Retos Publicados</p>
            <h3 className="font-display font-extrabold text-3xl text-secondary">2</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">work</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow flex justify-between items-center">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Soluciones Recibidas</p>
            <h3 className="font-display font-extrabold text-3xl text-secondary">22</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600">
            <span className="material-symbols-outlined">description</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow flex justify-between items-center">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Promedio AI Grade</p>
            <h3 className="font-display font-extrabold text-3xl text-secondary">80%</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-600">
            <span className="material-symbols-outlined">analytics</span>
          </div>
        </div>
      </div>

      {/* Published challenges table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
        <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider border-b border-outline-variant/60 pb-2">
          Retos Técnicos Activos
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-outline-variant text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 px-4">Título del Reto</th>
                <th className="py-3 px-4">Categoría</th>
                <th className="py-3 px-4">Cupos Llenados</th>
                <th className="py-3 px-4">Calificación Promedio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {publishedChallenges.map((challenge) => (
                <tr key={challenge.id} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-4 px-4 font-bold text-on-surface hover:text-primary transition-colors cursor-pointer" onClick={() => onNavigate('projects/8068769561520388150/screens/1baed8113d0c40958f517905331ce56d')}>
                    {challenge.title}
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">{challenge.category}</td>
                  <td className="py-4 px-4 font-semibold text-on-surface">{challenge.spots}</td>
                  <td className="py-4 px-4">
                    <span className="bg-green-150 text-green-700 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50">
                      {challenge.avgScore}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Candidate solutions pipeline */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
        <h3 className="font-display font-extrabold text-sm text-secondary uppercase tracking-wider border-b border-outline-variant/60 pb-2">
          Entregas por Evaluar
        </h3>

        <div className="divide-y divide-outline-variant/40">
          {recentSubmissions.map((sub) => (
            <div key={sub.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                {sub.avatar ? (
                  <img
                    alt={sub.candidate}
                    className="w-10 h-10 rounded-full border border-outline-variant object-cover"
                    src={sub.avatar}
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-slate-200 border border-outline-variant flex items-center justify-center font-bold text-slate-500">
                    {sub.candidate.charAt(0)}
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-bold text-on-surface leading-tight">{sub.candidate}</h4>
                  <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                    Entregado en: <span className="font-semibold">{sub.challenge}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-[9px] font-bold text-on-surface-variant uppercase leading-none mb-1">Cancha AI Score</p>
                  <span className={`text-xs font-extrabold px-2 py-0.5 rounded ${
                    sub.aiScore >= 80 ? 'text-green-700 bg-green-50' : 'text-amber-700 bg-amber-50'
                  }`}>
                    {sub.aiScore} / 100
                  </span>
                </div>
                
                <div className="text-right hidden sm:block">
                  <p className="text-[9px] font-bold text-on-surface-variant uppercase leading-none mb-1">Fecha</p>
                  <span className="text-xs text-on-surface font-semibold">{sub.date}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant={sub.status === 'Por Revisar' ? 'oro' : 'plata'} className="text-[10px] px-2.5 py-0.5">
                    {sub.status}
                  </Badge>
                  <Button
                    variant={sub.status === 'Por Revisar' ? 'primary' : 'outline'}
                    size="sm"
                    className="font-bold text-xs"
                    onClick={() => onNavigate('projects/8068769561520388150/screens/747e38a4b8bf4f7789fbb705c0c5f990')} // Navigate to RevisionCandidato
                  >
                    {sub.status === 'Por Revisar' ? 'Revisar Código' : 'Ver Detalles'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default PanelControlEmpleador;
