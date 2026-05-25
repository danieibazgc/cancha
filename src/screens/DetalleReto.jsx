import React from 'react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

export const DetalleReto = ({ onNavigate }) => {
  return (
    <div className="bg-background text-on-surface w-full min-h-screen py-8 px-gutter max-w-container-max mx-auto space-y-6">
      
      {/* Navigation breadcrumb */}
      <button
        onClick={() => onNavigate('projects/8068769561520388150/screens/19d81187c6b94222b7d7c48eb373d221')} // Go back to Explorar
        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        aria-label="Volver a la lista de retos"
      >
        <span className="material-symbols-outlined text-[14px]">arrow_back</span>
        Volver a Explorar Retos
      </button>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Challenge Info */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Title Block */}
          <div className="space-y-4 bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl soft-shadow">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-primary text-lg">
                  IBK
                </div>
                <div>
                  <h1 className="font-display font-extrabold text-2xl text-secondary leading-tight">
                    Refactorización de Microservicios AWS
                  </h1>
                  <p className="text-xs text-on-surface-variant font-medium">Interbank Latam • División TI</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="plata" icon="military_tech">Tier Plata</Badge>
                <Badge variant="grey" icon="timer">90 Minutos</Badge>
              </div>
            </div>

            <p className="text-sm text-on-surface leading-relaxed pt-2">
              Refactorizar un conjunto de lambdas monolíticos a microservicios desacoplados en ECS. Debes asegurar latencias menores a 150ms bajo picos de carga de 500 rps y seguir estándares estrictos de seguridad IAM.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              <Badge variant="grey">AWS S3</Badge>
              <Badge variant="grey">AWS Lambda</Badge>
              <Badge variant="grey">Node.js</Badge>
              <Badge variant="grey">Docker</Badge>
              <Badge variant="grey">IAM Roles</Badge>
            </div>
          </div>

          {/* Details / Briefing */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <h2 className="font-display font-extrabold text-lg text-secondary border-b border-outline-variant pb-2">
              Contexto del Problema
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              En Interbank, nuestra plataforma de aprobación de micro-créditos experimenta cuellos de botella severos debido a una arquitectura Lambda legacy implementada como un monolito compartido ("monolambda"). Cada consulta requiere arranques en frío que elevan la latencia a más de 3 segundos, afectando la conversión de clientes en vivo.
            </p>

            <h3 className="font-display font-bold text-sm text-secondary pt-2">El Reto Técnico</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Tu misión es aislar la lógica del calculador de tasas en un contenedor Docker optimizado y desplegarlo en un clúster AWS ECS Fargate, definiendo políticas de auto-escalado coherentes y mapeando el balanceador de carga (Application Load Balancer).
            </p>

            <h3 className="font-display font-bold text-sm text-secondary pt-2">Requisitos Mínimos:</h3>
            <ul className="space-y-2 text-xs font-semibold text-on-surface-variant list-disc pl-5">
              <li>Lógica desacoplada en NodeJS/TypeScript (Framework Express o NestJS).</li>
              <li>Archivo Dockerfile multi-stage optimizado para producción (tamaño imagen &lt; 150MB).</li>
              <li>Configuración de IAM roles restrictiva para lectura y escritura en DynamoDB.</li>
              <li>Pruebas unitarias de carga simuladas (script Artillery o JMeter).</li>
            </ul>
          </div>
        </div>

        {/* Right Side: Sidebar Stats & Start Actions */}
        <div className="space-y-6">
          
          {/* Stats Box */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-outline-variant/60">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Recompensa</span>
              <span className="text-sm font-extrabold text-amber-500 tracking-wide">+350 XP</span>
            </div>
            
            <div className="space-y-3 text-xs font-bold text-on-surface-variant">
              <div className="flex justify-between">
                <span>Cupos Disponibles:</span>
                <span className="text-on-surface">14 / 50</span>
              </div>
              <div className="flex justify-between">
                <span>Dificultad:</span>
                <span className="text-primary">Intermedio</span>
              </div>
              <div className="flex justify-between">
                <span>Duración Estimada:</span>
                <span className="text-on-surface">90 minutos</span>
              </div>
              <div className="flex justify-between">
                <span>Evaluación Automática:</span>
                <span className="text-on-surface">Habilitada (Cancha AI)</span>
              </div>
            </div>

            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-1.5 rounded-full" style={{ width: '28%' }} />
            </div>

            <Button
              variant="primary"
              className="w-full font-bold py-3 uppercase tracking-wider hover-lift active:scale-95"
              onClick={() => onNavigate('projects/8068769561520388150/screens/1f8666d4039b42429226386168a854bc')} // Navigate to EntregarReto
            >
              Aceptar y Empezar Reto
            </Button>

            <p className="text-[10px] text-center text-on-surface-variant font-medium leading-relaxed">
              Al hacer clic en "Empezar", se abrirá el terminal de entrega y se iniciará un temporizador de simulación de 90 minutos. Asegúrate de tener tu entorno local listo.
            </p>
          </div>

          {/* Criteria Evaluation Checklist */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 soft-shadow space-y-4">
            <h3 className="font-display font-extrabold text-sm text-secondary">Criterios de Evaluación</h3>
            <div className="space-y-3">
              <div className="flex gap-2 items-start">
                <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-on-surface leading-none">Seguridad e IAM (40%)</h4>
                  <p className="text-[10px] text-on-surface-variant">Uso correcto de variables secretas y mínimos privilegios.</p>
                </div>
              </div>
              <div className="flex gap-2 items-start">
                <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-on-surface leading-none">Latencia y Carga (30%)</h4>
                  <p className="text-[10px] text-on-surface-variant">Comportamiento en picos de conexión concurrentes.</p>
                </div>
              </div>
              <div className="flex gap-2 items-start">
                <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-on-surface leading-none">Buenas Prácticas Docker (30%)</h4>
                  <p className="text-[10px] text-on-surface-variant">Capas cacheadas en Dockerfile y tamaño liviano.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default DetalleReto;
