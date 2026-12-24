/* Amal Ghazal portfolio — content data + interactions */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------------
     CONTENT — edit here to add work.
     ------------------------------------------------------------------ */
  var ibb = 'https://i.ibb.co/', pi = 'https://i.postimg.cc/';
  var CLIENTS = [
    { name: 'Bun Riot', tags: ['Brand book · no AI', 'Packaging', 'Social', 'AI video'], did: 'Brand book designed by hand with no AI, plus packaging, social posts and reels for a smash burger restaurant.',
      imgs: ['assets/img/bunriot-book-01.webp', 'assets/img/bunriot-book-02.webp', 'assets/img/bunriot-book-04.webp', 'assets/img/bunriot-book-05.webp', 'assets/img/bunriot-book-10.webp', 'assets/img/bunriot-book-12.webp', 'assets/img/bunriot-still-1.webp', 'assets/img/bunriot-still-2.webp', 'assets/img/bunriot-still-3.webp', 'assets/img/bunriot-still-4.webp', 'assets/img/bunriot-still-6.webp'] },
    { name: 'Qabbeh', tags: ['Logo', 'Brand book', 'Packaging', 'Instagram', 'AI video'], did: 'Logo, brand book, packaging, Instagram posts, highlight covers and reels for a Palestinian embroidery brand.',
      imgs: ['assets/img/qabbeh-gown.webp', 'assets/img/qabbeh-book.webp', 'assets/img/qabbeh-homeland.webp', 'assets/img/qabbeh-what.webp', 'assets/img/qabbeh-logos.webp', 'assets/img/qabbeh-heirloom.webp', 'assets/img/qabbeh-pattern.webp', 'assets/img/qabbeh-packaging.webp', 'assets/img/qabbeh-order.webp', 'assets/img/qabbeh-highlights.webp'] },
    { name: '88 Agency', tags: ['Brand guidelines', 'Social posts'], did: 'Brand guidelines and an Arabic social launch series.',
      imgs: ['assets/img/agency88-lion.webp', 'assets/img/agency88-keys.webp', 'assets/img/agency88-socket-a.webp', 'assets/img/agency88-socket-b.webp', 'assets/img/agency88-guidelines.webp'] },
    { name: 'Crescent Juice', tags: ['Social campaign', 'Stories', 'AI reel'], did: 'Feature posts, stories and an AI reel for real mango juice.',
      imgs: ['assets/img/juice-pulp.webp', 'assets/img/juice-story.webp', 'assets/img/juice-no-sugar.webp', 'assets/img/juice-engagement.webp', 'assets/img/juice-story-2.webp', 'assets/img/juice-story-3.webp', 'assets/img/juice-product.webp'] },
    { name: 'Banqy', tags: ['Website', 'Logo', 'Designs'], did: 'The website, logo and launch designs.', site: { url: 'https://www.banqy.ae/', label: 'banqy.ae', img: pi + 'd0NzSTRw/Screenshot-2026-09-22-232742.png' },
      imgs: ['assets/img/banqy-logo.jpg', 'assets/img/banqy-brand.jpg', ibb + '6c8hBvmX/05-5-banks-5-minutes-SINGLE-POST.png', ibb + 'rGZnMH32/06-UAE-Flag-Day-SINGLE-POST.png', ibb + '5Xz9Rtwg/07-Pre-approval-in-3-steps-CAROUSEL-Slide-1-of-4-Cover.png', ibb + 'yn9mn2kh/07-Pre-approval-in-3-steps-CAROUSEL-Slide-2-of-4-Sign-in-with-UAE-PASS.png', ibb + 'L3FcwyT/07-Pre-approval-in-3-steps-CAROUSEL-Slide-3-of-4-Confirm-your-details.png', ibb + 'YBHnSBNn/07-Pre-approval-in-3-steps-CAROUSEL-Slide-4-of-4-See-your-number.png', ibb + 'Mxz85Gvt/08-Track-your-mortgage-live-SINGLE-POST-App-screen.png'] },
    { name: 'Cupzi', tags: ['Website', 'Designs', 'Media plan', 'Posting'], did: 'The website, designs, media plan and social media posting.', site: { url: 'https://cupzi.net/', label: 'cupzi.net', img: pi + 'rpZvYtGr/Screenshot-2026-09-22-233023.png' },
      imgs: ['assets/img/cupzi-b.webp', ibb + 'LDbXYHhF/1.png', 'assets/img/cupzi-c.webp', ibb + 'KYBmrtd/carousel-1.png', 'assets/img/cupzi-a.webp', ibb + '4ZJgDc6J/2.png', 'assets/img/cupzi-d.webp', 'assets/img/cupzi-e.webp'] },
    { name: 'Nahleh', tags: ['Website', 'Logo', 'Highlights', 'Designs'], did: 'The website, logo, Instagram highlights and designs.', site: { url: 'https://nahleh.net/', label: 'nahleh.net', img: pi + 'g0tfB6yj/Screenshot-2026-09-22-232834.png' },
      imgs: [ibb + 'bMC3NS7c/profile.png', ibb + 'RppgLJ8f/nahleh-creatives-1.png', ibb + 'XZssHDW7/nahleh-creatives-2.png', ibb + 'cKTsW0zz/nahleh-creatives-3.png', ibb + 'PsG5QG88/nahleh-creatives-4.png', ibb + 'kghTd7n9/nahleh-creatives.png', ibb + 'S41HCx6b/2.png', ibb + '39YLWk6S/3.png', ibb + '4RxftZm3/4.png', ibb + 'Txy0R6cz/5.png', ibb + 'N6042R6Q/6.png', ibb + 'cSjWn4Qd/7.png', ibb + 'SwmT2yDF/13.png', ibb + 'rfvrsnTm/14.png', ibb + 'd0yg0cn0/15.png', ibb + 'v6XcDXzX/16.png', ibb + 'LdZmcXmf/17.png'] },
    { name: 'Travel Kit', tags: ['Designs', 'Media plan', 'Posting'], did: 'The designs, media plan and social media posting.',
      imgs: ['assets/img/travelkit-b.webp', ibb + 'tMnrXmC5/2-slide-2.png', 'assets/img/travelkit-d.webp', ibb + 'Nng79t28/1.png', 'assets/img/travelkit-a.webp', 'assets/img/travelkit-c.webp', ibb + '2LR8XLm/TRAVELKIT-CUPZI.png'] },
    { name: 'Just Loofah', tags: ['Designs'], did: 'Carousel designs.',
      imgs: [ibb + 'VcKTpXVC/1-slide-1.png', ibb + 'hxH4bdSD/1-slide-2.png', ibb + 'Hf7YH8Z6/1-slide-3.png', ibb + 'rCM6Y4G/2-slide-1.png', ibb + 'zVvsg3bV/2-slide-2.png', ibb + 'svqG4VnP/2-slide-3.png'] },
    { name: 'Consul Gate', tags: ['Designs'], did: 'Social designs.',
      imgs: [ibb + 'sdWGYWTF/Consul-Gate-2.png', ibb + 'ks2tqmMf/Consul-Gate-3.png', ibb + 'Mk0TkdSD/Consul-Gate-4.png', ibb + 'ym2SRNFy/Consul-Gate-5.png', ibb + '0jyD6fV1/Consul-Gate-6.png'] },
    { name: 'Aamer Logistics', tags: ['Designs'], did: 'Social designs.',
      imgs: [pi + 'rmH6PtkW/Aamer-(6).png', pi + 'QNPs6vNs/Aamer-(4).png', pi + 'y65Bf26K/Aamer-(2).png', pi + '1RTPWbRy/Aamer.png', pi + 'BZyshRZq/Aamer-(1).png'] },
    { name: 'Khat Gallery', tags: ['Designs'], did: 'Social designs.',
      imgs: [pi + 'sgTTmCym/khat.png', pi + 'T3tt0vGr/khat-(1).png', pi + '7ZKK9rDS/khat-(2).png', pi + 'mgmmjWRC/khat-(3).png', pi + 'YCddRBkN/khat-(4).png'] }
  ];

  var gd = function (id) { return 'https://drive.google.com/file/d/' + id + '/view?usp=sharing'; };
  var BOOKS = [
    { tag: 'Brand book · No AI', name: 'Bun Riot', sub: 'Logo, colours, type, moodboard, packaging. Designed by hand in Affinity', img: 'assets/img/bunriot-book-01.webp', links: [['Full PDF', 'assets/pdf/bun-riot-brand-book.pdf']] },
    { tag: 'Logo & brand book', name: 'Qabbeh', sub: 'Logo, colours, type, embroidery patterns, Instagram, packaging', img: 'assets/img/qabbeh-book.webp', links: [['English PDF', 'assets/pdf/qabbeh-brand-book.pdf'], ['Arabic PDF', 'assets/pdf/qabbeh-brand-book-arabic.pdf']] },
    { tag: 'Logo & brand book', name: 'eVisa Dubai', sub: 'Logo, colours, typography, graphic system, applications', img: 'assets/img/evisa-dubai.jpg', links: [['Full PDF', gd('1n6VmDOjKgDJo2Zwoe1r6UMnhSk2H4OdQ')]] },
    { tag: 'Logo & brand book', name: 'EKARAJ', sub: 'Logo, colours, typography, photography, voice and tone', img: 'assets/img/ekaraj.jpg', links: [['Full PDF', gd('1wChyrJTFQzotsrEVtj_hr0-HQ1Sb8D2V')]] },
    { tag: 'Logo concepts', name: 'One of One', sub: 'Four logo concepts, then a second round', img: 'assets/img/one-of-one.jpg', links: [['Full PDF', gd('1K4aMKpzOTH-Q15ne2j-Peo9zV_tOBwbx')]] },
    { tag: 'Packaging', name: 'Vitella', sub: 'Print-ready box designs for four products', img: 'assets/img/vitella.jpg', links: [['Full PDF', gd('1_7mMOk5l-kzqEz_PJxIMcZZbHB1650B6')]] },
    { tag: 'Company profile', name: 'Raizn', sub: 'Seventeen-page company profile design', img: 'assets/img/raizn-company-profile.jpg', links: [['Full PDF', gd('1nawaJEQ3ZX8L_UkusX5Kmm2oIRAnP-NN')]] },
    { tag: 'Brand book', name: 'Banqy', sub: 'Logo, brand system and identity files', img: 'assets/img/banqy-brand.jpg', links: [['Brand kit', gd('1IGLRPI80RJMFOJNV4Rg4jzI8M_dWcSI3')], ['Identity', gd('1rG7oYmS08M6PoaWRKxfJBMfYGPq4yFv1')]] }
  ];

  var REELS = [
    { src: 'bunriot-1', title: 'The burger is the riot', brand: 'Bun Riot' },
    { src: 'qabbeh-1', title: 'She wears her homeland', brand: 'Qabbeh' },
    { src: 'qabbeh-2', title: 'Stitch by stitch', brand: 'Qabbeh' },
    { src: 'juice-mango', title: 'From nature\'s finest mangoes', brand: 'Crescent Juice' },
    { src: 'bunriot-2', title: 'Good food, bad manners', brand: 'Bun Riot' },
    { src: 'reel-b', title: 'First order offer', brand: 'Just Loofah' },
    { src: 'bunriot-3', title: 'Photoshoot cut', brand: 'Bun Riot' },
    { src: 'reel-c', title: 'Points & rewards', brand: 'Promo reel' },
    { src: 'reel-a', title: 'Orchard at sunrise', brand: 'AI video' }
  ];

  var WEBS = [
    { url: 'banqy.ae', href: 'https://www.banqy.ae/', img: pi + 'd0NzSTRw/Screenshot-2026-09-22-232742.png', title: 'Banqy: UAE mortgage comparison', text: 'Bilingual comparison platform for 16+ UAE banks, with calculators and a full application flow.', p: 'Webflow' },
    { url: 'cupzi.net', href: 'https://cupzi.net/', img: pi + 'rpZvYtGr/Screenshot-2026-09-22-233023.png', title: 'Cupzi: paper cups & tableware', text: 'Bilingual Shopify store with nine cup patterns, Liquid edited directly with Cursor and Claude.', p: 'Shopify' },
    { url: 'nahleh.net', href: 'https://nahleh.net/', img: pi + 'g0tfB6yj/Screenshot-2026-09-22-232834.png', title: 'Nahleh: movement & wellness', text: 'Arabic-first store for orthopedic and wellness products, with local payments and WhatsApp ordering.', p: 'Shopify' },
    { url: 'raizn.com/nawa-ar', href: 'https://raizn.com/nawa-ar', img: pi + 'bvVKF20G/Screenshot-2026-09-22-232853.png', title: 'Nawa: AI employee, by Raizn', text: 'Arabic landing page with the onboarding journey, pricing and a savings calculator.', p: 'Webflow' },
    { url: 'gallerykhat.com', href: 'https://gallerykhat.com/', img: 'assets/img/site-gallerykhat.webp', title: 'Khat Gallery', text: 'Online store for gifts, perfumes and home accessories, shipping across the GCC. Built with a team.', p: 'Team project' },
    { url: 'fursanmedia.com', href: 'https://fursanmedia.com/', img: 'assets/img/site-fursanmedia.webp', title: 'Fursan Media', text: 'Site for a sports marketing agency that grows academies, tournaments and athletic brands. Built with a team.', p: 'Team project' },
    { url: 'raizn.com', href: 'https://raizn.com/', img: pi + 'hGZH378X/Screenshot-2026-09-22-232938.png', title: 'Raizn: growth agency', text: 'Main marketing site for Raizn\'s AI-driven growth offering.', p: 'Webflow' },
  ];

  /* ------------------------------------------------------------------
     RENDER
     ------------------------------------------------------------------ */
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // clients
  var chips = $('#chips'), panel = $('#clientPanel');
  function showClient(i) {
    var c = CLIENTS[i];
    $$('.chip', chips).forEach(function (b, k) { b.classList.toggle('active', k === i); b.setAttribute('aria-selected', k === i); });
    var sl = $('#clientSelect'); if (sl) sl.value = i;
    var site = c.site ? '<a class="client-site-link" href="' + c.site.url + '" target="_blank" rel="noopener"><img src="' + c.site.img + '" alt="" loading="lazy">Visit ' + esc(c.site.label) + ' ↗</a>' : '';
    panel.innerHTML = '<div class="client-panel panel-anim"><div class="client-top"><div class="client-meta"><h3>' + esc(c.name) + '</h3><p>' + esc(c.did) + '</p><div class="case-tags">' +
      c.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>' + site + '</div><div class="hgal-wrap"><button class="hgal-btn prev" aria-label="Scroll left">‹</button><div class="hgal">' +
      c.imgs.map(function (src, k) { return '<figure class="zoom"><img src="' + src + '" alt="' + esc(c.name) + ' design ' + (k + 1) + '" loading="lazy" draggable="false"></figure>'; }).join('') +
      '</div><button class="hgal-btn next" aria-label="Scroll right">›</button></div><p class="hgal-count">' + c.imgs.length + ' designs · drag or use the arrows</p>' + (c.imgs.length > 6 ? '<button class="hgal-more" type="button">Show all ' + c.imgs.length + ' designs</button>' : '') + '</div>';
    var g = $('.hgal', panel);
    $('.hgal-btn.prev', panel).addEventListener('click', function () { g.scrollBy({ left: -g.clientWidth * .8, behavior: 'smooth' }); });
    $('.hgal-btn.next', panel).addEventListener('click', function () { g.scrollBy({ left: g.clientWidth * .8, behavior: 'smooth' }); });
    dragScroll(g);
    var more = $('.hgal-more', panel);
    if (more) more.addEventListener('click', function () { var on = g.classList.toggle('all'); more.textContent = on ? 'Show less' : 'Show all ' + c.imgs.length + ' designs'; });
  }
  chips.innerHTML = CLIENTS.map(function (c, i) { return '<button class="chip" role="tab" data-i="' + i + '">' + esc(c.name) + '</button>'; }).join('');
  chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) showClient(+b.dataset.i); });
  var sel = $('#clientSelect');
  if (sel) {
    sel.innerHTML = CLIENTS.map(function (c, i) { return '<option value="' + i + '">' + esc(c.name) + '</option>'; }).join('');
    sel.addEventListener('change', function () { showClient(+sel.value); });
  }
  showClient(0);

  // books
  $('#bookGrid').innerHTML = BOOKS.map(function (b) {
    return '<div class="book rv"><div class="book-inner"><div class="book-img zoom" data-group="books"><img src="' + b.img + '" alt="' + esc(b.name) + '" loading="lazy"></div><div class="book-body"><span class="book-tag">' + esc(b.tag) + '</span><b>' + esc(b.name) + '</b><small>' + esc(b.sub) + '</small><div class="book-links">' +
      b.links.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>'; }).join('') + '</div></div></div></div>';
  }).join('');

  // reels
  $('#reelRow').innerHTML = REELS.map(function (r) {
    var v = 'assets/video/' + r.src;
    return '<div class="reel"><div class="reel-phone" data-video="' + v + '.mp4" data-label="Play"><video class="autoplay" src="' + v + '.mp4" poster="' + v + '.webp" muted loop playsinline preload="none"></video><div class="reel-ui"><div><b>' + esc(r.title) + '</b><small>' + esc(r.brand) + '</small></div><span class="sound">🔊</span></div></div></div>';
  }).join('');

  // websites
  $('#webTrack').innerHTML = WEBS.map(function (w) {
    return '<article class="web-card"><div class="browser"><i></i><i></i><i></i><span>' + esc(w.url) + '</span></div><div class="web-shot"><img src="' + w.img + '" alt="' + esc(w.title) + '" loading="lazy"></div><div class="web-body"><span class="platform ' + w.p.toLowerCase().split(' ')[0] + '">' + w.p + '</span><h4>' + esc(w.title) + '</h4><p>' + esc(w.text) + '</p><a class="btn btn-solid" href="' + w.href + '" target="_blank" rel="noopener">Visit site <span class="arr">→</span></a></div></article>';
  }).join('');

  /* ------------------------------------------------------------------
     NAV
     ------------------------------------------------------------------ */
  var nav = $('#nav'), toggle = $('#menuToggle'), links = $('#navlinks'), lastY = 0;
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open); toggle.innerHTML = open ? '&times;' : '&#9776;';
  });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); toggle.innerHTML = '&#9776;'; }); });
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    nav.classList.toggle('hide', y > lastY && y > 400 && !links.classList.contains('open'));
    lastY = y;
  }, { passive: true });
  // active link
  var secs = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) $$('a', links).forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { nio.observe(s); });
  }

  /* ------------------------------------------------------------------
     REVEAL + AUTOPLAY VIDEOS IN VIEW
     ------------------------------------------------------------------ */
  if ('IntersectionObserver' in window && !reduce) {
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.rv').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; rio.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }

  var vio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && !reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }, { threshold: .35 }) : null;
  $$('video.autoplay').forEach(function (v) { if (vio) vio.observe(v); });

  // drag to scroll (reels + client galleries)
  function dragScroll(row) {
    var down = false, sx = 0, sl = 0, moved = false;
    row.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = row.scrollLeft; row.classList.add('drag'); });
    window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; row.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', function () { down = false; row.classList.remove('drag'); });
    row.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }
  dragScroll($('#reelRow'));

  /* ------------------------------------------------------------------
     LIGHTBOX (images in a group + videos with sound)
     ------------------------------------------------------------------ */
  var lb = $('#lightbox'), stage = $('#lbStage'), list = [], idx = 0, zoomed = false;
  function render() {
    var item = list[idx];
    zoomed = false; lb.classList.remove('zoomed');
    if (item.video) {
      stage.innerHTML = '<video src="' + item.video + '" controls autoplay playsinline></video>';
    } else {
      stage.innerHTML = '<img src="' + item.src + '" alt="">';
      var img = $('img', stage);
      img.addEventListener('click', function (e) {
        zoomed = !zoomed; lb.classList.toggle('zoomed', zoomed);
        if (zoomed) { var r = img.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; img.style.transform = 'scale(2.2)'; }
        else img.style.transform = '';
      });
    }
    $('#lbPrev').style.display = $('#lbNext').style.display = list.length > 1 ? '' : 'none';
  }
  function open(items, i) { list = items; idx = i; render(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $$('video.autoplay').forEach(function (v) { v.pause(); }); }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; stage.innerHTML = ''; }
  function step(d) { idx = (idx + d + list.length) % list.length; render(); }
  document.addEventListener('click', function (e) {
    var vEl = e.target.closest('[data-video]');
    if (vEl) { open([{ video: vEl.getAttribute('data-video') }], 0); return; }
    var z = e.target.closest('.zoom');
    if (!z) return;
    var scope = z.closest('.hgal, .case-media, .book-grid') || document;
    var group = $$('.zoom', scope);
    open(group.map(function (g) { return { src: $('img', g).currentSrc || $('img', g).src }; }), group.indexOf(z));
  });
  $('#lbClose').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', function () { step(-1); });
  $('#lbNext').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1);
  });

  /* ------------------------------------------------------------------
     CURSOR, MAGNETIC BUTTONS, TILT, PARALLAX COLLAGE
     ------------------------------------------------------------------ */
  if (finePointer && !reduce) {
    var cur = $('#cursor'), lab = $('#cursorLabel'), mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; });
    (function loop() { cx += (mx - cx) * .2; cy += (my - cy) * .2; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; lab.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)'; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest('[data-video], .zoom, a, button');
      cur.classList.toggle('big', !!(t && (t.matches('[data-video], .zoom'))));
      lab.style.opacity = t && t.matches('[data-video], .zoom') ? 1 : 0;
      lab.textContent = t && t.matches('[data-video]') ? 'Play' : 'View';
    });

    $$('.magnetic').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .25 + 'px,' + (e.clientY - r.top - r.height / 2) * .35 + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });

    $$('.book-inner').forEach(function (c) {
      c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = 'rotateY(' + x * 12 + 'deg) rotateX(' + (-y * 12) + 'deg) translateY(-6px)'; });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });

    var collage = $('#collage');
    if (collage) {
      var cards = $$('[data-depth]', collage);
      collage.parentElement.addEventListener('pointermove', function (e) {
        var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        cards.forEach(function (c) { var d = +c.dataset.depth; c.style.translate = (x * 30 * d) + 'px ' + (y * 30 * d) + 'px'; });
      });
    }
  }

  // case media: pop in once the card is on screen
  if ('IntersectionObserver' in window && !reduce) {
    document.documentElement.classList.add('js-pop');
    var cio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('seen'); cio.unobserve(e.target); } }); }, { threshold: .25 });
    $$('.case').forEach(function (c) { cio.observe(c); });
  }

  // services: hover or tap a row to open it and swap the preview
  var svcRows = $$('.svc-row'), svcCard = $('.svc-card'), svcImg = $('#svcImg'), svcNum = $('#svcNum');
  function openSvc(r) {
    if (r.classList.contains('active')) return;
    svcRows.forEach(function (x) { x.classList.toggle('active', x === r); });
    if (!svcCard) return;
    svcCard.classList.add('swap'); svcCard.style.background = getComputedStyle(r).getPropertyValue('--c');
    svcCard.classList.toggle('is-site', r.hasAttribute('data-site'));
    setTimeout(function () { svcImg.src = r.dataset.img; svcNum.textContent = $('.n', r).textContent; svcCard.classList.remove('swap'); }, 220);
  }
  svcRows.forEach(function (r) {
    r.addEventListener('click', function () { openSvc(r); });
    if (finePointer) r.addEventListener('pointerenter', function () { openSvc(r); });
    var pre = new Image(); pre.src = r.dataset.img;
  });

  // websites: sideways scroll while the block sticks (desktop only).
  // Measured live on every scroll, so layout changes above it never break it.
  (function () {
    var outer = document.getElementById('webPin'), sticky = outer && outer.querySelector('.web-sticky');
    var track = document.getElementById('webTrack'), bar = document.getElementById('webProgress');
    if (!outer || !sticky || reduce) return;
    var mq = window.matchMedia('(min-width: 901px)'), dist = 0, ticking = false;
    function measure() {
      if (!mq.matches) { outer.style.height = ''; track.style.transform = ''; return; }
      dist = Math.max(0, track.scrollWidth - document.documentElement.clientWidth + 48);
      outer.style.height = (sticky.offsetHeight + dist) + 'px';
      update();
    }
    function update() {
      ticking = false;
      if (!mq.matches || !dist) return;
      var top = parseFloat(getComputedStyle(sticky).top) || 0;
      var p = Math.min(1, Math.max(0, (top - outer.getBoundingClientRect().top) / dist));
      track.style.transform = 'translate3d(' + (-p * dist) + 'px,0,0)';
      bar.style.width = (p * 100) + '%';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    measure();
  })();

  // counters
  $$('[data-count]').forEach(function (el) {
    if (reduce || !('IntersectionObserver' in window)) return;
    var end = +el.dataset.count; el.textContent = '0';
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      var t0 = performance.now();
      (function tick(t) { var p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? '+' : ''); if (p < 1) requestAnimationFrame(tick); })(t0);
    });
    io.observe(el);
  });

  /* ------------------------------------------------------------------
     GSAP: hero entrance, stacking case cards, horizontal websites
     ------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    var tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.1 } });
    tl.from('.hero h1 .line > span', { yPercent: 110, stagger: .12 })
      .fromTo('.hero h1 .hl path', { strokeDasharray: 400, strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, '-=.5')
      .from('.hero .eyebrow, .hero-lede, .hero-cta, .hero-stats', { y: 24, autoAlpha: 0, stagger: .08, duration: .8 }, '-=1')
      .from('.portrait .photo', { scale: .6, autoAlpha: 0, ease: 'back.out(1.6)', duration: 1 }, '-=1.1').from('.orb-in', { scale: 0, stagger: .06, ease: 'back.out(2)', duration: .5 }, '-=.6')
      .from('.portrait .sticker', { scale: 0, stagger: .1, ease: 'back.out(2)', duration: .6 }, '-=.4');

    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      // stacking: each case shrinks a bit as the next one covers it
      var cases = gsap.utils.toArray('.case');
      // measured live, because sticky cards confuse precomputed trigger points
      var stackTick = function () {
        var h = innerHeight;
        cases.forEach(function (c, i) {
          var next = cases[i + 1]; if (!next) return;
          var top = next.getBoundingClientRect().top;
          var p = Math.min(1, Math.max(0, (h * .6 - top) / (h * .6 - 100)));
          c.style.transform = 'scale(' + (1 - p * .06) + ')';
          c.style.filter = p > 0 ? 'brightness(' + (1 - p * .3) + ')' : '';
        });
      };
      window.addEventListener('scroll', stackTick, { passive: true }); stackTick();
    });

    // section titles slide words in
    gsap.utils.toArray('.h-section').forEach(function (h) {
      gsap.fromTo(h, { clipPath: 'inset(0 100% -20% 0)' }, { clipPath: 'inset(0 0% -20% 0)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    // content above the pin changes height (images loading, switching clients): recompute
    if ('ResizeObserver' in window) {
      var rt, ro = new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(function () { ScrollTrigger.refresh(); }, 200); });
      ['#about', '#work', '#clients', '#brands', '#reels'].forEach(function (q) { var el = $(q); if (el) ro.observe(el); });
    }
  }
})();
