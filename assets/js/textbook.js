/* Textbook drop-downs.
   A chapter's notes file (textbook/NN-name.js) calls LIN201.textbook({...}) with entries like
     { slide: 's01', item: 1, pages: 'P1, P16 and 17', html: '<p>…</p>' }
   "item" is the bullet's position on that slide, counting from 1.
   The bullet becomes a clickable question that opens its textbook notes.
   Each question gets its own link: chapters/01-intro.html#s01-q1 */
(function () {
  window.LIN201 = window.LIN201 || {};
  window.LIN201.textbook = function (entries) {
    entries.forEach(e => {
      const slide = document.getElementById(e.slide);
      if (!slide) return console.warn('No slide', e.slide);
      const li = slide.querySelectorAll('ul.body > li')[e.item - 1];
      if (!li) return console.warn('No item', e.slide, e.item);
      const id = `${e.slide}-q${e.item}`;
      const d = document.createElement('details');
      d.className = 'textbook'; d.id = id;
      const s = document.createElement('summary');
      s.innerHTML = `<span class="q">${li.innerHTML}</span><span class="tb-pages">Textbook ${e.pages}</span>`;
      const body = document.createElement('div');
      body.className = 'tb-body';
      body.innerHTML = e.html +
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
