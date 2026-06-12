import { PlayCircle, Radio, Calendar, Camera } from 'lucide-react';
import { Badge, Button, DMPageIntro, containerStyle } from '../components/shared';
import { LIVE_SCHEDULE } from '../data';

function LiveStreamPanel() {
  return (
    <div style={{
      background: 'var(--green-700)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Dotted grid texture */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.08,
        backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      {/* Video placeholder */}
      <div style={{
        position: 'relative',
        aspectRatio: '16/9',
        background: 'rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 'var(--space-4)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(192,57,43,0.9)', padding: '4px 12px', borderRadius: 'var(--radius-pill)', position: 'absolute', top: 16, left: 16 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff', display: 'inline-block', animation: 'blink 1.5s infinite' }} />
          <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-bold)', color: '#fff', letterSpacing: '0.08em' }}>LIVE</span>
        </div>

        <PlayCircle size={64} color="rgba(255,255,255,0.7)" />
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', margin: '0 0 var(--space-2)' }}>Friday Khutbah</p>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 'var(--text-sm)', margin: 0 }}>Next live stream: Friday, 12:15 PM</p>
        </div>

        <Button variant="white" size="lg" style={{ marginTop: 'var(--space-4)' }}>
          <PlayCircle size={18} /> Watch on YouTube
        </Button>
      </div>

      {/* Schedule */}
      <div style={{ position: 'relative', padding: 'var(--space-6)' }}>
        <h3 style={{ color: '#fff', margin: '0 0 var(--space-4)', fontSize: 'var(--text-lg)' }}>Broadcast Schedule</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {LIVE_SCHEDULE.map(item => (
            <div key={item.id} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 'var(--space-3) var(--space-4)',
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 'var(--radius-sm)',
            }}>
              <div>
                <div style={{ color: '#fff', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', marginBottom: 2 }}>{item.title}</div>
                <div style={{ color: 'var(--green-200)', fontSize: 'var(--text-xs)' }}>{item.day} · {item.time}</div>
              </div>
              <Badge variant={item.type === 'live' ? 'default' : 'gray'}>
                {item.type === 'live' ? '🔴 Live' : '▶ Recorded'}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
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
      <h3 style={{ marginBottom: 'var(--space-6)' }}>Virtual Tour</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
        {spots.map(s => (
          <div key={s.label} style={{
            background: 'var(--green-50)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            border: '1px solid var(--green-100)',
          }}>
            <div style={{
              height: 160,
              background: 'linear-gradient(135deg, var(--green-100), var(--green-200))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: 'var(--space-2)',
            }}>
              <Camera size={32} color="var(--green-500)" />
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--green-600)', fontWeight: 'var(--weight-semibold)' }}>360° View</span>
            </div>
            <div style={{ padding: 'var(--space-4)' }}>
              <h4 style={{ margin: '0 0 var(--space-1)', fontSize: 'var(--text-base)' }}>{s.label}</h4>
              <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Media() {
  return (
    <div>
      <DMPageIntro
        eyebrow="Stay Connected"
        title="Watch & Visit"
        lede="Catch our live Friday khutbah, browse recorded lectures, or take a virtual tour of Masjid Darul Makmur."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="right 30%"
      />

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 'var(--space-10)', alignItems: 'start', marginBottom: 'var(--space-12)' }}>
            <LiveStreamPanel />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', border: '1px solid var(--green-100)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                  <Radio size={20} color="var(--green-600)" />
                  <h4 style={{ margin: 0 }}>Subscribe for Alerts</h4>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', margin: '0 0 var(--space-4)', lineHeight: 1.6 }}>
                  Get notified when we go live. Subscribe on YouTube for instant notifications.
                </p>
                <Button variant="primary" style={{ width: '100%' }}>
                  Subscribe on YouTube
                </Button>
              </div>

              <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', border: '1px solid var(--green-100)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                  <Calendar size={20} color="var(--green-600)" />
                  <h4 style={{ margin: 0 }}>Visit the Mosque</h4>
                </div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Daily prayers</span><span style={{ color: 'var(--ink)' }}>Open</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Admin office</span><span style={{ color: 'var(--ink)' }}>Mon–Fri 9–5</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Library</span><span style={{ color: 'var(--ink)' }}>Sat & Sun 10–4</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <VirtualTour />
        </div>
      </section>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
