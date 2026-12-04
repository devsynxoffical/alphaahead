import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheckCircle, FaClock, FaListUl, FaLock, FaSlidersH, FaUserTie, FaRocket, FaBalanceScale, FaStore, FaHome,
  FaChalkboardTeacher, FaInbox, FaPlaneDeparture, FaBriefcase,
} from 'react-icons/fa';
import ServiceSummary from '../components/seo/ServiceSummary';
import '../components/seo/VaShowcase.css';

/**
 * /personal-assistant (visual redesign 3 Dec 2026): same system as /virtual-assistant (VaShowcase.css).
 * Hero with planner image, what your assistant handles, a week with your assistant, benefits, who we help, CTA.
 * Facts kept to what the old page and the /personal-assistant FAQs already state.
 */

const HANDLES = [
  {
    icon: <FaInbox />, title: 'Admin and inbox',
    text: 'The daily to-do list, handled and tracked.',
    items: ['Scheduling and calendar management', 'Inbox management and drafted replies', 'Research and communication'],
  },
  {
    icon: <FaPlaneDeparture />, title: 'Travel and life admin',
    text: 'Get your personal time back.',
    items: ['Travel planning and itineraries', 'Event planning and reservations', 'Reminders, renewals and errands'],
  },
  {
    icon: <FaBriefcase />, title: 'Business support',
    text: 'For founders and professionals who also run the business.',
    items: ['Task and project tracking', 'Client follow-ups and scheduling', 'Documents and coordination'],
  },
];

const WEEK = [
  'Your calendar planned and inbox sorted at the start of every week',
  'Trips researched, booked after your OK and sent as one itinerary',
  'Quotes, vendors and options compared, with a short summary for you',
  'A weekly wrap-up: what got done and what is coming up',
];

const BENEFITS = [
  { icon: <FaClock />, title: 'Save time', text: 'Delegate routine tasks and free your schedule for high-value work and personal commitments.' },
  { icon: <FaListUl />, title: 'Stay organized', text: 'A structured calendar and a managed task list, so nothing falls through the cracks.' },
  { icon: <FaLock />, title: 'Confidential by default', text: <>Your assistant only accesses what the task needs, with separate logins. Read our <Link to="/blog/give-virtual-assistant-secure-access">secure access guide</Link> and <Link to="/blog/how-to-delegate-email-to-virtual-assistant-safely">email delegation guide</Link>.</> },
  { icon: <FaSlidersH />, title: 'Flexible plans', text: <>Part-time, full-time or project-based, adjusted as your needs change. Try the <Link to="/virtual-assistant-cost-calculator">cost calculator</Link>.</> },
];

const WHO = [
  { icon: <FaUserTie />, title: 'Busy executives', text: 'Hours back to lead, with an executive virtual assistant on the details.', to: '/business-assistant' },
  { icon: <FaRocket />, title: 'Entrepreneurs', text: 'Focus on growth without admin distractions.', to: '/virtual-assistant-for-startups' },
  { icon: <FaBalanceScale />, title: 'Professionals', text: 'Lawyers and other busy professionals balancing work and life.', to: '/virtual-assistant-for-lawyers' },
  { icon: <FaChalkboardTeacher />, title: 'Coaches', text: 'Bookings, client onboarding and a calendar that runs itself.', to: '/virtual-assistant-for-coaches' },
  { icon: <FaStore />, title: 'Small business owners', text: 'Admin and lifestyle support for a growing business.', to: '/virtual-assistant' },
  { icon: <FaHome />, title: 'Families and individuals', text: 'Appointments, travel and household admin, handled.', to: '/contact' },
];

const PersonalAssistantDetails: React.FC = () => (
  <>
    {/* Hero */}
    <section className="vah">
      <div className="aa-container vah__inner">
        <div>
          <Link to="/services" className="vah__back">← All services</Link>
          <div><span className="vah__eyebrow"><i aria-hidden="true" />Personal assistant services</span></div>
          <h1>Personal Virtual Assistant Services for <em>Busy Professionals</em></h1>
          <p className="vah__lead">
            A dedicated personal virtual assistant for your calendar, inbox, travel, research and life admin, so you get
            hours back every week and focus on what matters.
          </p>
          <div className="vah__ctas">
            <Link to="/contact" className="aa-btn aa-btn--primary">Book a free consultation <span className="aa-arrow" aria-hidden="true">→</span></Link>
            <Link to="/virtual-assistant-cost-calculator" className="aa-btn aa-btn--ghost">Estimate your cost</Link>
          </div>
          <ul className="vah__chips">
            <li><FaCheckCircle aria-hidden="true" /> US or UAE hours</li>
            <li><FaCheckCircle aria-hidden="true" /> Part-time or full-time</li>
            <li><FaCheckCircle aria-hidden="true" /> Confidential</li>
          </ul>
        </div>
        <img
          className="vah__img"
          src="/services-pa/personal-assistant-planner.webp"
          alt="Personal assistant planner showing appointments booked, a trip planned, a dinner reserved and renewal reminders"
          width={1200}
          height={860}
          loading="eager"
        />
      </div>
    </section>

    <ServiceSummary />

    {/* What your assistant handles */}
    <section className="aa-section" id="what-a-personal-assistant-does">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">What they handle</p>
          <h2 className="aa-h2">Personal assistant services designed around you</h2>
          <p className="aa-lead">
            One remote personal assistant across your work and personal to-dos. We shape the task list to your routine in
            the first week.
          </p>
        </div>
        <div className="vah3">
          {HANDLES.map((h, i) => (
            <div key={h.title} className={`vah3__card reveal reveal-d${i}`}>
              <span className="vah3__ic" aria-hidden="true">{h.icon}</span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
              <ul>{h.items.map(it => <li key={it}><FaCheckCircle aria-hidden="true" /> {it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* A week with your assistant */}
    <section className="aa-section aa-section--soft" id="a-week-with-your-assistant">
      <div className="aa-container vad">
        <img
          className="vad__img reveal"
          src="/services-pa/week-with-personal-assistant.webp"
          alt="A week with a personal assistant: calendar and inbox on Monday, trip booked on Tuesday, research, errands and a Friday summary"
          width={1200}
          height={790}
          loading="lazy"
        />
        <div className="reveal">
          <p className="aa-eyebrow">A week with your personal assistant</p>
          <h2 className="aa-h2">Your week, handled before it starts</h2>
          <p className="aa-lead">
            Your virtual personal assistant works a set routine in your time zone. Anything sent in your name waits for
            your approval, so you stay in control.
          </p>
          <ul className="vad__list">
            {WEEK.map((d) => <li key={d}><FaCheckCircle aria-hidden="true" /> <span>{d}</span></li>)}
          </ul>
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="aa-section aa-section--navy" id="benefits">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Why Alpha Ahead</p>
          <h2 className="aa-h2">Benefits of a personal virtual assistant</h2>
        </div>
        <div className="vab">
          {BENEFITS.map((b, i) => (
            <div key={b.title} className={`vab__tile reveal reveal-d${i % 4}`}>
              <span className="vab__ic" aria-hidden="true">{b.icon}</span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Who we help */}
    <section className="aa-section" id="who-we-help">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Who can benefit</p>
          <h2 className="aa-h2">Personal assistants for busy people</h2>
          <p className="aa-lead">
            Need help with business work rather than personal life? Read{' '}
            <Link to="/blog/executive-assistant-vs-personal-assistant" style={{ color: 'var(--aa-orange)', fontWeight: 700 }}>executive assistant vs personal assistant</Link>.
          </p>
        </div>
        <div className="vaw">
          {WHO.map((w, i) => (
            <Link key={w.title} to={w.to} className={`vaw__card reveal reveal-d${i % 3}`}>
              <span className="vaw__ic" aria-hidden="true">{w.icon}</span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <span className="vaw__go">{w.to === '/contact' ? 'Talk to us →' : 'Learn more →'}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="aa-section" style={{ paddingTop: 0 }}>
      <div className="aa-container">
        <div className="vac reveal">
          <div>
            <h2>Let Alpha Ahead simplify your week</h2>
            <p>Tell us your routine and the tasks you want off your plate. We match you with a personal assistant and agree the hours on a free call.</p>
          </div>
          <div className="vac__ctas">
            <Link to="/contact" className="aa-btn aa-btn--white">Book a free consultation</Link>
            <Link to="/services" className="aa-btn aa-btn--outline">View all services</Link>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default PersonalAssistantDetails;
