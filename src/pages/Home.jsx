import { MapPin, Clock, Users, Book, PlayCircle, Camera, Phone, ChevronRight, DollarSign, Landmark, BookOpen, Leaf } from 'lucide-react';
import { SectionHeading, Badge, Button, containerStyle, DMCapacityStrip, IslamicStar } from '../components/shared';
import { ANNOUNCEMENTS, PROGRAMS } from '../data';


const PROGRAM_IMAGES = {
  p1: 'https://darulmakmur.sg/wp-content/uploads/2026/04/WEB-THUMBNAIL-1.png',
  p2: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL-ay.png',
  p3: 'https://darulmakmur.sg/wp-content/uploads/2025/09/gtr-thumbnail.jpg',
  p4: 'https://darulmakmur.sg/wp-content/uploads/2025/10/thumbnail-fardhu-ain.jpg',
  p5: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL.png',
  p6: 'https://darulmakmur.sg/wp-content/uploads/2025/08/tn-bm2-1.png',
};

function ProgramCard({ program, onNavigate }) {
  const pct = Math.round((program.capacity - program.seats) / program.capacity * 100);
  const barColor = !program.open ? 'var(--gray-300)' : pct > 90 ? 'var(--danger)' : pct > 70 ? 'var(--gold-300)' : 'var(--green-400)';
  return (
    <div style={{
      background: '#fff',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{ height: 180, overflow: 'hidden', position: 'relative', background: 'var(--green-50)' }}>
        {PROGRAM_IMAGES[program.id] ? (
          <img
            src={PROGRAM_IMAGES[program.id]}
            alt={program.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--green-50), var(--green-100))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Book size={40} color="var(--green-300)" />
          </div>
        )}
      </div>
      <div style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flex: 1 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {program.cats.map(c => <Badge key={c}>{c}</Badge>)}
          {!program.open && <Badge variant="full">Full</Badge>}
        </div>
        <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', lineHeight: 1.3 }}>{program.title}</h3>
        <p style={{ color: 'var(--gray-500)', fontSize: 'var(--text-sm)', margin: 0, lineHeight: 1.5 }}>{program.excerpt}</p>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><Clock size={11} />{program.schedule}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><MapPin size={11} />{program.venue}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><DollarSign size={11} />{program.fee}</span>
        </div>
        <div style={{ marginTop: 'var(--space-2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', color: 'var(--gray-500)', marginBottom: 4 }}>
            <span>{program.open ? `${program.seats} seats left` : 'Waitlist open'}</span>
            <span>{pct}% filled</span>
          </div>
          <div style={{ height: 4, background: 'var(--gray-100)', borderRadius: 2 }}>
            <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 2, transition: 'width 0.4s' }} />
          </div>
        </div>
        <Button variant={program.open ? 'primary' : 'outline'} style={{ marginTop: 'var(--space-3)' }} onClick={() => onNavigate('programs')}>
          {program.open ? 'Register' : 'Join Waitlist'}
        </Button>
      </div>
    </div>
  );
}

const WAYFINDING = [
  { key: 'programs', icon: Book, label: 'Programs', desc: 'Classes & events' },
  { key: 'booking', icon: Clock, label: 'Facilities', desc: 'Book a space' },
  { key: 'directory', icon: MapPin, label: 'Directory', desc: 'Halal eateries & more' },
  { key: 'ustaz', icon: Users, label: 'Ask Ustaz', desc: 'Get guidance' },
  { key: 'media', icon: PlayCircle, label: 'Watch Live', desc: 'Friday khutbah' },
  { key: 'capacity', icon: Users, label: 'Capacity', desc: 'Live status' },
];

export default function Home({ onNavigate, capacityStatus, showCapacityStrip }) {
  return (
    <div>
      {/* Hero — deep green */}
      <section style={{
        color: '#fff',
        padding: 'var(--space-24) 0 var(--space-20)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 520,
      }}>
        {/* Real mosque banner — crowd + building */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
        }} />
        {/* Solid block on left (kills text bleed), fades right to reveal building */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, #0e2c12 0%, #0e2c12 42%, rgba(14,44,18,0.85) 60%, rgba(14,44,18,0.3) 100%)',
        }} />
        {/* Islamic geometric ornament — architectural texture on the right */}
        <IslamicStar size={520} opacity={0.09} style={{
          position: 'absolute', right: -80, top: '50%',
          transform: 'translateY(-50%)',
        }} />
        <div style={{ ...containerStyle, position: 'relative' }}>
          <div style={{
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 'var(--weight-bold)',
            letterSpacing: 'var(--tracking-label)',
            textTransform: 'uppercase',
            color: 'var(--green-300)',
            marginBottom: 'var(--space-4)',
          }}>Assalamu'alaikum & Welcome</div>
          <h1 style={{
            color: '#fff',
            fontSize: 'clamp(36px, 5vw, var(--text-5xl))',
            marginBottom: 'var(--space-4)',
            maxWidth: 600,
            lineHeight: 1.1,
          }}>Masjid Darul Makmur</h1>
          <p style={{
            fontFamily: 'var(--font-ui)',
            fontWeight: 500,
            fontSize: 'var(--text-base)',
            color: 'var(--gold-300)',
            marginBottom: 'var(--space-8)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>A Home for Spiritual Growth</p>
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button variant="white" size="lg" onClick={() => onNavigate('programs')}>
              View Programs
            </Button>
            <Button variant="white-outline" size="lg" onClick={() => onNavigate('donate')}>
              Donate
            </Button>
          </div>
          <div style={{ marginTop: 'var(--space-10)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--green-300)', fontSize: 'var(--text-sm)' }}>
            <MapPin size={14} />
            950 Yishun Ave 2, Singapore 769099
          </div>
        </div>
      </section>

      {/* Wayfinding tiles */}
      <section style={{ background: '#fff', padding: 'var(--space-12) 0' }}>
        <div style={containerStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)' }}>
            {WAYFINDING.map(({ key, icon: Icon, label, desc }) => (
              <button
                key={key}
                onClick={() => onNavigate(key)}
                style={{
                  background: 'var(--surface-tint)',
                  border: '1px solid var(--green-100)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-5)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 'var(--space-2)',
                  transition: 'box-shadow var(--dur-fast), transform var(--dur-fast)',
                  textAlign: 'left',
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
              >
                <Icon size={24} color="var(--green-600)" />
                <div style={{ fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-sm)', color: 'var(--ink)' }}>{label}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)' }}>{desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section style={{ background: 'var(--surface-band)', padding: 'var(--space-16) 0' }}>
        <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-12)', alignItems: 'start' }}>
          <div>
            <SectionHeading title="Announcements" />
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.7 }}>
              Stay up to date with the latest news, notices, and updates from Masjid Darul Makmur.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {ANNOUNCEMENTS.map(a => (
              <div key={a.id} style={{
                background: 'var(--green-50)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-5)',
                border: '1px solid var(--green-100)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-2)' }}>
                  <Badge>{a.category}</Badge>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-400)' }}>{a.date}</span>
                </div>
                <h4 style={{ margin: '0 0 var(--space-1)', fontSize: 'var(--text-base)' }}>{a.title}</h4>
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--gray-500)' }}>{a.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs rail */}
      <section style={{ background: '#fff', padding: 'var(--space-16) 0' }}>
        <div style={containerStyle}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'var(--space-8)' }}>
            <SectionHeading title="Upcoming Programs" />
            <Button variant="ghost" onClick={() => onNavigate('programs')}>
              View all & register <ChevronRight size={14} />
            </Button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
            {PROGRAMS.slice(0, 3).map(p => (
              <ProgramCard key={p.id} program={p} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* About band */}
      <section style={{ background: 'var(--surface-band)', padding: 'var(--space-16) 0' }}>
        <div style={containerStyle}>
          <SectionHeading title="About Darul Makmur" align="center" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-6)' }}>
            {[
              { Icon: Landmark, title: 'About the Mosque', body: 'Established in 1988, Masjid Darul Makmur has served as a spiritual home and community hub for Yishun and the greater north of Singapore for over 35 years.' },
              { Icon: BookOpen, title: 'Religious Services', body: 'From daily prayers to Friday Khutbah, nikah ceremonies, funeral rites, and religious counselling — we are here for you at every stage of life.' },
              { Icon: Leaf, title: 'Kindergarten', body: 'Our Madrasah Al-Irsyad kindergarten offers quality Islamic early childhood education, nurturing young minds with faith and knowledge.' },
            ].map(card => (
              <div key={card.title} style={{
                background: '#fff',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-8)',
                boxShadow: 'var(--shadow-sm)',
              }}>
                <div style={{ marginBottom: 'var(--space-4)', color: 'var(--green-600)' }}>
                  <card.Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-3)' }}>{card.title}</h3>
                <p style={{ margin: 0, color: 'var(--gray-500)', lineHeight: 1.7 }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mosque photo band — website banner showing congregation + building */}
      <section style={{ position: 'relative', height: 420, overflow: 'hidden', background: 'var(--green-800, #0e2c12)' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'right 30%',
          backgroundRepeat: 'no-repeat',
        }} />
        {/* Solid block left (kills text), fades right to reveal mosque dome */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, #0e2c12 0%, #0e2c12 40%, rgba(14,44,18,0.75) 62%, rgba(14,44,18,0.2) 100%)',
        }} />
        <IslamicStar size={420} opacity={0.07} style={{
          position: 'absolute', left: '42%', top: '50%',
          transform: 'translateY(-50%)',
        }} />
        <div style={{ ...containerStyle, position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 'clamp(22px, 3vw, var(--text-3xl))', color: '#fff', maxWidth: 500, lineHeight: 1.2, margin: '0 0 var(--space-4)', letterSpacing: '-0.02em' }}>
            "The mosque is the heart of the Muslim community."
          </p>
          <p style={{ color: 'var(--green-200)', fontSize: 'var(--text-sm)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <MapPin size={14} /> 950 Yishun Ave 2, Singapore 769099
          </p>
        </div>
      </section>

      {/* Donate CTA */}
      <section style={{ background: 'var(--green-600)', padding: 'var(--space-16) 0', position: 'relative', overflow: 'hidden' }}>
        {/* Islamic geometric flanking ornaments */}
        <IslamicStar size={340} opacity={0.1} style={{
          position: 'absolute', left: -60, top: '50%',
          transform: 'translateY(-50%)',
        }} />
        <IslamicStar size={240} opacity={0.08} style={{
          position: 'absolute', right: -30, top: '50%',
          transform: 'translateY(-50%)',
        }} />
        <div style={{ ...containerStyle, textAlign: 'center', position: 'relative' }}>
          <h2 style={{ color: '#fff', marginBottom: 'var(--space-4)' }}>Every Contribution Keeps Our Doors Open</h2>
          <p style={{ color: 'var(--green-200)', maxWidth: 480, margin: '0 auto var(--space-8)', lineHeight: 1.7 }}>
            Your donations fund daily operations, community programmes, and the ongoing upkeep of our mosque. Every ringgit makes a difference.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="white" size="lg" onClick={() => onNavigate('donate')}>Donate Now</Button>
            <Button variant="gold" size="lg" onClick={() => onNavigate('donate')}>Pay Zakat</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
