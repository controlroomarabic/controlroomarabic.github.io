/* crs-theme: 8 colour themes for the Control Room app and site */
(function () {
  var KEY = 'crs-theme';
  var THEMES = [
    { id: '0', n: 'الأصلي', bg: '#05080a', p: '#0b1215', p2: '#0e181c', l: '#17262b', ink: '#e8f1f2', dim: '#8fa5aa', a1: '#ffb547', a2: '#4fd8e8', o1: '#0b1215', o2: '#001418' },
    { id: '1', n: 'أسود وذهبي', bg: '#101010', p: '#171412', p2: '#1e1915', l: '#332a22', ink: '#f5efe2', dim: '#b3a392', a1: '#c5a15b', a2: '#c98a5e', o1: '#14100c', o2: '#171009' },
    { id: '2', n: 'كحلي وأزرق', bg: '#0b1430', p: '#101d40', p2: '#16264f', l: '#263a63', ink: '#e8f0fc', dim: '#9bb0d2', a1: '#54c8e8', a2: '#6e93e8', o1: '#06182a', o2: '#0a1a38' },
    { id: '3', n: 'بنفسجي ووردي', bg: '#2b1148', p: '#3a1a5c', p2: '#452070', l: '#573086', ink: '#f4eafb', dim: '#c0a9da', a1: '#e56baa', a2: '#7c9bee', o1: '#2b1148', o2: '#1a0e33' },
    { id: '4', n: 'أخضر وتركواز', bg: '#04362a', p: '#075b46', p2: '#08654e', l: '#0e7c60', ink: '#e8f8f1', dim: '#9fcfbe', a1: '#d5b35c', a2: '#38cfc4', o1: '#0b2a20', o2: '#04302b' },
    { id: '5', n: 'رمادي وفضي', bg: '#1e2226', p: '#343a40', p2: '#3c434a', l: '#4e565e', ink: '#f2f6f9', dim: '#b7c0c8', a1: '#d9f0fa', a2: '#aeb8c2', o1: '#1e2226', o2: '#22272b' },
    { id: '6', n: 'نبيتي وأحمر', bg: '#171014', p: '#2a0f19', p2: '#34131f', l: '#4c1b29', ink: '#f7ebee', dim: '#c7a2ac', a1: '#c93a50', a2: '#8e2740', o1: '#ffffff', o2: '#f7ebee' },
    { id: '7', n: 'برتقالي ونحاسي', bg: '#241209', p: '#2f180d', p2: '#3a1d11', l: '#522a18', ink: '#fdf0e5', dim: '#cfa98f', a1: '#f07827', a2: '#d08a54', o1: '#241209', o2: '#2a1508' },
    { id: '8', n: 'أبيض وبيج', bg: '#faf6ef', p: '#ffffff', p2: '#f4ecdf', l: '#e4d7c2', ink: '#2b241c', dim: '#6e6153', a1: '#a9803f', a2: '#8c6a43', o1: '#ffffff', o2: '#ffffff' }
  ];

  function rgb(h) {
    h = String(h).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16);
  }

  function pick(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === String(id)) return THEMES[i];
    return THEMES[0];
  }

  function apply(id, save) {
    var t = pick(id);
    var s = document.documentElement.style;
    s.setProperty('--bg', t.bg);
    s.setProperty('--panel', t.p);
    s.setProperty('--panel2', t.p2);
    s.setProperty('--line', t.l);
    s.setProperty('--ink', t.ink);
    s.setProperty('--dim', t.dim);
    s.setProperty('--mut', t.dim);
    s.setProperty('--cyan', t.a2);
    s.setProperty('--cy', t.a2);
    s.setProperty('--amber', t.a1);
    s.setProperty('--or', t.a1);
    s.setProperty('--gold', t.a1);
    s.setProperty('--gold2', t.a1);
    s.setProperty('--navy', t.p);
    s.setProperty('--navy2', t.p2);
    s.setProperty('--a1', t.a1);
    s.setProperty('--a2', t.a2);
    s.setProperty('--on-a1', t.o1);
    s.setProperty('--on-a2', t.o2);
    s.setProperty('--bg-rgb', rgb(t.bg));
    s.setProperty('--panel-rgb', rgb(t.p));
    s.setProperty('--line-rgb', rgb(t.l));
    s.setProperty('--a1-rgb', rgb(t.a1));
    s.setProperty('--a2-rgb', rgb(t.a2));
    document.documentElement.setAttribute('data-theme', t.id);
    s.colorScheme = t.id === '8' ? 'light' : 'dark';
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t.bg);
    if (save !== false) { try { localStorage.setItem(KEY, t.id); } catch (e) {} }
    var bs = document.querySelectorAll('[data-crs-sw]');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', bs[i].getAttribute('data-crs-sw') === t.id);
    return t;
  }

  var saved = '0';
  try { saved = localStorage.getItem(KEY) || '0'; } catch (e) {}
  apply(saved, false);

  window.crsTheme = { apply: function (id) { return apply(id, true); }, themes: THEMES, current: function () { return document.documentElement.getAttribute('data-theme'); } };

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.6a1.9 1.9 0 0 0 0-3.8 1.9 1.9 0 0 1 0-3.8H16a5 5 0 0 0 5-5A5.5 5.5 0 0 0 15.5 3z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="8.2" cy="9.2" r="1.2" fill="currentColor"/><circle cx="12" cy="7.4" r="1.2" fill="currentColor"/><circle cx="15.6" cy="9.6" r="1.2" fill="currentColor"/></svg>';

  function build() {
    if (document.getElementById('crsThmBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'crsThmBtn';
    btn.type = 'button';
    btn.className = 'crs-thm-btn';
    btn.setAttribute('aria-label', 'تغيير ألوان الموقع');
    btn.title = 'الألوان';
    btn.innerHTML = ICON;

    var head = document.querySelector('header.top .wrap') || document.querySelector('header.top') || document.querySelector('header.bar') || document.querySelector('header');
    if (head) {
      btn.classList.add('in-head');
      var nav = head.querySelector('nav');
      var menu = head.querySelector('#mnu');
      if (nav && nav.parentNode === head) head.insertBefore(btn, nav);
      else if (menu && menu.parentNode === head) head.insertBefore(btn, menu);
      else head.appendChild(btn);
    } else {
      btn.classList.add('float');
      if (document.querySelector('.crs-burger')) btn.classList.add('after-burger');
      document.body.appendChild(btn);
    }

    var sheet = document.createElement('div');
    sheet.id = 'crsThmSheet';
    sheet.className = 'crs-thm-sheet';
    sheet.hidden = true;
    var items = '';
    for (var i = 0; i < THEMES.length; i++) {
      var t = THEMES[i];
      items += '<button type="button" class="crs-sw" data-crs-sw="' + t.id + '">' +
        '<span class="dots"><i style="background:' + t.bg + '"></i><i style="background:' + t.a1 + '"></i><i style="background:' + t.a2 + '"></i></span>' +
        '<b>' + t.n + '</b></button>';
    }
    sheet.innerHTML = '<div class="crs-thm-bd" data-crs-close></div>' +
      '<div class="crs-thm-p" role="dialog" aria-modal="true" aria-label="ألوان الموقع">' +
      '<div class="crs-thm-h"><b>ألوان الموقع</b><button type="button" class="crs-thm-x" data-crs-close aria-label="إغلاق">×</button></div>' +
      '<div class="crs-thm-g">' + items + '</div></div>';
    document.body.appendChild(sheet);

    btn.addEventListener('click', function () { sheet.hidden = false; });
    sheet.addEventListener('click', function (ev) {
      var sw = ev.target.closest ? ev.target.closest('[data-crs-sw]') : null;
      if (sw) { apply(sw.getAttribute('data-crs-sw'), true); sheet.hidden = true; return; }
      if (ev.target.closest && ev.target.closest('[data-crs-close]')) sheet.hidden = true;
    });
    apply(document.documentElement.getAttribute('data-theme') || '0', false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
