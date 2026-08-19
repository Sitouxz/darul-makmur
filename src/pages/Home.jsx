import { ArrowRight, Book, BookOpen, ChevronRight, Clock, DollarSign, DoorOpen, Landmark, Leaf, MapPin, PlayCircle, Users } from 'lucide-react';
import { Badge, Button, SectionHeading } from '../components/shared';
import { ANNOUNCEMENTS, EXPLORE_INVITATIONS, PROGRAMS } from '../data';

const PROGRAM_IMAGES = {
  p1: 'https://darulmakmur.sg/wp-content/uploads/2026/04/WEB-THUMBNAIL-1.png',
  p2: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL-ay.png',
  p3: 'https://darulmakmur.sg/wp-content/uploads/2025/09/gtr-thumbnail.jpg',
  p4: 'https://darulmakmur.sg/wp-content/uploads/2025/10/thumbnail-fardhu-ain.jpg',
  p5: 'https://darulmakmur.sg/wp-content/uploads/2025/12/WEB-THUMBNAIL.png',
  p6: 'https://darulmakmur.sg/wp-content/uploads/2025/08/tn-bm2-1.png',
};

const MOSQUE_HERO_IMAGE = '/images/darul-makmur-mosque-cutout.png';

const WAYFINDING = [
  { key: 'explore', icon: DoorOpen, label: 'New Here?', desc: 'Start with a visit' },
  { key: 'programs', icon: Book, label: 'Programs', desc: 'Learn something new' },
  { key: 'booking', icon: Clock, label: 'Facilities', desc: 'Host it with us' },
  { key: 'directory', icon: MapPin, label: 'Directory', desc: 'Eat halal nearby' },
  { key: 'ustaz', icon: Users, label: 'Ask Ustaz', desc: 'Bring us your questions' },
  { key: 'media', icon: PlayCircle, label: 'Watch Live', desc: 'Join Friday khutbah' },
];

const MOSQUE_STORY = [
  {
    Icon: Landmark,
    title: 'About the Mosque',
    body: 'Since 1988 this has been the north’s gathering place — for prayer, for weddings, for funerals, for Tuesday-night classes. Over 35 years of ordinary life, held together.',
  },
  {
    Icon: BookOpen,
    title: 'Religious Services',
    body: 'Daily prayers, Friday khutbah, nikah, funeral rites, counselling when things get hard. Whatever stage you are at, someone here is ready for it.',
  },
  {
    Icon: Leaf,
    title: 'Kindergarten',
    body: 'At Madrasah Al-Irsyad, small children learn their first surahs alongside their ABCs — faith and curiosity growing up together.',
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
          <p className="dm-home-hero-lede">
            A mosque without borders. Come to pray, to learn, to ask a hard question, or simply to
            see what goes on inside &mdash; everyone is welcome here.
          </p>
          <div className="dm-home-hero-actions">
            <Button variant="white" size="lg" onClick={() => onNavigate('programs')}>View Programs</Button>
            <Button variant="white-outline" size="lg" onClick={() => onNavigate('donate')}>Donate</Button>
          </div>
          <p className="dm-home-address"><MapPin size={15} />950 Yishun Ave 2, Singapore 769099</p>
        </div>
        <img
          className="dm-home-hero-image"
          src={MOSQUE_HERO_IMAGE}
          alt="Architectural cutout of Masjid Darul Makmur in Yishun"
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
            <SectionHeading eyebrow="What's Happening" title="Latest From the Mosque" />
            <p className="dm-home-announcements-intro">
              Khutbah topics, programme openings, and the occasional notice about renovation works.
              Here is what the community needs to know this week.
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
            <SectionHeading eyebrow="Learn Together" title="Find Your Next Class" />
            <Button variant="ghost" onClick={() => onNavigate('programs')}>See every programme <ChevronRight size={14} /></Button>
          </div>
          <div className="dm-home-program-grid">
            {PROGRAMS.slice(0, 3).map((program) => <ProgramCard key={program.id} program={program} onNavigate={onNavigate} />)}
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--sand dm-home-story">
        <div className="dm-container">
          <div className="dm-editorial-grid dm-home-story-intro">
            <SectionHeading eyebrow="Our Story" title="More Than a Building" />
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

      <section className="dm-section dm-home-invite">
        <div className="dm-container">
          <div className="dm-editorial-grid dm-home-invite-intro">
            <SectionHeading eyebrow="Everyone Is Welcome" title="Curious About Islam?" />
            <div>
              <p className="dm-home-invite-lede">
                You do not need to be Muslim, or know a single thing, to walk through our doors.
                Come with your questions. Come with your doubts. Come just to look around.
              </p>
              <Button variant="primary" size="lg" onClick={() => onNavigate('explore')}>
                Start Here <ArrowRight size={15} />
              </Button>
            </div>
          </div>
          <div className="dm-home-invite-grid">
            {EXPLORE_INVITATIONS.map((invitation) => (
              <article className="dm-home-invite-item" key={invitation.id}>
                <h3>{invitation.title}</h3>
                <p>{invitation.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--teal dm-home-donate">
        <div className="dm-container">
          <h2>Keep These Doors Open</h2>
          <p>
            Every class taught, every meal served, every light left on for the Isyak stragglers &mdash;
            it runs on the generosity of this community. Give what you can; every dollar is put to work.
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
