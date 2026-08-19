import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { DMHeader, DMFooter, DMCapacityStrip } from './components/shared';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Booking from './pages/Booking';
import Directory from './pages/Directory';
import Explore from './pages/Explore';
import Ustaz from './pages/Ustaz';
import Media from './pages/Media';
import Capacity from './pages/Capacity';
import Donate from './pages/Donate';
import Volunteer from './pages/Volunteer';

const ROUTES = [
  { path: '/', element: Home },
  { path: '/programs', element: Programs },
  { path: '/booking', element: Booking },
  { path: '/directory', element: Directory },
  { path: '/explore', element: Explore },
  { path: '/ustaz', element: Ustaz },
  { path: '/media', element: Media },
  { path: '/capacity', element: Capacity },
  { path: '/donate', element: Donate },
  { path: '/volunteer', element: Volunteer },
];

const PAGE_TO_PATH = {
  home: '/',
  programs: '/programs',
  booking: '/booking',
  directory: '/directory',
  explore: '/explore',
  ustaz: '/ustaz',
  media: '/media',
  capacity: '/capacity',
  donate: '/donate',
  volunteer: '/volunteer',
};

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const [capacityStatus] = useState('filling');
  const [showCapacityStrip] = useState(true);

  const goTo = (key) => {
    const path = PAGE_TO_PATH[key] ?? `/${key}`;
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeKey = Object.entries(PAGE_TO_PATH).find(([, p]) => p === location.pathname)?.[0] ?? 'home';

  return (
    <div className="dm-shell" style={{ display: 'flex', flexDirection: 'column' }}>
      <DMHeader active={activeKey} onNavigate={goTo} />
      {showCapacityStrip && <DMCapacityStrip status={capacityStatus} onNavigate={goTo} />}
      <main style={{ flex: 1 }}>
        <Routes>
          {ROUTES.map(({ path, element: El }) => (
            <Route
              key={path}
              path={path}
              element={
                <El
                  onNavigate={goTo}
                  capacityStatus={capacityStatus}
                  showCapacityStrip={showCapacityStrip}
                  status={capacityStatus}
                />
              }
            />
          ))}
        </Routes>
      </main>
      <DMFooter onNavigate={goTo} />
    </div>
  );
}

export default function App() {
  return <AppShell />;
}
