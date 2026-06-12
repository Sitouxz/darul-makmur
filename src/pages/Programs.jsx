import { useState } from 'react';
import { Book, Clock, MapPin, DollarSign, Calendar } from 'lucide-react';
import { SectionHeading, Badge, Button, Input, Modal, DMPageIntro, Chip, containerStyle } from '../components/shared';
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
  const barColor = !open ? 'var(--gray-300)' : pct > 90 ? 'var(--danger)' : pct > 70 ? 'var(--gold-300)' : 'var(--green-400)';
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--gray-500)', marginBottom: 4 }}>
        <span>{open ? `${seats} seats remaining` : 'Registration closed'}</span>
        <span>{pct}% filled</span>
      </div>
      <div style={{ height: 5, background: 'var(--gray-100)', borderRadius: 3 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 3 }} />
      </div>
    </div>
  );
}

function RegistrationModal({ program, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', phone: '', pax: '1' });
  const ref = `MDM-${program.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (step === 3) return (
    <Modal open onClose={onClose} title="Registration Confirmed">
      <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
        <div style={{ fontSize: 48, marginBottom: 'var(--space-4)' }}>✅</div>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>You're registered!</h3>
        <p style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-4)' }}>
          Confirmation sent to <strong>{form.email}</strong>
        </p>
        <div style={{ background: 'var(--green-50)', borderRadius: 'var(--radius-md)', padding: 'var(--space-5)', marginBottom: 'var(--space-6)' }}>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', marginBottom: 4 }}>Reference Number</div>
          <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-xl)', color: 'var(--green-700)' }}>{ref}</div>
        </div>
        <Button variant="primary" onClick={onClose}>Done</Button>
      </div>
    </Modal>
  );

  if (step === 2) return (
    <Modal open onClose={onClose} title="Confirm Registration">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-4)' }}>
          <h4 style={{ margin: '0 0 var(--space-2)', fontSize: 'var(--text-base)' }}>{program.title}</h4>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={13} />{program.schedule}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} />{program.venue}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><DollarSign size={13} />{program.fee}</span>
          </div>
        </div>
        {[['Name', form.name], ['Email', form.email], ['Phone', form.phone], ['Participants', form.pax]].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '6px 0', borderBottom: '1px solid var(--gray-100)' }}>
            <span style={{ color: 'var(--gray-500)' }}>{k}</span>
            <span style={{ fontWeight: 'var(--weight-semibold)', color: 'var(--ink)' }}>{v}</span>
          </div>
        ))}
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
          <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
          <Button variant="primary" onClick={() => setStep(3)}>Confirm Registration</Button>
        </div>
      </div>
    </Modal>
  );

  return (
    <Modal open onClose={onClose} title={`Register: ${program.title}`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <Input label="Full Name" value={form.name} onChange={e => setField('name', e.target.value)} placeholder="Your full name" required />
        <Input label="Email Address" value={form.email} onChange={e => setField('email', e.target.value)} type="email" placeholder="your@email.com" required />
        <Input label="Phone Number" value={form.phone} onChange={e => setField('phone', e.target.value)} type="tel" placeholder="+65 9XXX XXXX" required />
        <Input label="Number of Participants" value={form.pax} onChange={e => setField('pax', e.target.value)} type="number" placeholder="1" />
        <Button
          variant="primary"
          onClick={() => setStep(2)}
          disabled={!form.name || !form.email || !form.phone}
        >
          Continue
        </Button>
      </div>
    </Modal>
  );
}

export default function Programs() {
  const [cat, setCat] = useState('All');
  const [registering, setRegistering] = useState(null);

  const filtered = cat === 'All' ? PROGRAMS : PROGRAMS.filter(p => p.cats.includes(cat));

  return (
    <div>
      <DMPageIntro
        eyebrow="Learning & Community"
        title="Programs & Classes"
        lede="Join our religious classes, community workshops, and youth programmes. Something for every member of the family."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="right center"
      />

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          {/* Filter chips */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
            {CATS.map(c => (
              <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>
            ))}
          </div>

          {/* Program grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 'var(--space-6)' }}>
            {filtered.map(program => (
              <div key={program.id} style={{
                background: '#fff',
                border: '1px solid var(--gray-100)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
              }}>
                {/* Image area — real thumbnail if available, fallback to placeholder */}
                <div style={{ height: 200, overflow: 'hidden', position: 'relative', background: 'var(--green-50)' }}>
                  {PROGRAM_IMAGES[program.id] ? (
                    <img
                      src={PROGRAM_IMAGES[program.id]}
                      alt={program.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--green-50) 0%, var(--green-100) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Book size={48} color="var(--green-300)" />
                    </div>
                  )}
                </div>

                <div style={{ padding: 'var(--space-5)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {program.cats.map(c => <Badge key={c}>{c}</Badge>)}
                    {!program.open && <Badge variant="full">Registration Closed</Badge>}
                  </div>

                  <h3 style={{ margin: 0, fontSize: 'var(--text-xl)', lineHeight: 1.3 }}>{program.title}</h3>
                  <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--gray-500)', lineHeight: 1.6 }}>{program.excerpt}</p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} />{program.schedule}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} />{program.venue}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><DollarSign size={12} />{program.fee}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} />Starts {program.starts}</span>
                  </div>

                  <SeatMeter seats={program.seats} capacity={program.capacity} open={program.open} />

                  <Button
                    variant={program.open ? 'primary' : 'outline'}
                    style={{ marginTop: 'auto' }}
                    onClick={() => setRegistering(program)}
                  >
                    {program.open ? 'Register Now' : 'Join Waitlist'}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-20)', color: 'var(--gray-400)' }}>
              No programs in this category right now. Check back soon.
            </div>
          )}
        </div>
      </section>

      {registering && (
        <RegistrationModal program={registering} onClose={() => setRegistering(null)} />
      )}
    </div>
  );
}
