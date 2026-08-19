import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Badge, Button, Input, Textarea, Select, Tabs, DMPageIntro } from '../components/shared';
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

const USTAZ_TABS_ID = 'ustaz-service-tabs';

function AskForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', question: '' });
  const [submitted, setSubmitted] = useState(false);
  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  if (submitted) return (
    <div className="dm-service-confirmation dm-service-panel">
      <div aria-hidden="true" className="dm-service-confirmation-mark">✓</div>
      <h3>Question Submitted</h3>
      <p>JazakAllahu khairan for trusting us with it. One of our asatizah will read your question properly and reply within 3–5 working days to <strong>{form.email}</strong>.</p>
      <Button variant="outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', topic: '', question: '' }); }}>Ask Another Question</Button>
    </div>
  );

  return (
    <div className="dm-service-split">
      <div className="dm-service-form-stack">
        <Input label="Your Name" value={form.name} onChange={(event) => setField('name', event.target.value)} required />
        <Input label="Email Address" value={form.email} onChange={(event) => setField('email', event.target.value)} type="email" required />
        <Select label="Topic" value={form.topic} onChange={(event) => setField('topic', event.target.value)} options={TOPICS} required />
        <Textarea label="Your Question" value={form.question} onChange={(event) => setField('question', event.target.value)} placeholder="Tell us the situation in your own words — the more detail, the better we can answer…" rows={5} required />
        <Button variant="primary" disabled={!form.name || !form.email || !form.topic || !form.question} onClick={() => setSubmitted(true)}>Submit Question</Button>
      </div>
      <aside className="dm-service-panel">
        <h3>Before You Ask</h3>
        <p>Ask anything — about faith, family, money, doubt, or the thing you’ve been too embarrassed to raise. Every question reaches a qualified ustaz and stays confidential.</p>
        <p>New to Islam or not Muslim at all? You are just as welcome here. A first name is enough.</p>
        <p>Response time: <strong>3–5 working days</strong>.</p>
        <small>For urgent matters, please call the mosque at +65 6752 1402.</small>
      </aside>
    </div>
  );
}

function QAAccordion() {
  const [open, setOpen] = useState(null);
  return (
    <div>
      <h3 className="dm-service-section-title">Questions Others Have Asked</h3>
      <div className="dm-service-accordion">
        {ANSWERED_QA.map((answer) => (
          <article key={answer.id} className="dm-service-accordion-item" data-open={open === answer.id}>
            <button
              type="button"
              id={`ustaz-answer-trigger-${answer.id}`}
              aria-label={answer.question}
              aria-expanded={open === answer.id}
              aria-controls={`ustaz-answer-panel-${answer.id}`}
              onClick={() => setOpen(open === answer.id ? null : answer.id)}
            >
              <span>
                <strong>{answer.question}</strong>
                <span className="dm-service-badges"><Badge>{answer.category}</Badge><small>{answer.date}</small></span>
              </span>
              {open === answer.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {open === answer.id && (
              <div id={`ustaz-answer-panel-${answer.id}`} role="region" aria-labelledby={`ustaz-answer-trigger-${answer.id}`}>
                <p>{answer.answer}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function AsatizahDirectory() {
  return (
    <div className="dm-service-card-grid dm-service-card-grid--ustaz">
      {ASATIZAH.map((ustaz) => {
        const initials = ustaz.name.split(' ').slice(1, 3).map((word) => word[0]).join('');
        return (
          <article key={ustaz.id} className="dm-service-card dm-service-ustaz-card">
            <div className="dm-service-ustaz-heading">
              <span aria-hidden="true" className="dm-service-initials">{initials}</span>
              <div><h3>{ustaz.name}</h3><p>{ustaz.title}</p></div>
            </div>
            <p className="dm-service-copy">{ustaz.bio}</p>
            <div className="dm-service-badges">{ustaz.expertise.map((expertise) => <Badge key={expertise}>{expertise}</Badge>)}</div>
            <div className="dm-service-detail-list"><span>🗓 Available: {ustaz.availability}</span><span>🌐 {ustaz.languages.join(', ')}</span></div>
            <Button variant="outline" size="sm" style={{ width: '100%' }}>Request Appointment</Button>
          </article>
        );
      })}
    </div>
  );
}

export default function Ustaz() {
  const [tab, setTab] = useState('ask');
  return (
    <div>
      <DMPageIntro eyebrow="No Question Too Small" title="Ask an Ustaz" lede="Something you’ve wondered about for years but never asked? Our asatizah answer every question that comes in — privately, plainly, and without judgement." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png" bgPosition="center 30%" />
      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <Tabs idBase={USTAZ_TABS_ID} label="Ask an Ustaz sections" tabs={[{ key: 'ask', label: 'Ask a Question' }, { key: 'answered', label: 'Answered Questions' }, { key: 'directory', label: 'Find an Ustaz' }]} active={tab} onChange={setTab} />
          <div id={`${USTAZ_TABS_ID}-panel-${tab}`} role="tabpanel" aria-labelledby={`${USTAZ_TABS_ID}-tab-${tab}`}>
            {tab === 'ask' && <AskForm />}
            {tab === 'answered' && <QAAccordion />}
            {tab === 'directory' && <AsatizahDirectory />}
          </div>
        </div>
      </section>
    </div>
  );
}
