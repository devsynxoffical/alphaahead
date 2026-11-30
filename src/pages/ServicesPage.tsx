import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight, FaUserTie, FaLaptop, FaUserClock, FaCalculator, FaKeyboard, FaGlobeAsia, FaCalendarCheck, FaHeadset, FaBullseye,
} from 'react-icons/fa';
import CtaBanner from '../components/seo/CtaBanner';
import FaqSection from '../components/seo/FaqSection';
import { SERVICE_FAQS } from '../seo/faqs';
import './AboutPage.css';

interface Svc { path: string; name: string; text: string; icon: React.ReactNode }

const ASSISTANTS: Svc[] = [
  { path: '/business-assistant', name: 'Executive Virtual Assistant', text: 'Inbox, calendar, travel, meeting prep and follow-ups for founders and executives.', icon: <FaUserTie /> },
  { path: '/virtual-assistant', name: 'Virtual Assistant for Small Business', text: 'Admin, customer emails, CRM updates and research for small teams.', icon: <FaLaptop /> },
  { path: '/personal-assistant', name: 'Personal Virtual Assistant', text: 'Calendar, travel, bookings and life admin for busy professionals.', icon: <FaUserClock /> },
  { path: '/bookkeeping-virtual-assistant', name: 'Bookkeeping Virtual Assistant', text: 'QuickBooks Online and Xero entry and reconciliations, reviewed by your accountant.', icon: <FaCalculator /> },
  { path: '/data-entry-virtual-assistant', name: 'Data Entry Virtual Assistant', text: 'CRM, spreadsheet, order and invoice entry, product listings and data cleanup.', icon: <FaKeyboard /> },
  { path: '/hire-virtual-assistant-pakistan', name: 'Offshore Virtual Assistant (Pakistan)', text: 'A managed assistant from our Islamabad team with a US company contract.', icon: <FaGlobeAsia /> },
];

const SALES: Svc[] = [
  { path: '/appointment-setting', name: 'Appointment Setting Services', text: 'Leads followed up, qualified and booked as meetings on your calendar.', icon: <FaCalendarCheck /> },
  { path: '/cold-calling', name: 'B2B Cold Calling Services', text: 'Trained callers working your scripts and lists during US business hours.', icon: <FaHeadset /> },
  { path: '/lead-generation', name: 'Lead Generation Services', text: 'Targeted list building, outreach and qualification for your sales team.', icon: <FaBullseye /> },
];

const Grid: React.FC<{ items: Svc[] }> = ({ items }) => (
  <div className="aa-grid">
    {items.map((s, i) => (
      <Link key={s.path} to={s.path} className={`aa-card reveal reveal-d${i % 4}`}>
        <span className="aa-icon" aria-hidden="true">{s.icon}</span>
        <h3 className="aa-card__title">{s.name}</h3>
        <span className="aa-card__text">{s.text}</span>
        <span className="aa-card__link">Learn more <FaArrowRight aria-hidden="true" /></span>
      </Link>
    ))}
  </div>
);

/** Services hub: every core service, grouped, with keyword anchors (on-page plan 30 Nov 2026). */
const ServicesPage: React.FC = () => (
  <>
    <section className="about-hero">
      <div className="aa-container about-hero__inner">
        <p className="aa-eyebrow" style={{ color: '#ffb48c' }}>Services</p>
        <h1>Virtual Assistant and Sales Support Services</h1>
        <p className="about-hero__lead">
          Alpha Ahead provides dedicated, managed assistants for founders, executives and small teams in the US and UAE: executive and
          administrative support, bookkeeping and data entry, plus appointment setting and B2B cold calling. Every assistant works your US
          (EST/PST) or UAE business hours, inside your own tools.
        </p>
      </div>
    </section>

    <section className="aa-section">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Assistants</p>
          <h2 className="aa-h2">Virtual Assistant Services</h2>
          <p className="aa-lead">One dedicated assistant for your time, your team or a specific function.</p>
        </div>
        <Grid items={ASSISTANTS} />
      </div>
    </section>

    <section className="aa-section aa-section--soft">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <p className="aa-eyebrow">Sales support</p>
          <h2 className="aa-h2">Appointment Setting, Cold Calling and Lead Generation</h2>
          <p className="aa-lead">Callers and setters who fill your sales calendar with qualified meetings.</p>
        </div>
        <Grid items={SALES} />
      </div>
    </section>

    <section className="aa-section">
      <div className="aa-container">
        <div className="aa-head aa-center reveal">
          <h2 className="aa-h2">How to choose the right service</h2>
        </div>
        <ul className="about-list" style={{ maxWidth: 820, margin: '0 auto' }}>
          <li><span><strong>Your own time is the bottleneck:</strong> start with an <Link className="about-link" to="/business-assistant">executive virtual assistant</Link> for inbox, calendar and follow-ups.</span></li>
          <li><span><strong>Admin is spread across the team:</strong> a <Link className="about-link" to="/virtual-assistant">virtual assistant for small business</Link> covers email, CRM and research.</span></li>
          <li><span><strong>The books or records are behind:</strong> a <Link className="about-link" to="/bookkeeping-virtual-assistant">bookkeeping</Link> or <Link className="about-link" to="/data-entry-virtual-assistant">data entry</Link> assistant catches up and keeps them current.</span></li>
          <li><span><strong>You need more sales meetings:</strong> <Link className="about-link" to="/appointment-setting">appointment setting</Link> for warm leads, <Link className="about-link" to="/cold-calling">B2B cold calling</Link> for new prospects.</span></li>
          <li><span><strong>You work in a specific industry:</strong> see our pages for <Link className="about-link" to="/industries">insurance agents, startups, coaches, lawyers and accountants</Link>.</span></li>
        </ul>
        <p className="aa-center" style={{ marginTop: '2rem' }}>
          Comparing costs? Try our <Link className="about-link" to="/virtual-assistant-cost-calculator">virtual assistant cost calculator</Link>.{' '}
          UAE businesses: <Link className="about-link" to="/virtual-assistant-dubai">virtual assistant services in Dubai</Link> and{' '}
          <Link className="about-link" to="/real-estate-virtual-assistant-dubai">real estate virtual assistants for Dubai brokers</Link>.
          Also available: <Link className="about-link" to="/other-services">web, design and IT services</Link>. US real estate teams:{' '}
          <a className="about-link" href="https://zingoassist.us/">Zingo Assist</a>. Medical practices:{' '}
          <a className="about-link" href="https://alphamediassist.com/">Alpha Medi Assist</a>.
        </p>
      </div>
    </section>

    {SERVICE_FAQS['/services'] && <FaqSection faqs={SERVICE_FAQS['/services']} title="Services: Common Questions" />}
    <CtaBanner />
  </>
);

export default ServicesPage;
