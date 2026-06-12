import { useState } from 'react';
import { MapPin, Clock, Utensils } from 'lucide-react';
import { Badge, Chip, Tabs, DMPageIntro, containerStyle } from '../components/shared';
import { EATERIES, POIS } from '../data';

const CUISINES = ['All', 'Malay', 'Indian Muslim', 'Middle Eastern', 'Japanese', 'Mixed'];

function MapPlaceholder() {
  return (
    <div style={{
      position: 'sticky',
      top: 'calc(var(--header-h) + 60px)',
      height: 500,
      background: 'var(--green-50)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--green-100)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-4)',
      backgroundImage: 'radial-gradient(circle, rgba(124,198,141,0.2) 1px, transparent 1px)',
      backgroundSize: '20px 20px',
    }}>
      <MapPin size={40} color="var(--green-400)" />
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)', color: 'var(--green-700)', marginBottom: 4 }}>Interactive Map</div>
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)' }}>950 Yishun Ave 2</div>
      </div>
      <a
        href="https://maps.google.com/?q=Masjid+Darul+Makmur+Yishun"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          padding: '8px 18px',
          background: 'var(--green-600)',
          color: '#fff',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--text-sm)',
          fontFamily: 'var(--font-ui)',
          fontWeight: 'var(--weight-semibold)',
          textDecoration: 'none',
        }}
      >
        Open in Google Maps
      </a>
    </div>
  );
}

export default function Directory() {
  const [tab, setTab] = useState('eateries');
  const [cuisine, setCuisine] = useState('All');

  const filtered = tab === 'eateries'
    ? (cuisine === 'All' ? EATERIES : EATERIES.filter(e => e.cuisine === cuisine))
    : POIS;

  return (
    <div>
      <DMPageIntro
        eyebrow="Around the Mosque"
        title="Local Directory"
        lede="Discover halal eateries and places of interest near Masjid Darul Makmur."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="center 50%"
      />

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          <Tabs
            tabs={[
              { key: 'eateries', label: 'Halal Eateries' },
              { key: 'poi', label: 'Places of Interest' },
            ]}
            active={tab}
            onChange={setTab}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 'var(--space-8)', alignItems: 'start' }}>
            {/* List */}
            <div>
              {tab === 'eateries' && (
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}>
                  {CUISINES.map(c => (
                    <Chip key={c} active={cuisine === c} onClick={() => setCuisine(c)}>{c}</Chip>
                  ))}
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
                {tab === 'eateries' && filtered.map(e => (
                  <div key={e.id} style={{
                    background: '#fff',
                    border: '1px solid var(--gray-100)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-5)',
                    boxShadow: 'var(--shadow-xs)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)' }}>
                      <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>{e.name}</h4>
                      <Badge variant="default">{e.distance}</Badge>
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginBottom: 'var(--space-3)', flexWrap: 'wrap' }}>
                      <Badge>{e.cuisine}</Badge>
                      <Badge variant="gold">{e.halal}</Badge>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={11} />{e.address}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={11} />{e.hours}</span>
                    </div>
                    {e.note && (
                      <p style={{ margin: 'var(--space-3) 0 0', fontSize: 'var(--text-xs)', color: 'var(--gray-400)', fontStyle: 'italic' }}>{e.note}</p>
                    )}
                  </div>
                ))}

                {tab === 'poi' && POIS.map(p => (
                  <div key={p.id} style={{
                    background: '#fff',
                    border: '1px solid var(--gray-100)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-5)',
                    boxShadow: 'var(--shadow-xs)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-2)' }}>
                      <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>{p.name}</h4>
                      <Badge variant="gray">{p.distance}</Badge>
                    </div>
                    <Badge variant="gray">{p.type}</Badge>
                    <p style={{ margin: 'var(--space-3) 0 0', fontSize: 'var(--text-sm)', color: 'var(--gray-500)', lineHeight: 1.5 }}>{p.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <MapPlaceholder />
          </div>
        </div>
      </section>
    </div>
  );
}
