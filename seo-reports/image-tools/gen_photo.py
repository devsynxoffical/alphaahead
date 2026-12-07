"""Blog hero 1800x880: real photo on the right, title on the left, small fact card over the photo."""
import os
OUT = os.path.dirname(os.path.abspath(__file__))
PH = 'file:///' + OUT.replace('\\', '/') + '/photos/'
TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'

BASE = """<!doctype html><html><head><meta charset="utf-8"><style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1800px; height: 880px; overflow: hidden; }
body { font-family: "Segoe UI", Arial, sans-serif; color: #fff; position: relative; background: #0b1730; }
.photo { position: absolute; right: 0; top: 0; width: 1180px; height: 880px; background: url('%(img)s') %(pos)s / cover no-repeat; }
.fade { position: absolute; right: 0; top: 0; width: 1180px; height: 880px;
  background: linear-gradient(90deg, #0b1730 0%%, rgba(11,23,48,.92) 14%%, rgba(11,23,48,.35) 38%%, rgba(11,23,48,0) 58%%); }
.left { position: absolute; left: 90px; top: 100px; width: 780px; }
.kicker { display: inline-flex; align-items: center; gap: 14px; font-size: 22px; letter-spacing: 3px; font-weight: 700; color: #ffb27a;
  background: rgba(220,82,14,.18); border: 2px solid rgba(255,178,122,.5); border-radius: 40px; padding: 10px 24px; }
.dot { width: 12px; height: 12px; border-radius: 50%%; background: #DC520E; box-shadow: 0 0 0 6px rgba(220,82,14,.25); }
h1 { margin-top: 34px; font-size: %(fs)spx; line-height: 1.05; font-weight: 800; letter-spacing: -2px; text-shadow: 0 4px 30px rgba(0,0,0,.35); }
h1 em { font-style: normal; color: #ff8a3d; }
.sub { margin-top: 26px; font-size: 29px; line-height: 1.42; color: #d3d9e8; max-width: 640px; }
.brand { position: absolute; left: 90px; bottom: 52px; font-size: 24px; color: #9aa6c0; letter-spacing: 1px; }
.brand b { color: #fff; }
.card { position: absolute; %(cardpos)s width: 470px; background: rgba(255,255,255,.97); color: #1f2430; border-radius: 26px; padding: 26px 30px;
  box-shadow: 0 30px 70px rgba(0,0,0,.45); }
.card h2 { font-size: 21px; letter-spacing: 1.5px; color: #DC520E; font-weight: 800; margin-bottom: 8px; }
.row { display: flex; align-items: center; gap: 16px; padding: 11px 0; border-top: 2px solid #eef0f4; font-size: 22px; font-weight: 700; color: #0f1f3a; }
.row:first-of-type { border-top: 0; }
.tick { flex: 0 0 34px; height: 34px; border-radius: 50%%; background: #16a34a; display: flex; align-items: center; justify-content: center; }
.tick svg { width: 18px; height: 18px; }
.row i { flex: 0 0 34px; height: 34px; border-radius: 10px; background: #fdeee6; color: #DC520E; font-style: normal; font-size: 18px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.row small { margin-left: auto; font-size: 16px; color: #6b7487; font-weight: 600; }
</style></head><body>
<div class="photo"></div><div class="fade"></div>
<div class="left"><span class="kicker"><i class="dot"></i>%(kicker)s</span><h1>%(h1)s</h1><p class="sub">%(sub)s</p></div>
<p class="brand"><b>Alpha Ahead</b> · alphaaheadllc.com</p>
<div class="card"><h2>%(ctitle)s</h2>%(rows)s</div>
</body></html>"""

def ticks(items):
    return ''.join(f'<div class="row"><span class="tick">{TICK}</span>{t}</div>' for t in items)

def nums(items):
    return ''.join(f'<div class="row"><i>{n}</i>{t}<small>{s}</small></div>' for n, t, s in items)

POSTS = {
  'b2b-cold-calling-scripts': dict(img='wnpf3Q5pkXA.jpg', pos='70% 30%', fs=82, cardpos='right: 60px; bottom: 50px;',
    kicker='FREE TEMPLATES', h1='B2B Cold Calling <em>Scripts</em> That Book Meetings',
    sub='Opener, gatekeeper, discovery, booking, objections and voicemail.',
    ctitle='EVERY SCRIPT FOLLOWS', rows=nums([('1', 'Opener', '10 seconds'), ('2', 'Permission', 'Ask first'), ('3', 'Discovery', '2-3 questions'), ('4', 'Book the meeting', 'Day and time')])),
  'is-cold-calling-illegal': dict(img='5skDrjF5EMw_clean.jpg', pos='60% 35%', fs=96, cardpos='right: 50px; bottom: 50px;',
    kicker='US RULES IN 2026', h1='Is Cold Calling <em>Illegal?</em>',
    sub='No. But live B2B calls still have to follow federal and state rules.',
    ctitle='COMPLIANCE CHECKLIST', rows=ticks(['Consumer calls 8 a.m. to 9 p.m.', 'Personal numbers scrubbed vs DNC', 'Live callers, no robocalls', 'No misleading claims (TSR)'])),
  'onboard-virtual-assistant-7-days': dict(img='wGlgRXVax5c.jpg', pos='35% 40%', fs=86, cardpos='right: 50px; bottom: 50px;',
    kicker='ONBOARDING PLAN', h1='Onboard a Virtual Assistant in <em>7 Days</em>',
    sub='A day-by-day plan: from access and shadowing to owning the work.',
    ctitle='YOUR FIRST WEEK', rows=nums([('1', 'Welcome and access', 'Day 1'), ('2', 'Shadow, then review', 'Day 2-3'), ('3', 'Own the tasks', 'Day 4-5'), ('4', 'Review and rhythm', 'Day 7')])),
  'virtual-assistant-weekly-report-template': dict(img='YHQfr1E2bJE.jpg', pos='75% 40%', fs=84, cardpos='left: 700px; bottom: 50px;',
    kicker='FREE TEMPLATE', h1='Virtual Assistant <em>Weekly Report</em> Template',
    sub='Done, in progress, waiting on you, numbers and next week.',
    ctitle='WEEKLY REPORT', rows=nums([('1', 'Done this week', '18 tasks'), ('2', 'In progress', '3 tasks'), ('3', 'Waiting on you', '2 approvals'), ('4', 'Next week: top 3', 'Planned')])),
  'executive-assistant-tasks': dict(img='Jeg0c4gnpOM.jpg', pos='40% 40%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='DELEGATION LIST', h1='<em>30 Tasks</em> to Delegate to an Executive Assistant',
    sub='Inbox, calendar, meetings, travel, documents and personal admin.',
    ctitle='TASKS BY AREA', rows=nums([('6', 'Inbox and communication', ''), ('6', 'Calendar and scheduling', ''), ('6', 'Meetings', ''), ('12', 'Travel, documents, personal', '')])),
  'virtual-assistant-cost': dict(img='oUbzU87d1Gc.jpg', pos='60% 45%', fs=84, cardpos='right: 50px; bottom: 50px;',
    kicker='COST GUIDE 2026', h1='Virtual Assistant Cost in <em>2026</em>',
    sub='US in-house benchmarks, marketplace rates, and what drives offshore price.',
    ctitle='BENCHMARKS IN THIS GUIDE', rows=nums([('1', 'US admin median', '$22.82/hr (BLS)'), ('2', 'US benefits add-on', '+29.7% (BLS)'), ('3', 'Upwork VA median', '$10-$20/hr'), ('4', 'Offshore drivers', 'Role, hours, model')])),
  'hiring-virtual-assistant-dubai': dict(img='WrlIRaC9t-A.jpg', pos='55% 25%', fs=84, cardpos='right: 50px; bottom: 50px;',
    kicker='UAE GUIDE', h1='Hiring a Virtual Assistant in <em>Dubai</em>',
    sub='Local hire on a sponsored visa vs a remote assistant outside the UAE.',
    ctitle='REMOTE VA FOR UAE', rows=ticks(['No UAE visa sponsorship needed', 'Works UAE business hours', 'Inbox, CRM, WhatsApp & calls', 'Bookkeeping & weekly reports'])),
  'bookkeeping-virtual-assistant-checklist': dict(img='LNnmSumlwO4.jpg', pos='60% 45%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='FREE CHECKLIST', h1='Bookkeeping Virtual Assistant <em>Checklist</em>',
    sub='Daily, weekly and month-end tasks, plus safe accounting access.',
    ctitle='HOW WORK SPLITS', rows=nums([('1', 'Setup', 'Own login, no payments'), ('2', 'Daily', 'Transactions & receipts'), ('3', 'Weekly', 'Invoices & cash summary'), ('4', 'Month-end', 'Reconcile for CPA')])),
  'appointment-setter-vs-sdr': dict(img='mHusyBu4bxM.jpg', pos='55% 25%', fs=84, cardpos='right: 50px; bottom: 50px;',
    kicker='ROLE COMPARISON', h1='Appointment Setter <em>vs</em> SDR',
    sub='How the two sales roles differ in scope, outreach and qualification.',
    ctitle='KEY DIFFERENCES', rows=nums([('1', 'Setter focus', 'Existing or inbound leads'), ('2', 'Setter goal', 'Speed & booked calls'), ('3', 'SDR focus', 'Account research & lists'), ('4', 'SDR goal', 'Multi-channel sequences')])),
  'pakistan-vs-philippines-virtual-assistant': dict(img='HBMPQZZondc.jpg', pos='65% 20%', fs=76, cardpos='right: 50px; bottom: 50px;',
    kicker='HONEST COMPARISON', h1='Pakistan vs Philippines <em>Virtual Assistant</em>',
    sub='Time zones, English, specialist skills and hiring models compared.',
    ctitle='SIDE BY SIDE', rows=nums([('1', 'Time zones', 'UTC+5 vs UTC+8'), ('2', 'UAE overlap', '+1 hr vs +4 hrs'), ('3', 'Philippines', 'Voice & support depth'), ('4', 'Pakistan', 'Tech, design & finance')])),
  'insurance-virtual-assistant-tasks': dict(img='vRcI-tt7U7I.jpg', pos='60% 20%', fs=82, cardpos='right: 50px; bottom: 50px;',
    kicker='INSURANCE ADMIN', h1='<em>25 Tasks</em> for an Insurance Virtual Assistant',
    sub='Service, renewals, data and sales support, without licensed work.',
    ctitle='NON-LICENSED WORK', rows=nums([('6', 'Client service', 'COIs, ID cards, triage'), ('5', 'Renewals', '60-90 days ahead'), ('5', 'Data & systems', 'CRM, portals, cleanup'), ('9', 'Sales & admin', 'No quoting or binding')])),
  'hire-virtual-assistant-from-pakistan-safely': dict(img='6ie6OjshvWg.jpg', pos='65% 25%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='HIRING GUIDE', h1='Hire a Virtual Assistant From <em>Pakistan</em> Safely',
    sub='How to choose a model, test real skills, contract, pay and secure access.',
    ctitle='STEPS TO HIRE SAFELY', rows=nums([('1', 'Pick hiring model', 'Agency or direct'), ('2', 'Test real skills', 'Call + paid trial'), ('3', 'Written contract', 'Scope & NDA'), ('4', 'Own logins', 'No shared passwords')])),
  'give-virtual-assistant-secure-access': dict(img='OEdkPaxYMXU.jpg', pos='60% 45%', fs=82, cardpos='right: 50px; bottom: 50px;',
    kicker='SECURITY CHECKLIST', h1='Give a Virtual Assistant <em>Secure Access</em>',
    sub='Email delegation, least privilege, 2FA and clean offboarding.',
    ctitle='THE FIVE RULES', rows=ticks(['Own login, never yours', 'Least-privilege permissions', 'Two-factor authentication', 'Approval stays with you'])),
  'bookkeeping-virtual-assistant-vs-accountant': dict(img='OZnnv0FCA6Y.jpg', pos='60% 25%', fs=82, cardpos='right: 50px; bottom: 50px;',
    kicker='ROLE SPLIT', h1='Bookkeeping VA <em>vs</em> Accountant',
    sub='How daily bookkeeping and CPA review or tax work divide cleanly.',
    ctitle='WHO DOES WHAT', rows=nums([('1', 'Bookkeeping VA', 'Daily & weekly data'), ('2', 'Reconciliation', 'Bank, card & receipts'), ('3', 'Accountant / CPA', 'Review & tax returns'), ('4', 'Tax prep rule', 'PTIN required (IRS)')])),
  'startup-virtual-assistant-tasks': dict(img='eR3W3BouGL4.jpg', pos='60% 25%', fs=84, cardpos='right: 50px; bottom: 50px;',
    kicker='STARTUP GUIDE', h1='Startup Virtual Assistant: <em>25 Tasks</em>',
    sub='Founder support, growth, recruiting and back office, starting part-time.',
    ctitle='HOW TO START LEAN', rows=nums([('1', 'Start part-time', '5 documented tasks'), ('2', 'Founder support', 'Inbox, calendar, updates'), ('3', 'Growth & hiring', 'CRM, demos, scheduling'), ('4', 'Scale with SOPs', 'Add hours as needed')])),
  'virtual-assistant-interview-questions': dict(img='GD4jccM_K_E.jpg', pos='55% 20%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='HIRING INTERVIEW', h1='<em>20 Interview Questions</em> for a Virtual Assistant',
    sub='What to ask on experience, communication, tools and security.',
    ctitle='WHAT TO TEST', rows=nums([('5', 'Experience', 'Daily tasks & tools'), ('4', 'Communication', 'Sample email & clarity'), ('4', 'Tools & security', '2FA & password rules'), ('1', 'Paid trial', 'Finish with real work')])),
  'executive-assistant-vs-personal-assistant': dict(img='eHL0KfDgQRs.jpg', pos='55% 25%', fs=76, cardpos='right: 50px; bottom: 50px;',
    kicker='ROLE COMPARISON', h1='Executive Assistant <em>vs</em> Personal Assistant',
    sub='Business results vs personal life: tasks, access and when to hire each.',
    ctitle='HOW THEY DIFFER', rows=nums([('1', 'EA focus', 'Inbox, calendar, meetings'), ('2', 'EA contacts', 'Staff, clients, investors'), ('3', 'PA focus', 'Bookings, travel, errands'), ('4', 'Access split', 'Business vs personal')])),
  'cold-calling-vs-cold-email': dict(img='6iYtb6X1qfA.jpg', pos='55% 25%', fs=82, cardpos='right: 50px; bottom: 50px;',
    kicker='B2B OUTREACH', h1='Cold Calling <em>vs</em> Cold Email for B2B',
    sub='Reach, speed, cost, scale and how to combine both in one sequence.',
    ctitle='SIDE BY SIDE', rows=nums([('1', 'Cold calling', 'Fast answers & feedback'), ('2', 'Cold email', 'Wide reach & low cost'), ('3', 'Data needs', 'Phones vs verified email'), ('4', 'Best setup', 'Combine both in sequence')])),
  'appointment-setter-kpis': dict(img='KNQUEQwTCY4.jpg', pos='60% 30%', fs=82, cardpos='right: 50px; bottom: 50px;',
    kicker='WEEKLY METRICS', h1='Appointment Setter <em>KPIs</em>: 9 Metrics',
    sub='From attempts and contact rate to show rate and qualified meetings.',
    ctitle='THE FUNNEL METRICS', rows=nums([('3', 'Activity', 'Attempts, contact, speed'), ('3', 'Conversion', 'Booked, booking & show rate'), ('3', 'Quality', 'Accepted, pipeline, follow-up'), ('1', 'Cadence', 'Track weekly, same rules')])),
  'virtual-assistant-sop-template': dict(img='TFRkbW3hwbY.jpg', pos='55% 30%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='FREE TEMPLATE', h1='How to Write <em>SOPs</em> for a Virtual Assistant',
    sub='Copy-and-use SOP template, worked example and quick recording tips.',
    ctitle='EVERY SOP INCLUDES', rows=nums([('1', 'Purpose & timing', 'Why and when it runs'), ('2', 'Tools & access', 'Apps, folders, logins'), ('3', 'Numbered steps', 'One action per step'), ('4', 'Quality & escalate', 'Done check + when to ask')])),
  'how-many-hours-virtual-assistant': dict(img='2AEIiYIchbI.jpg', pos='60% 35%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='WORKLOAD GUIDE', h1='How Many <em>Hours</em> Does a Virtual Assistant Need?',
    sub='A simple task audit, typical starting points and when to scale up.',
    ctitle='ESTIMATING HOURS', rows=nums([('1', 'Typical start', '10-20 hours/week'), ('2', 'Task audit', 'List & time each task'), ('3', 'Onboarding buffer', '+20% in month 1'), ('4', 'Go full-time', 'When hours stay full')])),
  'virtual-assistant-vs-freelancer-vs-employee': dict(img='yd_RKGH_RH4.jpg', pos='55% 25%', fs=74, cardpos='right: 50px; bottom: 50px;',
    kicker='HIRING MODELS', h1='Virtual Assistant <em>vs</em> Freelancer <em>vs</em> Employee',
    sub='Compare cost, control, continuity and management time side by side.',
    ctitle='WHICH FITS BEST', rows=nums([('1', 'Employee', 'On-site & full payroll'), ('2', 'Freelancer', 'Short project or ad hoc'), ('3', 'Managed VA', 'Dedicated remote hours'), ('4', 'US benefits', '+29.7% comp (BLS)')])),
  'virtual-assistant-for-solo-lawyers': dict(img='NWT8Hya-_WQ.jpg', pos='60% 25%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='LEGAL ADMIN', h1='Virtual Assistant for <em>Solo Lawyers</em>: 25 Tasks',
    sub='Intake, calendar, documents, billing and marketing within ethics rules.',
    ctitle='NON-LAWYER ADMIN', rows=nums([('5', 'Client intake', 'Consults & engagement'), ('5', 'Calendar', 'Deadlines & agendas'), ('5', 'Documents', 'Formatting & binders'), ('10', 'Billing & admin', 'ABA Rule 5.3 supervised')])),
  'how-to-measure-virtual-assistant-performance': dict(img='xLBNRz5Fy78.jpg', pos='60% 30%', fs=76, cardpos='right: 50px; bottom: 50px;',
    kicker='MANAGEMENT GUIDE', h1='How to Measure a Virtual Assistant\'s <em>Performance</em>',
    sub='Clear output metrics, quality checks, communication and weekly rhythm.',
    ctitle='WHAT TO TRACK', rows=nums([('1', 'Task completion', 'On time against SOP'), ('2', 'Accuracy & quality', 'Rework rate & errors'), ('3', 'Responsiveness', 'Check-ins & questions'), ('4', 'Review cadence', '30, 60 and 90 days')])),
  'crm-hygiene-checklist-for-small-teams': dict(img='UiQ7orgwAdY.jpg', pos='55% 25%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='CRM CHECKLIST', h1='CRM <em>Hygiene Checklist</em> for Small Teams',
    sub='Weekly and monthly habits to keep contacts, deals and pipeline accurate.',
    ctitle='HYGIENE ROUTINE', rows=nums([('1', 'Daily / weekly', 'Log notes & next steps'), ('2', 'Deduplicate', 'Merge duplicate contacts'), ('3', 'Deal stages', 'Close or update stale deals'), ('4', 'Access rules', 'Own logins, no exports')])),
  'how-to-delegate-email-to-virtual-assistant-safely': dict(img='WEdoxDZ8Pcg.jpg', pos='55% 20%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='INBOX DELEGATION', h1='How to Delegate <em>Email</em> to a Virtual Assistant',
    sub='Gmail and Outlook delegation, triage rules, drafts and approval limits.',
    ctitle='SAFE INBOX SETUP', rows=nums([('1', 'Use delegation', 'Never share your password'), ('2', '4 inbox labels', 'Act, Read, Waiting, Archive'), ('3', 'Drafts first', 'Approve before sending'), ('4', 'Escalation rule', 'Money & legal stay yours')])),
  'data-entry-va-tasks-and-accuracy-checks': dict(img='MYomVPpR5FU.jpg', pos='55% 30%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='DATA ENTRY GUIDE', h1='Data Entry VA Tasks &amp; <em>Accuracy Checks</em>',
    sub='CRM, spreadsheets, catalogs and simple checks that prevent errors.',
    ctitle='ACCURACY SYSTEM', rows=nums([('1', 'Field rules', 'Dates, names & formats'), ('2', 'Deduplication', 'Merge & flag incomplete'), ('3', 'Spot checks', 'Sample batch review'), ('4', 'No guessing', 'Log edge cases for you')])),
  'us-and-pakistan-time-zone-overlap': dict(img='1LyBcHrH4J8.jpg', pos='55% 25%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='REMOTE SCHEDULING', h1='<em>US and Pakistan</em> Time Zone Overlap',
    sub='How remote teams align US Eastern, Central and Pacific shifts with UTC+5.',
    ctitle='TIME DIFFERENCES', rows=nums([('PK', 'Pakistan (UTC+5)', 'No daylight saving'), ('ET', 'US Eastern', '+9h EDT / +10h EST'), ('CT', 'US Central', '+10h CDT / +11h CST'), ('PT', 'US Pacific', '+12h PDT / +13h PST')])),
  'coaching-business-admin-virtual-assistant': dict(img='JaoVGh5aJ3E.jpg', pos='55% 20%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='COACHING ADMIN', h1='Coaching Business Admin: What a <em>VA Handles</em>',
    sub='Discovery call booking, client onboarding, session prep and follow-ups.',
    ctitle='WEEKLY ADMIN', rows=nums([('1', 'Scheduling', 'Discovery & client calls'), ('2', 'Onboarding', 'Intake forms & invites'), ('3', 'Inbox & CRM', 'Notes & session reminders'), ('4', 'Billing admin', 'Invoices & renewals')])),
  'virtual-assistant-for-entrepreneurs': dict(img='T1JKAour2Lo.jpg', pos='55% 20%', fs=74, cardpos='right: 50px; bottom: 50px;',
    kicker='FOUNDER GUIDE', h1='Virtual Assistant for <em>Entrepreneurs</em>: What to Delegate First',
    sub='The first five tasks to hand off so you get hours back every week.',
    ctitle='DELEGATE FIRST', rows=nums([('1', 'Inbox triage', 'Drafts & 4 labels'), ('2', 'Calendar & calls', 'Booking & reminders'), ('3', 'Lead follow-up', 'CRM & replies'), ('4', 'Invoices & admin', 'Weekly summary')])),
  'insurance-agency-renewal-checklist': dict(img='Vvn0OD0IxBM.jpg', pos='55% 20%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='INSURANCE ADMIN', h1='Insurance Agency <em>Renewal Checklist</em>',
    sub='60 to 90-day prep, reminders and carrier portal admin without licensed tasks.',
    ctitle='RENEWAL TIMELINE', rows=nums([('90d', 'Pull renewal list', 'Flag upcoming policies'), ('60d', 'Send reminders', 'Collect updated info'), ('30d', 'Prep review file', 'Ready for producer'), ('0d', 'Licensed work', 'Producer quotes & binds')])),
  'month-end-close-checklist-small-business': dict(img='9PwLeZA-RGc.jpg', pos='55% 30%', fs=76, cardpos='right: 50px; bottom: 50px;',
    kicker='BOOKKEEPING CHECKLIST', h1='Month-End Close <em>Checklist</em> for Small Businesses',
    sub='Bank reconciliations, receipts, AR/AP review and clean CPA handoff.',
    ctitle='CLOSE SEQUENCE', rows=nums([('1', 'Categorize & match', 'Bank, card & receipts'), ('2', 'Reconcile accounts', 'Every feed & gateway'), ('3', 'Review AR & AP', 'Overdue & bills due'), ('4', 'CPA handoff', 'Reports & questions')])),
  'inbox-zero-for-founders-with-assistant': dict(img='CoFww0_QUHg.jpg', pos='55% 25%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='INBOX SYSTEM', h1='<em>Inbox Zero</em> for Founders With an Assistant',
    sub='Four labels, two daily triage windows and rules that keep mail under control.',
    ctitle='DAILY RHYTHM', rows=nums([('1', 'Delegate access', 'No shared password'), ('2', '4-label triage', 'Act, Read, Waiting, Archive'), ('3', 'Two checks/day', 'Morning & afternoon'), ('4', 'Founder time', '10 min on Act folder')])),
  'virtual-assistant-uae-whatsapp-workflows': dict(img='_W1iNE5B0gg.jpg', pos='55% 20%', fs=74, cardpos='right: 50px; bottom: 50px;',
    kicker='UAE WORKFLOWS', h1='Virtual Assistant for <em>UAE SMEs</em>: WhatsApp Workflows',
    sub='Fast replies, lead routing, CRM logging and booking during Dubai hours.',
    ctitle='WHATSAPP FLOW', rows=nums([('1', 'New inquiry', 'Reply in UAE hours'), ('2', 'Qualify & route', 'FAQ vs sales vs urgent'), ('3', 'Log in CRM', 'Contact & next step'), ('4', 'Escalate', 'Quotes & approvals to you')])),
  'quickbooks-online-vs-xero-bookkeeping-va': dict(img='744oGeqpxPQ.jpg', pos='55% 30%', fs=76, cardpos='right: 50px; bottom: 50px;',
    kicker='BOOKKEEPING SETUP', h1='QuickBooks Online <em>vs</em> Xero for a Bookkeeping VA',
    sub='What a virtual assistant needs in either tool before day one.',
    ctitle='DAY-ONE SETUP', rows=nums([('1', 'Own user login', '2FA, no payment rights'), ('2', 'Chart of accounts', 'Coding rules & categories'), ('3', 'Receipt capture', 'Shared folder or app'), ('4', 'Open questions', 'Flag, never guess')])),
  'remote-assistant-onboarding-checklist': dict(img='HJgaV1qjHS0.jpg', pos='55% 25%', fs=80, cardpos='right: 50px; bottom: 50px;',
    kicker='SECURITY FIRST', h1='Remote Assistant <em>Onboarding</em> Checklist',
    sub='Own logins, least privilege, 2FA, first 5 SOPs and day-one access log.',
    ctitle='SECURITY CHECKLIST', rows=ticks(['Separate user login per tool', 'Two-factor authentication on', 'Password manager (no raw text)', 'Written access list for offboarding'])),
  'virtual-assistant-for-consultants': dict(img='CvyRP10doo0.jpg', pos='55% 20%', fs=82, cardpos='right: 50px; bottom: 50px;',
    kicker='CONSULTING ADMIN', h1='Virtual Assistant for <em>Consultants</em>',
    sub='Proposals, client scheduling, research, billing and follow-ups.',
    ctitle='WHAT TO DELEGATE', rows=nums([('1', 'Calendar & calls', 'Discovery & client syncs'), ('2', 'Proposals & decks', 'Formatting from templates'), ('3', 'Research', 'Briefs & competitor notes'), ('4', 'Billing admin', 'Timesheets & invoices')])),
  'startup-investor-update-template-va': dict(img='wD1LRb9OeEo.jpg', pos='55% 25%', fs=76, cardpos='right: 50px; bottom: 50px;',
    kicker='STARTUP TEMPLATE', h1='Startup <em>Investor Update</em> Template + VA Prep',
    sub='Highlights, metrics, cash & runway, blockers and asks, drafted monthly.',
    ctitle='HOW A VA HELPS', rows=nums([('1', 'Gather metrics', 'Pull CRM & finance numbers'), ('2', 'Draft update', 'Fill your monthly template'), ('3', 'Founder review', 'Add context & tone'), ('4', 'Send & log', 'Track replies & intros')])),
  'lead-list-building-sources-quality-checks': dict(img='FfKEDyKdYuQ.jpg', pos='55% 20%', fs=78, cardpos='right: 50px; bottom: 50px;',
    kicker='LEAD RESEARCH', h1='Lead List Building: <em>Sources &amp; Quality</em> Checks',
    sub='ICP criteria, verification, deduplication and DNC prep before outreach.',
    ctitle='QUALITY CHECKS', rows=ticks(['Exact ICP role & industry match', 'Email & direct contact verified', 'Deduplicated against your CRM', 'Personal phones DNC scrubbed'])),
}

for slug, p in POSTS.items():
    p = dict(p); p['img'] = PH + p['img']
    with open(os.path.join(OUT, f'p_{slug}.html'), 'w', encoding='utf8') as f:
        f.write(BASE % p)
    print(slug)
