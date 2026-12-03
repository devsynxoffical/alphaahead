import importlib.util, os
spec = importlib.util.spec_from_file_location('g', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gen_blog.py'))
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
p = dict(
  bg="linear-gradient(120deg, #0a1329 0%, #0f1f45 45%, #18306e 100%)", orb='rgba(59,130,246,.42)', acc='#2563eb', em1='#93c5fd',
  k='#bfdbfe', kbg='rgba(59,130,246,.16)', kbd='rgba(191,219,254,.45)', fs=88,
  kicker='FREE TEMPLATE', h1='Virtual Assistant <em>Weekly Report</em> Template',
  sub='Done, in progress, waiting on you, numbers and next week. Review it in 15 minutes.',
  chips='<span class="chip">Weekly report</span><span class="chip">End-of-day version</span><span class="chip">Copy and paste</span>',
  extra="""
.card { top: 70px; padding: 34px 40px; }
.meta { display: flex; justify-content: space-between; font-size: 18px; color: #6b7487; font-weight: 600; margin-bottom: 14px; }
.sec { display: flex; align-items: center; gap: 18px; padding: 13px 0; border-top: 2px solid #eef0f4; }
.sec i { flex: 0 0 46px; height: 46px; border-radius: 14px; font-style: normal; font-weight: 800; font-size: 20px; display: flex; align-items: center; justify-content: center; background: #eaf1fe; color: #2563eb; }
.sec b { font-size: 24px; color: #0f1f3a; } .sec small { margin-left: auto; font-size: 17px; font-weight: 700; padding: 6px 14px; border-radius: 20px; }
.g { background: #e7f6ee; color: #1d7a4a; } .y { background: #eef2fb; color: #2a4a8a; } .o { background: #fdeee6; color: #b2420b; }
.sec.hot i { background: #DC520E; color: #fff; }
.nums { display: flex; gap: 12px; margin-top: 12px; }
.nums div { flex: 1; border-radius: 14px; background: #f7f8fa; border: 1px solid #eceff4; padding: 10px 14px; }
.nums b { display: block; font-size: 28px; color: #0f1f3a; } .nums span { font-size: 15px; color: #6b7487; font-weight: 600; }
""",
  right="""<div class="card"><h2>Weekly report</h2><div class="meta"><span>Week of Dec 1 - Dec 5</span><span>Hours: 40</span></div>
<div class="sec"><i>1</i><b>Done this week</b><small class="g">18 tasks</small></div>
<div class="sec"><i>2</i><b>In progress</b><small class="y">3 tasks</small></div>
<div class="sec hot"><i>3</i><b>Waiting on you</b><small class="o">2 approvals</small></div>
<div class="sec"><i>4</i><b>Numbers</b><small class="y">Agreed KPIs</small></div>
<div class="nums"><div><b>214</b><span>Emails handled</span></div><div><b>9</b><span>Calls booked</span></div><div><b>12</b><span>Invoices sent</span></div></div>
<div class="sec" style="margin-top:12px"><i>5</i><b>Next week: top 3</b><small class="g">Planned</small></div>
</div>""")
with open('b_virtual-assistant-weekly-report-template.html', 'w', encoding='utf8') as f:
    f.write(g.BASE % p)
