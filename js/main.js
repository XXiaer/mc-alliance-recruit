/* ============================================================
   方块高校联盟 · 招聘站交互脚本
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------
     数据
     ---------------------------------------------------------- */
  const POSITIONS = [
    { dept: '建筑部',        name: '首席建筑师',      icon: '🏗️', desc: '精通现代 / 中世纪建筑风格，能独立完成大型单体或街区设计，提交作品集。', need: '需要 3 人', deadline: '截止 08.10', pct: 64, tags: ['作品集', '风格不限'] },
    { dept: '红石工程部',    name: '红石工程师',      icon: '🔧', desc: '设计自动化装置与生存服红石设施，参与红石挑战赛命题与裁判工作。',       need: '需要 5 人', deadline: '截止 08.10', pct: 48, tags: ['自动化', '挑战赛'] },
    { dept: '插件开发组',    name: 'Java 开发者',     icon: '💻', desc: 'Spigot / Paper 插件开发与维护，熟悉 Java 与 Git，有开源作品可加分。',     need: '需要 4 人', deadline: '截止 08.10', pct: 71, tags: ['Java', 'Git'] },
    { dept: '服务器运营',    name: '管理员',          icon: '🛡️', desc: '维护联盟服务器秩序、执行活动、撰写公告，耐心与责任心优先。',             need: '需要 6 人', deadline: '截止 08.10', pct: 82, tags: ['轮值', '沟通'] },
    { dept: '美术组',        name: '像素画师 / 材质作者', icon: '🎨', desc: '制作皮肤、材质包与宣传插画，欢迎会用 Aseprite / PS 的你。',            need: '需要 4 人', deadline: '截止 08.10', pct: 39, tags: ['Aseprite', '皮肤'] },
    { dept: '宣传部',        name: '视频剪辑 / 文案', icon: '🎬', desc: 'B 站视频剪辑、公众号推文与活动海报文案，脑洞大开者优先。',               need: '需要 6 人', deadline: '截止 08.10', pct: 57, tags: ['B站', '文案'] },
    { dept: '赛事组',        name: '活动策划',        icon: '🏆', desc: '策划高校联赛、建筑赛与联机夜，落地执行、控场救火样样行。',               need: '需要 5 人', deadline: '截止 08.10', pct: 33, tags: ['策划', '控场'] },
    { dept: '音频组',        name: '作曲 / 混音',     icon: '🎵', desc: '为服务器与宣传视频创作背景音乐，会 FL Studio / 混音即可。',              need: '需要 2 人', deadline: '截止 08.10', pct: 25, tags: ['FL', '配乐'] }
  ];

  const SCHOOLS = [
    ['北京大学', '北大', '北京', '#b03a2e'], ['清华大学', '清华', '北京', '#7d3f98'],
    ['复旦大学', '复旦', '上海', '#c9402b'], ['上海交通大学', '交大', '上海', '#a83232'],
    ['浙江大学', '浙大', '浙江', '#3b6fd4'], ['南京大学', '南大', '江苏', '#4a6fa5'],
    ['中国科学技术大学', '中科大', '安徽', '#c14b2f'], ['武汉大学', '武大', '湖北', '#2e5f9e'],
    ['华中科技大学', '华科', '湖北', '#b33a3a'], ['西安交通大学', '西交', '陕西', '#20508f'],
    ['中山大学', '中大', '广东', '#1e6b3c'], ['四川大学', '川大', '四川', '#7a4a8f'],
    ['哈尔滨工业大学', '哈工大', '黑龙江', '#b04a3a'], ['同济大学', '同济', '上海', '#3a6ea5'],
    ['南开大学', '南开', '天津', '#2f6d4f'], ['天津大学', '天大', '天津', '#c08a2e'],
    ['山东大学', '山大', '山东', '#8a5a2b'], ['厦门大学', '厦大', '福建', '#2e7d5b']
  ];

  /* ----------------------------------------------------------
     渲染职位卡片
     ---------------------------------------------------------- */
  const posGrid = $('#positions .pos-grid');
  if (posGrid) {
    posGrid.innerHTML = POSITIONS.map((p, i) => `
      <article class="pos-card reveal" style="--d:${(i % 4) * 0.08}s">
        <div class="pos-icon-frame"><span class="pos-icon" aria-hidden="true">${p.icon}</span></div>
        <p class="pos-dept">${p.dept}</p>
        <h3>${p.name}</h3>
        <p class="pos-desc">${p.desc}</p>
        <div class="pos-meta">
          <span>${p.need}</span>
          <span>${p.deadline}</span>
          ${p.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="xp-wrap">
          <div class="xp-top"><span>招募进度</span><span class="mono">${p.pct}%</span></div>
          <div class="xp-bar"><div class="xp-fill" data-pct="${p.pct}"></div></div>
        </div>
        <button type="button" class="mc-btn mc-btn--green pos-apply" data-position="${p.dept} · ${p.name}">立即申请</button>
      </article>
    `).join('');
  }

  /* ----------------------------------------------------------
     渲染高校网格
     ---------------------------------------------------------- */
  const schoolGrid = $('#school-grid');
  if (schoolGrid) {
    schoolGrid.innerHTML = SCHOOLS.map(([name, abbr, region, color], i) => `
      <div class="school reveal" style="--d:${(i % 6) * 0.06}s">
        <div class="school-badge" style="background:linear-gradient(180deg, ${color}, ${color}cc)">${abbr}</div>
        <p class="school-name">${name}</p>
        <p class="school-region">${region}</p>
      </div>
    `).join('');
  }

  /* ----------------------------------------------------------
     表单：职位下拉 & 学校 datalist
     ---------------------------------------------------------- */
  const posSelect = $('#f-position');
  if (posSelect) {
    posSelect.innerHTML =
      '<option value="自由申请">自由申请（我来选）</option>' +
      POSITIONS.map(p => `<option value="${p.dept} · ${p.name}">${p.dept} · ${p.name}</option>`).join('');
  }
  const schoolList = $('#school-list');
  if (schoolList) {
    schoolList.innerHTML = SCHOOLS.map(s => `<option value="${s[0]}">`).join('');
  }

  /* 职位卡片「立即申请」→ 滚动到表单并预填 */
  $$('.pos-apply').forEach(btn => {
    btn.addEventListener('click', () => {
      const sel = $('#f-position');
      if (sel) sel.value = btn.dataset.position;
      const form = $('#apply-form');
      if (form) form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      const nameInput = $('#f-name');
      if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 500);
    });
  });

  /* ----------------------------------------------------------
     移动端导航
     ---------------------------------------------------------- */
  const burger = $('#nav-burger');
  const navLinks = $('#nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-link', navLinks).forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }));
  }

  /* 导航滚动态 */
  const nav = $('#nav');
  const toTop = $('#to-top');
  const onScroll = () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    if (toTop) toTop.classList.toggle('show', window.scrollY > 640);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ----------------------------------------------------------
     滚动显现 + XP 进度条
     ---------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('in');
      const fill = $('.xp-fill', el);
      if (fill) {
        const target = parseInt(fill.dataset.pct, 10) || 0;
        if (reduceMotion) { fill.style.width = target + '%'; }
        else setTimeout(() => { fill.style.width = target + '%'; }, 350);
      }
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach(el => revealObserver.observe(el));

  /* 导航高亮当前区块 */
  const sections = ['home', 'about', 'positions', 'schools', 'events', 'join']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const linkMap = {};
  $$('.nav-link').forEach(a => {
    const id = (a.getAttribute('href') || '').replace('#', '');
    if (id) linkMap[id] = a;
  });
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$('.nav-link').forEach(a => a.classList.remove('is-active'));
      const link = linkMap[entry.target.id];
      if (link) link.classList.add('is-active');
    });
  }, { rootMargin: '-38% 0px -55% 0px' });
  sections.forEach(sec => spyObserver.observe(sec));

  /* ----------------------------------------------------------
     统计数字滚动
     ---------------------------------------------------------- */
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = target.toLocaleString(); return; }
    const dur = 1300;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  $$('.stat-num[data-count]').forEach(el => statObserver.observe(el));

  /* ----------------------------------------------------------
     Hero 下落方块（Canvas）
     ---------------------------------------------------------- */
  const canvas = $('#hero-canvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    const PALETTE = ['#6fb23f', '#4e8a2a', '#7c5a35', '#ffd83d', '#8a9098', '#3f76e4', '#e05d4f'];
    let W = 0, H = 0, blocks = [], rafId = null;

    const seed = () => {
      const count = Math.max(10, Math.min(30, Math.floor((W * H) / 24000)));
      blocks = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        size: 6 + Math.random() * 12,
        vy: 0.35 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.3,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.03,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.12 + Math.random() * 0.18
      }));
    };
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      W = canvas.width = Math.floor(rect.width);
      H = canvas.height = Math.floor(rect.height);
      seed();
    };
    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      for (const b of blocks) {
        b.y += b.vy; b.x += b.vx; b.rot += b.vr;
        if (b.y - b.size > H) { b.y = -b.size; b.x = Math.random() * W; }
        if (b.x < -b.size) b.x = W + b.size;
        if (b.x > W + b.size) b.x = -b.size;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size);
        ctx.fillStyle = 'rgba(255,255,255,.25)';
        ctx.fillRect(-b.size / 2, -b.size / 2, b.size, b.size * 0.3);
        ctx.restore();
      }
      rafId = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { if (rafId) cancelAnimationFrame(rafId); rafId = null; }
      else if (!rafId) frame();
    });
    frame();
  }

  /* ----------------------------------------------------------
     在线人数模拟波动
     ---------------------------------------------------------- */
  const onlineEl = $('#online-count');
  if (onlineEl) {
    let base = 356;
    setInterval(() => {
      base = Math.max(96, Math.min(498, base + Math.round((Math.random() - 0.45) * 36)));
      onlineEl.textContent = base;
    }, 5000);
  }

  /* ----------------------------------------------------------
     Ticker 无缝循环（内容翻倍）
     ---------------------------------------------------------- */
  const track = $('#ticker-track');
  if (track) track.innerHTML += track.innerHTML;

  /* ----------------------------------------------------------
     成就弹窗
     ---------------------------------------------------------- */
  const toast = $('#toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    const sub = $('#toast-sub');
    if (sub) sub.textContent = message || '申请已提交，请留意联系';
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => { toast.hidden = true; }, 500);
    }, 4600);
  }

  /* ----------------------------------------------------------
     表单提交
     ---------------------------------------------------------- */
  const form = $('#apply-form');
  const errBox = $('#form-error');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (id) => ($('#' + id).value || '').trim();
      const name = val('f-name'), school = val('f-school'), contact = val('f-contact'),
            position = val('f-position'), intro = val('f-intro');
      const missing = [];
      if (!name) missing.push('游戏昵称');
      if (!school) missing.push('所在高校');
      if (!contact) missing.push('联系方式');
      if (!intro) missing.push('自我介绍');

      if (errBox) {
        if (missing.length) {
          errBox.textContent = '请填写：' + missing.join('、');
          errBox.classList.add('show');
          form.querySelector('input, select, textarea')?.focus();
          return;
        }
        errBox.classList.remove('show');
      }

      showToast('申请已提交！3 个工作日内联系你');
      form.reset();
      if (posSelect) posSelect.selectedIndex = 0;
      const btn = form.querySelector('.apply-submit');
      if (btn) {
        const old = btn.textContent;
        btn.textContent = '✔ 已提交';
        setTimeout(() => { btn.textContent = old; }, 2200);
      }
    });
  }

  /* 年份 */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
