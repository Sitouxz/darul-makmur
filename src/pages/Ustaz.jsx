import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Badge, Button, Input, Textarea, Select, Tabs, DMPageIntro, containerStyle } from '../components/shared';
import { ASATIZAH, ANSWERED_QA } from '../data';

const TOPICS = [
  { value: '', label: 'Select a topic…' },
  { value: 'fiqh', label: 'Fiqh (Islamic Law)' },
  { value: 'aqidah', label: 'Aqidah (Faith)' },
  { value: 'family', label: 'Family & Marriage' },
  { value: 'zakat', label: 'Zakat & Finance' },
  { value: 'ibadah', label: 'Ibadah (Worship)' },
  { value: 'youth', label: 'Youth & Contemporary Issues' },
  { value: 'other', label: 'Other' },
];

function AskForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', question: '' });
  const [submitted, setSubmitted] = useState(false);
  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) return (
    <div style={{ textAlign: 'center', padding: 'var(--space-12)', background: 'var(--green-50)', borderRadius: 'var(--radius-md)' }}>
      <div style={{ fontSize: 48, marginBottom: 'var(--space-4)' }}>📬</div>
      <h3 style={{ marginBottom: 'var(--space-2)' }}>Question Submitted</h3>
      <p style={{ color: 'var(--gray-500)', maxWidth: 400, margin: '0 auto var(--space-6)' }}>
        JazakAllahu khairan. One of our asatizah will review your question and respond within 3–5 working days to <strong>{form.email}</strong>.
      </p>
      <Button variant="outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', topic: '', question: '' }); }}>
        Ask Another Question
      </Button>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-10)', alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <Input label="Your Name" value={form.name} onChange={e => setField('name', e.target.value)} required />
        <Input label="Email Address" value={form.email} onChange={e => setField('email', e.target.value)} type="email" required />
        <Select label="Topic" value={form.topic} onChange={e => setField('topic', e.target.value)} options={TOPICS} required />
        <Textarea
          label="Your Question"
          value={form.question}
          onChange={e => setField('question', e.target.value)}
          placeholder="Please be as specific as possible…"
          rows={5}
          required
        />
        <Button
          variant="primary"
          disabled={!form.name || !form.email || !form.topic || !form.question}
          onClick={() => setSubmitted(true)}
        >
          Submit Question
        </Button>
      </div>

      {/* Side note */}
      <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', border: '1px solid var(--green-100)' }}>
        <h4 style={{ margin: '0 0 var(--space-3)' }}>About This Service</h4>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', lineHeight: 1.7, margin: '0 0 var(--space-4)' }}>
          Our asatizah provide guidance based on Islamic principles. Questions are answered with care and confidentiality.
        </p>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-500)', lineHeight: 1.7, margin: '0 0 var(--space-4)' }}>
          Response time: <strong>3–5 working days</strong>.
        </p>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-400)', margin: 0 }}>
          For urgent matters, please call the mosque at +65 6752 1402.
        </p>
      </div>
    </div>
  );
}

function QAAccordion() {
  const [open, setOpen] = useState(null);
  return (
    <div>
      <h3 style={{ marginBottom: 'var(--space-6)' }}>Previously Answered Questions</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {ANSWERED_QA.map(qa => (
          <div key={qa.id} style={{
            border: '1px solid var(--gray-100)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}>
            <button
              onClick={() => setOpen(open === qa.id ? null : qa.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: 'var(--space-5)',
                background: open === qa.id ? 'var(--green-50)' : '#fff',
                border: 'none', cursor: 'pointer', textAlign: 'left',
                transition: 'background var(--dur-fast)',
              }}
            >
              <div style={{ flex: 1, marginRight: 'var(--space-4)' }}>
                <div style={{ fontWeight: 'var(--weight-semibold)', color: 'var(--ink)', fontSize: 'var(--text-base)', marginBottom: 4 }}>
                  {qa.question}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Badge>{qa.category}</Badge>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-400)' }}>{qa.date}</span>
                </div>
              </div>
              {open === qa.id ? <ChevronUp size={18} color="var(--green-600)" /> : <ChevronDown size={18} color="var(--gray-400)" />}
            </button>
            {open === qa.id && (
              <div style={{ padding: 'var(--space-5)', borderTop: '1px solid var(--green-100)', background: '#fff' }}>
                <p style={{ margin: 0, color: 'var(--gray-600)', lineHeight: 1.8, fontSize: 'var(--text-sm)' }}>{qa.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AsatizahDirectory() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
      {ASATIZAH.map(a => {
        const initials = a.name.split(' ').slice(1, 3).map(w => w[0]).join('');
        return (
          <div key={a.id} style={{
            background: '#fff',
            border: '1px solid var(--gray-100)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-6)',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <div style={{
                width: 52, height: 52,
                background: 'var(--green-600)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 'var(--text-lg)',
                flexShrink: 0,
              }}>{initials}</div>
              <div>
                <h4 style={{ margin: '0 0 2px', fontSize: 'var(--text-base)' }}>{a.name}</h4>
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--green-600)', fontWeight: 'var(--weight-semibold)' }}>{a.title}</p>
              </div>
            </div>

            <p style={{ margin: '0 0 var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--gray-500)', lineHeight: 1.6 }}>{a.bio}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 'var(--space-3)' }}>
              {a.expertise.map(e => <Badge key={e}>{e}</Badge>)}
            </div>

            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', display: 'flex', flexDirection: 'column', gap: 3, marginBottom: 'var(--space-4)' }}>
              <span>🗓 Available: {a.availability}</span>
              <span>🌐 {a.languages.join(', ')}</span>
            </div>

            <Button variant="outline" size="sm" style={{ width: '100%' }}>
              Request Appointment
            </Button>
          </div>
        );
      })}
    </div>
  );
}

export default function Ustaz() {
  const [tab, setTab] = useState('ask');

  return (
    <div>
      <DMPageIntro
        eyebrow="Seek Knowledge"
        title="Ask an Ustaz"
        lede="Have a question about Islam, family matters, or religious obligations? Our qualified asatizah are here to help."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="center 30%"
      />

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          <Tabs
            tabs={[
              { key: 'ask', label: 'Ask a Question' },
              { key: 'answered', label: 'Answered Questions' },
              { key: 'directory', label: 'Find an Ustaz' },
            ]}
            active={tab}
            onChange={setTab}
          />

          {tab === 'ask' && <AskForm />}
          {tab === 'answered' && <QAAccordion />}
          {tab === 'directory' && <AsatizahDirectory />}
        </div>
      </section>
    </div>
  );
}
