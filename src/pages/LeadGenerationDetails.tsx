import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheckCircle, FaSearch, FaPaperPlane, FaFilter, FaClock, FaShieldAlt, FaSlidersH, FaChartLine,
  FaCalendarCheck, FaPhoneAlt, FaRocket, FaUserShield, FaStore, FaUsers,
} from 'react-icons/fa';
import ServiceSummary from '../components/seo/ServiceSummary';
import '../components/seo/VaShowcase.css';

/**
 * /lead-generation (visual redesign 4 Dec 2026): VaShowcase system, B2B focus, sourced facts only.
 */

const CHANNELS = [
  {
    icon: <FaSearch />, title: 'Targeted list building',
    text: 'Prospect lists researched and verified against your ideal customer profile.',
    items: ['Decision-makers by role and industry', 'Verified email and direct contact checks', 'CRM-ready formatting and deduplication'],
  },
  {
    icon: <FaPaperPlane />, title: 'Multi-channel outreach',
    text: 'Reach prospects through the channels that fit your market.',
    items: ['Personalized cold email sequences', 'Live B2B cold calling follow-up', 'Consistent multi-touch cadences'],
  },
  {
    icon: <FaFilter />, title: 'Qualification and CRM handoff',
    text: 'Only prospects who match your criteria reach your closers.',
    items: ['Screened against your qualification rules', 'Booked meetings or warm transfers', 'Full notes logged inside your CRM'],
  },
];

const WORKFLOW = [
  'We align on your ideal customer profile, offer and qualification criteria in week one',
  'Lists are researched exclusively for your campaign and verified before outreach',
  'Outreach runs across email and phone in your US or UAE business hours',
  'Every attempt, reply and qualified lead is logged in your CRM with weekly reporting',
];

const BENEFITS = [
  { icon: <FaShieldAlt />, title: 'Exclusive leads', text: 'Contacts are researched for your campaign only, never resold across competing buyers.' },
  { icon: <FaClock />, title: 'US or UAE hours', text: 'Teams work during your prospects\' business hours so replies and calls happen on time.' },
  { icon: <FaChartLine />, title: 'Full CRM visibility', text: <>Every touch and outcome stays in your CRM. See our <Link to="/blog/appointment-setter-kpis">appointment setter KPIs</Link>.</> },
  { icon: <FaSlidersH />, title: 'Flexible scope', text: <>Start with list building, email outreach or full calling, and adjust as your pipeline grows.</> },
];

const WHO = [
  { icon: <FaCalendarCheck />, title: 'Appointment setting', text: 'Turn qualified leads into confirmed meetings on your closers\' calendars.', to: '/appointment-setting' },
  { icon: <FaPhoneAlt />, title: 'B2B cold calling', text: 'Live phone outreach paired with email sequences for faster answers.', to: '/cold-calling' },
  { icon: <FaRocket />, title: 'Startups and SaaS', text: 'Build repeatable outbound pipeline without hiring a full in-house SDR team.', to: '/virtual-assistant-for-startups' },
  { icon: <FaUserShield />, title: 'Insurance agencies', text: 'Commercial lines prospect research and meeting booking for licensed producers.', to: '/virtual-assistant-for-insurance-agents' },
  { icon: <FaStore />, title: 'Small businesses', text: 'Consistent follow-up on inbound and outbound leads alongside daily admin.', to: '/virtual-assistant' },
  { icon: <FaUsers />, title: 'Custom campaigns', text: 'Tell us your target market and we will tailor the channel mix.', to: '/contact' },
];

const LeadGenerationDetails: React.FC = () => (
  <>
    <section className="vah">
      <div className="aa-container vah__inner">
        <div>
          <Link to="/services" className="vah__back">← All services</Link>
          <div><span className="vah__eyebrow"><i aria-hidden="true" />B2B outsourced lead generation</span></div>
          <h1>Lead Generation <em>Services</em></h1>
          <p className="vah__lead">
            Targeted list building, cold email outreach, B2B cold calling and lead qualification, with qualified prospects
            and booked meetings delivered straight into your CRM.
          </p>
          <div className="vah__ctas">
            <Link to="/contact" className="aa-btn aa-btn--primary">Get a free quote <span className="aa-arrow" aria-hidden="true">→</span></Link>
            <Link to="/appointment-setting" className="aa-btn aa-btn--ghost">Appointment setting</Link>
          </div>
          <ul className="vah__chips">
            <li><FaCheckCircle aria-hidden="true" /> Exclusive lists</li>
            <li><FaCheckCircle aria-hidden="true" /> US or UAE hours</li>
            <li><FaCheckCircle aria-hidden="true" /> Direct to CRM</li>
          </ul>
        </div>
        <img
          className="vah__img"
          src="/services-lg/lead-gen-hero.webp"
          alt="Multi-channel B2B lead generation: targeted list building, email and phone outreach, qualification and CRM handoff"
          width={1200}
          height={860}
          loading="eager"
        />
      </div>
    </section>

    <ServiceSummary />

    <section className="aa-section" id="what-we-handle">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">What we handle</p>
          <h2 className="aa-h2">From prospect list to qualified conversation</h2>
          <p className="aa-lead">
            A structured outbound process built around your ideal customer profile, your messaging and your CRM.
          </p>
        </div>
        <div className="vah3">
          {CHANNELS.map((c, i) => (
            <div key={c.title} className={`vah3__card reveal reveal-d${i}`}>
              <span className="vah3__ic" aria-hidden="true">{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ul>{c.items.map(it => <li key={it}><FaCheckCircle aria-hidden="true" /> {it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="aa-section aa-section--soft" id="how-it-works">
      <div className="aa-container vad">
        <img
          className="vad__img reveal"
          src="/services-lg/lead-gen-day.webp"
          alt="B2B lead generation weekly workflow: research, outreach, qualification, exclusivity and weekly CRM reporting"
          width={1120}
          height={840}
          loading="lazy"
        />
        <div className="reveal">
          <p className="aa-eyebrow">How it works</p>
          <h2 className="aa-h2">Lists, outreach and qualified handoff</h2>
          <p className="aa-lead">
            Choosing between phone and email? Read our guide on <Link to="/blog/cold-calling-vs-cold-email">cold calling vs cold email for B2B</Link> and our{' '}
            <Link to="/blog/lead-list-building-sources-quality-checks">lead list building quality checks</Link>.
          </p>
          <ul className="vad__list">
            {WORKFLOW.map((d) => <li key={d}><FaCheckCircle aria-hidden="true" /> <span>{d}</span></li>)}
          </ul>
        </div>
      </div>
    </section>

    <section className="aa-section aa-section--navy" id="benefits">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Why Alpha Ahead</p>
          <h2 className="aa-h2">Benefits of outsourced lead generation</h2>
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

    <section className="aa-section" id="who-we-help">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Who we help</p>
          <h2 className="aa-h2">Related sales and assistant services</h2>
        </div>
        <div className="vaw">
          {WHO.map((w, i) => (
            <Link key={w.title} to={w.to} className={`vaw__card reveal reveal-d${i % 3}`}>
              <span className="vaw__ic" aria-hidden="true">{w.icon}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <span className="vaw__more">Explore <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <section className="aa-section aa-section--soft">
      <div className="aa-container">
        <div className="vac reveal">
          <h2>Ready to build a steadier B2B pipeline?</h2>
          <p>Share your ideal customer profile and target regions, and we will map out your list and outreach plan.</p>
          <Link to="/contact" className="aa-btn aa-btn--primary">Book a free consultation <span className="aa-arrow" aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  </>
);

export default LeadGenerationDetails;
