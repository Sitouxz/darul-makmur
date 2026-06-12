import { useState } from 'react';
import { Heart, QrCode, CheckCircle } from 'lucide-react';
import { Badge, Button, Input, DMPageIntro, containerStyle } from '../components/shared';
import { MOSQUE_INFO } from '../data';

const PURPOSES = [
  { id: 'general', label: 'General Donation', icon: '🕌', desc: 'Support daily operations, utilities, and maintenance of the mosque.', color: 'var(--green-600)', bg: 'var(--green-50)' },
  { id: 'upgrading', label: 'Mosque Upgrading Fund', icon: '🏗', desc: 'Contribute to renovation and infrastructure improvements.', color: 'var(--green-600)', bg: 'var(--green-50)' },
  { id: 'zakat', label: 'Zakat', icon: '⚖️', desc: 'Fulfil your annual zakat obligation. Distributed to eligible recipients by MUIS.', color: '#7a5800', bg: 'var(--gold-100)' },
  { id: 'fidyah', label: 'Fidyah', icon: '🌙', desc: 'Payment for missed fasts due to illness or travel.', color: '#7a5800', bg: 'var(--gold-100)' },
];

const AMOUNTS = [10, 25, 50, 100, 250];

function ImpactCard({ amount, purpose }) {
  const impacts = {
    general: [
      [10, 'Pays for 1 hour of electricity in the mosque'],
      [25, 'Covers daily cleaning supplies for a week'],
      [50, 'Funds one session of the seniors\' zikir circle'],
      [100, 'Supports a family in need for one week'],
      [250, 'Contributes to mosque maintenance for a month'],
    ],
    upgrading: [
      [10, 'Buys tiles for the wudhu area renovation'],
      [25, 'Covers one set of classroom chairs'],
      [50, 'Pays for electrical fittings in one room'],
      [100, 'Covers a section of new flooring'],
      [250, 'Funds structural repairs to one prayer area'],
    ],
    zakat: [
      [10, 'Provides groceries for a needy family'],
      [25, 'Covers transport assistance for a week'],
      [50, 'Supports a student\'s education for a month'],
      [100, 'Helps a family with rental assistance'],
      [250, 'Provides comprehensive support to an asnaf'],
    ],
    fidyah: [
      [10, 'Fidyah for approx. 7 missed fasts'],
      [25, 'Fidyah for approx. 17 missed fasts'],
      [50, 'Fidyah for approx. 35 missed fasts'],
      [100, 'Fidyah for approx. 70 missed fasts'],
      [250, 'Fidyah for one full month of missed fasts'],
    ],
  };

  const list = impacts[purpose] || impacts.general;
  const match = [...list].reverse().find(([a]) => a <= amount);
  if (!match) return null;

  return (
    <div style={{ background: 'var(--green-50)', border: '1px solid var(--green-100)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)' }}>
      <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-start' }}>
        <Heart size={16} color="var(--green-600)" style={{ flexShrink: 0, marginTop: 2 }} />
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--green-700)', lineHeight: 1.5 }}>{match[1]}</p>
      </div>
    </div>
  );
}

function PayNowQR() {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--gray-200)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-6)',
      textAlign: 'center',
    }}>
      <h4 style={{ marginBottom: 'var(--space-3)' }}>Pay via PayNow</h4>
      <div style={{
        width: 140, height: 140,
        background: 'var(--gray-50)',
        border: '1px solid var(--gray-200)',
        borderRadius: 'var(--radius-sm)',
        margin: '0 auto var(--space-4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
        gap: 6,
      }}>
        <QrCode size={48} color="var(--gray-400)" />
        <span style={{ fontSize: 10, color: 'var(--gray-400)' }}>QR placeholder</span>
      </div>
      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', margin: '0 0 2px' }}>UEN</p>
      <p style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--ink)', margin: '0 0 var(--space-3)' }}>{MOSQUE_INFO.uen}</p>
      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-400)', margin: 0 }}>Scan with any Singapore banking app</p>
    </div>
  );
}

export default function Donate() {
  const [purpose, setPurpose] = useState('general');
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '' });

  const finalAmount = custom ? parseFloat(custom) : amount;
  const selectedPurpose = PURPOSES.find(p => p.id === purpose);

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) return (
    <div>
      <DMPageIntro eyebrow="Thank You" title="JazakAllahu Khairan" lede="Your donation has been received. May Allah accept your generosity." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png" bgPosition="center 35%" />
      <section style={{ padding: 'var(--space-16) 0', background: '#fff' }}>
        <div style={{ ...containerStyle, maxWidth: 480, textAlign: 'center' }}>
          <CheckCircle size={64} color="var(--green-500)" style={{ margin: '0 auto var(--space-6)' }} />
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Donation Recorded</h3>
          <p style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-6)', lineHeight: 1.7 }}>
            A receipt has been sent to <strong>{form.email}</strong>. Your contribution of <strong>${finalAmount}</strong> to {selectedPurpose?.label} is recorded.
          </p>
          <Button variant="primary" onClick={() => { setSubmitted(false); setAmount(50); setCustom(''); }}>
            Make Another Donation
          </Button>
        </div>
      </section>
    </div>
  );

  return (
    <div>
      <DMPageIntro
        eyebrow="Give Generously"
        title="Donate to Darul Makmur"
        lede="Your contributions keep our mosque thriving and our community supported. Every donation, large or small, is deeply appreciated."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
        bgPosition="right 30%"
      />

      <section style={{ padding: 'var(--space-12) 0 var(--space-16)', background: '#fff' }}>
        <div style={containerStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-10)', alignItems: 'start' }}>
            {/* Main form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
              {/* Purpose selection */}
              <div>
                <h3 style={{ marginBottom: 'var(--space-4)' }}>Choose Purpose</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
                  {PURPOSES.map(p => (
                    <button
                      key={p.id}
                      onClick={() => setPurpose(p.id)}
                      style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-2)',
                        padding: 'var(--space-5)',
                        background: purpose === p.id ? p.bg : '#fff',
                        border: `1.5px solid ${purpose === p.id ? p.color : 'var(--gray-200)'}`,
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      <span style={{ fontSize: 24 }}>{p.icon}</span>
                      <span style={{ fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-sm)', color: purpose === p.id ? p.color : 'var(--ink)' }}>{p.label}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', lineHeight: 1.4 }}>{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount selection */}
              <div>
                <h3 style={{ marginBottom: 'var(--space-4)' }}>Select Amount</h3>
                <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
                  {AMOUNTS.map(a => (
                    <button
                      key={a}
                      onClick={() => { setAmount(a); setCustom(''); }}
                      style={{
                        padding: '10px 20px',
                        border: `1.5px solid ${amount === a && !custom ? selectedPurpose?.color || 'var(--green-600)' : 'var(--gray-200)'}`,
                        background: amount === a && !custom ? selectedPurpose?.bg || 'var(--green-50)' : '#fff',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: 'var(--weight-semibold)',
                        fontSize: 'var(--text-sm)',
                        color: amount === a && !custom ? selectedPurpose?.color || 'var(--green-600)' : 'var(--gray-600)',
                        cursor: 'pointer',
                        transition: 'all var(--dur-fast)',
                      }}
                    >
                      ${a}
                    </button>
                  ))}
                </div>
                <Input
                  label="Or enter a custom amount (SGD)"
                  value={custom}
                  onChange={e => { setCustom(e.target.value); setAmount(0); }}
                  type="number"
                  placeholder="Enter amount"
                />
              </div>

              {/* Impact */}
              {finalAmount > 0 && <ImpactCard amount={finalAmount} purpose={purpose} />}

              {/* Donor details */}
              <div>
                <h3 style={{ marginBottom: 'var(--space-4)' }}>Your Details</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <Input label="Full Name" value={form.name} onChange={e => setField('name', e.target.value)} required />
                  <Input label="Email (for receipt)" value={form.email} onChange={e => setField('email', e.target.value)} type="email" required />
                </div>
              </div>

              <Button
                variant={purpose === 'zakat' || purpose === 'fidyah' ? 'gold' : 'primary'}
                size="lg"
                disabled={!finalAmount || finalAmount <= 0 || !form.name || !form.email}
                onClick={() => setSubmitted(true)}
              >
                {purpose === 'zakat' ? 'Pay Zakat' : purpose === 'fidyah' ? 'Pay Fidyah' : 'Donate'} {finalAmount > 0 ? `$${finalAmount}` : ''}
              </Button>
            </div>

            {/* Sticky side panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', position: 'sticky', top: 'calc(var(--header-h) + 32px)' }}>
              <div style={{ background: 'var(--surface-tint)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', border: '1px solid var(--green-100)' }}>
                <h4 style={{ marginBottom: 'var(--space-4)' }}>Your Donation Summary</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                  {[
                    ['Purpose', selectedPurpose?.label || '—'],
                    ['Amount', finalAmount ? `$${finalAmount} SGD` : '—'],
                    ['Recipient', 'Masjid Darul Makmur'],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', padding: '4px 0', borderBottom: '1px solid var(--gray-100)' }}>
                      <span style={{ color: 'var(--gray-500)' }}>{k}</span>
                      <span style={{ fontWeight: 'var(--weight-semibold)', color: 'var(--ink)' }}>{v}</span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-400)', margin: 0, lineHeight: 1.5 }}>
                  Tax deductible donations issue IRAS-approved receipts. Contact us for IPC queries.
                </p>
              </div>

              <PayNowQR />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
