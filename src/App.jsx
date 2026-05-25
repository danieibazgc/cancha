import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import PitchControl from './components/pitch/PitchControl';

// Lazy load all pages
const HomePage = lazy(() => import('./pages/HomePage'));
const ChallengesPage = lazy(() => import('./pages/ChallengesPage'));
const ChallengePage = lazy(() => import('./pages/ChallengePage'));
const SubmitSuccessPage = lazy(() => import('./pages/SubmitSuccessPage'));
const CandidatePage = lazy(() => import('./pages/CandidatePage'));
const BadgeVerificationPage = lazy(() => import('./pages/BadgeVerificationPage'));
const EmployerDashboard = lazy(() => import('./pages/EmployerDashboard'));

function LoadingFallback() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="w-12 h-12 border-4 border-cancha-green/30 border-t-cancha-green rounded-full animate-spin" />
      <p className="text-text-secondary text-sm font-medium font-sans">Cargando...</p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-cancha-dark text-text-primary font-sans">
      <Header />
      <PitchControl />
      <main className="pt-16">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/retos" element={<ChallengesPage />} />
            <Route path="/retos/:challengeId" element={<ChallengePage />} />
            <Route path="/retos/:challengeId/exito" element={<SubmitSuccessPage />} />
            <Route path="/candidato/:candidateId" element={<CandidatePage />} />
            <Route path="/verify/:badgeId" element={<BadgeVerificationPage />} />
            <Route path="/employer" element={<EmployerDashboard />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
