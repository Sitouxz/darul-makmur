import { useState } from 'react';
import { Clock, MapPin, DollarSign, Calendar } from 'lucide-react';
import { Badge, Button, Input, Modal, DMPageIntro, Chip } from '../components/shared';
import { PROGRAMS } from '../data';

const CATS = ['All', 'Quranic Learning', 'Community', 'Family', 'Youth'];

/* Real thumbnails from darulmakmur.sg — mapped by program id */
const PROGRAM_IMAGES = {
  p1: 'https://darulmakmur.sg/wp-content/uploads/2026/04/WEB-THUMBNAIL-1.png',
  p2: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL-ay.png',
  p3: 'https://darulmakmur.sg/wp-content/uploads/2025/09/gtr-thumbnail.jpg',
  p4: 'https://darulmakmur.sg/wp-content/uploads/2025/10/thumbnail-fardhu-ain.jpg',
  p5: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL.png',
  p6: 'https://darulmakmur.sg/wp-content/uploads/2025/08/tn-bm2-1.png',
};

function SeatMeter({ seats, capacity, open }) {
  const pct = Math.round((capacity - seats) / capacity * 100);
  const barColor = !open || pct > 90
    ? 'var(--brand-charcoal)'
    : pct > 70 ? 'var(--brand-yellow)' : 'var(--brand-teal)';

  return (
    <div className="dm-service-meter">
      <div className="dm-service-meter-label">
        <span>{open ? `${seats} seats remaining` : 'Registration closed'}</span>
        <span>{pct}% filled</span>
      </div>
      <div className="dm-service-meter-track">
        <div className="dm-service-meter-bar" style={{ width: `${pct}%`, background: barColor }} />
      </div>
    </div>
  );
}

function RegistrationModal({ program, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', pax: '1' });
  const [ref] = useState(() => `MDM-${program.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  if (step === 3) return (
    <Modal open onClose={onClose} title="Registration Confirmed">
      <div className="dm-service-confirmation">
        <div aria-hidden="true" className="dm-service-confirmation-mark">✓</div>
        <h3>You&apos;re registered!</h3>
        <p>Confirmation sent to <strong>{form.email}</strong></p>
        <div className="dm-service-reference">
          <span>Reference Number</span>
          <strong>{ref}</strong>
        </div>
        <Button variant="primary" onClick={onClose}>Done</Button>
      </div>
    </Modal>
  );

  if (step === 2) return (
    <Modal open onClose={onClose} title="Confirm Registration">
      <div className="dm-service-modal-stack">
        <div className="dm-service-note">
          <h4>{program.title}</h4>
          <p><Calendar size={13} />{program.schedule}</p>
          <p><MapPin size={13} />{program.venue}</p>
          <p><DollarSign size={13} />{program.fee}</p>
        </div>
        <dl className="dm-service-summary-list">
          {[['Name', form.name], ['Email', form.email], ['Phone', form.phone], ['Participants', form.pax]].map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className="dm-service-actions">
          <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
          <Button variant="primary" onClick={() => setStep(3)}>Confirm Registration</Button>
        </div>
      </div>
    </Modal>
  );

  return (
    <Modal open onClose={onClose} title={`Register: ${program.title}`}>
      <div className="dm-service-modal-stack">
        <Input label="Full Name" value={form.name} onChange={(event) => setField('name', event.target.value)} placeholder="Your full name" required />
        <Input label="Email Address" value={form.email} onChange={(event) => setField('email', event.target.value)} type="email" placeholder="your@email.com" required />
        <Input label="Phone Number" value={form.phone} onChange={(event) => setField('phone', event.target.value)} type="tel" placeholder="+65 9XXX XXXX" required />
        <Input label="Number of Participants" value={form.pax} onChange={(event) => setField('pax', event.target.value)} type="number" placeholder="1" />
        <Button variant="primary" onClick={() => setStep(2)} disabled={!form.name || !form.email || !form.phone}>Continue</Button>
      </div>
    </Modal>
  );
}

export default function Programs() {
  const [cat, setCat] = useState('All');
  const [registering, setRegistering] = useState(null);
  const filtered = cat === 'All' ? PROGRAMS : PROGRAMS.filter((program) => program.cats.includes(cat));

  return (
    <div>
      <DMPageIntro
        eyebrow="Learn Together"
        title="Programs & Classes"
        lede="Quran from scratch, Arabic on Friday nights, futsal for the teenagers, and a room full of parents comparing notes. Pick one and turn up — no experience needed."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="right center"
      />

      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <div className="dm-service-toolbar" aria-label="Filter programs">
            {CATS.map((category) => (
              <Chip key={category} active={cat === category} onClick={() => setCat(category)}>{category}</Chip>
            ))}
          </div>

          <div className="dm-service-card-grid dm-service-card-grid--programs">
            {filtered.map((program) => (
              <article key={program.id} className="dm-service-card dm-service-program-card">
                <img className="dm-media dm-service-program-media" src={PROGRAM_IMAGES[program.id]} alt={program.title} />
                <div className="dm-service-card-body">
                  <div className="dm-service-badges">
                    {program.cats.map((category) => <Badge key={category}>{category}</Badge>)}
                    {!program.open && <Badge variant="full">Registration Closed</Badge>}
                  </div>
                  <h3>{program.title}</h3>
                  <p className="dm-service-copy">{program.excerpt}</p>
                  <div className="dm-service-detail-grid">
                    <span><Clock size={12} />{program.schedule}</span>
                    <span><MapPin size={12} />{program.venue}</span>
                    <span><DollarSign size={12} />{program.fee}</span>
                    <span><Calendar size={12} />Starts {program.starts}</span>
                  </div>
                  <SeatMeter seats={program.seats} capacity={program.capacity} open={program.open} />
                  <Button variant={program.open ? 'primary' : 'outline'} style={{ marginTop: 'auto' }} onClick={() => setRegistering(program)}>
                    {program.open ? 'Register Now' : 'Join Waitlist'}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && <p className="dm-service-empty">No programs in this category right now. Check back soon.</p>}
        </div>
      </section>

      {registering && <RegistrationModal program={registering} onClose={() => setRegistering(null)} />}
    </div>
  );
}
