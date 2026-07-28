import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { useUser } from './hooks/useUser';
import { useStreak } from './hooks/useStreak';
import WelcomePage from './pages/WelcomePage';
import MapPage from './pages/MapPage';
import NucleoPage from './pages/NucleoPage';
import VideoPage from './pages/VideoPage';
import AtividadesPage from './pages/AtividadesPage';
import BancadasPage from './pages/BancadasPage';
import './styles/pixel-theme.css';
import './styles/animations.css';

export default function App() {
  const { userId, user, loading, createUser, resetProfile } = useUser();
  const { streak, justUpdated, refetch } = useStreak(userId);
  const [happyAnimal, setHappyAnimal] = useState(false);

  function handleComplete(streakChanged) {
    if (streakChanged) {
      setHappyAnimal(true);
      refetch();
      setTimeout(() => setHappyAnimal(false), 2000);
    }
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', background: 'var(--color-bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--color-muted)',
      }}>
        CARREGANDO...
      </div>
    );
  }

  if (!userId || !user) {
    return <WelcomePage onStart={createUser} />;
  }

  return (
    <Routes>
      <Route path="/" element={<MapPage userId={userId} user={user} happyAnimal={happyAnimal} streak={streak} justUpdated={justUpdated} onReset={resetProfile} />} />
      <Route path="/nucleo/:id" element={<NucleoPage userId={userId} />} />
      <Route path="/nucleo/:type/:id" element={<NucleoPage userId={userId} />} />
      <Route path="/video/:type/:sectionId/:videoId" element={<VideoPage userId={userId} onComplete={handleComplete} />} />
      <Route path="/atividades" element={<AtividadesPage userId={userId} onComplete={handleComplete} />} />
      <Route path="/bancadas" element={<BancadasPage userId={userId} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
