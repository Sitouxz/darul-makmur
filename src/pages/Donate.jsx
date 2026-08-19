import { useState } from 'react';
import { Heart, QrCode, CheckCircle } from 'lucide-react';
import { Button, Input, DMPageIntro } from '../components/shared';
import { MOSQUE_INFO } from '../data';

const PURPOSES = [
  { id: 'general', label: 'General Donation', icon: '🕌', desc: 'Support daily operations, utilities, and maintenance of the mosque.', color: 'var(--brand-teal)', bg: 'rgba(20, 89, 87, 0.10)' },
  { id: 'upgrading', label: 'Mosque Upgrading Fund', icon: '🏗', desc: 'Contribute to renovation and infrastructure improvements.', color: 'var(--brand-teal)', bg: 'rgba(20, 89, 87, 0.10)' },
  { id: 'zakat', label: 'Zakat', icon: '⚖️', desc: 'Fulfil your annual zakat obligation. Distributed to eligible recipients by MUIS.', color: 'var(--brand-teal)', bg: 'rgba(254, 182, 22, 0.24)' },
  { id: 'fidyah', label: 'Fidyah', icon: '🌙', desc: 'Payment for missed fasts due to illness or travel.', color: 'var(--brand-teal)', bg: 'rgba(254, 182, 22, 0.24)' },
];

const AMOUNTS = [10, 25, 50, 100, 250];

function ImpactCard({ amount, purpose }) {
  const impacts = {
    general: [[10, 'Pays for 1 hour of electricity in the mosque'], [25, 'Covers daily cleaning supplies for a week'], [50, 'Funds one session of the seniors\' zikir circle'], [100, 'Supports a family in need for one week'], [250, 'Contributes to mosque maintenance for a month']],
    upgrading: [[10, 'Buys tiles for the wudhu area renovation'], [25, 'Covers one set of classroom chairs'], [50, 'Pays for electrical fittings in one room'], [100, 'Covers a section of new flooring'], [250, 'Funds structural repairs to one prayer area']],
    zakat: [[10, 'Provides groceries for a needy family'], [25, 'Covers transport assistance for a week'], [50, 'Supports a student\'s education for a month'], [100, 'Helps a family with rental assistance'], [250, 'Provides comprehensive support to an asnaf']],
    fidyah: [[10, 'Fidyah for approx. 7 missed fasts'], [25, 'Fidyah for approx. 17 missed fasts'], [50, 'Fidyah for approx. 35 missed fasts'], [100, 'Fidyah for approx. 70 missed fasts'], [250, 'Fidyah for one full month of missed fasts']],
  };
  const match = [...(impacts[purpose] || impacts.general)].reverse().find(([threshold]) => threshold <= amount);
  if (!match) return null;
  return <aside className="dm-service-impact"><Heart size={16} /><p>{match[1]}</p></aside>;
}

function PayNowQR() {
  return (
    <aside className="dm-service-paynow">
      <h3>Pay via PayNow</h3>
      <div><QrCode size={48} /><span>QR placeholder</span></div>
      <p>UEN</p>
      <strong>{MOSQUE_INFO.uen}</strong>
      <small>Scan with any Singapore banking app</small>
    </aside>
  );
}

export default function Donate() {
  const [purpose, setPurpose] = useState('general');
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '' });
  const finalAmount = custom ? parseFloat(custom) : amount;
  const selectedPurpose = PURPOSES.find((option) => option.id === purpose);
  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  if (submitted) return (
    <div>
      <DMPageIntro eyebrow="Thank You" title="JazakAllahu Khairan" lede="Your donation is received, and it goes to work this week. May Allah accept it from you and multiply it." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png" bgPosition="center 35%" />
      <section className="dm-section dm-service-page"><div className="dm-container dm-service-narrow"><div className="dm-service-confirmation dm-service-panel">
        <CheckCircle size={48} /><h3>Donation Recorded</h3>
        <p>A receipt has been sent to <strong>{form.email}</strong>. Your contribution of <strong>${finalAmount}</strong> to {selectedPurpose?.label} is recorded.</p>
        <Button variant="primary" onClick={() => { setSubmitted(false); setAmount(50); setCustom(''); }}>Make Another Donation</Button>
      </div></div></section>
    </div>
  );

  return (
    <div>
      <DMPageIntro eyebrow="Sadaqah Jariyah" title="Donate to Darul Makmur" lede="The lights, the classes, the meals, the roof — all of it runs on this community. Whatever you can give goes straight back into it." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png" bgPosition="right 30%" />
      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <div className="dm-service-donate-layout">
            <div className="dm-service-form-stack">
              <div>
                <h3 className="dm-service-section-title">Choose Purpose</h3>
                <div className="dm-service-purpose-grid">
                  {PURPOSES.map((option) => (
                    <button key={option.id} type="button" className="dm-service-purpose" data-selected={purpose === option.id} aria-pressed={purpose === option.id} aria-label={option.label} onClick={() => setPurpose(option.id)} style={purpose === option.id ? { background: option.bg, borderColor: option.color } : undefined}>
                      <span>{option.icon}</span><strong>{option.label}</strong><small>{option.desc}</small>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="dm-service-section-title">Select Amount</h3>
                <div className="dm-service-amount-row">
                  {AMOUNTS.map((value) => <button key={value} type="button" className="dm-service-amount" data-selected={amount === value && !custom} aria-pressed={amount === value && !custom} aria-label={`Select donation amount $${value}`} onClick={() => { setAmount(value); setCustom(''); }}>${value}</button>)}
                </div>
                <Input label="Or enter a custom amount (SGD)" value={custom} onChange={(event) => { setCustom(event.target.value); setAmount(0); }} type="number" placeholder="Enter amount" />
              </div>
              {finalAmount > 0 && <ImpactCard amount={finalAmount} purpose={purpose} />}
              <div>
                <h3 className="dm-service-section-title">Your Details</h3>
                <div className="dm-service-form-stack"><Input label="Full Name" value={form.name} onChange={(event) => setField('name', event.target.value)} required /><Input label="Email (for receipt)" value={form.email} onChange={(event) => setField('email', event.target.value)} type="email" required /></div>
              </div>
              <Button variant={purpose === 'zakat' || purpose === 'fidyah' ? 'gold' : 'primary'} size="lg" disabled={!finalAmount || finalAmount <= 0 || !form.name || !form.email} onClick={() => setSubmitted(true)}>
                {purpose === 'zakat' ? 'Pay Zakat' : purpose === 'fidyah' ? 'Pay Fidyah' : 'Donate'} {finalAmount > 0 ? `$${finalAmount}` : ''}
              </Button>
            </div>
            <aside className="dm-service-donate-aside">
              <div className="dm-service-panel"><h3>Your Donation Summary</h3><dl className="dm-service-summary-list">
                {[['Purpose', selectedPurpose?.label || '—'], ['Amount', finalAmount ? `$${finalAmount} SGD` : '—'], ['Recipient', 'Masjid Darul Makmur']].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl><small>Tax deductible donations issue IRAS-approved receipts. Contact us for IPC queries.</small></div>
              <PayNowQR />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
