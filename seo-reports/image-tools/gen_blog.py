"""Generate 1800x880 blog hero HTML files (same system as signs-you-need-a-virtual-assistant)."""
import os
OUT = os.path.dirname(os.path.abspath(__file__))

TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'

BASE = """<!doctype html><html><head><meta charset="utf-8"><style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1800px; height: 880px; overflow: hidden; }
body { font-family: "Segoe UI", Arial, sans-serif; color: #fff; position: relative; background: %(bg)s; }
.grid { position: absolute; inset: 0; opacity: .06; background-image: linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px); background-size: 56px 56px; }
.orb1 { position: absolute; width: 760px; height: 760px; border-radius: 50%%; right: -160px; top: -220px; background: radial-gradient(circle, %(orb)s, transparent 68%%); }
.orb2 { position: absolute; width: 600px; height: 600px; border-radius: 50%%; left: -220px; bottom: -300px; background: radial-gradient(circle, rgba(80,130,255,.22), transparent 70%%); }
.left { position: absolute; left: 100px; top: 110px; width: 800px; }
.kicker { display: inline-flex; align-items: center; gap: 14px; font-size: 23px; letter-spacing: 3px; font-weight: 700; color: %(k)s; background: %(kbg)s; border: 2px solid %(kbd)s; border-radius: 40px; padding: 10px 26px; }
.dot { width: 12px; height: 12px; border-radius: 50%%; background: %(acc)s; box-shadow: 0 0 0 6px %(kbg)s; }
h1 { margin-top: 36px; font-size: %(fs)spx; line-height: 1.04; font-weight: 800; letter-spacing: -2px; }
h1 em { font-style: normal; background: linear-gradient(90deg, %(em1)s, %(acc)s); -webkit-background-clip: text; color: transparent; }
.sub { margin-top: 28px; font-size: 30px; line-height: 1.42; color: #c4cce0; max-width: 720px; }
.chips { margin-top: 34px; display: flex; gap: 14px; flex-wrap: wrap; }
.chip { font-size: 22px; font-weight: 600; padding: 10px 20px; border-radius: 14px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: #e3e8f3; }
.brand { position: absolute; left: 100px; bottom: 56px; font-size: 24px; color: #8e9ab5; letter-spacing: 1px; }
.brand b { color: #fff; }
.card { position: absolute; right: 110px; top: 120px; width: 720px; background: #fff; color: #1f2430; border-radius: 30px; padding: 40px 44px; box-shadow: 0 50px 90px rgba(0,0,0,.5); }
.card h2 { font-size: 28px; font-weight: 800; color: #0f1f3a; margin-bottom: 6px; }
.card .cap { font-size: 19px; color: #6b7487; margin-bottom: 18px; }
.row { display: flex; align-items: center; gap: 20px; padding: 16px 0; border-top: 2px solid #eef0f4; font-size: 25px; font-weight: 600; color: #1f2430; }
.row small { display: block; font-size: 19px; font-weight: 500; color: #6b7487; margin-top: 2px; }
.tick { flex: 0 0 42px; height: 42px; border-radius: 50%%; background: %(acc)s; display: flex; align-items: center; justify-content: center; }
.tick svg { width: 22px; height: 22px; }
.badge { position: absolute; background: %(acc)s; color: #fff; border-radius: 22px; padding: 18px 26px; box-shadow: 0 30px 60px rgba(0,0,0,.45); font-weight: 800; }
.badge small { display: block; font-size: 16px; letter-spacing: 2px; opacity: .85; font-weight: 700; }
%(extra)s
</style></head><body><div class="grid"></div><div class="orb1"></div><div class="orb2"></div>
<div class="left"><span class="kicker"><i class="dot"></i>%(kicker)s</span><h1>%(h1)s</h1><p class="sub">%(sub)s</p>
<div class="chips">%(chips)s</div></div>
<p class="brand"><b>Alpha Ahead</b> · alphaaheadllc.com</p>
%(right)s
</body></html>"""

NAVY = "linear-gradient(120deg, #0a1529 0%, #0f1f3a 45%, #1a315c 100%)"

def tick_rows(rows):
    return ''.join(f'<div class="row"><span class="tick">{TICK}</span><div>{a}<small>{b}</small></div></div>' for a, b in rows)

POSTS = {
  # 1. VA cost
  'virtual-assistant-cost': dict(
    bg=NAVY, orb='rgba(220,82,14,.42)', acc='#DC520E', em1='#ff8a3d', k='#ffb27a', kbg='rgba(220,82,14,.14)', kbd='rgba(255,178,122,.45)', fs=92,
    kicker='VA COST GUIDE 2026', h1='Virtual Assistant <em>Cost</em> in 2026',
    sub='US vs Philippines vs Pakistan: published benchmarks and the hidden costs to include.',
    chips=['US', 'Philippines', 'Pakistan'],
    extra="""
.bars { margin-top: 8px; }
.b { padding: 18px 0; border-top: 2px solid #eef0f4; }
.b .t { display: flex; justify-content: space-between; align-items: baseline; font-size: 24px; font-weight: 700; color: #0f1f3a; }
.b .t span { font-size: 30px; font-weight: 800; color: #DC520E; }
.b small { display: block; font-size: 18px; color: #6b7487; margin: 4px 0 12px; }
.track { height: 18px; border-radius: 10px; background: #eef0f4; overflow: hidden; }
.fill { height: 100%; border-radius: 10px; background: linear-gradient(90deg, #ff8a3d, #DC520E); }
.fill.n { background: linear-gradient(90deg, #3b5998, #0f1f3a); }
""",
    right="""<div class="card"><h2>Published hourly benchmarks</h2><p class="cap">Reference points used in the guide</p><div class="bars">
<div class="b"><div class="t">US admin assistant (median)<span>$22.82</span></div><small>BLS, May 2024, before benefits</small><div class="track"><div class="fill n" style="width:92%"></div></div></div>
<div class="b"><div class="t">Freelance VA (median range)<span>$10-$20</span></div><small>Upwork marketplace</small><div class="track"><div class="fill" style="width:60%"></div></div></div>
<div class="b"><div class="t">Managed offshore agency<span>Quoted</span></div><small>Per assistant, by role and hours</small><div class="track"><div class="fill" style="width:100%;background:repeating-linear-gradient(90deg,#d5dae4 0 14px,#eef0f4 14px 24px)"></div></div></div>
</div></div>
<div class="badge" style="right:70px;top:66px;font-size:28px"><small>PER HOUR</small>Compare before you hire</div>"""),

  # 2. Is cold calling illegal
  'is-cold-calling-illegal': dict(
    bg="linear-gradient(120deg, #07161f 0%, #0d2533 45%, #12394a 100%)", orb='rgba(22,163,74,.38)', acc='#16a34a', em1='#4ade80', k='#86efac', kbg='rgba(22,163,74,.16)', kbd='rgba(134,239,172,.45)', fs=96,
    kicker='US RULES IN 2026', h1='Is Cold Calling <em>Illegal?</em>',
    sub='No. But live B2B calls still have to follow federal and state rules.',
    chips=['TCPA', 'Telemarketing Sales Rule', 'Do Not Call'],
    extra="",
    right='<div class="card"><h2>B2B cold calling checklist</h2><p class="cap">The rules covered in the guide</p>' + tick_rows([
        ('Call 8 a.m. to 9 p.m.', "Consumer numbers, in the prospect's local time"),
        ('Scrub personal numbers', 'Against the National Do Not Call Registry'),
        ('Live callers, not robocalls', 'Written consent needed for autodialed calls to cells'),
        ('No misleading claims', 'TSR rules apply to B2B calls since 2024'),
    ]) + '</div><div class="badge" style="right:60px;bottom:60px;font-size:34px"><small>CALLING HOURS</small>8 AM - 9 PM</div>'),

  # 3. Executive assistant tasks
  'executive-assistant-tasks': dict(
    bg="linear-gradient(120deg, #120f2a 0%, #1d1840 45%, #2b2460 100%)", orb='rgba(220,82,14,.36)', acc='#DC520E', em1='#ff8a3d', k='#ffb27a', kbg='rgba(220,82,14,.14)', kbd='rgba(255,178,122,.45)', fs=84,
    kicker='DELEGATION LIST', h1='<em>30 Tasks</em> to Delegate to an Executive Assistant',
    sub='Inbox, calendar, meetings, travel, documents and personal admin.',
    chips=['Founders', 'Executives', 'Busy leaders'],
    extra="""
.tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 8px; }
.tile { border-radius: 20px; background: #f7f8fa; border: 1px solid #eceff4; padding: 20px 22px; display: flex; align-items: center; gap: 18px; }
.tile b { font-size: 44px; color: #0f1f3a; font-weight: 800; min-width: 56px; }
.tile span { font-size: 23px; font-weight: 700; color: #1f2430; line-height: 1.2; }
.tile.h { background: #fdeee6; border-color: #f8d5c1; } .tile.h b { color: #DC520E; }
.total { margin-top: 18px; display: flex; justify-content: space-between; align-items: center; background: #0f1f3a; color: #fff; border-radius: 18px; padding: 18px 24px; font-size: 24px; font-weight: 700; }
.total b { font-size: 34px; color: #ffb27a; }
""",
    right="""<div class="card"><h2>Tasks by area</h2><p class="cap">How the 30 tasks are grouped</p><div class="tiles">
<div class="tile h"><b>6</b><span>Inbox and communication</span></div><div class="tile"><b>6</b><span>Calendar and scheduling</span></div>
<div class="tile"><b>6</b><span>Meetings</span></div><div class="tile h"><b>4</b><span>Travel and events</span></div>
<div class="tile"><b>5</b><span>Documents and projects</span></div><div class="tile"><b>3</b><span>Personal admin</span></div>
</div><div class="total">Tasks you can hand off<b>30</b></div></div>"""),

  # 4. Onboarding in 7 days
  'onboard-virtual-assistant-7-days': dict(
    bg="linear-gradient(120deg, #061a1c 0%, #0b2a2e 45%, #0f3d42 100%)", orb='rgba(20,184,166,.36)', acc='#0d9488', em1='#5eead4', k='#99f6e4', kbg='rgba(20,184,166,.16)', kbd='rgba(153,246,228,.45)', fs=90,
    kicker='ONBOARDING PLAN', h1='Onboard a Virtual Assistant in <em>7 Days</em>',
    sub='A day-by-day plan: from access and shadowing to owning the work.',
    chips=['Checklist', 'Secure access', 'Daily review'],
    extra="""
.st { display: flex; align-items: center; gap: 20px; padding: 15px 0; border-top: 2px solid #eef0f4; }
.st .d { flex: 0 0 96px; text-align: center; border-radius: 14px; padding: 8px 0; background: #e6f6f4; color: #0f766e; font-size: 19px; font-weight: 800; }
.st.on .d { background: #0d9488; color: #fff; }
.st b { font-size: 24px; color: #0f1f3a; display: block; }
.st small { font-size: 18px; color: #6b7487; }
""",
    right="""<div class="card" style="top:96px"><h2>Your first week</h2><p class="cap">Review together every day</p>
<div class="st"><span class="d">Day 1</span><div><b>Welcome and access</b><small>Context, tools and safe logins</small></div></div>
<div class="st"><span class="d">Day 2-3</span><div><b>Shadow, then do with review</b><small>Small tasks you can check</small></div></div>
<div class="st on"><span class="d">Day 4-5</span><div><b>Own the tasks</b><small>Recurring work end to end</small></div></div>
<div class="st"><span class="d">Day 6</span><div><b>Add one responsibility</b><small>Only when the basics run</small></div></div>
<div class="st"><span class="d">Day 7</span><div><b>Review and weekly rhythm</b><small>Set the check-in routine</small></div></div>
</div>"""),

  # 5. Cold calling scripts
  'b2b-cold-calling-scripts': dict(
    bg="linear-gradient(120deg, #1a0d08 0%, #2a140b 45%, #3d1d0e 100%)", orb='rgba(220,82,14,.5)', acc='#DC520E', em1='#ffb27a', k='#ffb27a', kbg='rgba(220,82,14,.16)', kbd='rgba(255,178,122,.45)', fs=86,
    kicker='FREE TEMPLATES', h1='B2B Cold Calling <em>Scripts</em> That Book Meetings',
    sub='Opener, gatekeeper, discovery, booking, objections and voicemail.',
    chips=['6 scripts', 'Follow-up email', 'B2B'],
    extra="""
.flow { margin-top: 6px; }
.fs { display: flex; align-items: center; gap: 18px; padding: 13px 0; border-top: 2px solid #eef0f4; }
.fs i { flex: 0 0 44px; height: 44px; border-radius: 50%; background: #fdeee6; color: #DC520E; font-style: normal; font-weight: 800; font-size: 21px; display: flex; align-items: center; justify-content: center; }
.fs b { font-size: 24px; color: #0f1f3a; } .fs small { font-size: 18px; color: #6b7487; margin-left: auto; text-align: right; }
.fs.last i { background: #16a34a; color: #fff; }
.quote { margin-top: 14px; background: #f2f4f8; border-radius: 18px 18px 18px 6px; padding: 16px 20px; font-size: 20px; line-height: 1.45; color: #1f2430; }
""",
    right="""<div class="card" style="top:80px"><h2>The structure every script follows</h2><div class="flow">
<div class="fs"><i>1</i><b>Opener</b><small>10 seconds</small></div>
<div class="fs"><i>2</i><b>Permission</b><small>Ask for a moment</small></div>
<div class="fs"><i>3</i><b>Problem statement</b><small>One sentence</small></div>
<div class="fs"><i>4</i><b>Discovery</b><small>2 or 3 questions</small></div>
<div class="fs"><i>5</i><b>Next step</b><small>Specific day and time</small></div>
<div class="fs last"><i>6</i><b>Confirm</b><small>Invite sent on the call</small></div>
</div><p class="quote">"Do you have 30 seconds for me to tell you why I called?"</p></div>"""),
}

for slug, p in POSTS.items():
    p = dict(p)
    p['chips'] = ''.join(f'<span class="chip">{c}</span>' for c in p['chips'])
    with open(os.path.join(OUT, f'b_{slug}.html'), 'w', encoding='utf8') as f:
        f.write(BASE % p)
    print(slug)
