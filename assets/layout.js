/* WesmartAI — shared header, navigation and footer.
   Every page has <div id="site-header"></div> and <div id="site-footer"></div>,
   and sets <body data-lang="en|zh" data-page="home|report|ceo|agentverdict|gdo|other" data-alt="<same page in the other language>">.
   English pages live in the site root, Chinese pages in zh/ with the same file names, so nav paths are identical for both.
   Edit navigation, contact details and footer text here only. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var body = document.body;
  var lang = body.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
  var page = body.getAttribute('data-page') || '';
  var alt = body.getAttribute('data-alt') || (lang === 'zh' ? '../index.html' : 'zh/index.html');

  var T = {
    en: {
      home: 'index.html', report: 'report.html', ceo: 'ceo.html',
      brandSub: 'WesmartAI Co., Ltd.',
      nav: [
        ['home', 'Home', 'index.html'],
        ['solution', 'Solution', 'index.html#solution'],
        ['patents', 'Patents', 'index.html#patents'],
        ['agentverdict', 'AgentVerdict', 'agentverdict.html'],
        ['gdo', 'GDO', 'gdo.html'],
        ['report', 'Verification Report', 'report.html'],
        ['ceo', 'CEO', 'ceo.html']
      ],
      langLabel: '繁體中文',
      tagline: 'AI Governance: every command must pass an independent hardware verdict.',
      contact: 'Contact',
      explore: 'Explore',
      address: '1F., No. 68, Guangming St., Jiali Dist., Tainan City 722009, Taiwan (R.O.C.)',
      phone: '+886-912-310570',
      phoneHref: '+886912310570',
      copyright: '© 2026 WesmartAI Co., Ltd. All rights reserved.',
      taxId: 'Tax ID (UBN): 42917004',
      menu: 'Menu'
    },
    zh: {
      home: 'index.html', report: 'report.html', ceo: 'ceo.html',
      brandSub: '可信智慧整合有限公司',
      nav: [
        ['home', '首頁', 'index.html'],
        ['solution', '產品介紹', 'index.html#solution'],
        ['patents', '專利', 'index.html#patents'],
        ['agentverdict', 'AgentVerdict', 'agentverdict.html'],
        ['gdo', 'GDO', 'gdo.html'],
        ['report', '驗證報告', 'report.html'],
        ['ceo', '執行長', 'ceo.html']
      ],
      langLabel: 'English',
      tagline: 'AI 治理：讓每一道指令，都必須經過獨立硬體裁決',
      contact: '聯絡我們',
      explore: '網站導覽',
      address: '722 台南市佳里區光明街 68 號 1 樓',
      phone: '0912-310570',
      phoneHref: '+886912310570',
      copyright: '© 2026 可信智慧整合有限公司（WesmartAI Co., Ltd.）版權所有',
      taxId: '統一編號：42917004',
      menu: '選單'
    }
  }[lang];

  var EMAIL = 'weshuang@wesmartai.net';
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
  };

  function navLinks() {
    return T.nav.map(function (n) {
      var current = n[0] === page ? ' aria-current="page"' : '';
      return '<a href="' + n[2] + '"' + current + '>' + n[1] + '</a>';
    }).join('');
  }

  var header = document.getElementById('site-header');
  if (header) {
    header.outerHTML =
      '<header class="site-header"><div class="container site-header__inner">' +
        '<a class="brand" href="' + T.home + '">' +
          '<span class="brand__mark" aria-hidden="true">W</span>' +
          '<span><span class="brand__name">WesmartAI</span><span class="brand__sub">' + T.brandSub + '</span></span>' +
        '</a>' +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="' + T.menu + '">' + ICON.menu + '</button>' +
        '<nav class="site-nav" id="site-nav">' + navLinks() +
          '<a class="lang-switch" href="' + alt + '" lang="' + (lang === 'zh' ? 'en' : 'zh-Hant-TW') + '">' + T.langLabel + '</a>' +
        '</nav>' +
      '</div></header>';
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  var footer = document.getElementById('site-footer');
  if (footer) {
    footer.outerHTML =
      '<footer class="site-footer"><div class="container">' +
        '<div class="site-footer__grid">' +
          '<div><h4>WesmartAI</h4><p>' + T.tagline + '</p></div>' +
          '<div><h4>' + T.contact + '</h4><ul>' +
            '<li>' + ICON.pin + '<span>' + T.address + '</span></li>' +
            '<li>' + ICON.phone + '<a href="tel:' + T.phoneHref + '">' + T.phone + '</a></li>' +
            '<li>' + ICON.mail + '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li>' +
          '</ul></div>' +
          '<div><h4>' + T.explore + '</h4><ul>' +
            T.nav.map(function (n) { return '<li><a href="' + n[2] + '">' + n[1] + '</a></li>'; }).join('') +
            '<li><a href="' + alt + '">' + T.langLabel + '</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="site-footer__bottom"><span>' + T.copyright + '</span><span>' + T.taxId + '</span></div>' +
      '</div></footer>';
  }

  // Reveal-on-scroll. Content stays visible if IntersectionObserver is missing.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
