import { PlayCircle, Radio, Calendar, Camera } from 'lucide-react';
import { Badge, Button, DMPageIntro } from '../components/shared';
import { LIVE_SCHEDULE } from '../data';

function LiveStreamPanel() {
  return (
    <section className="dm-service-stream">
      <div className="dm-service-stream-stage">
        <span className="dm-service-live-label"><span aria-hidden="true" />LIVE</span>
        <PlayCircle size={64} />
        <div><h3>Friday Khutbah</h3><p>Next live stream: Friday, 12:15 PM</p></div>
        <Button variant="white" size="lg"><PlayCircle size={18} />Watch on YouTube</Button>
      </div>
      <div className="dm-service-stream-schedule">
        <h3>Broadcast Schedule</h3>
        {LIVE_SCHEDULE.map((item) => (
          <div key={item.id}>
            <span><strong>{item.title}</strong><small>{item.day} · {item.time}</small></span>
            <Badge variant={item.type === 'live' ? 'gold' : 'gray'}>{item.type === 'live' ? 'Live' : 'Recorded'}</Badge>
          </div>
        ))}
      </div>
    </section>
  );
}

function VirtualTour() {
  const spots = [
    { label: 'Main Prayer Hall', desc: 'The main musalla with capacity for 1,100 worshippers.' },
    { label: 'Wudhu Area', desc: 'Ablution facilities on all levels.' },
    { label: 'Library', desc: 'Our Islamic library is open to the community.' },
    { label: 'Kindergarten', desc: 'Madrasah Al-Irsyad early childhood education.' },
  ];

  return (
    <div>
      <h3 className="dm-service-section-title">Virtual Tour</h3>
      <div className="dm-service-card-grid dm-service-card-grid--tour">
        {spots.map((spot) => (
          <article key={spot.label} className="dm-service-card dm-service-tour-card">
            <div className="dm-service-tour-marker"><Camera size={32} /><span>360° View</span></div>
            <div><h3>{spot.label}</h3><p className="dm-service-copy">{spot.desc}</p></div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Media() {
  return (
    <div>
      <DMPageIntro eyebrow="Wherever You Are" title="Watch & Visit" lede="Can’t make it down? Join the Friday khutbah live, catch up on lectures you missed, or walk through the mosque without leaving your seat." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png" bgPosition="right 30%" />
      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <div className="dm-service-media-layout">
            <LiveStreamPanel />
            <aside className="dm-service-side-stack">
              <div className="dm-service-panel">
                <div className="dm-service-panel-heading"><Radio size={20} /><h3>Subscribe for Alerts</h3></div>
                <p>Get notified when we go live. Subscribe on YouTube for instant notifications.</p>
                <Button variant="primary" style={{ width: '100%' }}>Subscribe on YouTube</Button>
              </div>
              <div className="dm-service-panel">
                <div className="dm-service-panel-heading"><Calendar size={20} /><h3>Visit the Mosque</h3></div>
                <dl className="dm-service-summary-list">
                  <div><dt>Daily prayers</dt><dd>Open</dd></div>
                  <div><dt>Admin office</dt><dd>Mon–Fri 9–5</dd></div>
                  <div><dt>Library</dt><dd>Sat & Sun 10–4</dd></div>
                </dl>
              </div>
            </aside>
          </div>
          <VirtualTour />
        </div>
      </section>
    </div>
  );
}
