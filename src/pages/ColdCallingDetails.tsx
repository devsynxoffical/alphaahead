import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheckCircle, FaLaptopCode, FaBullhorn, FaShieldAlt, FaSolarPanel, FaTools,
  FaListUl, FaFileAlt, FaPhoneAlt, FaChartBar, FaBalanceScale,
} from 'react-icons/fa';
import ServiceSummary from '../components/seo/ServiceSummary';
import '../components/seo/VaShowcase.css';
import './AboutPage.css';
import './ColdCallingDetails.css';

/** B2B cold calling service page (VaShowcase visual redesign 4 Dec 2026: B2B only, compliance box preserved). */
const INDUSTRIES = [
  { icon: <FaLaptopCode />, title: 'SaaS and software', text: 'Book demos with operations, finance or IT leads from your target accounts, and follow up trial sign-ups by phone.' },
  { icon: <FaBullhorn />, title: 'Marketing and creative agencies', text: 'Reach founders and marketing managers who fit your niche and book discovery calls for your account team.' },
  { icon: <FaShieldAlt />, title: 'Insurance agencies', text: 'Commercial lines prospecting and renewal outreach. Callers book meetings; quoting and advice stay with your licensed producers.' },
  { icon: <FaSolarPanel />, title: 'Solar and energy', text: 'Commercial solar and energy-efficiency outreach to building owners and facility managers, booking site assessments.' },
  { icon: <FaTools />, title: 'Home and commercial services', text: 'Property managers, facility teams and business owners for cleaning, HVAC, IT and maintenance contracts.' },
];

const STEPS = [
  { icon: <FaListUl />, title: 'Lists', text: 'Use your own lists or have our lead generation team build them from the account criteria you set. Lists with personal or mobile numbers are scrubbed against Do Not Call lists before calling.' },
  { icon: <FaFileAlt />, title: 'Scripts', text: 'We draft an opener, discovery questions, a meeting ask, objection answers and a voicemail with you. See our free B2B cold calling scripts for a starting point.' },
  { icon: <FaPhoneAlt />, title: 'Calling', text: 'Live callers dial during your prospects\' business hours in their own time zone, inside your dialer and CRM, logging every attempt and conversation.' },
  { icon: <FaChartBar />, title: 'Reporting', text: 'Dials, conversations, qualified leads and meetings booked, sent daily or weekly, with notes on objections so the script keeps improving.' },
];

const REPORT = [
  'Dials and connect rate per list',
  'Conversations with decision-makers',
  'Qualified leads against your criteria',
  'Meetings booked and held',
  'Top objections and script changes',
  'Do-not-call requests honored',
];

const ColdCallingDetails: React.FC = () => (
  <>
    <section className="vah">
      <div className="aa-container vah__inner">
        <div>
          <Link to="/services" className="vah__back">← All services</Link>
          <div><span className="vah__eyebrow"><i aria-hidden="true" />Outsourced B2B cold calling</span></div>
          <h1>B2B Cold Calling <em>Services</em></h1>
          <p className="vah__lead">
            Trained callers who prospect your target accounts, qualify interest and book meetings for your sales team,
            working your US or UAE business hours inside your CRM and dialer. Real estate calling is handled by our
            sister brand <a href="https://zingoassist.us/" style={{ color: '#ffb48c' }}>Zingo Assist</a>.
          </p>
          <div className="vah__ctas">
            <Link to="/contact" className="aa-btn aa-btn--primary">Get a free quote <span className="aa-arrow" aria-hidden="true">→</span></Link>
            <a href="tel:+14245427170" className="aa-btn aa-btn--ghost"><FaPhoneAlt aria-hidden="true" /> +1 424-542-7170</a>
          </div>
          <ul className="vah__chips">
            <li><FaCheckCircle aria-hidden="true" /> US or UAE hours</li>
            <li><FaCheckCircle aria-hidden="true" /> Live callers only</li>
            <li><FaCheckCircle aria-hidden="true" /> DNC scrubbed</li>
          </ul>
        </div>
        <img
          className="vah__img"
          src="/services-cc/cold-calling-hero.webp"
          alt="B2B cold calling structure: live US-hours caller, CRM logging, compliance checks and weekly summary"
          width={1200}
          height={860}
          loading="eager"
        />
      </div>
    </section>

    <ServiceSummary />

    <section className="aa-section" id="who-it-is-for">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Who it is for</p>
          <h2 className="aa-h2">B2B cold calling for these industries</h2>
          <p className="aa-lead">Outbound calling works best when a booked conversation is the step before a sale.</p>
        </div>
        <div className="aa-grid">
          {INDUSTRIES.map((it, i) => (
            <div key={it.title} className={`aa-card reveal reveal-d${i % 4}`}>
              <span className="aa-icon" aria-hidden="true">{it.icon}</span>
              <h3 className="aa-card__title">{it.title}</h3>
              <p className="aa-card__text">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="aa-section aa-section--soft" id="how-it-works">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">How it works</p>
          <h2 className="aa-h2">Lists, scripts, calling and reporting</h2>
        </div>
        <ol className="cc-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="aa-card reveal">
              <span className="cc-steps__num" aria-hidden="true">{i + 1}</span>
              <span className="aa-icon" aria-hidden="true">{s.icon}</span>
              <h3 className="aa-card__title">{s.title}</h3>
              <p className="aa-card__text">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="aa-center cc-links">
          <Link to="/blog/b2b-cold-calling-scripts" className="about-link">Free B2B cold calling scripts →</Link>
          <Link to="/lead-generation" className="about-link">Lead list building →</Link>
          <Link to="/appointment-setting" className="about-link">Appointment setting →</Link>
        </p>
      </div>
    </section>

    <section className="aa-section" id="reporting-and-compliance">
      <div className="aa-container vad" style={{ marginBottom: '3rem' }}>
        <img
          className="vad__img reveal"
          src="/services-cc/cold-calling-day.webp"
          alt="B2B cold calling campaign flow: lists, scripts, calling, weekly reporting and CRM visibility"
          width={1120}
          height={840}
          loading="lazy"
        />
        <div className="reveal">
          <p className="aa-eyebrow">Calls and reporting</p>
          <h2 className="aa-h2">What you see every week</h2>
          <p className="aa-lead">
            Call volume depends on your dialer, list quality and how deep each qualification goes, so we agree targets with you
            after the first week of calling rather than promising a number up front. You always see the full activity.
          </p>
          <ul className="vad__list">
            {REPORT.map(r => <li key={r}><FaCheckCircle aria-hidden="true" /> <span>{r}</span></li>)}
          </ul>
          <p style={{ marginTop: '1rem' }}>
            Deciding between channels? Read <Link to="/blog/cold-calling-vs-cold-email" className="about-link">cold calling vs cold email</Link> and
            the <Link to="/blog/appointment-setter-kpis" className="about-link">appointment setter KPIs</Link> we track.
          </p>
        </div>
      </div>

      <div className="aa-container">
        <aside className="about-facts reveal" aria-label="Compliance">
          <h2><FaBalanceScale aria-hidden="true" /> Compliance basics</h2>
          <dl>
            <div><dt>Calling hours</dt><dd>8 a.m. to 9 p.m. in the prospect's local time under federal rules; some states are stricter.</dd></div>
            <div><dt>Do Not Call</dt><dd>Personal and mobile numbers are scrubbed against the National Do Not Call Registry; every opt-out is honored.</dd></div>
            <div><dt>Live calls</dt><dd>Live callers with manual or click-to-call dialing; no prerecorded calls to cell phones without written consent.</dd></div>
            <div><dt>Honest disclosure</dt><dd>Callers say who they are, who they call for and that it is a sales call.</dd></div>
          </dl>
          <p style={{ marginTop: '1rem' }}>
            <Link to="/blog/is-cold-calling-illegal" style={{ color: '#ffb48c', fontWeight: 700 }}>Is cold calling illegal? US rules in 2026 →</Link>
          </p>
          <p style={{ fontSize: '.85rem', opacity: .8, marginTop: '.5rem' }}>General information, not legal advice.</p>
        </aside>
      </div>
    </section>

    <section className="aa-section aa-section--soft">
      <div className="aa-container">
        <div className="vac reveal">
          <h2>Ready to book more B2B sales conversations?</h2>
          <p>Tell us your target market, calling hours and qualification criteria, and we will put together a clear plan.</p>
          <Link to="/contact" className="aa-btn aa-btn--primary">Get a free quote <span className="aa-arrow" aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  </>
);

export default ColdCallingDetails;
