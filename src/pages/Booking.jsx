import { useState } from 'react';
import { Building2, Users, Clock } from 'lucide-react';
import { Badge, Button, Input, Modal, DMPageIntro } from '../components/shared';
import { FACILITIES, BOOKING_SESSIONS } from '../data';

function availability(facilityId, dateStr, sessionId) {
  const seed = facilityId.charCodeAt(1) + dateStr.length + sessionId.charCodeAt(0);
  const statuses = ['available', 'available', 'available', 'booked', 'maintenance'];
  return statuses[seed % statuses.length];
}

function dateLabel(date) {
  return date.toLocaleDateString('en-SG', { weekday: 'short', day: 'numeric', month: 'short' });
}

function getDates() {
  const today = new Date(2026, 5, 12);
  return Array.from({ length: 14 }, (_, index) => {
    const date = new Date(today);
    date.setDate(date.getDate() + index);
    return date;
  });
}

function BookingModal({ facility, onClose }) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', purpose: '' });
  const [ref] = useState(() => `FB-${facility.id.toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`);
  const dates = getDates();
  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  if (step === 3) return (
    <Modal open onClose={onClose} title="Booking Confirmed">
      <div className="dm-service-confirmation">
        <div aria-hidden="true" className="dm-service-confirmation-mark">✓</div>
        <h3>Booking Request Submitted</h3>
        <p>We&apos;ll confirm within 2 working days.</p>
        <div className="dm-service-reference">
          <span>Reference Number</span>
          <strong>{ref}</strong>
          <small>{facility.name} · {selectedDate && dateLabel(selectedDate)} · {selectedSession && BOOKING_SESSIONS.find((session) => session.id === selectedSession)?.label}</small>
        </div>
        <Button variant="primary" onClick={onClose}>Done</Button>
      </div>
    </Modal>
  );

  if (step === 2) return (
    <Modal open onClose={onClose} title="Your Details">
      <div className="dm-service-modal-stack">
        <p className="dm-service-note"><strong>{facility.name}</strong> · {selectedDate && dateLabel(selectedDate)} · {selectedSession && BOOKING_SESSIONS.find((session) => session.id === selectedSession)?.label}</p>
        <Input label="Full Name" value={form.name} onChange={(event) => setField('name', event.target.value)} required />
        <Input label="Email" value={form.email} onChange={(event) => setField('email', event.target.value)} type="email" required />
        <Input label="Phone" value={form.phone} onChange={(event) => setField('phone', event.target.value)} type="tel" required />
        <Input label="Event / Purpose" value={form.purpose} onChange={(event) => setField('purpose', event.target.value)} placeholder="e.g. Aqiqah, meeting…" required />
        <div className="dm-service-actions">
          <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
          <Button variant="primary" onClick={() => setStep(3)} disabled={!form.name || !form.email || !form.phone || !form.purpose}>Submit Booking</Button>
        </div>
      </div>
    </Modal>
  );

  return (
    <Modal open onClose={onClose} title={`Book: ${facility.name}`} width={640}>
      <div className="dm-service-modal-stack">
        <div>
          <h4 className="dm-service-control-label">Select a Date</h4>
          <div className="dm-service-date-grid">
            {dates.map((date) => {
              const dateString = date.toISOString().slice(0, 10);
              const isSelected = selectedDate?.toISOString().slice(0, 10) === dateString;
              return (
                <button key={dateString} type="button" className="dm-service-date" data-selected={isSelected} aria-pressed={isSelected} aria-label={dateLabel(date)} onClick={() => setSelectedDate(date)}>
                  <span>{date.toLocaleDateString('en-SG', { weekday: 'short' })}</span>
                  <strong>{date.getDate()}</strong>
                </button>
              );
            })}
          </div>
        </div>

        {selectedDate && (
          <div>
            <h4 className="dm-service-control-label">Select a Session</h4>
            <div className="dm-service-session-list">
              {BOOKING_SESSIONS.map((session) => {
                const status = availability(facility.id, selectedDate.toISOString().slice(0, 10), session.id);
                const available = status === 'available';
                const isSelected = selectedSession === session.id;
                const statusLabel = status === 'maintenance' ? 'Maintenance' : 'Booked';
                return (
                  <button key={session.id} type="button" className="dm-service-session" data-selected={isSelected} aria-pressed={isSelected} aria-label={available ? `Select ${session.label} session, ${session.time}` : `${statusLabel} session, ${session.label}, ${session.time}`} disabled={!available} onClick={() => available && setSelectedSession(session.id)}>
                    <span><strong>{session.label}</strong><small>{session.time}</small></span>
                    <Badge variant={available ? 'default' : status === 'maintenance' ? 'gray' : 'full'}>{available ? 'Available' : status === 'maintenance' ? 'Maintenance' : 'Booked'}</Badge>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <Button variant="primary" disabled={!selectedDate || !selectedSession} onClick={() => setStep(2)}>Continue to Details</Button>
      </div>
    </Modal>
  );
}

export default function Booking() {
  const [booking, setBooking] = useState(null);

  return (
    <div>
      <DMPageIntro
        eyebrow="Our Doors, Your Occasion"
        title="Facility Booking"
        lede="Weddings, tahlil, study circles, community dinners — our halls and classrooms are here to be used. Pick a date online and we’ll confirm within 2 working days."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="right 40%"
      />

      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <div className="dm-service-card-grid dm-service-card-grid--booking">
            {FACILITIES.map((facility) => (
              <article key={facility.id} className="dm-service-card dm-service-facility-card">
                <div className="dm-service-icon-frame"><Building2 size={28} /></div>
                <div>
                  <h3>{facility.name}</h3>
                  <div className="dm-service-meta"><span><Users size={14} />{facility.capacity} pax</span><span><Clock size={14} />{facility.rate}</span></div>
                </div>
                <p className="dm-service-copy">{facility.description}</p>
                <div className="dm-service-badges">{facility.amenities.map((amenity) => <Badge key={amenity} variant="gray">{amenity}</Badge>)}</div>
                <Button variant="primary" onClick={() => setBooking(facility)}>Check Availability</Button>
              </article>
            ))}
          </div>

          <aside className="dm-service-callout">
            <h3>Booking Enquiries</h3>
            <p>For large events, custom requirements, or group bookings, please contact our admin team directly.</p>
            <div className="dm-service-meta"><span>📞 +65 6752 1402</span><span>✉ corporate@darulmakmur.mosque.sg</span><span>🕐 Mon–Fri, 9:00 AM – 5:00 PM</span></div>
          </aside>
        </div>
      </section>

      {booking && <BookingModal facility={booking} onClose={() => setBooking(null)} />}
    </div>
  );
}
