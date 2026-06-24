import { Book, BookOpen, ChevronRight, Clock, DollarSign, Landmark, Leaf, MapPin, PlayCircle, Users } from 'lucide-react';
import { Badge, Button, SectionHeading } from '../components/shared';
import { ANNOUNCEMENTS, PROGRAMS } from '../data';

const PROGRAM_IMAGES = {
  p1: 'https://darulmakmur.sg/wp-content/uploads/2026/04/WEB-THUMBNAIL-1.png',
  p2: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL-ay.png',
  p3: 'https://darulmakmur.sg/wp-content/uploads/2025/09/gtr-thumbnail.jpg',
  p4: 'https://darulmakmur.sg/wp-content/uploads/2025/10/thumbnail-fardhu-ain.jpg',
  p5: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL.png',
  p6: 'https://darulmakmur.sg/wp-content/uploads/2025/08/tn-bm2-1.png',
};

const MOSQUE_HERO_IMAGE = 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Masjid_Darul_Makmur_main_facade.jpg/1280px-Masjid_Darul_Makmur_main_facade.jpg';

const WAYFINDING = [
  { key: 'programs', icon: Book, label: 'Programs', desc: 'Classes & events' },
  { key: 'booking', icon: Clock, label: 'Facilities', desc: 'Book a space' },
  { key: 'directory', icon: MapPin, label: 'Directory', desc: 'Halal eateries & more' },
  { key: 'ustaz', icon: Users, label: 'Ask Ustaz', desc: 'Get guidance' },
  { key: 'media', icon: PlayCircle, label: 'Watch Live', desc: 'Friday khutbah' },
  { key: 'capacity', icon: Users, label: 'Capacity', desc: 'Live status' },
];

const MOSQUE_STORY = [
  {
    Icon: Landmark,
    title: 'About the Mosque',
    body: 'Established in 1988, Masjid Darul Makmur has served as a spiritual home and community hub for Yishun and the greater north of Singapore for over 35 years.',
  },
  {
    Icon: BookOpen,
    title: 'Religious Services',
    body: 'From daily prayers to Friday Khutbah, nikah ceremonies, funeral rites, and religious counselling - we are here for you at every stage of life.',
  },
  {
    Icon: Leaf,
    title: 'Kindergarten',
    body: 'Our Madrasah Al-Irsyad kindergarten offers quality Islamic early childhood education, nurturing young minds with faith and knowledge.',
  },
];

function ProgramCard({ program, onNavigate }) {
  const pct = Math.round(((program.capacity - program.seats) / program.capacity) * 100);
  const progressColour = !program.open
    ? 'var(--brand-charcoal)'
    : pct > 70
      ? 'var(--brand-yellow)'
      : 'var(--brand-teal)';

  return (
    <article className="dm-home-program-card">
      <img
        className="dm-media dm-home-program-media"
        src={PROGRAM_IMAGES[program.id]}
        alt={program.title}
      />
      <div className="dm-home-program-content">
        <div className="dm-home-program-categories">
          {program.cats.map((category) => <Badge key={category}>{category}</Badge>)}
          {!program.open && <Badge variant="full">Full</Badge>}
        </div>
        <h3>{program.title}</h3>
        <p className="dm-home-muted">{program.excerpt}</p>
        <dl className="dm-home-program-details">
          <div><dt><Clock size={12} />Schedule</dt><dd>{program.schedule}</dd></div>
          <div><dt><MapPin size={12} />Venue</dt><dd>{program.venue}</dd></div>
          <div><dt><DollarSign size={12} />Fee</dt><dd>{program.fee}</dd></div>
        </dl>
        <div className="dm-home-program-capacity">
          <div>
            <span>{program.open ? `${program.seats} seats left` : 'Waitlist open'}</span>
            <span>{pct}% filled</span>
          </div>
          <div className="dm-home-program-progress-track">
            <div
              className="dm-home-program-progress-bar"
              style={{ '--dm-home-progress': `${pct}%`, '--dm-home-progress-colour': progressColour }}
            />
          </div>
        </div>
        <Button variant={program.open ? 'primary' : 'outline'} onClick={() => onNavigate('programs')}>
          {program.open ? 'Register' : 'Join Waitlist'}
        </Button>
      </div>
    </article>
  );
}

export default function Home({ onNavigate }) {
  return (
    <div className="dm-home">
      <section className="dm-section--teal dm-home-hero dm-home-hero--with-image">
        <div className="dm-container dm-home-hero-content">
          <p className="dm-home-welcome">Assalamu'alaikum &amp; Welcome</p>
          <p className="dm-home-mosque-name">Masjid Darul Makmur</p>
          <h1 className="dm-home-hero-title">A Home for Spiritual Growth</h1>
          <div className="dm-home-hero-actions">
            <Button variant="white" size="lg" onClick={() => onNavigate('programs')}>View Programs</Button>
            <Button variant="white-outline" size="lg" onClick={() => onNavigate('donate')}>Donate</Button>
          </div>
          <p className="dm-home-address"><MapPin size={15} />950 Yishun Ave 2, Singapore 769099</p>
        </div>
        <img
          className="dm-home-hero-image"
          src={MOSQUE_HERO_IMAGE}
          alt="Exterior of Masjid Darul Makmur in Yishun"
          title="Photo: Muhammad Adrian — CC BY 2.0 via Wikimedia Commons"
        />
      </section>

      <section className="dm-section dm-home-wayfinding">
        <div className="dm-container">
          <div className="dm-home-wayfinding-grid" aria-label="Explore mosque services">
            {WAYFINDING.map(({ key, icon: Icon, label, desc }) => (
              <button className="dm-home-wayfinding-action" key={key} onClick={() => onNavigate(key)}>
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <span>{label}</span>
                <small>{desc}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--cream dm-home-announcements">
        <div className="dm-container dm-editorial-grid dm-home-announcements-grid">
          <div>
            <SectionHeading title="Announcements" />
            <p className="dm-home-announcements-intro">
              Stay up to date with the latest news, notices, and updates from Masjid Darul Makmur.
            </p>
          </div>
          <div className="dm-home-announcement-list">
            {ANNOUNCEMENTS.map((announcement) => (
              <article className="dm-home-announcement" key={announcement.id}>
                <div className="dm-home-announcement-meta"><Badge>{announcement.category}</Badge><time>{announcement.date}</time></div>
                <h3>{announcement.title}</h3>
                <p>{announcement.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dm-section dm-home-programs">
        <div className="dm-container">
          <div className="dm-home-section-header">
            <SectionHeading title="Upcoming Programs" />
            <Button variant="ghost" onClick={() => onNavigate('programs')}>View all &amp; register <ChevronRight size={14} /></Button>
          </div>
          <div className="dm-home-program-grid">
            {PROGRAMS.slice(0, 3).map((program) => <ProgramCard key={program.id} program={program} onNavigate={onNavigate} />)}
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--sand dm-home-story">
        <div className="dm-container">
          <div className="dm-editorial-grid dm-home-story-intro">
            <SectionHeading title="About Darul Makmur" />
            <div>
              <blockquote>"The mosque is the heart of the Muslim community."</blockquote>
              <p className="dm-home-story-address"><MapPin size={15} />950 Yishun Ave 2, Singapore 769099</p>
            </div>
          </div>
          <div className="dm-home-story-grid">
            {MOSQUE_STORY.map(({ Icon, title, body }) => (
              <article className="dm-home-story-item" key={title}>
                <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--teal dm-home-donate">
        <div className="dm-container">
          <h2>Every Contribution Keeps Our Doors Open</h2>
          <p>
            Your donations fund daily operations, community programmes, and the ongoing upkeep of our mosque. Every ringgit makes a difference.
          </p>
          <div className="dm-home-donate-actions">
            <Button variant="white" size="lg" onClick={() => onNavigate('donate')}>Donate Now</Button>
            <Button variant="gold" size="lg" onClick={() => onNavigate('donate')}>Pay Zakat</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
