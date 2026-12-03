import React from 'react';
import { Link } from 'react-router-dom';
import { FaInbox, FaHandshake, FaCalculator, FaBullhorn, FaUserTie, FaHeadset, FaCheckCircle } from 'react-icons/fa';

/** Small business VA section on /virtual-assistant: tasks by department, how hiring works, hours (30 Nov 2026). */
const DEPARTMENTS = [
  { icon: <FaInbox />, title: 'Admin and operations', text: 'Inbox triage, calendar and meeting scheduling, document prep, travel booking and supplier follow-ups.' },
  { icon: <FaHandshake />, title: 'Sales support', text: 'Lead research, CRM updates, follow-up emails, quotes and proposals prepared from your templates.' },
  { icon: <FaHeadset />, title: 'Customer service', text: 'Email and chat replies from your help docs, order and booking updates, and escalation of anything unusual.' },
  { icon: <FaCalculator />, title: 'Finance admin', text: 'Invoices, bill entry, receipt matching and payment reminders in your accounting software.' },
  { icon: <FaBullhorn />, title: 'Marketing', text: 'Social media scheduling, newsletter setup, blog uploads, review replies and simple design in Canva.' },
  { icon: <FaUserTie />, title: 'Owner support', text: 'Research, reports and the personal admin that keeps you on the work only you can do.' },
];

const HIRING = [
  { title: 'Discovery call', text: 'Tell us the tasks, tools and hours you need. We suggest which work to hand over first.' },
  { title: 'Matched assistant', text: 'We match an assistant with experience in your tools and type of work.' },
  { title: 'Onboarding', text: 'Access set up and each task documented as a checklist in the first week.' },
  { title: 'Routine and review', text: 'Daily check-ins at first, then a weekly review once the routine is running.' },
];

const linkStyle: React.CSSProperties = { color: 'var(--aa-orange)', fontWeight: 700 };

const SmallBusinessSection: React.FC = () => (
  <>
    <section className="aa-section" id="small-business">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Virtual assistant services for small business</p>
          <h2 className="aa-h2">What a small business virtual assistant does, by department</h2>
          <p className="aa-lead">
            Most small businesses start with one assistant covering the repeatable work across several departments, then add
            hours as the routine grows. These are the tasks owners hand over most often.
          </p>
        </div>
        <div className="aa-grid">
          {DEPARTMENTS.map((d, i) => (
            <div key={d.title} className={`aa-card reveal reveal-d${i % 3}`}>
              <span className="aa-icon" aria-hidden="true">{d.icon}</span>
              <h3 className="aa-card__title">{d.title}</h3>
              <p className="aa-card__text">{d.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="aa-section aa-section--soft" id="how-hiring-works">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">How hiring works</p>
          <h2 className="aa-h2">From first call to a working routine</h2>
        </div>
        <div className="aa-grid">
          {HIRING.map((h, i) => (
            <div key={h.title} className={`aa-card reveal reveal-d${i % 4}`}>
              <span className="aa-icon" aria-hidden="true" style={{ fontWeight: 900 }}>{i + 1}</span>
              <h3 className="aa-card__title">{h.title}</h3>
              <p className="aa-card__text">{h.text}</p>
            </div>
          ))}
        </div>
        <div className="aa-card reveal" style={{ maxWidth: 820, margin: '2rem auto 0' }}>
          <h3 className="aa-card__title">Hours and time zones</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '.6rem' }}>
            <li style={{ display: 'flex', gap: '.55rem' }}><FaCheckCircle aria-hidden="true" style={{ color: '#16a34a', marginTop: '.3rem', flexShrink: 0 }} /> <span>Full-time or part-time support, agreed on the discovery call.</span></li>
            <li style={{ display: 'flex', gap: '.55rem' }}><FaCheckCircle aria-hidden="true" style={{ color: '#16a34a', marginTop: '.3rem', flexShrink: 0 }} /> <span>Working hours set to your US time zone or UAE business hours, so your assistant is online when you are.</span></li>
            <li style={{ display: 'flex', gap: '.55rem' }}><FaCheckCircle aria-hidden="true" style={{ color: '#16a34a', marginTop: '.3rem', flexShrink: 0 }} /> <span>Your assistant works in your own tools with their own logins, so access stays under your control.</span></li>
          </ul>
          <p className="aa-card__text" style={{ marginTop: '1rem', marginBottom: 0 }}>
            Not sure yet? Check the <Link to="/blog/signs-you-need-a-virtual-assistant" style={linkStyle}>10 signs you need a virtual assistant</Link>.{' '}
            See <Link to="/blog/virtual-assistant-cost" style={linkStyle}>what a virtual assistant costs</Link> and how to{' '}
            <Link to="/blog/onboard-virtual-assistant-7-days" style={linkStyle}>onboard a virtual assistant in 7 days</Link>.
          </p>
        </div>
      </div>
    </section>
  </>
);

export default SmallBusinessSection;
