import { useState } from 'react';
import { DMHeader, DMFooter, DMCapacityStrip } from './components/shared';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Booking from './pages/Booking';
import Directory from './pages/Directory';
import Ustaz from './pages/Ustaz';
import Media from './pages/Media';
import Capacity from './pages/Capacity';
import Donate from './pages/Donate';

const PAGES = {
  home: Home,
  programs: Programs,
  booking: Booking,
  directory: Directory,
  ustaz: Ustaz,
  media: Media,
  capacity: Capacity,
  donate: Donate,
};

export default function App() {
  const [page, setPage] = useState('home');
  const [capacityStatus] = useState('filling');
  const [showCapacityStrip] = useState(true);

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const PageComponent = PAGES[page] || Home;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <DMHeader active={page} onNavigate={navigate} />
      {showCapacityStrip && <DMCapacityStrip status={capacityStatus} onNavigate={navigate} />}
      <main style={{ flex: 1 }}>
        <PageComponent
          onNavigate={navigate}
          capacityStatus={capacityStatus}
          showCapacityStrip={showCapacityStrip}
          status={capacityStatus}
        />
      </main>
      <DMFooter onNavigate={navigate} />
    </div>
  );
}
