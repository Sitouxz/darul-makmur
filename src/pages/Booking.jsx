import { useState } from 'react';
import { Building2, Users, Clock } from 'lucide-react';
import { SectionHeading, Badge, Button, Input, Modal, DMPageIntro, containerStyle } from '../components/shared';
import { FACILITIES, BOOKING_SESSIONS } from '../data';

function availability(facilityId, dateStr, sessionId) {
  const seed = facilityId.charCodeAt(1) + dateStr.length + sessionId.charCodeAt(0);
  const statuses = ['available', 'available', 'available', 'booked', 'maintenance'];
  return statuses[seed % statuses.length];
}

function dateLabel(d) {
  return d.toLocaleDateString('en-SG', { weekday: 'short', day: 'numeric', month: 'short' });
}

function getDates() {
  const today = new Date(2026, 5, 12); // Jun 12 2026
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    return d;
  });
}

function BookingModal({ facility, onClose }) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', purpose: '' });
  const dates = getDates();
  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const ref = `FB-${facility.id.toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  if (step === 3) return (
    <Modal open onClose={onClose} title="Booking Confirmed">
      <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
        <div style={{ fontSize: 48, marginBottom: 'var(--space-4)' }}>🏛️</div>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>Booking Request Submitted</h3>
        <p style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-4)' }}>We'll confirm within 2 working days.</p>
        <div style={{ background: 'var(--green-50)', borderRadius: 'var(--radius-md)', padding: 'var(--space-5)', marginBottom: 'var(--space-6)' }}>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', marginBottom: 4 }}>Reference Number</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-xl)', color: 'var(--green-700)' }}>{ref}</div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', marginTop: 4 }}>
            {facility.name} · {selectedDate && dateLabel(selectedDate)} · {selectedSession && BOOKING_SESSIONS.find(s => s.id === selectedSession)?.label}
          </div>
        </div>
        <Button variant="primary" onClick={onClose}>Done</Button>
      </div>
    </Modal>
  );

  if (step === 2) return (
    <Modal open onClose={onClose} title="Your Details">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--gray-500)' }}>
          <strong style={{ color: 'var(--ink)' }}>{facility.name}</strong> · {selectedDate && dateLabel(selectedDate)} · {selectedSession && BOOKING_SESSIONS.find(s => s.id === selectedSession)?.label}
        </div>
        <Input label="Full Name" value={form.name} onChange={e => setField('name', e.target.value)} required />
        <Input label="Email" value={form.email} onChange={e => setField('email', e.target.value)} type="email" required />
        <Input label="Phone" value={form.phone} onChange={e => setField('phone', e.target.value)} type="tel" required />
        <Input label="Event / Purpose" value={form.purpose} onChange={e => setField('purpose', e.target.value)} placeholder="e.g. Aqiqah, meeting…" required />
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
          <Button variant="primary" onClick={() => setStep(3)} disabled={!form.name || !form.email || !form.phone || !form.purpose}>
            Submit Booking
          </Button>
        </div>
      </div>
    </Modal>
  );

  return (
    <Modal open onClose={onClose} title={`Book: ${facility.name}`} width={640}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Date picker */}
        <div>
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--ink)', marginBottom: 'var(--space-3)' }}>Select a Date</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 'var(--space-1)' }}>
            {dates.map(d => {
              const ds = d.toISOString().slice(0, 10);
              const isSelected = selectedDate?.toISOString().slice(0, 10) === ds;
              return (
                <button
                  key={ds}
                  onClick={() => setSelectedDate(d)}
                  style={{
                    padding: '6px 4px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid ' + (isSelected ? 'var(--green-600)' : 'var(--gray-200)'),
                    background: isSelected ? 'var(--green-600)' : '#fff',
                    color: isSelected ? '#fff' : 'var(--ink)',
                    fontSize: 'var(--text-xs)',
                    cursor: 'pointer',
                    textAlign: 'center',
                    lineHeight: 1.4,
                  }}
                >
                  <div>{d.toLocaleDateString('en-SG', { weekday: 'short' })}</div>
                  <div style={{ fontWeight: 'var(--weight-semibold)' }}>{d.getDate()}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Session */}
        {selectedDate && (
          <div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--ink)', marginBottom: 'var(--space-3)' }}>Select a Session</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {BOOKING_SESSIONS.map(session => {
                const ds = selectedDate.toISOString().slice(0, 10);
                const status = availability(facility.id, ds, session.id);
                const available = status === 'available';
                const isSelected = selectedSession === session.id;
                return (
                  <button
                    key={session.id}
                    onClick={() => available && setSelectedSession(session.id)}
                    disabled={!available}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: 'var(--space-4)',
                      border: '1.5px solid ' + (isSelected ? 'var(--green-600)' : 'var(--gray-200)'),
                      borderRadius: 'var(--radius-sm)',
                      background: isSelected ? 'var(--green-50)' : available ? '#fff' : 'var(--gray-50)',
                      cursor: available ? 'pointer' : 'not-allowed',
                      opacity: available ? 1 : 0.6,
                    }}
                  >
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-sm)', color: 'var(--ink)' }}>{session.label}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>{session.time}</div>
                    </div>
                    <Badge variant={status === 'available' ? 'default' : status === 'maintenance' ? 'gray' : 'full'}>
                      {status === 'available' ? 'Available' : status === 'maintenance' ? 'Maintenance' : 'Booked'}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <Button
          variant="primary"
          disabled={!selectedDate || !selectedSession}
          onClick={() => setStep(2)}
        >
          Continue to Details
        </Button>
      </div>
    </Modal>
  );
}

export default function Booking() {
  const [booking, setBooking] = useState(null);

  return (
    <div>
      <DMPageIntro
        eyebrow="Spaces for the Community"
        title="Facility Booking"
        lede="Our spaces are available for community events, religious gatherings, and educational activities. Book online and we'll confirm within 2 working days."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="right 40%"
      />

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-6)' }}>
            {FACILITIES.map(f => (
              <div key={f.id} style={{
                background: '#fff',
                border: '1px solid var(--gray-100)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-6)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4)',
              }}>
                <div style={{
                  width: 56, height: 56,
                  background: 'var(--green-50)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Building2 size={28} color="var(--green-600)" />
                </div>

                <div>
                  <h3 style={{ margin: '0 0 var(--space-1)', fontSize: 'var(--text-xl)' }}>{f.name}</h3>
                  <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--gray-500)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Users size={14} />{f.capacity} pax</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={14} />{f.rate}</span>
                  </div>
                </div>

                <p style={{ margin: 0, color: 'var(--gray-500)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{f.description}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {f.amenities.map(a => <Badge key={a} variant="gray">{a}</Badge>)}
                </div>

                <Button variant="primary" onClick={() => setBooking(f)}>
                  Check Availability
                </Button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-12)', background: 'var(--surface-tint)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Booking Enquiries</h3>
            <p style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-4)' }}>
              For large events, custom requirements, or group bookings, please contact our admin team directly.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-6)', fontSize: 'var(--text-sm)', flexWrap: 'wrap' }}>
              <span>📞 +65 6752 1402</span>
              <span>✉ corporate@darulmakmur.mosque.sg</span>
              <span>🕐 Mon–Fri, 9:00 AM – 5:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {booking && <BookingModal facility={booking} onClose={() => setBooking(null)} />}
    </div>
  );
}
