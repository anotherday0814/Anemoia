/* ==========================================================
   동원샘물 공주대리점 — 인터랙션 스크립트
   ========================================================== */
(function () {
  'use strict';

  var PHONE = '01057751920';
  var GREETING = '안녕하세요, 동원샘물 공주대리점 유세희 담당자님.';

  /* ---------- 제품 데이터 ---------- */
  var PRODUCTS = [
    { id: 'dw189',  brand: 'dongwon', brandName: '동원샘물', name: '동원샘물 18.9L',            short: '18.9L',  desc: '가정·사무실 냉온수기용 대용량',        img: 'images/dongwon-18.9l.png',     unit: '통',   tags: ['냉온수기', '정기배송'] },
    { id: 'dw2',    brand: 'dongwon', brandName: '동원샘물', name: '동원샘물 무라벨 2L 6입',     short: '2L',     desc: '가정 상비용 · 현장 대용량 보급',        img: 'images/dongwon-2l.png',        unit: '묶음', tags: ['무라벨', '현장배달'] },
    { id: 'dw500',  brand: 'dongwon', brandName: '동원샘물', name: '동원샘물 무라벨 500ml 20입', short: '500ml',  desc: '현장·행사 개인 지급용 휴대 사이즈',     img: 'images/dongwon-500ml.png',     unit: '묶음', tags: ['무라벨', '현장배달', '행사'] },
    { id: 'sp189',  brand: 'sparkle', brandName: '스파클',   name: '스파클 18.9L',               short: '18.9L',  desc: '냉온수기 정기배송 대용량',              img: 'images/sparkle-18.9l.png',     unit: '통',   tags: ['냉온수기', '정기배송'] },
    { id: 'sp15',   brand: 'sparkle', brandName: '스파클',   name: '스파클 15L 새 PET',          short: '15L',    desc: '빈통 분실 부담 ZERO · 갓 생산된 새 PET', img: 'images/sparkle-15l-poster.png', unit: '병',  tags: ['NEW', '분리배출 가능'], poster: true },
    { id: 'sp2',    brand: 'sparkle', brandName: '스파클',   name: '스파클 무라벨 2L 6입',       short: '2L',     desc: '가정 상비용 · 현장 대용량 보급',        img: 'images/sparkle-2l.png',        unit: '묶음', tags: ['무라벨', '현장배달'] },
    { id: 'sp500',  brand: 'sparkle', brandName: '스파클',   name: '스파클 무라벨 500ml 20입',   short: '500ml',  desc: '현장·행사 개인 지급용 휴대 사이즈',     img: 'images/sparkle-500ml.png',     unit: '묶음', tags: ['무라벨', '행사'] },
    { id: 'sp330',  brand: 'sparkle', brandName: '스파클',   name: '스파클 무라벨 소용량 330ml 20입', short: '330ml', desc: '행사·회의·답례용 소용량',         img: 'images/sparkle-330ml.png',     unit: '묶음', tags: ['소용량', '각종행사'] }
  ];
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  /* ---------- 용도별 추천 데이터 ---------- */
  var USES = {
    home: {
      label: '가정·사무실',
      title: '18.9L · 15L PET 정기배송에\n냉온수기 기계임대까지',
      desc: '매일 마시는 물은 대용량으로 편하게. 동원샘물·스파클 18.9L 또는 빈통 걱정 없는 스파클 15L 새 PET 중에서 골라 정기적으로 받아 보세요.',
      products: ['dw189', 'sp189', 'sp15'],
      checks: ['동원샘물·스파클 18.9L / 15L PET 선택', '냉온수기 기계임대 안내', '15L PET는 회수 요청 또는 분리배출 선택', '공주·세종 신속한 배송'],
      sms: '[가정·사무실] 용도로 동원샘물·스파클 18.9L / 15L PET 배달과 냉온수기 기계임대 안내 문의드립니다.',
      preset: { type: '일반 배달', rental: true }
    },
    site: {
      label: '공사·작업 현장배달',
      title: '무라벨 500ml 20입 대량 묶음\n2L 6입 신속 현장배달',
      desc: '작업 인원이 많은 공사·작업 현장에 필요한 수량을 현장까지 신속하게 배달해 드립니다. 개인 지급은 500ml, 휴게실 비치는 2L가 좋아요.',
      products: ['dw500', 'sp500', 'dw2', 'sp2'],
      checks: ['무라벨 500ml 20입 대량 묶음', '2L 6입 대용량 보급', '공사·작업 현장까지 직접 현장배달', '공주·세종 신속한 배송'],
      sms: '[공사·작업 현장배달] 용도로 무라벨 500ml 20입 대량 묶음 / 2L 6입 현장배달 문의드립니다.',
      preset: { type: '현장배달', rental: false }
    },
    event: {
      label: '각종행사·단체 배달',
      title: '500ml · 소용량 330ml 20입\n행사장 직배송',
      desc: '축제·체육대회·세미나·교회 및 단체 모임 등 각종행사 일정에 맞춰 행사장으로 바로 배달해 드립니다. 소용량 330ml는 회의·답례용으로 인기예요.',
      products: ['sp500', 'dw500', 'sp330'],
      checks: ['500ml 20입 · 소용량 330ml 20입', '행사 일정 맞춤 행사장 직배송', '단체 대량 주문 상담', '공주·세종 신속한 배송'],
      sms: '[각종행사·단체 배달] 용도로 500ml / 소용량 330ml 20입 행사장 직배송 문의드립니다.',
      preset: { type: '각종행사 배달', rental: false }
    },
    rental: {
      label: '냉온수기 기계임대',
      title: '18.9L · 15L 생수 정기배송\n+ 냉온수기 임대 맞춤 상담',
      desc: '사용 인원과 설치 공간에 맞는 냉온수기 기계임대와 생수 정기배송을 함께 상담해 드립니다. 물이 떨어질 걱정 없이 관리받으세요.',
      products: ['dw189', 'sp189', 'sp15'],
      checks: ['냉온수기 기계임대 맞춤 상담', '18.9L·15L 생수 정기배송', '사용 인원·공간에 맞춘 배송 주기', '가정·사무실·매장 모두 가능'],
      sms: '[냉온수기 기계임대] 18.9L·15L 생수 정기배송과 냉온수기 임대 맞춤 상담 문의드립니다.',
      preset: { type: '일반 배달', rental: true }
    }
  };

  /* ---------- 유틸 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function smsHref(body) {
    var sep = isIOS ? '&' : '?';
    return 'sms:' + PHONE + sep + 'body=' + encodeURIComponent(body);
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function thumbHTML(p, cls) {
    if (p.poster) return '<div class="' + cls + ' text-only">' + esc(p.short) + '</div>';
    return '<div class="' + cls + '"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" /></div>';
  }

  /* ---------- 상단 바 / 하단 도크 ---------- */
  var topbar = $('.topbar');
  var dock = $('#dock');
  var hero = $('.hero');
  function onScroll() {
    var y = window.scrollY;
    topbar.classList.toggle('is-solid', y > 40);
    var orderTop = $('#order').getBoundingClientRect().top;
    var showDock = y > hero.offsetHeight * 0.6 && orderTop > window.innerHeight * 0.5;
    dock.classList.toggle('show', showDock);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 스크롤 등장 (IntersectionObserver) ---------- */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  function observe(el, delay) {
    if (delay) el.style.transitionDelay = delay + 'ms';
    if (io) io.observe(el); else el.classList.add('is-visible');
  }
  $all('.reveal').forEach(function (el) { observe(el); });

  /* ---------- 2. 상황별 추천기 ---------- */
  var resultBox = $('#result');
  var useCards = $all('.use-card');

  function renderResult(key) {
    var u = USES[key];
    var body = GREETING + '\n' + u.sms;

    var minis = u.products.map(function (id, i) {
      var p = byId[id];
      return '<div class="mini" style="animation-delay:' + (i * 70) + 'ms">' +
        thumbHTML(p, 'mini-img') +
        '<b>' + esc(p.name) + '</b><small>' + esc(p.brandName) + '</small></div>';
    }).join('');

    var checks = u.checks.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');

    resultBox.innerHTML =
      '<article class="result-card">' +
        '<div class="result-main">' +
          '<span class="result-tag">' + esc(u.label) + ' 추천</span>' +
          '<h3>' + esc(u.title).replace(/\n/g, '<br />') + '</h3>' +
          '<p>' + esc(u.desc) + '</p>' +
          '<div class="result-products">' + minis + '</div>' +
        '</div>' +
        '<div class="result-side">' +
          '<h4>이런 서비스를 함께 받으세요</h4>' +
          '<ul class="checklist">' + checks + '</ul>' +
          '<p class="sms-preview">' + esc(body).replace(/\n/g, '<br />') + '</p>' +
          '<a class="btn btn-primary btn-block" href="' + smsHref(body) + '">이 조건으로 문자 문의하기</a>' +
          '<div class="result-sub">' +
            '<button class="btn btn-outline" type="button" data-copy>문구 복사</button>' +
            '<button class="btn btn-outline" type="button" data-to-order="' + key + '">수량 정해서 견적</button>' +
          '</div>' +
        '</div>' +
      '</article>';

    $('[data-copy]', resultBox).addEventListener('click', function () {
      copyText(body).then(function () { toast('문의 문구를 복사했어요'); }, function () { toast('복사에 실패했어요. 직접 선택해 주세요'); });
    });
    $('[data-to-order]', resultBox).addEventListener('click', function () { applyPreset(key); });
  }

  useCards.forEach(function (btn) {
    btn.addEventListener('click', function () {
      useCards.forEach(function (b) { b.setAttribute('aria-selected', String(b === btn)); });
      renderResult(btn.dataset.use);
      if (window.innerWidth < 1000) {
        setTimeout(function () { resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      }
    });
  });

  /* ---------- 4. 제품 쇼케이스 ---------- */
  var grid = $('#productGrid');
  grid.innerHTML = PRODUCTS.map(function (p) {
    var tags = p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    return '<article class="product reveal" data-brand="' + p.brand + '" data-id="' + p.id + '">' +
      '<button class="product-img" type="button" data-modal-src="' + esc(p.img) + '" data-modal-alt="' + esc(p.name) + '" aria-label="' + esc(p.name) + ' 크게 보기">' +
        '<span class="badge ' + (p.brand === 'sparkle' ? 'sparkle' : '') + '">' + esc(p.brandName) + '</span>' +
        '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" />' +
      '</button>' +
      '<div class="product-body">' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.desc) + '</p>' +
        '<div class="tags">' + tags + '</div>' +
        '<button class="add-btn" type="button" data-add="' + p.id + '">+ 견적 담기</button>' +
      '</div>' +
    '</article>';
  }).join('');

  var productEls = $all('.product', grid);
  productEls.forEach(function (el, i) { observe(el, (i % 4) * 80); });

  function filterBrand(brand, initial) {
    productEls.forEach(function (el) {
      var show = brand === 'all' || el.dataset.brand === brand;
      el.classList.toggle('is-hidden', !show);
      if (show && !initial) {
        el.style.transitionDelay = '0ms';
        el.classList.remove('enter');
        void el.offsetWidth;
        el.classList.add('enter', 'is-visible');
      }
    });
  }
  $all('.brand-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      $all('.brand-tab').forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      filterBrand(tab.dataset.brand);
    });
  });
  filterBrand('dongwon', true); // 동원샘물 우선 노출

  grid.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (!add) return;
    var id = add.dataset.add;
    setQty(id, getQty(id) + 1);
    add.classList.add('added');
    add.textContent = '✓ 담김 (' + getQty(id) + byId[id].unit + ')';
    toast(byId[id].name + ' 견적에 담았어요');
  });

  /* ---------- 5. 문자 견적서 생성기 ---------- */
  var form = $('#orderForm');
  var qtyList = $('#qtyList');
  var qty = {};

  qtyList.innerHTML = PRODUCTS.map(function (p) {
    qty[p.id] = 0;
    return '<li class="qty-item" data-id="' + p.id + '">' +
      thumbHTML(p, 'qty-thumb') +
      '<span class="qty-name">' + esc(p.name) + '<small>' + esc(p.brandName) + '</small></span>' +
      '<span class="stepper" data-unit="' + esc(p.unit) + '">' +
        '<button type="button" data-step="-1" aria-label="' + esc(p.name) + ' 수량 빼기">−</button>' +
        '<input type="number" inputmode="numeric" min="0" max="999" value="0" aria-label="' + esc(p.name) + ' 수량" />' +
        '<button type="button" data-step="1" aria-label="' + esc(p.name) + ' 수량 더하기">+</button>' +
      '</span>' +
      '<span class="unit">' + esc(p.unit) + '</span>' +
    '</li>';
  }).join('');

  function getQty(id) { return qty[id] || 0; }
  function setQty(id, n) {
    n = Math.max(0, Math.min(999, parseInt(n, 10) || 0));
    qty[id] = n;
    var li = $('.qty-item[data-id="' + id + '"]', qtyList);
    $('input', li).value = n;
    li.classList.toggle('on', n > 0);
    updateMessage();
  }

  qtyList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (!b) return;
    var id = b.closest('.qty-item').dataset.id;
    setQty(id, getQty(id) + parseInt(b.dataset.step, 10));
  });
  qtyList.addEventListener('input', function (e) {
    if (e.target.matches('input')) setQty(e.target.closest('.qty-item').dataset.id, e.target.value);
  });

  function buildMessage() {
    var region = form.region.value;
    var type = form.type.value;
    var rental = $('#rental').checked;
    var items = PRODUCTS.filter(function (p) { return qty[p.id] > 0; })
      .map(function (p) { return p.name + ' ' + qty[p.id] + p.unit; });
    var extra = $('#extra').value.trim();

    var msg = GREETING + '\n' +
      '[지역: ' + region +
      ' / 유형: ' + type +
      ' / 상품: ' + (items.length ? items.join(', ') : '상담 후 결정') +
      ' / 기계임대: ' + (rental ? '냉온수기 임대 희망' : '희망하지 않음') +
      '] 배달 문의드립니다.';
    if (extra) msg += '\n요청사항: ' + extra;
    return msg;
  }

  var preview = $('#msgPreview');
  var smsBtn = $('#smsBtn');
  function updateMessage() {
    var msg = buildMessage();
    preview.textContent = msg;
    $('#charCount').textContent = msg.length;
    smsBtn.href = smsHref(msg);
    preview.classList.remove('flash');
    void preview.offsetWidth;
    preview.classList.add('flash');
  }

  form.addEventListener('change', updateMessage);
  $('#extra').addEventListener('input', updateMessage);

  $('#copyBtn').addEventListener('click', function () {
    copyText(buildMessage()).then(function () { toast('견적 문구를 복사했어요'); }, function () { toast('복사에 실패했어요. 직접 선택해 주세요'); });
  });
  $('#resetBtn').addEventListener('click', function () {
    PRODUCTS.forEach(function (p) { setQty(p.id, 0); });
    $all('.add-btn.added').forEach(function (b) { b.classList.remove('added'); b.textContent = '+ 견적 담기'; });
    toast('수량을 초기화했어요');
  });

  function applyPreset(key) {
    var u = USES[key];
    $all('input[name="type"]', form).forEach(function (r) { r.checked = r.value === u.preset.type; });
    $('#rental').checked = u.preset.rental;
    updateMessage();
    $('#order').scrollIntoView({ behavior: 'smooth' });
    toast(u.label + ' 조건을 견적서에 적용했어요');
  }

  updateMessage();

  /* ---------- 이미지 확대 모달 ---------- */
  var modal = $('#modal');
  var modalImg = $('#modalImg');
  var lastFocus = null;

  function openModal(src, alt) {
    lastFocus = document.activeElement;
    modalImg.src = src;
    modalImg.alt = alt || '';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { modal.classList.add('open'); });
    $('.modal-close', modal).focus();
  }
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () { modal.hidden = true; modalImg.src = ''; }, 250);
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-modal-src]');
    if (t) { openModal(t.dataset.modalSrc, t.dataset.modalAlt); return; }
    if (!modal.hidden && (e.target === modal || e.target.closest('.modal-close'))) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
