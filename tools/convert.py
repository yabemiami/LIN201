"""Convert LIN201 PowerPoint decks into semantic HTML chapter pages.
usage: python3 -I convert.py <deck.pptx> <rendered.pdf> <out_site_dir> <slug> <chapter_no> <chapter_title>
"""
import sys, os, html, re, json, subprocess, tempfile
import pptx
from pptx.enum.shapes import MSO_SHAPE_TYPE
from pptx.enum.dml import MSO_COLOR_TYPE
from pptx.oxml.ns import qn
from PIL import Image

deck, pdf, site, slug, chno, chtitle = sys.argv[1:7]
prs = pptx.Presentation(deck)
SW, SH = prs.slide_width, prs.slide_height
imgdir = os.path.join(site, 'chapters', 'img', slug)
os.makedirs(imgdir, exist_ok=True)

SCHEME = {'ACCENT_1': 'c-blue', 'ACCENT_2': 'c-orange', 'ACCENT_5': 'c-blue', 'ACCENT_6': 'c-green',
          'ACCENT_4': 'c-gold', 'HYPERLINK': 'c-blue'}
RGB = {'FF0000': 'c-red', 'C00000': 'c-red', '0070C0': 'c-blue', '0000FF': 'c-blue', '00B050': 'c-green',
       'ED7D31': 'c-orange', 'FFC000': 'c-gold', '7030A0': 'c-purple', '4472C4': 'c-blue'}
esc = lambda s: html.escape(s, quote=True)

def run_html(r):
    t = r.text
    if not t: return ''
    s = esc(t).replace('\t', '<span class="tab"></span>').replace('\x0b', '<br>')
    f = r.font
    cls = []
    try:
        ct = f.color.type
        if ct == MSO_COLOR_TYPE.SCHEME:
            c = SCHEME.get(str(f.color.theme_color).split(' ')[0])
            if c: cls.append(c)
        elif ct == MSO_COLOR_TYPE.RGB:
            hx = str(f.color.rgb)
            c = RGB.get(hx)
            if c: cls.append(c)
            elif hx not in ('000000', 'FFFFFF', '404040', '595959', '262626'):
                s = f'<span style="color:#{hx}">{s}</span>'
    except Exception:
        pass
    rpr = r._r.find(qn('a:rPr'))
    if rpr is not None:
        bl = rpr.get('baseline')
        if bl and int(bl) > 0: s = f'<sup>{s}</sup>'
        elif bl and int(bl) < 0: s = f'<sub>{s}</sub>'
        if rpr.get('strike') in ('sngStrike', 'dblStrike'): s = f'<s>{s}</s>'
    if f.bold: s = f'<strong>{s}</strong>'
    if f.italic: s = f'<em>{s}</em>'
    if f.underline: s = f'<u>{s}</u>'
    if cls: s = f'<span class="{" ".join(cls)}">{s}</span>'
    try:
        a = r.hyperlink.address
        if a and re.match(r'^https?://', a):
            s = f'<a href="{esc(a)}" target="_blank" rel="noopener">{s}</a>'
    except Exception:
        pass
    return s

def para_html(p):
    parts = []
    for child in p._p:
        tag = child.tag.split('}')[1]
        if tag == 'r':
            parts.append(run_html(pptx.text.text._Run(child, p)))
        elif tag == 'br':
            parts.append('<br>')
        elif tag == 'fld':
            t = child.find(qn('a:t'))
            if t is not None and t.text: parts.append(esc(t.text))
    s = ''.join(parts)
    # merge adjacent identical wrappers is unnecessary; strip leading tab spans into indent
    lead = 0
    while s.startswith('<span class="tab"></span>'):
        lead += 1; s = s[len('<span class="tab"></span>'):]
    return s, lead

def bullet_kind(p, level, is_body):
    ppr = p._p.find(qn('a:pPr'))
    if ppr is not None:
        if ppr.find(qn('a:buNone')) is not None: return 'none'
        if ppr.find(qn('a:buAutoNum')) is not None: return 'num'
        if ppr.find(qn('a:buChar')) is not None: return 'bullet'
    if not is_body: return 'none'
    return 'inherit'

def textframe_html(tf, is_body, default_bullets):
    """Return HTML for a text frame using nested lists by level."""
    items = []
    for p in tf.paragraphs:
        h, lead = para_html(p)
        if not re.sub(r'<[^>]+>', '', h).strip():
            items.append(None); continue
        k = bullet_kind(p, p.level, is_body)
        if k == 'inherit': k = 'bullet' if (default_bullets or p.level > 0) else 'none'
        items.append((p.level, k, h, lead))
    out = []
    for it in items:
        if it is None: continue
        lvl, k, h, lead = it
        style = f' style="--lead:{lead}"' if lead else ''
        cls = {'bullet': 'b', 'num': 'n', 'none': 'p'}[k]
        out.append(f'<li class="{cls} l{min(lvl,6)}"{style}>{h}</li>')
    if not out: return ''
    return '<ul class="body">\n' + '\n'.join(out) + '\n</ul>'

def table_html(tbl):
    rows = []
    for ri, row in enumerate(tbl.rows):
        cells = []
        for cell in row.cells:
            if cell.is_spanned: continue
            attrs = ''
            if cell.is_merge_origin:
                if cell.span_width > 1: attrs += f' colspan="{cell.span_width}"'
                if cell.span_height > 1: attrs += f' rowspan="{cell.span_height}"'
            txt = '<br>'.join(para_html(p)[0] for p in cell.text_frame.paragraphs if para_html(p)[0].strip())
            tag = 'th' if ri == 0 else 'td'
            cells.append(f'<{tag}{attrs}>{txt}</{tag}>')
        rows.append('<tr>' + ''.join(cells) + '</tr>')
    return '<div class="table-wrap"><table>\n' + '\n'.join(rows) + '\n</table></div>'

def box(s):
    try: return (s.left or 0, s.top or 0, s.width or 0, s.height or 0)
    except Exception: return (0, 0, 0, 0)

def inter(a, b):
    ax, ay, aw, ah = a; bx, by, bw, bh = b
    return ax < bx + bw and bx < ax + aw and ay < by + bh and by < ay + ah

def flatten(shapes, off=(0,0)):
    for s in shapes:
        if s.shape_type == MSO_SHAPE_TYPE.GROUP:
            yield ('group', s)
        else:
            yield ('shape', s)

def alt_of(s, fallback):
    el = s._element
    for cnv in el.iter(qn('p:cNvPr')):
        d = (cnv.get('descr') or '').strip()
        if d and not d.lower().startswith('a screenshot') and len(d) < 300:
            return d
        if d: return d[:300]
        break
    return fallback

_page_cache = {}
def page_image(i):
    if i not in _page_cache:
        tmp = tempfile.mkdtemp()
        subprocess.run(['pdftoppm', '-r', '150', '-png', '-f', str(i), '-l', str(i), pdf, os.path.join(tmp, 'p')], check=True)
        f = [x for x in os.listdir(tmp) if x.endswith('.png')][0]
        _page_cache[i] = Image.open(os.path.join(tmp, f)).convert('RGB')
    return _page_cache[i]

def save_img(im, name, maxw=1600):
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    path = os.path.join(imgdir, name)
    if im.mode in ('RGBA', 'LA', 'P'):
        im.save(path + '.png', optimize=True); return name + '.png'
    # photos -> jpg, diagrams -> png ; pick by colour count
    small = im.convert('RGB').resize((min(200, im.width), min(200, im.height)))
    ncol = len(set(small.get_flattened_data()) if hasattr(small,'get_flattened_data') else set(small.getdata()))
    if ncol > 3000:
        im.convert('RGB').save(path + '.jpg', quality=82, optimize=True); return name + '.jpg'
    im.save(path + '.png', optimize=True); return name + '.png'

slides_out = []
toc = []
for idx, sl in enumerate(prs.slides, 1):
    sid = f's{idx:02d}'
    title_html, title_txt = '', ''
    fullslide = False
    title_bottom = 0
    bodies, pics, boxes, overlays, tables = [], [], [], [], []
    for kind, s in flatten(sl.shapes):
        if kind == 'group':
            overlays.append(s); continue
        st = s.shape_type
        if s.is_placeholder:
            pht = s.placeholder_format.type
            if 'TITLE' in str(pht) and 'SUB' not in str(pht) and s.has_text_frame and not title_html:
                title_html = ' '.join(para_html(p)[0] for p in s.text_frame.paragraphs if para_html(p)[0].strip())
                title_txt = s.text_frame.text.strip()
                title_bottom = box(s)[1] + box(s)[3]
                continue
            if st == MSO_SHAPE_TYPE.PLACEHOLDER and getattr(s, 'has_table', False) and s.has_table:
                tables.append(s); continue
            if hasattr(s, 'image'):
                pics.append(s); continue
            if s.has_text_frame:
                bodies.append(s); continue
        if st == MSO_SHAPE_TYPE.PICTURE: pics.append(s)
        elif st == MSO_SHAPE_TYPE.TABLE or (getattr(s, 'has_table', False) and s.has_table): tables.append(s)
        elif st == MSO_SHAPE_TYPE.TEXT_BOX: boxes.append(s)
        elif st in (MSO_SHAPE_TYPE.LINE, MSO_SHAPE_TYPE.AUTO_SHAPE, MSO_SHAPE_TYPE.FREEFORM):
            if s.has_text_frame and s.text_frame.text.strip() and st == MSO_SHAPE_TYPE.AUTO_SHAPE and not any(inter(box(s), box(p)) for p in pics):
                boxes.append(s)
            else:
                overlays.append(s)
        elif s.has_text_frame: boxes.append(s)
    # text boxes that sit on top of a picture are part of a figure
    fig_boxes = [b for b in boxes if any(inter(box(b), box(p)) for p in pics)]
    if overlays or fig_boxes:
        members = pics + fig_boxes + [o for o in overlays if o.shape_type != MSO_SHAPE_TYPE.LINE]
        if not members: members = overlays
        x0 = min(box(m)[0] for m in members); y0 = min(box(m)[1] for m in members)
        x1 = max(box(m)[0] + box(m)[2] for m in members); y1 = max(box(m)[1] + box(m)[3] for m in members)
        page = page_image(idx)
        sx = page.width / SW; sy = page.height / SH
        pad = 12
        crop = page.crop((max(0, int(x0*sx)-pad), max(0, int(y0*sy)-pad), min(page.width, int(x1*sx)+pad), min(page.height, int(y1*sy)+pad)))
        def area(b): return max(0,b[2])*max(0,b[3])
        def ov(a,b):
            w=min(a[0]+a[2],b[0]+b[2])-max(a[0],b[0]); h=min(a[1]+a[3],b[1]+b[3])-max(a[1],b[1])
            return max(0,w)*max(0,h)
        cb=(x0,y0,x1-x0,y1-y0)
        full = any(b.text_frame.text.strip() and ov(cb, box(b)) > 0.08*area(cb) for b in bodies)
        if full:
            top = min(int(title_bottom * sy), int(page.height * 0.25))
            crop = page.crop((0, top, page.width, page.height))
            x0, x1 = 0, SW
        name = save_img(crop, f'{sid}-fig')
        wpct = min(100, round((x1 - x0) / SW * 100 * 1.15))
        figure = {'src': name, 'w': 100 if full else wpct, 'left': 0 if full else x0 / SW,
                  'alt': (f'Slide {idx} as shown in class: {title_txt}' if full else f'Diagram from slide {idx}: {title_txt}')}
        if full: fullslide = True
        figs = [figure]
        boxes = [b for b in boxes if b not in fig_boxes]
    else:
        figs = []
        for k, p in enumerate(sorted(pics, key=lambda p: (box(p)[1], box(p)[0]))):
            try:
                from io import BytesIO
                im = Image.open(BytesIO(p.image.blob))
                # honour cropping in the slide
                cl, ct, cr, cb = p.crop_left, p.crop_top, p.crop_right, p.crop_bottom
                if any((cl, ct, cr, cb)):
                    W, H = im.size
                    im = im.crop((int(W*cl), int(H*ct), int(W*(1-cr)), int(H*(1-cb))))
                name = save_img(im, f'{sid}-{k+1}')
            except Exception as e:
                print('image fail', idx, e, file=sys.stderr); continue
            figs.append({'src': name, 'w': min(100, round(box(p)[2] / SW * 100 * 1.15)), 'left': box(p)[0] / SW,
                         'alt': alt_of(p, f'Image {k+1} from slide {idx}: {title_txt}')})
    body_parts = []
    for b in sorted(bodies, key=lambda b: (box(b)[1], box(b)[0])):
        body_parts.append(textframe_html(b.text_frame, True, False))
    for t in sorted(tables, key=lambda t: (box(t)[0], box(t)[1])):
        body_parts.append(table_html(t.table))
    for b in sorted(boxes, key=lambda b: (box(b)[1], box(b)[0])):
        h = textframe_html(b.text_frame, False, False)
        if h: body_parts.append(h.replace('<ul class="body">', '<ul class="body aside-box">', 1))
    body = '\n'.join(x for x in body_parts if x)
    if fullslide and body:
        body = '<details class="slide-text"><summary>Slide text</summary>' + body + '</details>'
    split = (not fullslide) and bool(figs) and bool(body) and len(figs) <= 2 and all(f['left'] > 0.42 for f in figs)
    fig_html = ''
    if figs:
        fig_html = '<div class="figs">' + ''.join(
            f'<figure style="--w:{f["w"]}%"><img src="img/{slug}/{f["src"]}" alt="{esc(f["alt"])}" loading="lazy"></figure>' for f in figs) + '</div>'
    is_ex = bool(re.search(r'exercise|practice|quiz|activity|question', title_txt, re.I))
    cls = 'slide' + (' full-render' if fullslide else '') + (' split' if split else '') + (' exercise' if is_ex else '') + (' title-only' if not body and not figs else '')
    tt = title_html or f'Slide {idx}'
    slides_out.append(f'''<section class="{cls}" id="{sid}" data-slide="{idx}" aria-labelledby="{sid}-h">
  <header class="slide-head"><span class="slide-no">{idx}</span><h2 id="{sid}-h">{tt}</h2></header>
  <div class="slide-body">
{(fig_html + '<div class="text">' + body + '</div>') if fullslide else ((('<div class="text">' + body + '</div>') if body else '') + fig_html)}
  </div>
  <div class="activity-slot" data-activity="{slug}-{sid}" hidden></div>
</section>''')
    toc.append((sid, re.sub(r'\s+', ' ', title_txt) or f'Slide {idx}'))

json.dump({'slug': slug, 'no': chno, 'title': chtitle, 'toc': toc}, open(os.path.join(site, 'chapters', f'{slug}.toc.json'), 'w'))
open(os.path.join(site, 'chapters', f'{slug}.slides.html'), 'w').write('\n\n'.join(slides_out))
print(slug, len(slides_out), 'slides')
