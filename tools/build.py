import json, os, html, sys
site = sys.argv[1]
rows = [l.rstrip('\n').split('\t') for l in open(sys.argv[2]) if l.strip()]
esc = lambda s: html.escape(s, quote=True)
chs = []
for _, slug, no, title in rows:
    toc = json.load(open(f'{site}/chapters/{slug}.toc.json'))
    chs.append((slug, int(no), title, toc['toc']))
COURSE = 'LIN 201 Introduction to Linguistics'
for i, (slug, no, title, toc) in enumerate(chs):
    frag = open(f'{site}/chapters/{slug}.slides.html').read()
    ex_ids = set()
    import re
    for m in re.finditer(r'<section class="([^"]*)" id="(s\d+)"', frag):
        if 'exercise' in m.group(1): ex_ids.add(m.group(2))
    toc_html = '\n'.join(f'<li{" class=\"exercise\"" if sid in ex_ids else ""}><a href="#{sid}"><span>{k}</span>{esc(t)}</a></li>'
                         for k, (sid, t) in enumerate(toc, 1))
    prev = chs[i-1] if i > 0 else None
    nxt = chs[i+1] if i + 1 < len(chs) else None
    pager = '<nav class="pager" aria-label="Chapters">'
    if prev: pager += f'<a class="prev" href="{prev[0]}.html"><small>← Chapter {prev[1]}</small>{esc(prev[2])}</a>'
    if nxt: pager += f'<a class="next" href="{nxt[0]}.html"><small>Chapter {nxt[1]} →</small>{esc(nxt[2])}</a>'
    pager += '</nav>'
    tb_script = f'\n<script src="../textbook/{slug}.js"></script>' if os.path.exists(f'{site}/textbook/{slug}.js') else ''
    page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chapter {no}: {esc(title)} | {COURSE}</title>
<link rel="stylesheet" href="../assets/css/slides.css">
</head>
<body>
<a class="skip" href="#content">Skip to slides</a>
<header class="topbar">
  <a class="course" href="../index.html">LIN 201</a>
  <span class="chap">Chapter {no}: {esc(title)}</span>
  <button id="menu" type="button" aria-label="Show slide list">Slides</button>
  <button id="present" type="button" title="Present one slide at a time (P)">Present</button>
  <div class="progress" aria-hidden="true"></div>
</header>
<div class="layout">
<nav class="toc" aria-label="Slides in this chapter">
<h2>Slides</h2>
<ol>
{toc_html}
</ol>
</nav>
<main id="content">
<div class="chapter-head"><div class="kicker">Chapter {no}</div><h1>{esc(title)}</h1></div>
{frag}
{pager}
</main>
</div>
<div class="present-hint">← → to move · Esc to exit</div>
<script src="../assets/js/textbook.js"></script>{tb_script}
<script src="../assets/js/slides.js"></script>
<!-- Interactive activities for this chapter load here, e.g. <script src="../activities/{slug}.js"></script> -->
</body>
</html>
'''
    open(f'{site}/chapters/{slug}.html', 'w').write(page)
cards = '\n'.join(f'<li><a href="chapters/{slug}.html"><div class="num">Chapter {no}</div><h2>{esc(t)}</h2><p>{len(toc)} slides</p></a></li>' for slug, no, t, toc in chs)
open(f'{site}/index.html', 'w').write(f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{COURSE}</title>
<link rel="stylesheet" href="assets/css/slides.css">
</head>
<body>
<header class="topbar"><a class="course" href="index.html">LIN 201</a><span class="chap">Introduction to Linguistics</span></header>
<main class="home">
<h1>Introduction to Linguistics</h1>
<p class="lead">Lecture slides for LIN 201, Miami University. Prof. Tomoyuki Yabe. Read them as pages, or press <strong>Present</strong> on any chapter to step through one slide at a time.</p>
<ul class="cards">
{cards}
</ul>
</main>
</body>
</html>
''')
print('built', len(chs))
