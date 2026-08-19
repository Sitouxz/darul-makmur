import { AlertCircle, CheckCircle, XCircle, Users } from 'lucide-react';
import { DMPageIntro, DM_STATUS, DM_AREAS } from '../components/shared';

export default function Capacity({ status = 'filling' }) {
  const currentStatus = DM_STATUS[status] || DM_STATUS.available;
  const StatusIcon = status === 'available' ? CheckCircle : status === 'filling' ? AlertCircle : XCircle;

  return (
    <div>
      <DMPageIntro eyebrow="Right Now at the Mosque" title="Mosque Capacity" lede="How full each hall is at this moment, so you know whether to leave now or finish your coffee first." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png" bgPosition="center 40%">
        <span className="dm-service-status-pill" style={{ background: currentStatus.bg, color: currentStatus.text }}>
          <span style={{ background: currentStatus.dot }} />{currentStatus.label}
        </span>
      </DMPageIntro>

      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <div className="dm-service-capacity-advice" style={{ background: currentStatus.bg, color: currentStatus.text }}>
            <StatusIcon size={20} /><p>{currentStatus.advice}</p>
          </div>

          <div className="dm-service-card-grid dm-service-card-grid--capacity">
            {DM_AREAS.map((area) => {
              const current = currentStatus.areas[area.key];
              const pct = Math.round((current / area.capacity) * 100);
              const barColor = pct < 60 ? 'var(--brand-teal)' : pct < 85 ? 'var(--brand-yellow)' : 'var(--brand-charcoal)';
              return (
                <article key={area.key} className="dm-service-card dm-service-capacity-card">
                  <div className="dm-service-capacity-label"><Users size={18} />{area.label}</div>
                  <strong>{current.toLocaleString()}</strong>
                  <span>of {area.capacity.toLocaleString()} capacity</span>
                  <div className="dm-service-meter-track"><div className="dm-service-meter-bar" style={{ width: `${pct}%`, background: barColor }} /></div>
                  <small>{pct}%</small>
                </article>
              );
            })}
          </div>

          <div className="dm-service-capacity-notes">
            <article className="dm-service-panel">
              <h3>Friday Prayer Checklist</h3>
              {[
                'Arrive at least 20 minutes before the adhan',
                'Perform wudhu at home when possible',
                'Bring your own prayer mat on busy Fridays',
                'Overflow area is available in the car park',
                'Listen attentively — speaking during khutbah is not permitted',
                'Park responsibly and follow carpark attendant instructions',
              ].map((item) => <p key={item} className="dm-service-check"><CheckCircle size={16} />{item}</p>)}
            </article>
            <article className="dm-service-panel">
              <h3>Raya & Special Prayers</h3>
              <p>During Hari Raya Aidilfitri and Aidiladha, additional prayer spaces are set up in the mosque compound and surrounding areas.</p>
              <div className="dm-service-detail-list">
                <span>🕌 <strong>Aidilfitri:</strong> 7:00 AM & 8:00 AM congregations</span>
                <span>🕌 <strong>Aidiladha:</strong> 7:30 AM congregation</span>
                <span>📍 Overflow at multi-storey car park</span>
                <span>🚌 Shuttle buses from Yishun MRT</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
