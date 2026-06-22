import { useState } from 'react';
import { Heart, Users, Laptop, Calendar, BookOpen, Wrench, MessageCircle, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { DMPageIntro, SectionHeading, Chip, Button, Input, Select, Textarea, Badge, containerStyle, IslamicStar } from '../components/shared';

const CATEGORIES = [
  { key: 'all', label: 'All Roles' },
  { key: 'youth', label: 'Youth Work' },
  { key: 'tech', label: 'Tech & Digital' },
  { key: 'events', label: 'Event Support' },
  { key: 'education', label: 'Education' },
  { key: 'maintenance', label: 'Maintenance' },
  { key: 'outreach', label: 'Community Outreach' },
];

const TIME_OPTIONS = [
  { key: 'all', label: 'Any Commitment' },
  { key: 'once', label: 'One-time' },
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'flexible', label: 'Flexible' },
];

const VOLUNTEER_ROLES = [
  {
    id: 'v1',
    title: 'Youth Mentor',
    category: 'youth',
    icon: Users,
    time: 'weekly',
    timeLabel: '2–4 hrs/week',
    slots: 5,
    description: 'Guide young Muslims through personal development sessions, Islamic values workshops, and recreational activities.',
    skills: ['Patience', 'Communication', 'Islamic Knowledge'],
  },
  {
    id: 'v2',
    title: 'Website & Social Media',
    category: 'tech',
    icon: Laptop,
    time: 'flexible',
    timeLabel: 'Flexible',
    slots: 3,
    description: "Help maintain the mosque's digital presence — website updates, social media content, and photography.",
    skills: ['Web / Design', 'Social Media', 'Photography'],
  },
  {
    id: 'v3',
    title: 'Event Logistics Crew',
    category: 'events',
    icon: Calendar,
    time: 'once',
    timeLabel: 'Per event',
    slots: 12,
    description: 'Set up and manage events including Ramadan bazaars, aqiqah ceremonies, and community gatherings.',
    skills: ['Organisation', 'Physical Fitness', 'Teamwork'],
  },
  {
    id: 'v4',
    title: 'Quran Teaching Assistant',
    category: 'education',
    icon: BookOpen,
    time: 'weekly',
    timeLabel: '3 hrs/week',
    slots: 4,
    description: 'Assist certified teachers in Quran recitation classes for children and adults.',
    skills: ['Tajweed', 'Teaching', 'Patience'],
  },
  {
    id: 'v5',
    title: 'Mosque Maintenance Volunteer',
    category: 'maintenance',
    icon: Wrench,
    time: 'monthly',
    timeLabel: '1 day/month',
    slots: 8,
    description: 'Help keep our mosque clean, safe, and welcoming. Tasks include minor repairs and facility upkeep.',
    skills: ['Physical Fitness', 'Basic DIY'],
  },
  {
    id: 'v6',
    title: 'Community Outreach Visitor',
    category: 'outreach',
    icon: Heart,
    time: 'monthly',
    timeLabel: '4–6 hrs/month',
    slots: 6,
    description: 'Visit elderly congregants, deliver food parcels, and check in on isolated community members.',
    skills: ['Empathy', 'Communication', 'Malay / English'],
  },
  {
    id: 'v7',
    title: 'AV & Streaming Support',
    category: 'tech',
    icon: Laptop,
    time: 'weekly',
    timeLabel: 'Fridays',
    slots: 2,
    description: "Manage audio-visual equipment and live streaming for Friday Khutbah and other mosque events.",
    skills: ['AV Equipment', 'Streaming', 'Reliability'],
  },
  {
    id: 'v8',
    title: 'New Muslims Buddy',
    category: 'outreach',
    icon: MessageCircle,
    time: 'flexible',
    timeLabel: 'Flexible',
    slots: 7,
    description: 'Offer friendship and guidance to newly converted Muslims navigating their first steps in the faith.',
    skills: ['Empathy', 'Islamic Knowledge', 'English / Malay'],
  },
];

const IMPACT_STATS = [
  { value: '1,240', label: 'Volunteer Hours This Year', icon: Clock },
  { value: '87', label: 'Active Volunteers', icon: Users },
  { value: '34', label: 'Events Supported', icon: Calendar },
  { value: '420', label: 'Community Members Helped', icon: Heart },
];

const BENEFITS = [
  'Gain Islamic merit through community service',
  'Build lifelong friendships within the ummah',
  'Develop real skills in a supportive environment',
  'Receive certificates of appreciation for regular service',
];

export default function Volunteer() {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', category: '', commitment: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwMfmX1KK6-yz8o81IxzPcx1_8u2VyjAZwRaCuOn817GPAlIHAbgZBJ6d8nUlG1ynAJwg/exec';

  const filtered = VOLUNTEER_ROLES.filter(r =>
    (categoryFilter === 'all' || r.category === categoryFilter) &&
    (timeFilter === 'all' || r.time === timeFilter)
  );

  const scrollToForm = () =>
    document.getElementById('volunteer-form')?.scrollIntoView({ behavior: 'smooth' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        body: JSON.stringify(form),
      });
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
      {/* ── Hero ── */}
      <DMPageIntro
        eyebrow="Volunteer With Us"
        title="Serve Your Community"
        lede="The Prophet ﷺ said: 'The best of people are those who bring most benefit to others.' Join us in building a mosque that serves every soul."
        image="https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png"
      >
        <div style={{ marginTop: 'var(--space-8)' }}>
          <Button variant="white" size="lg" onClick={scrollToForm}>
            Sign Up to Volunteer
          </Button>
        </div>
      </DMPageIntro>

      {/* ── Impact Tracker ── */}
      <section style={{
        background: 'var(--green-700)',
        padding: 'var(--space-12) 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <IslamicStar size={320} opacity={0.06} style={{
          position: 'absolute', right: -50, top: '50%', transform: 'translateY(-50%)',
        }} />
        <IslamicStar size={200} opacity={0.05} style={{
          position: 'absolute', left: -40, top: '50%', transform: 'translateY(-50%)',
        }} />
        <div style={{ ...containerStyle, position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
            <div style={{
              fontSize: 'var(--text-xs)', fontFamily: 'var(--font-ui)',
              fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)',
              textTransform: 'uppercase', color: 'var(--green-300)',
              marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 'var(--space-2)',
            }}>
              <TrendingUp size={13} />
              Community Impact Tracker
            </div>
            <p style={{ color: 'var(--green-200)', margin: 0, fontSize: 'var(--text-sm)' }}>
              Live snapshot of our volunteers' contribution this year
            </p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: 'var(--space-5)',
          }}>
            {IMPACT_STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} style={{
                textAlign: 'center',
                background: 'rgba(255,255,255,0.07)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-6)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}>
                <Icon size={22} color="var(--gold-300)" style={{ margin: '0 auto var(--space-3)' }} />
                <div style={{
                  fontSize: 'var(--text-4xl)', fontFamily: 'var(--font-display)',
                  fontWeight: 900, color: '#fff', lineHeight: 1, letterSpacing: '-0.03em',
                }}>{value}</div>
                <div style={{
                  fontSize: 'var(--text-2xs)', color: 'var(--green-300)',
                  marginTop: 'var(--space-2)', fontFamily: 'var(--font-ui)',
                  textTransform: 'uppercase', letterSpacing: '0.07em',
                }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Welcome / Why Volunteer ── */}
      <section style={{ background: 'var(--surface-tint)', padding: 'var(--space-16) 0' }}>
        <div style={{
          ...containerStyle,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-12)',
          alignItems: 'center',
        }}>
          <div>
            <div style={{
              fontSize: 'var(--text-xs)', fontFamily: 'var(--font-ui)',
              fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)',
              textTransform: 'uppercase', color: 'var(--green-600)',
              marginBottom: 'var(--space-3)',
            }}>Why Volunteer?</div>
            <h2 style={{ marginBottom: 'var(--space-4)' }}>Your Amal Doesn't End Here</h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.75, marginBottom: 'var(--space-4)' }}>
              Volunteering at Masjid Darul Makmur is more than giving time — it is an act of ibadah.
              Every hour you spend serving the community is rewarded by Allah, and every smile you
              bring is sadaqah.
            </p>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.75, marginBottom: 'var(--space-6)' }}>
              Whether you are a student, a working professional, or a retiree — there is a role for
              you. We welcome all abilities, backgrounds, and schedules. You don't need to be an
              expert; you just need to care.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {BENEFITS.map(point => (
                <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                  <CheckCircle size={16} color="var(--green-500)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--gray-600)', lineHeight: 1.6 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quranic callout card */}
          <div style={{
            background: 'var(--green-600)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-8)',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <IslamicStar size={220} opacity={0.1} style={{
              position: 'absolute', right: -40, bottom: -40,
            }} />
            <div style={{ position: 'relative' }}>
              <div style={{
                fontSize: 'var(--text-2xs)', fontFamily: 'var(--font-ui)',
                fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)',
                textTransform: 'uppercase', color: 'var(--green-300)',
                marginBottom: 'var(--space-4)',
              }}>Quran 5:2</div>
              <blockquote style={{
                fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                fontSize: 'var(--text-xl)', color: '#fff', lineHeight: 1.55,
                margin: '0 0 var(--space-4)',
                borderLeft: '3px solid var(--gold-300)',
                paddingLeft: 'var(--space-4)',
              }}>
                "Help one another in righteousness and piety, and do not help one another in
                sin and transgression."
              </blockquote>
              <p style={{ color: 'var(--green-300)', fontSize: 'var(--text-sm)', margin: '0 0 var(--space-6)' }}>
                Al-Ma'idah, Verse 2
              </p>
              <Button variant="white" size="md" onClick={scrollToForm}>
                Join Our Volunteers →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Volunteer Roles ── */}
      <section style={{ background: '#fff', padding: 'var(--space-16) 0' }}>
        <div style={containerStyle}>
          <SectionHeading eyebrow="Open Roles" title="Where Your Help is Needed" align="center" />

          {/* Filter row */}
          <div style={{
            background: 'var(--surface-band)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-5)',
            marginBottom: 'var(--space-8)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-4)',
          }}>
            <div>
              <div style={{
                fontSize: 'var(--text-2xs)', fontFamily: 'var(--font-ui)',
                fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)',
                textTransform: 'uppercase', color: 'var(--gray-500)',
                marginBottom: 'var(--space-2)',
              }}>Category</div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {CATEGORIES.map(c => (
                  <Chip key={c.key} active={categoryFilter === c.key} onClick={() => setCategoryFilter(c.key)}>
                    {c.label}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <div style={{
                fontSize: 'var(--text-2xs)', fontFamily: 'var(--font-ui)',
                fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)',
                textTransform: 'uppercase', color: 'var(--gray-500)',
                marginBottom: 'var(--space-2)',
              }}>Time Commitment</div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {TIME_OPTIONS.map(t => (
                  <Chip key={t.key} active={timeFilter === t.key} onClick={() => setTimeFilter(t.key)}>
                    {t.label}
                  </Chip>
                ))}
              </div>
            </div>
          </div>

          {/* Results count */}
          <p style={{ color: 'var(--gray-400)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-6)' }}>
            {filtered.length} role{filtered.length !== 1 ? 's' : ''} available
          </p>

          {filtered.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: 'var(--space-16)',
              color: 'var(--gray-400)', background: 'var(--gray-50)',
              borderRadius: 'var(--radius-md)',
            }}>
              No roles match those filters. Try adjusting your selection.
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 'var(--space-6)',
            }}>
              {filtered.map(role => {
                const Icon = role.icon;
                return (
                  <div key={role.id} style={{
                    background: '#fff',
                    border: '1px solid var(--gray-100)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-6)',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                    transition: 'box-shadow var(--dur-base)',
                  }}
                    onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                    onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 'var(--radius-sm)',
                        background: 'var(--green-50)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <Icon size={22} color="var(--green-600)" />
                      </div>
                      <Badge variant="default">{role.slots} slots open</Badge>
                    </div>

                    <div>
                      <h3 style={{ fontSize: 'var(--text-lg)', margin: '0 0 var(--space-1)' }}>{role.title}</h3>
                      <span style={{
                        fontSize: 'var(--text-xs)', color: 'var(--green-600)',
                        fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)',
                        display: 'flex', alignItems: 'center', gap: 4,
                      }}>
                        <Clock size={11} /> {role.timeLabel}
                      </span>
                    </div>

                    <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--gray-500)', lineHeight: 1.6, flex: 1 }}>
                      {role.description}
                    </p>

                    <div style={{ display: 'flex', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
                      {role.skills.map(s => <Badge key={s} variant="gray">{s}</Badge>)}
                    </div>

                    <Button variant="outline" onClick={scrollToForm} style={{ marginTop: 'var(--space-2)' }}>
                      Sign Up for This Role
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Sign-up Form ── */}
      <section id="volunteer-form" style={{ background: 'var(--surface-band)', padding: 'var(--space-16) 0' }}>
        <div style={{ ...containerStyle, maxWidth: 720, margin: '0 auto' }}>
          <SectionHeading eyebrow="Get Involved" title="Sign Up to Volunteer" align="center" />

          {submitted ? (
            <div style={{
              background: '#fff', borderRadius: 'var(--radius-md)',
              padding: 'var(--space-12)', textAlign: 'center',
              boxShadow: 'var(--shadow-md)',
            }}>
              <CheckCircle size={48} color="var(--green-500)" style={{ margin: '0 auto var(--space-4)' }} />
              <h3 style={{ color: 'var(--green-700)', marginBottom: 'var(--space-3)' }}>JazakAllah Khair!</h3>
              <p style={{ color: 'var(--gray-500)', maxWidth: 400, margin: '0 auto var(--space-6)', lineHeight: 1.7 }}>
                Your volunteer interest has been received. Our team will contact you within 2–3
                working days with next steps. May Allah reward your intention.
              </p>
              <Button variant="primary" onClick={() => setSubmitted(false)}>Submit Another Response</Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: '#fff', borderRadius: 'var(--radius-md)',
                padding: 'var(--space-8)', boxShadow: 'var(--shadow-md)',
                display: 'flex', flexDirection: 'column', gap: 'var(--space-5)',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-5)' }}>
                <Input
                  label="Full Name"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Ahmad bin Abdullah"
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="ahmad@email.com"
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-5)' }}>
                <Input
                  label="Phone Number"
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="+65 9xxx xxxx"
                />
                <Select
                  label="Volunteer Category"
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  required
                  options={[
                    { value: '', label: 'Select a category...' },
                    { value: 'youth', label: 'Youth Work' },
                    { value: 'tech', label: 'Tech & Digital' },
                    { value: 'events', label: 'Event Support' },
                    { value: 'education', label: 'Education' },
                    { value: 'maintenance', label: 'Maintenance' },
                    { value: 'outreach', label: 'Community Outreach' },
                  ]}
                />
              </div>

              <Select
                label="Time Commitment"
                value={form.commitment}
                onChange={e => setForm(f => ({ ...f, commitment: e.target.value }))}
                required
                options={[
                  { value: '', label: 'Select your availability...' },
                  { value: 'once', label: 'One-time (specific events only)' },
                  { value: 'weekly', label: 'Weekly commitment' },
                  { value: 'monthly', label: 'Monthly commitment' },
                  { value: 'flexible', label: 'Flexible — when I can' },
                ]}
              />

              <Textarea
                label="Tell Us About Yourself"
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Share any relevant experience, skills, or why you'd like to volunteer..."
                rows={4}
              />

              {submitError && (
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--danger)', background: '#fde8e6', padding: 'var(--space-3)', borderRadius: 'var(--radius-sm)' }}>
                  {submitError}
                </p>
              )}

              <Button type="submit" variant="primary" size="lg" disabled={submitting} style={{ alignSelf: 'flex-start' }}>
                <Heart size={16} />
                {submitting ? 'Submitting…' : 'Submit Volunteer Interest'}
              </Button>

              <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--gray-400)' }}>
                By submitting, you consent to being contacted by Masjid Darul Makmur regarding
                volunteer opportunities. Your information will not be shared with third parties.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
