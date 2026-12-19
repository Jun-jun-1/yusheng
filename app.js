/* 一绳一海 · 舟山渔绳结数字学堂 */
(function () {
  'use strict';

  var html = document.documentElement;
  html.classList.add('js');

  var surveyUrl = 'https://wj.qq.com/s2/28955106/vr7j/';

  var knots = [
    {
      id: 'reef',
      num: '01',
      name: '平结',
      en: 'Reef Knot',
      video: '1.mp4',
      poster: 'assets/posters/reef.jpg',
      duration: '02:04',
      difficulty: 'easy',
      difficultyLabel: '简单',
      stars: 1,
      use: '捆扎渔具 · 拼接同粗细绳索',
      quote: '一压一穿，再压再紧',
      desc: '两根同粗细的绳索，一压一穿，再交叉拉紧。平结是渔民捆扎渔具、接续绳段最常用的基础结，练熟之后，闭着眼也能摸出来。',
      steps: ['两绳交叉', '绕一圈穿出', '再次交叉拉紧', '完成平结'],
      orientation: 'portrait'
    },
    {
      id: 'bowline',
      num: '02',
      name: '称人结',
      en: 'Bowline',
      video: '0.mp4',
      poster: 'assets/posters/bowline.jpg',
      duration: '00:31',
      difficulty: 'medium',
      difficultyLabel: '中等',
      stars: 2,
      use: '救援 · 载人 · 吊装物资',
      quote: '先成圈，再穿绳，绕主绳，收紧',
      desc: '海上救援与吊装时常用的固定环结，受力后不易勒死。先绕出一个小圈，让绳端穿过、绕过主绳，再退回来收紧。',
      steps: ['绕出小圈', '绳端穿过小圈', '绕过主绳背后', '收紧完成'],
      orientation: 'portrait'
    },
    {
      id: 'clove',
      num: '03',
      name: '双套结',
      en: 'Clove Hitch',
      video: '3.mp4',
      poster: 'assets/posters/clove.jpg',
      duration: '00:28',
      difficulty: 'medium',
      difficultyLabel: '中等',
      stars: 2,
      use: '固定船桩 · 栏杆 · 工具',
      quote: '两圈一穿，受力更稳',
      desc: '两圈并排套住船桩或栏杆，再把绳端从两圈之间穿出。双套结适合临时系泊和固定工具，受力越匀，结越稳。',
      steps: ['绳端绕桩一圈', '再绕一圈', '绳端穿过两圈之间', '收紧完成'],
      orientation: 'portrait'
    },
    {
      id: 'figure-eight',
      num: '04',
      name: '八字结',
      en: 'Figure-eight Knot',
      video: '2.mp4',
      poster: 'assets/posters/figure-eight.jpg',
      videoPoster: 'assets/posters/eight-video.jpg',
      duration: '00:23',
      difficulty: 'easy',
      difficultyLabel: '简单',
      stars: 1,
      use: '绳头防脱 · 滑轮防护',
      quote: '先绕一圈，再穿一孔',
      desc: '绳头先绕出一个「8」字，再从线圈里穿回去。八字结常做绳头防脱和滑轮防护，结形清楚，一眼就能检查有没有打对。',
      steps: ['绳端折出弧线', '绕过绳身一圈', '绳端穿过线圈', '收紧完成'],
      orientation: 'landscape'
    },
    {
      id: 'bottle',
      num: '05',
      name: '瓶口结',
      en: 'Bottle Knot',
      video: '4.mp4',
      poster: 'assets/posters/bottle.jpg',
      duration: '00:42',
      difficulty: 'hard',
      difficultyLabel: '稍难',
      stars: 3,
      use: '吊提水桶 · 油瓶 · 药瓶',
      quote: '绕瓶身，交叉口，收紧两侧',
      desc: '双绳绕过瓶身，两端交叉，再把小圈向上翻出，最后分别收紧。瓶口结能稳稳扣住瓶口，提水桶、油瓶、药瓶都靠它。',
      steps: ['双绳绕瓶身', '两端交叉', '分别绕回收紧', '完成瓶口结'],
      orientation: 'portrait'
    }
  ];

  var byId = {};
  knots.forEach(function (k, i) { byId[k.id] = {knot: k, index: i}; });

  var dialog = document.getElementById('videoDialog');
  var video = document.getElementById('modalVideo');
  var dialogClose = document.getElementById('dialogClose');
  var nextKnotBtn = document.getElementById('nextKnot');
  var currentIndex = 0;

  function starText(stars) {
    return '★'.repeat(stars) + '☆'.repeat(3 - stars);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function showKnot(index, shouldPlay) {
    currentIndex = (index + knots.length) % knots.length;
    var k = knots[currentIndex];

    dialog.classList.toggle('is-portrait', k.orientation === 'portrait');
    dialog.classList.toggle('is-landscape', k.orientation === 'landscape');

    setText('dialogNum', k.num);
    setText('dialogEn', k.en);
    setText('dialogTitle', k.name);
    setText('dialogDuration', k.duration);
    setText('dialogUse', k.use);
    setText('dialogQuote', '“' + k.quote + '”');
    setText('dialogDesc', k.desc);
    setText('dialogStars', starText(k.stars));

    var starsEl = document.getElementById('dialogStars');
    starsEl.setAttribute('aria-label', '难度：' + k.difficultyLabel);

    var stepsEl = document.getElementById('dialogSteps');
    stepsEl.replaceChildren();
    k.steps.forEach(function (step) {
      var li = document.createElement('li');
      li.textContent = step;
      stepsEl.appendChild(li);
    });

    var next = knots[(currentIndex + 1) % knots.length];
    nextKnotBtn.innerHTML = '下一个：' + next.name + ' <span aria-hidden="true">→</span>';

    video.pause();
    video.setAttribute('poster', k.videoPoster || k.poster);
    video.src = k.video;
    video.load();

    if (shouldPlay) {
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () { /* 用户可手动点击播放 */ });
      }
    }
  }

  function openKnot(id) {
    var entry = byId[id];
    if (!entry || !dialog) return;
    showKnot(entry.index, false);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
    var playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () { /* 浏览器可能要求用户再次点击 */ });
    }
  }

  function closeKnot() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      document.body.classList.remove('modal-open');
    }
  }

  if (dialog) {
    document.querySelectorAll('[data-knot]').forEach(function (el) {
      el.addEventListener('click', function () {
        openKnot(el.getAttribute('data-knot'));
      });
    });

    dialogClose.addEventListener('click', closeKnot);

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeKnot();
    });

    dialog.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
      video.pause();
      video.removeAttribute('src');
      video.load();
    });

    dialog.addEventListener('cancel', function () {
      document.body.classList.remove('modal-open');
    });

    nextKnotBtn.addEventListener('click', function () {
      showKnot(currentIndex + 1, true);
    });

    dialog.addEventListener('keydown', function (event) {
      if (!dialog.open) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showKnot(currentIndex + 1, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showKnot(currentIndex - 1, true);
      }
    });
  }

  // difficulty filters
  var filterButtons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.knot-card');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-difficulty') === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  // reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // header shadow
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 14);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile nav
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  if (navToggle && nav) {
    function setNav(open) {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    }
    navToggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setNav(false); });
    });
    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(event.target) && !navToggle.contains(event.target)) setNav(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setNav(false);
    });
  }

  // footer year
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // allow deep links like ?knot=reef
  var params = new URLSearchParams(window.location.search);
  var deepKnot = params.get('knot');
  if (deepKnot && byId[deepKnot] && dialog) {
    window.setTimeout(function () { openKnot(deepKnot); }, 350);
  }
})();
