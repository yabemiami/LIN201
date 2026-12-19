/* Textbook drop-downs.
   A chapter's notes file (textbook/NN-name.js) calls LIN201.textbook({...}) with entries like
     { slide: 's01', item: 1, pages: 'P1, P16 and 17', html: '<p>…</p>' }
   "item" is the bullet's position on that slide, counting from 1.
   For a picture slide with no usable bullet, give label: '…' instead of item;
   the question is then added under the slide (link: #sNN-tb).
   Optional web: [{ title, url, source, note }] adds a "Beyond the textbook" list (https links only).
   The bullet becomes a clickable question that opens its textbook notes.
   Each question gets its own link: chapters/01-intro.html#s01-q1 */
(function () {
  window.LIN201 = window.LIN201 || {};
  window.LIN201.textbook = function (entries) {
    entries.forEach(e => {
      const slide = document.getElementById(e.slide);
      if (!slide) return console.warn('No slide', e.slide);
      let li;
      if (e.label) {
        const host = slide.querySelector('.slide-body > .text') || slide.querySelector('.slide-body') || slide;
        const ul = document.createElement('ul');
        ul.className = 'body tb-extra';
        li = document.createElement('li');
        li.className = 'b l0';
        li.innerHTML = e.label;
        ul.appendChild(li); host.appendChild(ul);
      } else li = slide.querySelectorAll('ul.body > li')[e.item - 1];
      if (!li) return console.warn('No item', e.slide, e.item);
      const id = e.label ? `${e.slide}-tb` : `${e.slide}-q${e.item}`;
      const d = document.createElement('details');
      d.className = 'textbook'; d.id = id;
      const s = document.createElement('summary');
      s.innerHTML = `<span class="q">${li.innerHTML}</span><span class="tb-pages">Textbook ${e.pages}</span>`;
      const body = document.createElement('div');
      body.className = 'tb-body';
      const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      const web = (e.web || []).filter(w => /^https:\/\//.test(w.url)).map(w =>
        `<li><a href="${esc(w.url)}" target="_blank" rel="noopener">${esc(w.title)}</a>${w.source ? ` <span class="src">(${esc(w.source)})</span>` : ''}${w.note ? `: ${w.note}` : ''}</li>`).join('');
      body.innerHTML = (e.html || '') + (web ? `<div class="beyond"><h4>Beyond the textbook</h4><ul>${web}</ul></div>` : '') +
        `<p class="tb-link"><a href="#${id}" title="Link to this question">Link to this question</a> · Fromkin, Rodman &amp; Hyams, <em>An Introduction to Language</em>, 11e</p>`;
      d.append(s, body);
      li.textContent = '';
      li.classList.add('has-textbook');
      li.appendChild(d);
    });
    openFromHash();
  };
  function openFromHash() {
    const t = location.hash && document.getElementById(location.hash.slice(1));
    if (t && t.tagName === 'DETAILS') { t.open = true; t.scrollIntoView({ block: 'center' }); }
  }
  window.addEventListener('hashchange', openFromHash);
})();
