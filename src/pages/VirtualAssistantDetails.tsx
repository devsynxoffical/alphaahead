import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheckCircle, FaClock, FaWallet, FaLock, FaUsersCog, FaRocket, FaUserTie, FaCalculator,
  FaBalanceScale, FaChalkboardTeacher, FaShieldAlt,
} from 'react-icons/fa';
import ServiceSummary from '../components/seo/ServiceSummary';
import CrmSection from '../components/seo/CrmSection';
import SmallBusinessSection from '../components/seo/SmallBusinessSection';
import '../components/seo/VaShowcase.css';

/**
 * /virtual-assistant (visual redesign 3 Dec 2026): hero with workspace image, small business section,
 * "a day with your assistant" timeline, CRM, benefits, who we help, CTA. Replaces the old text-only cards.
 */

const DAY = [
  'Inbox sorted first thing, with replies drafted and urgent items flagged for you',
  'New leads answered and calls booked while they are still interested',
  'Calendar, invoices and CRM kept up to date through the day',
  'An end-of-day report: what was done and what is waiting on you',
];

const BENEFITS = [
  { icon: <FaClock />, title: 'Your hours back', text: 'Hand off the repeatable admin and spend the time on sales, clients and the work only you can do.' },
  { icon: <FaWallet />, title: 'Pay for the hours you need', text: <>Full-time or part-time, without the cost of an in-house hire. Try the <Link to="/virtual-assistant-cost-calculator">VA cost calculator</Link>.</> },
  { icon: <FaLock />, title: 'Your tools, your logins', text: <>Your assistant works in your systems with their own access, so you stay in control. See our <Link to="/blog/give-virtual-assistant-secure-access">secure access guide</Link>.</> },
  { icon: <FaUsersCog />, title: 'Managed, not freelance', text: 'A virtual assistant company behind your assistant: matching, onboarding checklists and a weekly review.' },
];

const WHO = [
  { icon: <FaRocket />, title: 'Startups and founders', text: 'Admin, research and investor-update prep while you build.', to: '/virtual-assistant-for-startups' },
  { icon: <FaUserTie />, title: 'Executives', text: 'An executive virtual assistant for inbox, calendar and meetings.', to: '/business-assistant' },
  { icon: <FaCalculator />, title: 'Accountants', text: 'Client document chasing, scheduling and practice admin.', to: '/virtual-assistant-for-accountants' },
  { icon: <FaBalanceScale />, title: 'Lawyers', text: 'Intake scheduling, calendars and billing follow-up.', to: '/virtual-assistant-for-lawyers' },
  { icon: <FaChalkboardTeacher />, title: 'Coaches', text: 'Bookings, client onboarding and content scheduling.', to: '/virtual-assistant-for-coaches' },
  { icon: <FaShieldAlt />, title: 'Insurance agents', text: 'Renewal reminders, data entry and service requests.', to: '/virtual-assistant-for-insurance-agents' },
];

const VirtualAssistantDetails: React.FC = () => (
  <>
    {/* Hero */}
    <section className="vah">
      <div className="aa-container vah__inner">
        <div>
          <Link to="/services" className="vah__back">← All services</Link>
          <div><span className="vah__eyebrow"><i aria-hidden="true" />Virtual assistant agency for US &amp; UAE businesses</span></div>
          <h1>Virtual Assistant Services for <em>Small Businesses</em></h1>
          <p className="vah__lead">
            Hand off your inbox, calendar, lead follow-ups, customer replies and finance admin to a dedicated remote assistant
            who works your business hours, inside your own tools.
          </p>
          <div className="vah__ctas">
            <Link to="/contact" className="aa-btn aa-btn--primary">Book a free consultation <span className="aa-arrow" aria-hidden="true">→</span></Link>
            <Link to="/virtual-assistant-cost-calculator" className="aa-btn aa-btn--ghost">Estimate your cost</Link>
          </div>
          <ul className="vah__chips">
            <li><FaCheckCircle aria-hidden="true" /> US or UAE business hours</li>
            <li><FaCheckCircle aria-hidden="true" /> Full-time or part-time</li>
            <li><FaCheckCircle aria-hidden="true" /> Your tools, own logins</li>
          </ul>
        </div>
        <img
          className="vah__img"
          src="/services-va/virtual-assistant-workspace.webp"
          alt="Virtual assistant workspace showing today's handoffs: inbox cleared, calls booked, leads followed up and invoices sent"
          width={1200}
          height={860}
          loading="eager"
        />
      </div>
    </section>

    <ServiceSummary />
    <SmallBusinessSection />

    {/* A day with your assistant */}
    <section className="aa-section aa-section--soft" id="a-day-with-your-assistant">
      <div className="aa-container vad">
        <img
          className="vad__img reveal"
          src="/services-va/day-with-virtual-assistant.webp"
          alt="Timeline of a day with a virtual assistant: inbox triage, lead follow-ups, calendar, invoices and CRM, end-of-day report"
          width={1200}
          height={900}
          loading="lazy"
        />
        <div className="reveal">
          <p className="aa-eyebrow">A day with your virtual assistant</p>
          <h2 className="aa-h2">What changes when a remote assistant runs your admin</h2>
          <p className="aa-lead">
            Your virtual administrative assistant follows a set routine in your time zone, so the small jobs stop piling up
            and you start each day knowing what is done. Copy our{' '}
            <Link to="/blog/virtual-assistant-weekly-report-template" style={{ color: 'var(--aa-orange)', fontWeight: 700 }}>virtual assistant weekly report template</Link>{' '}
            and see{' '}
            <Link to="/blog/how-to-measure-virtual-assistant-performance" style={{ color: 'var(--aa-orange)', fontWeight: 700 }}>how to measure VA performance</Link>.
          </p>
          <ul className="vad__list">
            {DAY.map((d) => <li key={d}><FaCheckCircle aria-hidden="true" /> <span>{d}</span></li>)}
          </ul>
        </div>
      </div>
    </section>

    <CrmSection />

    {/* Benefits */}
    <section className="aa-section aa-section--navy" id="benefits">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Why Alpha Ahead</p>
          <h2 className="aa-h2">Benefits of working with our virtual assistant company</h2>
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
          <p className="aa-eyebrow">Who we help</p>
          <h2 className="aa-h2">Virtual assistants for your type of business</h2>
          <p className="aa-lead">
            From a virtual personal assistant for a busy professional to a full admin assistant for a growing team.{' '}
            Not sure yet? Read the <Link to="/blog/signs-you-need-a-virtual-assistant" style={{ color: 'var(--aa-orange)', fontWeight: 700 }}>10 signs you need a virtual assistant</Link>.
          </p>
        </div>
        <div className="vaw">
          {WHO.map((w, i) => (
            <Link key={w.to} to={w.to} className={`vaw__card reveal reveal-d${i % 3}`}>
              <span className="vaw__ic" aria-hidden="true">{w.icon}</span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <span className="vaw__go">Learn more →</span>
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
            <h2>Ready to hand off your admin?</h2>
            <p>Tell us the tasks, tools and hours you need on a free call. We suggest what to delegate first and match you with an assistant.</p>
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

export default VirtualAssistantDetails;
