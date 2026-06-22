import { AlertCircle, CheckCircle, XCircle, Users } from 'lucide-react';
import { Badge, DMPageIntro, containerStyle, DM_STATUS, DM_AREAS } from '../components/shared';

export default function Capacity({ status = 'filling' }) {
  const s = DM_STATUS[status] || DM_STATUS.available;
  const statusIcon = status === 'available' ? CheckCircle : status === 'filling' ? AlertCircle : XCircle;
  const StatusIcon = statusIcon;

  return (
    <div>
      <DMPageIntro
        eyebrow="Live Status"
        title="Mosque Capacity"
        lede="Real-time guidance on space availability to help you plan your visit."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="center 40%"
      >
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          marginTop: 'var(--space-4)',
          padding: '6px 14px',
          background: 'rgba(255,255,255,0.15)',
          borderRadius: 'var(--radius-pill)',
          fontSize: 'var(--text-sm)',
          fontFamily: 'var(--font-ui)',
          fontWeight: 'var(--weight-semibold)',
          color: '#fff',
        }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.dot, display: 'inline-block' }} />
          {s.label}
        </div>
      </DMPageIntro>

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          {/* Advice banner */}
          <div style={{
            background: status === 'available' ? 'var(--green-50)' : status === 'filling' ? 'var(--gold-100)' : '#fde8e6',
            border: `1px solid ${status === 'available' ? 'var(--green-200)' : status === 'filling' ? '#e0b341' : 'var(--danger)'}`,
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-5) var(--space-6)',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 'var(--space-3)',
            marginBottom: 'var(--space-10)',
          }}>
            <StatusIcon size={20} color={status === 'available' ? 'var(--green-600)' : status === 'filling' ? '#7a5800' : 'var(--danger)'} style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ margin: 0, color: status === 'available' ? 'var(--green-700)' : status === 'filling' ? '#3d2c00' : '#7a1a12', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
              {s.advice}
            </p>
          </div>

          {/* Area cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-6)', marginBottom: 'var(--space-12)' }}>
            {DM_AREAS.map(area => {
              const current = s.areas[area.key];
              const pct = Math.round(current / area.capacity * 100);
              const barColor = pct < 60 ? 'var(--green-400)' : pct < 85 ? 'var(--gold-300)' : 'var(--danger)';
              return (
                <div key={area.key} style={{
                  background: '#fff',
                  border: '1px solid var(--gray-100)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-6)',
                  boxShadow: 'var(--shadow-sm)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                    <Users size={18} color="var(--green-600)" />
                    <span style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)', color: 'var(--gray-600)' }}>
                      {area.label}
                    </span>
                  </div>
                  <div style={{ fontSize: 'var(--text-5xl)', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--ink)', lineHeight: 1, marginBottom: 'var(--space-1)', letterSpacing: '-0.03em' }}>
                    {current.toLocaleString()}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-400)', marginBottom: 'var(--space-4)' }}>
                    of {area.capacity.toLocaleString()} capacity
                  </div>
                  <div style={{ height: 8, background: 'var(--gray-100)', borderRadius: 4 }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 4, transition: 'width 0.6s var(--ease-out)' }} />
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 'var(--text-xs)', color: 'var(--gray-400)', marginTop: 4 }}>{pct}%</div>
                </div>
              );
            })}
          </div>

          {/* Friday guidance */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)' }}>
            <div style={{ background: 'var(--surface-band)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Friday Prayer Checklist</h3>
              {[
                'Arrive at least 20 minutes before the adhan',
                'Perform wudhu at home when possible',
                'Bring your own prayer mat on busy Fridays',
                'Overflow area is available in the car park',
                'Listen attentively — speaking during khutbah is not permitted',
                'Park responsibly and follow carpark attendant instructions',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', padding: 'var(--space-2) 0', borderBottom: i < 5 ? '1px solid var(--gray-100)' : 'none' }}>
                  <CheckCircle size={16} color="var(--green-500)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', border: '1px solid var(--green-100)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Raya & Special Prayers</h3>
              <p style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)', lineHeight: 1.7, marginBottom: 'var(--space-4)' }}>
                During Hari Raya Aidilfitri and Aidiladha, additional prayer spaces are set up in the mosque compound and surrounding areas.
              </p>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div>🕌 <strong>Aidilfitri:</strong> 7:00 AM & 8:00 AM congregations</div>
                <div>🕌 <strong>Aidiladha:</strong> 7:30 AM congregation</div>
                <div>📍 Overflow at multi-storey car park</div>
                <div>🚌 Shuttle buses from Yishun MRT</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
