import { ArrowRight, DoorOpen, HeartHandshake, MessageCircleQuestionMark } from 'lucide-react';
import { Button, SectionHeading, DMPageIntro } from '../components/shared';
import { EXPLORE_INVITATIONS, EXPLORE_QUESTIONS, FIRST_VISIT } from '../data';

const INVITATION_ICONS = { e1: DoorOpen, e2: MessageCircleQuestionMark, e3: HeartHandshake };

export default function Explore({ onNavigate }) {
  return (
    <div className="dm-explore">
      <DMPageIntro
        eyebrow="Everyone Is Welcome"
        title="Curious About Islam?"
        lede="You do not need to know anything, believe anything, or commit to anything to walk through our doors. Come as you are, ask what you like, and take all the time you need."
      >
        <div className="dm-explore-intro-actions">
          <Button variant="white" size="lg" onClick={() => onNavigate('ustaz')}>Ask Your First Question</Button>
          <Button variant="white-outline" size="lg" onClick={() => onNavigate('media')}>Visit the Mosque</Button>
        </div>
      </DMPageIntro>

      <section className="dm-section dm-explore-invitations">
        <div className="dm-container">
          <SectionHeading eyebrow="Three Ways In" title="Start Wherever Feels Comfortable" />
          <div className="dm-explore-card-grid">
            {EXPLORE_INVITATIONS.map((invitation) => {
              const Icon = INVITATION_ICONS[invitation.id];
              return (
                <article className="dm-explore-card" key={invitation.id}>
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{invitation.title}</h3>
                  <p>{invitation.body}</p>
                  <Button variant="ghost" onClick={() => onNavigate(invitation.target)}>
                    {invitation.action} <ArrowRight size={14} />
                  </Button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--cream dm-explore-first-visit">
        <div className="dm-container">
          <div className="dm-editorial-grid dm-explore-first-visit-grid">
            <div>
              <SectionHeading eyebrow="Your First Visit" title="Here Is Exactly What to Expect" />
              <p className="dm-explore-lede">
                Walking into an unfamiliar place of worship takes a bit of courage. So here is everything
                nobody thinks to tell you, written down in advance.
              </p>
            </div>
            <dl className="dm-explore-first-visit-list">
              {FIRST_VISIT.map((item) => (
                <div key={item.id}>
                  <dt>{item.label}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="dm-section dm-explore-questions">
        <div className="dm-container">
          <div className="dm-editorial-grid dm-explore-questions-grid">
            <div>
              <SectionHeading eyebrow="No Question Too Small" title="People Usually Ask Us These" />
              <p className="dm-explore-lede">
                Our asatizah answer every question that comes in, privately and without judgement.
                You are welcome to ask under a first name only.
              </p>
              <Button variant="primary" size="lg" onClick={() => onNavigate('ustaz')}>Ask an Ustaz</Button>
            </div>
            <ul className="dm-explore-question-list">
              {EXPLORE_QUESTIONS.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="dm-section dm-section--teal dm-explore-cta">
        <div className="dm-container">
          <h2>The Door Is Already Open</h2>
          <p>
            Whether you are exploring Islam, returning after years away, or simply curious about your
            neighbours — there is a place for you at Masjid Darul Makmur. Come and see for yourself.
          </p>
          <div className="dm-explore-cta-actions">
            <Button variant="white" size="lg" onClick={() => onNavigate('programs')}>Join a Programme</Button>
            <Button variant="white-outline" size="lg" onClick={() => onNavigate('ustaz')}>Talk to an Ustaz</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
