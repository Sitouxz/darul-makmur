import { useState } from 'react';
import { Heart, Users, Laptop, Calendar, BookOpen, Wrench, MessageCircle, CheckCircle } from 'lucide-react';
import { DMPageIntro, SectionHeading, Chip, Button, Input, Select, Textarea, Badge } from '../components/shared';

const CATEGORIES = [
  { key: 'all', label: 'All Roles' }, { key: 'youth', label: 'Youth Work' }, { key: 'tech', label: 'Tech & Digital' }, { key: 'events', label: 'Event Support' }, { key: 'education', label: 'Education' }, { key: 'maintenance', label: 'Maintenance' }, { key: 'outreach', label: 'Community Outreach' },
];

const TIME_OPTIONS = [
  { key: 'all', label: 'Any Commitment' }, { key: 'once', label: 'One-time' }, { key: 'weekly', label: 'Weekly' }, { key: 'monthly', label: 'Monthly' }, { key: 'flexible', label: 'Flexible' },
];

const VOLUNTEER_ROLES = [
  { id: 'v1', title: 'Youth Mentor', category: 'youth', icon: Users, time: 'weekly', timeLabel: '2–4 hrs/week', slots: 5, description: 'Guide young Muslims through personal development sessions, Islamic values workshops, and recreational activities.', skills: ['Patience', 'Communication', 'Islamic Knowledge'] },
  { id: 'v2', title: 'Website & Social Media', category: 'tech', icon: Laptop, time: 'flexible', timeLabel: 'Flexible', slots: 3, description: "Help maintain the mosque's digital presence — website updates, social media content, and photography.", skills: ['Web / Design', 'Social Media', 'Photography'] },
  { id: 'v3', title: 'Event Logistics Crew', category: 'events', icon: Calendar, time: 'once', timeLabel: 'Per event', slots: 12, description: 'Set up and manage events including Ramadan bazaars, aqiqah ceremonies, and community gatherings.', skills: ['Organisation', 'Physical Fitness', 'Teamwork'] },
  { id: 'v4', title: 'Quran Teaching Assistant', category: 'education', icon: BookOpen, time: 'weekly', timeLabel: '3 hrs/week', slots: 4, description: 'Assist certified teachers in Quran recitation classes for children and adults.', skills: ['Tajweed', 'Teaching', 'Patience'] },
  { id: 'v5', title: 'Mosque Maintenance Volunteer', category: 'maintenance', icon: Wrench, time: 'monthly', timeLabel: '1 day/month', slots: 8, description: 'Help keep our mosque clean, safe, and welcoming. Tasks include minor repairs and facility upkeep.', skills: ['Physical Fitness', 'Basic DIY'] },
  { id: 'v6', title: 'Community Outreach Visitor', category: 'outreach', icon: Heart, time: 'monthly', timeLabel: '4–6 hrs/month', slots: 6, description: 'Visit elderly congregants, deliver food parcels, and check in on isolated community members.', skills: ['Empathy', 'Communication', 'Malay / English'] },
  { id: 'v7', title: 'AV & Streaming Support', category: 'tech', icon: Laptop, time: 'weekly', timeLabel: 'Fridays', slots: 2, description: 'Manage audio-visual equipment and live streaming for Friday Khutbah and other mosque events.', skills: ['AV Equipment', 'Streaming', 'Reliability'] },
  { id: 'v8', title: 'New Muslims Buddy', category: 'outreach', icon: MessageCircle, time: 'flexible', timeLabel: 'Flexible', slots: 7, description: 'Offer friendship and guidance to newly converted Muslims navigating their first steps in the faith.', skills: ['Empathy', 'Islamic Knowledge', 'English / Malay'] },
];

const BENEFITS = [
  'Gain Islamic merit through community service', 'Build lifelong friendships within the ummah', 'Develop real skills in a supportive environment', 'Receive certificates of appreciation for regular service',
];

export default function Volunteer() {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [form, setForm] = useState({ name: '', email: '', phone: '', category: '', commitment: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwMfmX1KK6-yz8o81IxzPcx1_8u2VyjAZwRaCuOn817GPAlIHAbgZBJ6d8nUlG1ynAJwg/exec';

  const filtered = VOLUNTEER_ROLES.filter((role) => (categoryFilter === 'all' || role.category === categoryFilter) && (timeFilter === 'all' || role.time === timeFilter));
  const scrollToForm = () => document.getElementById('volunteer-form')?.scrollIntoView({ behavior: 'smooth' });
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch(SHEET_URL, { method: 'POST', body: JSON.stringify(form) });
      if (!response.ok) throw new Error('Volunteer submission failed');
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', category: '', commitment: '', message: '' });
    } catch {
      setSubmitError('Submission failed. Please try again or contact us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <DMPageIntro eyebrow="Roll Up Your Sleeves" title="Serve Your Community" lede="The Prophet ﷺ said: 'The best of people are those who bring most benefit to others.' Join us in building a mosque that serves every soul." image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png">
        <div className="dm-service-intro-action"><Button variant="white" size="lg" onClick={scrollToForm}>Sign Up to Volunteer</Button></div>
      </DMPageIntro>

      <section className="dm-section dm-section--cream">
        <div className="dm-container dm-service-volunteer-intro">
          <div>
            <p className="dm-service-eyebrow">Why Volunteer?</p>
            <h2>Your Amal Doesn&apos;t End Here</h2>
            <p>Volunteering at Masjid Darul Makmur is more than giving time — it is an act of ibadah. Every hour you spend serving the community is rewarded by Allah, and every smile you bring is sadaqah.</p>
            <p>Whether you are a student, a working professional, or a retiree — there is a role for you. We welcome all abilities, backgrounds, and schedules. You don&apos;t need to be an expert; you just need to care.</p>
            <div className="dm-service-benefit-list">{BENEFITS.map((benefit) => <p key={benefit}><CheckCircle size={16} />{benefit}</p>)}</div>
          </div>
          <aside className="dm-service-quote"><p className="dm-service-eyebrow">Quran 5:2</p><blockquote>“Help one another in righteousness and piety, and do not help one another in sin and transgression.”</blockquote><p>Al-Ma&apos;idah, Verse 2</p><Button variant="gold" onClick={scrollToForm}>Join Our Volunteers →</Button></aside>
        </div>
      </section>

      <section className="dm-section dm-service-page">
        <div className="dm-container">
          <SectionHeading eyebrow="Open Roles" title="Where Your Help is Needed" align="center" />
          <div className="dm-service-filter-panel">
            <div><p>Category</p><div className="dm-service-toolbar">{CATEGORIES.map((category) => <Chip key={category.key} active={categoryFilter === category.key} onClick={() => setCategoryFilter(category.key)}>{category.label}</Chip>)}</div></div>
            <div><p>Time Commitment</p><div className="dm-service-toolbar">{TIME_OPTIONS.map((time) => <Chip key={time.key} active={timeFilter === time.key} onClick={() => setTimeFilter(time.key)}>{time.label}</Chip>)}</div></div>
          </div>
          <p className="dm-service-results-count">{filtered.length} role{filtered.length !== 1 ? 's' : ''} available</p>
          {filtered.length === 0 ? <p className="dm-service-empty">No roles match those filters. Try adjusting your selection.</p> : <div className="dm-service-card-grid dm-service-card-grid--volunteer">
            {filtered.map((role) => {
              const Icon = role.icon;
              return <article key={role.id} className="dm-service-card dm-service-volunteer-card">
                <div className="dm-service-card-heading"><span className="dm-service-icon-frame"><Icon size={22} /></span><Badge>{role.slots} slots open</Badge></div>
                <div><h3>{role.title}</h3><span className="dm-service-role-time">{role.timeLabel}</span></div>
                <p className="dm-service-copy">{role.description}</p>
                <div className="dm-service-badges">{role.skills.map((skill) => <Badge key={skill} variant="gray">{skill}</Badge>)}</div>
                <Button variant="outline" onClick={scrollToForm} style={{ marginTop: 'auto' }}>Sign Up for This Role</Button>
              </article>;
            })}
          </div>}
        </div>
      </section>

      <section id="volunteer-form" className="dm-section dm-section--cream">
        <div className="dm-container dm-service-narrow">
          <SectionHeading eyebrow="Get Involved" title="Sign Up to Volunteer" align="center" />
          {submitted ? <div className="dm-service-confirmation dm-service-form-surface"><CheckCircle size={48} /><h3>JazakAllah Khair!</h3><p>Your volunteer interest has been received. Our team will contact you within 2–3 working days with next steps. May Allah reward your intention.</p><Button variant="primary" onClick={() => setSubmitted(false)}>Submit Another Response</Button></div> : <form onSubmit={handleSubmit} className="dm-service-form-surface dm-service-form-stack">
            <div className="dm-service-form-grid"><Input label="Full Name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Ahmad bin Abdullah" required /><Input label="Email Address" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} placeholder="ahmad@email.com" required /></div>
            <div className="dm-service-form-grid"><Input label="Phone Number" type="tel" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} placeholder="+65 9xxx xxxx" /><Select label="Volunteer Category" value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} required options={[{ value: '', label: 'Select a category...' }, ...CATEGORIES.slice(1).map(({ key, label }) => ({ value: key, label }))]} /></div>
            <Select label="Time Commitment" value={form.commitment} onChange={(event) => setForm((current) => ({ ...current, commitment: event.target.value }))} required options={[{ value: '', label: 'Select your availability...' }, { value: 'once', label: 'One-time (specific events only)' }, { value: 'weekly', label: 'Weekly commitment' }, { value: 'monthly', label: 'Monthly commitment' }, { value: 'flexible', label: 'Flexible — when I can' }]} />
            <Textarea label="Tell Us About Yourself" value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} placeholder="Share any relevant experience, skills, or why you'd like to volunteer..." rows={4} />
            {submitError && <p className="dm-service-error">{submitError}</p>}
            <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ alignSelf: 'flex-start' }}><Heart size={16} />{submitting ? 'Submitting…' : 'Submit Volunteer Interest'}</Button>
            <small>By submitting, you consent to being contacted by Masjid Darul Makmur regarding volunteer opportunities. Your information will not be shared with third parties.</small>
          </form>}
        </div>
      </section>
    </div>
  );
}
