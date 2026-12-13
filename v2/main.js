/* ==========================================================
   동원샘물 공주대리점 v2 — 인터랙션
   ========================================================== */
(function () {
  'use strict';

  var PHONE = '01057751920';
  var GREETING = '안녕하세요, 동원샘물 공주대리점 유세희 담당자님.';
  var IMG = '../images/';
  var CUT = 'img/'; // 배경을 투명하게 만든 v2 전용 사본

  /* 제품 (동원샘물 우선) */
  var PRODUCTS = [
    { id: 'dw189', brand: 'dongwon', label: '동원샘물', name: '동원샘물 18.9L', desc: '가정·사무실 냉온수기 정기배송.', img: 'dongwon-18.9l.png', cut: true, unit: '통', tone: 'sky' },
    { id: 'dw2',   brand: 'dongwon', label: '동원샘물 · 무라벨', name: '동원샘물 2L 6입', desc: '가정 상비용, 현장 휴게실 비치용.', img: 'dongwon-2l.png', cut: true, unit: '묶음', tone: '' },
    { id: 'dw500', brand: 'dongwon', label: '동원샘물 · 무라벨', name: '동원샘물 500ml 20입', desc: '현장·행사 개인 지급용 대량 묶음.', img: 'dongwon-500ml.png', cut: true, unit: '묶음', tone: 'mint' },
    { id: 'sp15',  brand: 'sparkle', label: 'NEW · 스파클', name: '스파클 15L 새 PET', desc: '빈통 분실 부담 ZERO. 갓 생산된 새 PET.', img: 'sparkle-15l-poster.png', unit: '병', tone: '', poster: true },
    { id: 'sp189', brand: 'sparkle', label: '스파클', name: '스파클 18.9L', desc: '냉온수기 정기배송 대용량.', img: 'sparkle-18.9l.png', cut: true, unit: '통', tone: 'lilac' },
    { id: 'sp2',   brand: 'sparkle', label: '스파클 · 무라벨', name: '스파클 2L 6입', desc: '가정 상비용, 현장 대용량 보급.', img: 'sparkle-2l.png', unit: '묶음', tone: '' },
    { id: 'sp500', brand: 'sparkle', label: '스파클 · 무라벨', name: '스파클 500ml 20입', desc: '현장·행사 개인 지급용 휴대 사이즈.', img: 'sparkle-500ml.png', unit: '묶음', tone: 'sand' },
    { id: 'sp330', brand: 'sparkle', label: '스파클 · 무라벨 소용량', name: '스파클 330ml 20입', desc: '행사·회의·답례용 소용량.', img: 'sparkle-330ml.png', unit: '묶음', tone: 'sky' }
  ];
  function src(p) { return (p.cut ? CUT : IMG) + p.img; }
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  /* 용도별 추천 */
  var USES = {
    home: {
      label: '가정·사무실', tone: '#E8F4FF',
      title: '18.9L · 15L PET에\n냉온수기 기계임대까지.',
      desc: '매일 마시는 물은 대용량으로 편하게. 동원샘물·스파클 18.9L 또는 빈통 걱정 없는 15L 새 PET 중에서 고르세요.',
      items: ['dw189', 'sp189', 'sp15'],
      checks: ['동원샘물·스파클 18.9L / 15L PET', '냉온수기 기계임대 안내', '정기배송 주기 맞춤 상담', '공주·세종 신속한 배송'],
      sms: '[가정·사무실] 용도로 동원샘물·스파클 18.9L / 15L PET 배달과 냉온수기 기계임대 안내 문의드립니다.',
      preset: { type: '일반 배달', rental: true }
    },
    site: {
      label: '공사·작업 현장배달', tone: '#E3F4F1',
      title: '500ml 20입 대량 묶음.\n2L 6입 신속 현장배달.',
      desc: '작업 인원이 많은 현장에 필요한 수량을 현장까지 바로. 개인 지급은 무라벨 500ml, 휴게실 비치는 2L.',
      items: ['dw500', 'sp500', 'dw2', 'sp2'],
      checks: ['무라벨 500ml 20입 대량 묶음', '2L 6입 대용량 보급', '공사·작업 현장까지 직접 현장배달', '공주·세종 신속한 배송'],
      sms: '[공사·작업 현장배달] 용도로 무라벨 500ml 20입 대량 묶음 / 2L 6입 현장배달 문의드립니다.',
      preset: { type: '현장배달', rental: false }
    },
    event: {
      label: '각종행사·단체 배달', tone: '#F6EFE4',
      title: '500ml · 소용량 330ml 20입.\n행사장 직배송.',
      desc: '축제·체육대회·세미나·단체 모임 일정에 맞춰 행사장으로 바로 배달합니다.',
      items: ['sp500', 'dw500', 'sp330'],
      checks: ['500ml 20입 · 소용량 330ml 20입', '행사 일정 맞춤 직배송', '단체 대량 주문 상담', '공주·세종 신속한 배송'],
      sms: '[각종행사·단체 배달] 용도로 500ml / 소용량 330ml 20입 행사장 직배송 문의드립니다.',
      preset: { type: '각종행사 배달', rental: false }
    },
    rental: {
      label: '냉온수기 기계임대', tone: '#ECEAFB',
      title: '생수 정기배송과\n냉온수기 임대를 한 번에.',
      desc: '사용 인원과 설치 공간에 맞는 냉온수기 기계임대와 18.9L·15L 생수 정기배송을 함께 상담해 드립니다.',
      items: ['dw189', 'sp189', 'sp15'],
      checks: ['냉온수기 기계임대 맞춤 상담', '18.9L·15L 생수 정기배송', '사용 인원·공간에 맞춘 배송 주기', '가정·사무실·매장 모두 가능'],
      sms: '[냉온수기 기계임대] 18.9L·15L 생수 정기배송과 냉온수기 임대 맞춤 상담 문의드립니다.',
      preset: { type: '일반 배달', rental: true }
    }
  };

  /* 유틸 */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function smsHref(body) { return 'sms:' + PHONE + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(body); }

  var tt;
  function toast(m) {
    var t = $('#toast'); t.textContent = m; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, no) {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : no(); } catch (e) { no(e); }
      document.body.removeChild(ta);
    });
  }
  function copyWithToast(text, okMsg) {
    copyText(text).then(function () { toast(okMsg); }, function () { toast('복사하지 못했어요. 직접 선택해 주세요'); });
  }

  /* 스크롤 등장 */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }) : null;
  function watch(el, d) { if (d) el.style.transitionDelay = d + 'ms'; io ? io.observe(el) : el.classList.add('in'); }

  /* 제품 선반 */
  var track = $('#lineupTrack');
  track.innerHTML = PRODUCTS.map(function (p) {
    var imgCls = p.poster ? 'p-img poster' : 'p-img';
    return '<article class="p-card reveal ' + (p.tone ? 'tone-' + p.tone : '') + (p.brand === 'dongwon' ? ' is-dongwon' : '') + '">' +
      '<p class="eyebrow">' + esc(p.label) + '</p>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="p-desc">' + esc(p.desc) + '</p>' +
      '<button class="' + imgCls + '" type="button" data-modal-src="' + IMG + p.img + '" data-modal-alt="' + esc(p.name) + '" aria-label="' + esc(p.name) + ' 크게 보기">' +
        '<img src="' + src(p) + '" alt="' + esc(p.name) + '" loading="lazy" /></button>' +
      '<button class="p-add" type="button" data-add="' + p.id + '" aria-label="' + esc(p.name) + ' 견적에 담기">+ 견적</button>' +
    '</article>';
  }).join('');

  $$('.reveal').forEach(function (el) { watch(el); });
  $$('.p-card').forEach(function (el, i) { el.style.transitionDelay = Math.min(i, 3) * 70 + 'ms'; });
  $$('.perk').forEach(function (el, i) { el.style.transitionDelay = Math.min(i, 3) * 70 + 'ms'; });

  /* 선반 화살표 */
  var shelf = $('#lineup [data-shelf]');
  var arrows = $$('#lineup .arrow');
  function stepSize() { var c = $('.p-card', shelf); return c ? c.offsetWidth + 20 : 300; }
  function syncArrows() {
    arrows[0].disabled = shelf.scrollLeft < 8;
    arrows[1].disabled = shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 8;
  }
  arrows.forEach(function (a) {
    a.addEventListener('click', function () { shelf.scrollBy({ left: stepSize() * parseInt(a.dataset.dir, 10), behavior: 'smooth' }); });
  });
  shelf.addEventListener('scroll', syncArrows, { passive: true });
  window.addEventListener('resize', syncArrows);
  syncArrows();

  /* 맞춤 추천 */
  var rec = $('#rec');
  var uses = $$('.use');
  function renderRec(key) {
    var u = USES[key];
    var body = GREETING + '\n' + u.sms;
    var items = u.items.map(function (id) {
      var p = byId[id];
      var vis = p.poster ? '<div class="poster-ph">15L</div>' : '<img src="' + src(p) + '" alt="' + esc(p.name) + '" />';
      return '<div class="rec-item">' + vis + '<small>' + esc(p.name) + '</small></div>';
    }).join('');
    var checks = u.checks.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');

    rec.innerHTML =
      '<div class="rec-grid">' +
        '<div class="rec-hero" style="background:' + u.tone + '">' +
          '<p class="eyebrow">' + esc(u.label) + ' 추천</p>' +
          '<h3>' + esc(u.title).replace(/\n/g, '<br />') + '</h3>' +
          '<p>' + esc(u.desc) + '</p>' +
          '<div class="rec-items">' + items + '</div>' +
        '</div>' +
        '<div class="rec-side">' +
          '<h4>함께 받는 서비스</h4>' +
          '<ul>' + checks + '</ul>' +
          '<p class="rec-quote">' + esc(body).replace(/\n/g, '<br />') + '</p>' +
          '<a class="cta" href="' + smsHref(body) + '">이 조건으로 문자 문의하기</a>' +
          '<div class="rec-links">' +
            '<button class="text-btn" type="button" data-rcopy>문구 복사</button>' +
            '<button class="text-btn" type="button" data-rpreset>수량 정해서 견적 ›</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    $('[data-rcopy]', rec).addEventListener('click', function () { copyWithToast(body, '문의 문구를 복사했어요'); });
    $('[data-rpreset]', rec).addEventListener('click', function () { applyPreset(key); });
  }
  uses.forEach(function (b) {
    b.addEventListener('click', function () {
      uses.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      renderRec(b.dataset.use);
      if (window.innerWidth < 1000) setTimeout(function () { rec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    });
  });

  /* 문자 견적 */
  var state = { region: '공주', type: '일반 배달' };
  var qty = {};
  var qtyList = $('#qty');

  qtyList.innerHTML = PRODUCTS.map(function (p) {
    qty[p.id] = 0;
    var th = p.poster ? '<span class="qty-thumb txt">15L</span>' : '<span class="qty-thumb"><img src="' + src(p) + '" alt="" /></span>';
    return '<li data-id="' + p.id + '">' + th +
      '<span class="qty-name">' + esc(p.name) + '<small>' + esc(p.brand === 'dongwon' ? '동원샘물' : '스파클') + '</small></span>' +
      '<span class="stepper">' +
        '<button type="button" data-step="-1" aria-label="' + esc(p.name) + ' 빼기">−</button>' +
        '<output aria-live="polite">0</output>' +
        '<button type="button" data-step="1" aria-label="' + esc(p.name) + ' 더하기">+</button>' +
      '</span><span class="unit">' + esc(p.unit) + '</span></li>';
  }).join('');

  function setQty(id, n) {
    n = Math.max(0, Math.min(999, n | 0));
    qty[id] = n;
    var li = $('li[data-id="' + id + '"]', qtyList);
    $('output', li).textContent = n;
    li.classList.toggle('on', n > 0);
    var add = $('.p-add[data-add="' + id + '"]');
    if (add) { add.classList.toggle('on', n > 0); add.textContent = n > 0 ? '✓ ' + n + byId[id].unit : '+ 견적'; }
    update();
  }
  qtyList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]'); if (!b) return;
    var id = b.closest('li').dataset.id;
    setQty(id, qty[id] + parseInt(b.dataset.step, 10));
  });

  $$('.tiles').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var t = e.target.closest('.tile'); if (!t) return;
      $$('.tile', g).forEach(function (x) { x.classList.toggle('is-on', x === t); x.setAttribute('aria-pressed', String(x === t)); });
      state[g.dataset.group] = t.dataset.value;
      update();
    });
    $$('.tile', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x.classList.contains('is-on'))); });
  });
  $('#rental').addEventListener('change', update);
  $('#extra').addEventListener('input', update);

  function build() {
    var items = PRODUCTS.filter(function (p) { return qty[p.id] > 0; }).map(function (p) { return p.name + ' ' + qty[p.id] + p.unit; });
    var extra = $('#extra').value.trim();
    var m = GREETING + '\n[지역: ' + state.region + ' / 유형: ' + state.type +
      ' / 상품: ' + (items.length ? items.join(', ') : '상담 후 결정') +
      ' / 기계임대: ' + ($('#rental').checked ? '냉온수기 임대 희망' : '희망하지 않음') + '] 배달 문의드립니다.';
    if (extra) m += '\n요청사항: ' + extra;
    return m;
  }
  var msg = $('#msg');
  function update() {
    var m = build();
    msg.textContent = m;
    $('#count').textContent = m.length;
    $('#sms').href = smsHref(m);
    msg.classList.remove('pop'); void msg.offsetWidth; msg.classList.add('pop');
  }
  $('#copy').addEventListener('click', function () { copyWithToast(build(), '견적 문구를 복사했어요'); });
  $('#reset').addEventListener('click', function () { PRODUCTS.forEach(function (p) { setQty(p.id, 0); }); toast('수량을 초기화했어요'); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]'); if (!a) return;
    var id = a.dataset.add;
    setQty(id, qty[id] + 1);
    toast(byId[id].name + ' 견적에 담았어요');
  });

  function applyPreset(key) {
    var u = USES[key];
    var g = $('.tiles[data-group="type"]');
    $$('.tile', g).forEach(function (x) { var on = x.dataset.value === u.preset.type; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    state.type = u.preset.type;
    $('#rental').checked = u.preset.rental;
    update();
    $('#quote').scrollIntoView({ behavior: 'smooth' });
    toast(u.label + ' 조건을 견적에 적용했어요');
  }
  update();

  /* 떠 있는 버튼 */
  var fcta = $('#floatCta');
  function onScroll() {
    var q = $('#quote').getBoundingClientRect();
    fcta.classList.toggle('show', window.scrollY > 500 && q.top > window.innerHeight * .6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 모달 */
  var modal = $('#modal'), mImg = $('#modalImg'), last;
  function openM(src, alt) {
    last = document.activeElement; mImg.src = src; mImg.alt = alt || '';
    modal.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { modal.classList.add('open'); });
    $('.modal-x').focus();
  }
  function closeM() {
    modal.classList.remove('open'); document.body.style.overflow = '';
    setTimeout(function () { modal.hidden = true; mImg.src = ''; }, 250);
    if (last) last.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-modal-src]');
    if (t) { openM(t.dataset.modalSrc, t.dataset.modalAlt); return; }
    if (!modal.hidden && (e.target === modal || e.target.closest('.modal-x'))) closeM();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeM(); });
})();
