import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CtaBanner from '../components/seo/CtaBanner';
import FaqSection from '../components/seo/FaqSection';
import { SERVICE_FAQS } from '../seo/faqs';
import './AboutPage.css';

/*
 * Virtual assistant cost calculator (linkable asset, plan Phase 3).
 * Defaults come only from published sources already cited on the site:
 *  - US median wage, secretaries and administrative assistants: $22.82/hr, May 2024 (BLS OOH)
 *  - Benefits = 29.7% of total compensation, private industry, March 2025 (BLS ECEC) -> +42.2% on top of wages
 *  - Upwork median for freelance VAs: $10-$20/hr -> example default $15/hr (midpoint)
 * Alpha Ahead's own prices are not used: the visitor enters any quote they have.
 */
const BLS_WAGE = 22.82;
const BENEFITS_SHARE = 0.297;
const BENEFITS_LOAD = BENEFITS_SHARE / (1 - BENEFITS_SHARE); // benefits as a share of wages
const WEEKS = 52;

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

const Field: React.FC<{ label: string; hint: string; value: number; step?: number; onChange: (n: number) => void; id: string }> = ({
  label, hint, value, step = 1, onChange, id,
}) => (
  <label htmlFor={id} style={{ display: 'block', marginBottom: '1.1rem' }}>
    <span style={{ display: 'block', fontWeight: 700, marginBottom: '.35rem' }}>{label}</span>
    <input
      id={id}
      type="number"
      min={0}
      step={step}
      value={Number.isFinite(value) ? value : 0}
      onChange={e => onChange(parseFloat(e.target.value) || 0)}
      style={{ width: '100%', padding: '.7rem .8rem', border: '1px solid #d9dee7', borderRadius: 10, fontSize: '1rem' }}
    />
    <span style={{ display: 'block', fontSize: '.85rem', color: '#5b6577', marginTop: '.3rem' }}>{hint}</span>
  </label>
);

const CostCalculatorPage: React.FC = () => {
  const [hours, setHours] = useState(20);
  const [wage, setWage] = useState(BLS_WAGE);
  const [overhead, setOverhead] = useState(0);
  const [vaRate, setVaRate] = useState(15);

  const inHouseWages = hours * wage * WEEKS;
  const inHouseBenefits = inHouseWages * BENEFITS_LOAD;
  const inHouseOverhead = overhead * 12;
  const inHouse = inHouseWages + inHouseBenefits + inHouseOverhead;
  const va = hours * vaRate * WEEKS;
  const diff = inHouse - va;

  return (
    <>
      <section className="about-hero">
        <div className="aa-container about-hero__inner">
          <p className="aa-eyebrow" style={{ color: '#ffb48c' }}>Free tool</p>
          <h1>Virtual Assistant Cost Calculator</h1>
          <p className="about-hero__lead">
            Compare the yearly cost of an in-house administrative assistant with a virtual assistant for the same hours. Defaults use
            published US figures (sources below); change any number to match your quotes.
          </p>
        </div>
      </section>

      <section className="aa-section">
        <div className="aa-container about-grid">
          <div>
            <h2 className="aa-h2">Your numbers</h2>
            <Field id="calc-hours" label="Hours of help per week" hint="Part-time is often 10 to 20 hours; full-time is about 40." value={hours} onChange={setHours} />
            <Field id="calc-wage" label="In-house hourly wage (USD)" hint="Default: US median for administrative assistants, $22.82/hr (BLS, May 2024)." value={wage} step={0.01} onChange={setWage} />
            <Field id="calc-overhead" label="In-house extra costs per month (USD)" hint="Optional: software seats, equipment, desk space, recruiting." value={overhead} onChange={setOverhead} />
            <Field id="calc-va" label="Virtual assistant hourly rate (USD)" hint="Example default $15/hr, the midpoint of Upwork's $10 to $20 median for VAs. Enter any quote you have." value={vaRate} step={0.5} onChange={setVaRate} />
          </div>
          <aside className="about-facts" aria-label="Yearly cost comparison" aria-live="polite">
            <h2>Yearly cost</h2>
            <dl>
              <div><dt>In-house wages</dt><dd>{money(inHouseWages)}</dd></div>
              <div><dt>Benefits (29.7% of compensation)</dt><dd>{money(inHouseBenefits)}</dd></div>
              <div><dt>Other in-house costs</dt><dd>{money(inHouseOverhead)}</dd></div>
              <div><dt><strong>In-house total</strong></dt><dd><strong>{money(inHouse)}</strong></dd></div>
              <div><dt><strong>Virtual assistant total</strong></dt><dd><strong>{money(va)}</strong></dd></div>
              <div><dt>Difference per year</dt><dd>{diff >= 0 ? `${money(diff)} lower with a VA` : `${money(-diff)} higher with a VA`}</dd></div>
            </dl>
            <p style={{ fontSize: '.85rem', color: '#5b6577', marginTop: '1rem' }}>
              Estimate only. The benefits figure is a national average (it includes paid leave and legally required benefits such as payroll taxes); recruiting, management time and any fees not in the rate you enter are not included.
            </p>
          </aside>
        </div>
      </section>

      <section className="aa-section aa-section--soft">
        <div className="aa-container" style={{ maxWidth: 860 }}>
          <h2 className="aa-h2">How the calculator works</h2>
          <ul className="about-list">
            <li><span><strong>In-house wages</strong> = hours per week x hourly wage x 52 weeks.</span></li>
            <li><span><strong>Benefits</strong>: private-industry benefits were 29.7% of total compensation in March 2025, which equals about 42% on top of wages.</span></li>
            <li><span><strong>Virtual assistant</strong> = hours per week x hourly rate x 52 weeks. Enter the rate from a freelancer profile or an agency quote.</span></li>
          </ul>
          <h2 className="aa-h2" style={{ marginTop: '2rem' }}>Sources</h2>
          <ul className="about-list">
            <li><span><a className="about-link" href="https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm">BLS Occupational Outlook Handbook: secretaries and administrative assistants</a> (median $22.82/hr, May 2024)</span></li>
            <li><span><a className="about-link" href="https://www.bls.gov/opub/ted/2025/compensation-costs-for-private-industry-averaged-45-38-per-hour-worked-in-march-2025.htm">BLS Employer Costs for Employee Compensation</a> (benefits 29.7% of compensation, March 2025)</span></li>
            <li><span><a className="about-link" href="https://www.upwork.com/hire/virtual-assistants/cost/">Upwork: virtual assistant cost</a> (median $10 to $20/hr)</span></li>
          </ul>
          <p style={{ marginTop: '1.5rem' }}>
            For the full breakdown by country and hiring model, read our <Link className="about-link" to="/blog/virtual-assistant-cost">virtual assistant cost guide</Link>.
            To get a quote for a dedicated assistant, see our <Link className="about-link" to="/business-assistant">executive virtual assistant</Link> and{' '}
            <Link className="about-link" to="/virtual-assistant">virtual assistant for small business</Link> services.
          </p>
        </div>
      </section>

      {SERVICE_FAQS['/virtual-assistant-cost-calculator'] && (
        <FaqSection faqs={SERVICE_FAQS['/virtual-assistant-cost-calculator']} title="Virtual Assistant Cost: Common Questions" />
      )}
      <CtaBanner />
    </>
  );
};

export default CostCalculatorPage;
