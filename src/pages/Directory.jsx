import { useState } from 'react';
import { MapPin, Clock } from 'lucide-react';
import { Badge, Chip, Tabs, DMPageIntro } from '../components/shared';
import { EATERIES, POIS } from '../data';

const CUISINES = ['All', 'Malay', 'Indian Muslim', 'Middle Eastern', 'Japanese', 'Mixed'];
const DIRECTORY_TABS_ID = 'directory-tabs';

function MapPlaceholder() {
  return (
    <aside className="dm-service-map">
      <MapPin size={40} />
      <div>
        <strong>Interactive Map</strong>
        <span>950 Yishun Ave 2</span>
      </div>
      <a href="https://maps.google.com/?q=Masjid+Darul+Makmur+Yishun" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
    </aside>
  );
}

export default function Directory() {
  const [tab, setTab] = useState('eateries');
  const [cuisine, setCuisine] = useState('All');
  const filtered = tab === 'eateries' ? (cuisine === 'All' ? EATERIES : EATERIES.filter((eatery) => eatery.cuisine === cuisine)) : POIS;

  return (
    <div>
      <DMPageIntro
        eyebrow="Just Around the Corner"
        title="Local Directory"
        lede="Where to eat after Maghrib, where to buy your kurma, and what else is worth knowing within walking distance of the mosque."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="center 50%"
      />

      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <Tabs idBase={DIRECTORY_TABS_ID} label="Directory sections" tabs={[{ key: 'eateries', label: 'Halal Eateries' }, { key: 'poi', label: 'Places of Interest' }]} active={tab} onChange={setTab} />
          <div id={`${DIRECTORY_TABS_ID}-panel-${tab}`} role="tabpanel" aria-labelledby={`${DIRECTORY_TABS_ID}-tab-${tab}`} className="dm-service-directory-layout">
            <div>
              {tab === 'eateries' && (
                <div className="dm-service-toolbar" aria-label="Filter eateries">
                  {CUISINES.map((option) => <Chip key={option} active={cuisine === option} onClick={() => setCuisine(option)}>{option}</Chip>)}
                </div>
              )}

              <div className="dm-service-card-grid dm-service-card-grid--directory">
                {tab === 'eateries' && filtered.map((eatery) => (
                  <article key={eatery.id} className="dm-service-card dm-service-directory-card">
                    <div className="dm-service-card-heading"><h3>{eatery.name}</h3><Badge variant="default">{eatery.distance}</Badge></div>
                    <div className="dm-service-badges"><Badge>{eatery.cuisine}</Badge><Badge variant="gold">{eatery.halal}</Badge></div>
                    <div className="dm-service-detail-list"><span><MapPin size={12} />{eatery.address}</span><span><Clock size={12} />{eatery.hours}</span></div>
                    {eatery.note && <p className="dm-service-note-copy">{eatery.note}</p>}
                  </article>
                ))}

                {tab === 'poi' && POIS.map((poi) => (
                  <article key={poi.id} className="dm-service-card dm-service-directory-card">
                    <div className="dm-service-card-heading"><h3>{poi.name}</h3><Badge variant="gray">{poi.distance}</Badge></div>
                    <div className="dm-service-badges"><Badge variant="gray">{poi.type}</Badge></div>
                    <p className="dm-service-copy">{poi.description}</p>
                  </article>
                ))}
              </div>
            </div>
            <MapPlaceholder />
          </div>
        </div>
      </section>
    </div>
  );
}
