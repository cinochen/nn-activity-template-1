/* ============================================================================
   activity-vote.js — 「选手评比：谁是年度最佳选手」
   ----------------------------------------------------------------------------
   本地可交互预览：不连接任何投票/任务服务，所有状态仅存在于页面内存中。
   设计规范见 assets/activity-vote.css 与 活动模板1设计规范.md。
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ 数据层 */

  /* 兜底卡面（无原画时）沿用「最强预言家」的战队色卡，保持同一赛事体系 */
  const TEAMS = {
    '4AM': { c1: '#FF6A4D', c2: '#7C1B10', edge: '#FFC2AE' },
    '17': { c1: '#FFB44A', c2: '#8A4A0E', edge: '#FFE2B4' },
    'PeRo': { c1: '#3ED8CD', c2: '#0B656B', edge: '#B9FFF7' },
    'NH': { c1: '#FFD966', c2: '#A87B10', edge: '#FFF0BE' },
    'Tianba': { c1: '#B98CFF', c2: '#4E2F92', edge: '#E4D4FF' },
    'WBG': { c1: '#63DCFF', c2: '#12618F', edge: '#C8F2FF' },
    'Tyloo': { c1: '#FF8A4F', c2: '#9B2A11', edge: '#FFD4B4' },
    'GenG': { c1: '#F3CB58', c2: '#6A5312', edge: '#FFF2C2' }
  };

  /* 年度最佳选手候选：英雄联盟英雄，卡面直接用英雄原画（纯图片，悬停放大）。
     image 指向本地 assets/vote-art，避免线上拉取第三方资源；
     换英雄时把新的原画放进同一目录并改这里即可。 */
  const PLAYERS = [
    { id: 'p1', name: '韦鲁斯', title: '惩戒之箭',   sub: '复仇之矢',   team: '艾欧尼亚',   mark: 'VA', no: '01', votes: 1286, image: 'assets/vote-art/Varus-splash.jpg' },
    { id: 'p2', name: '娜美',   title: '唤潮鲛姬',   sub: '潮汐之灵',   team: '比尔吉沃特', mark: 'NA', no: '02', votes: 1042, image: 'assets/vote-art/Nami-splash.jpg' },
    { id: 'p3', name: '烬',     title: '戏命师',     sub: '完美谢幕',   team: '艾欧尼亚',   mark: 'JH', no: '03', votes: 968,  image: 'assets/vote-art/Jhin-splash.jpg' },
    { id: 'p4', name: '拉克丝', title: '光辉女郎',   sub: '光之束缚',   team: '德玛西亚',   mark: 'LX', no: '04', votes: 874,  image: 'assets/vote-art/Lux-splash.jpg' },
    { id: 'p5', name: '亚索',   title: '疾风剑豪',   sub: '踏前斩',     team: '艾欧尼亚',   mark: 'YA', no: '05', votes: 712,  image: 'assets/vote-art/Yasuo-splash.jpg' },
    { id: 'p6', name: '卡莎',   title: '虚空之女',   sub: '虚空来袭',   team: '虚空之地',   mark: 'KA', no: '06', votes: 645,  image: 'assets/vote-art/Kaisa-splash.jpg' },
    { id: 'p7', name: '锤石',   title: '魂锁典狱长', sub: '死亡判决',   team: '暗影岛',     mark: 'TH', no: '07', votes: 528,  image: 'assets/vote-art/Thresh-splash.jpg' },
    { id: 'p8', name: '锐雯',   title: '放逐之刃',   sub: '折翼之舞',   team: '诺克萨斯',   mark: 'RI', no: '08', votes: 403,  image: 'assets/vote-art/Riven-splash.jpg' },
    { id: 'p9', name: '伊泽瑞尔', title: '探险家',   sub: '秘术射击',   team: '皮尔特沃夫', mark: 'EZ', no: '09', votes: 356,  image: 'assets/vote-art/Ezreal-splash.jpg' },
    { id: 'p10', name: '李青',  title: '盲僧',       sub: '神龙摆尾',   team: '艾欧尼亚',   mark: 'LS', no: '10', votes: 312,  image: 'assets/vote-art/LeeSin-splash.jpg' },
    { id: 'p11', name: '劫',    title: '影流之主',   sub: '死亡印记',   team: '艾欧尼亚',   mark: 'ZD', no: '11', votes: 268,  image: 'assets/vote-art/Zed-splash.jpg' },
    { id: 'p12', name: '金克丝', title: '暴走萝莉',   sub: '超级导弹',   team: '祖安',       mark: 'JX', no: '12', votes: 224,  image: 'assets/vote-art/Jinx-splash.jpg' },
    { id: 'p13', name: '盖伦',  title: '德玛西亚之力', sub: '德玛西亚正义', team: '德玛西亚', mark: 'GR', no: '13', votes: 181,  image: 'assets/vote-art/Garen-splash.jpg' },
    { id: 'p14', name: '阿狸',  title: '九尾妖狐',   sub: '魅惑妖术',   team: '艾欧尼亚',   mark: 'AH', no: '14', votes: 152,  image: 'assets/vote-art/Ahri-splash.jpg' },
    { id: 'p15', name: '薇恩',  title: '暗夜猎手',   sub: '圣银弩箭',   team: '德玛西亚',   mark: 'VN', no: '15', votes: 118,  image: 'assets/vote-art/Vayne-splash.jpg' },
    { id: 'p16', name: '德莱厄斯', title: '诺克萨斯之手', sub: '诺克萨斯断头台', team: '诺克萨斯', mark: 'DR', no: '16', votes: 87, image: 'assets/vote-art/Darius-splash.jpg' }
  ];

  const pad = n => String(n).padStart(2, '0');
  const fmt = n => Number(n).toLocaleString('en-US');

  /* ---------- 分享 ---------- */
  const SHARE_URL = 'http://test.nnplay.cn/e/0ziHy0';
  const SHARE_TAIL = ' #赛事投票';

  /* 每位选手的分享文案：只有【】里的名字随卡片变化，其余整段固定。
     若某位选手在后台有单独的展示名（如「惩戒之箭·韦鲁斯」），
     给他补 shareName 字段即可，缺省用 name。 */
  function shareText(player) {
    /* 分享名默认用「称号·名字」（如「惩戒之箭·韦鲁斯」），可用 shareName 覆盖 */
    const who = player.shareName ||
      (player.title ? player.title + '·' + player.name : player.name);
    return '🔥 赛事投票（英雄联盟英雄评选）火热进行中！我为【' + who +
      '】疯狂打call！TA目前暂未上榜，急需你的关键一票！点击链接投票助TA登顶：' +
      SHARE_URL + SHARE_TAIL;
    /* 例：我为【惩戒之箭·韦鲁斯】疯狂打call！…… */
  }

  /* 演示用“当下”：与竞猜模块同一条活动时间线 */
  const CLOCK = { base: new Date(2026, 8, 26, 19, 12, 0), started: Date.now() };
  const now = () => new Date(CLOCK.base.getTime() + (Date.now() - CLOCK.started));

  function stamp(d) {
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  /* 每次操作记录时间前进 3 分钟，保证列表时间递增 */
  let cursor = CLOCK.base.getTime();
  function nextStamp() {
    const next = Math.max(now().getTime(), cursor + 3 * 60000);
    cursor = next;
    return stamp(new Date(next));
  }

  /* 兑换汇率：每 1 票消耗多少积分（与弹窗「每票消耗」一致） */
  const POINTS_PER_TICKET = 1;

  const state = {
    /* 剩余票数：通过任务获得，每投一票消耗 1 张 */
    tickets: 8,
    /* 可用积分：用于「积分兑换」把积分换成赛事票 */
    points: 28255,
    /* 每人已投给我的票数：playerId -> number */
    voted: {},
    /* 投票记录 */
    records: [
      { time: '2026.09.25 21:14', player: '娜美', team: '唤潮鲛姬', count: 2, state: '已计入' },
      { time: '2026.09.24 20:36', player: '亚索', team: '疾风剑豪', count: 1, state: '已计入' },
      { time: '2026.09.23 19:52', player: '卡莎', team: '虚空之女', count: 1, state: '已计入' }
    ],
    /* 获票记录：任务产出的赛事票 */
    gains: [
      { time: '2026.09.26 10:02', source: '完成每日任务「每日吃鸡」', count: 2, state: '已到账' },
      { time: '2026.09.25 10:01', source: '完成每日任务「每日击杀」', count: 2, state: '已到账' },
      { time: '2026.09.24 20:18', source: '绑定游戏账号奖励',         count: 3, state: '已到账' },
      { time: '2026.09.24 09:58', source: '完成单次任务「下载客户端」', count: 1, state: '已到账' }
    ],
    /* 搜索关键词 */
    query: ''
  };

  /* 弹窗 / 提示 */
  const RECORDS_PAGE = { records: 4, gains: 4 };

  /* ------------------------------------------------------------------ 工具 */

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const playerOf = id => PLAYERS.find(p => p.id === id) || null;

  /* 分享图标：方框 + 右上箭头，与图文卡片右上角的分享语言一致 */
  const SHARE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M14 4h6v6"/><path d="M20 4 11 13"/>' +
    '<path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

  /* 卡面副标题：称号 · 招式，缺哪个就退化到另一个 */
  function subtitleOf(player) {
    const parts = [player.title, player.sub].filter(Boolean);
    return parts.length ? parts.join(' · ') : player.team;
  }

  /* 队徽：与竞猜模块同一套盾形语言，按选手名缩写生成 */
  function crest(player) {
    const t = TEAMS[player.team] || TEAMS['4AM'];
    const gid = 'vote-crest-' + player.id;
    const mark = player.mark;
    const size = mark.length >= 3 ? 18 : mark.length === 2 ? 26 : 34;
    return (
      '<svg viewBox="0 0 96 96" role="img" aria-label="' + esc(player.name) + ' 选手徽章">' +
      '<defs><linearGradient id="' + gid + '" x1="0.1" y1="0" x2="0.9" y2="1">' +
      '<stop offset="0" stop-color="' + t.c1 + '"/><stop offset="1" stop-color="' + t.c2 + '"/>' +
      '</linearGradient></defs>' +
      '<path d="M48 4 L87 20 V49 C87 70 70 84 48 92 C26 84 9 70 9 49 V20 Z" fill="url(#' + gid + ')" ' +
      'stroke="rgba(255,255,255,.30)" stroke-width="2"/>' +
      '<path d="M48 10 L81 24 V49 C81 66 66 78 48 85 C30 78 15 66 15 49 V24 Z" fill="none" ' +
      'stroke="rgba(10,5,2,.28)" stroke-width="2"/>' +
      '<path d="M30 30 H66" stroke="rgba(255,255,255,.42)" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="48" y="60" text-anchor="middle" font-family="MiSans VF, MiSans, sans-serif" ' +
      'font-size="' + size + '" font-weight="700" fill="#fff" letter-spacing="1">' + esc(mark) + '</text>' +
      '<path d="M33 70 L48 63 L63 70" fill="none" stroke="' + t.edge + '" stroke-width="3" ' +
      'stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------ 渲染 */

  const gridEl = document.getElementById('voteGrid');
  const emptyEl = document.getElementById('voteEmpty');
  const balanceEl = document.getElementById('voteTickets');
  const countEl = document.getElementById('voteCountHint');
  const searchEl = document.getElementById('voteSearch');
  const clearEl = document.getElementById('voteSearchClear');
  const toastEl = document.getElementById('voteToast');

  function visiblePlayers() {
    const q = state.query.trim().toLowerCase();
    if (!q) return PLAYERS;
    return PLAYERS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.title || '').toLowerCase().includes(q)
    );
  }

  /* 每人最多可投 MAX_PER_PLAYER 票；投满后按钮才变「已投票」 */
  const MAX_PER_PLAYER = 3;

  const mineOf = player => state.voted[player.id] || 0;

  /* 按钮文案：已投过 → 「已投 N 票 继续支持」；没余票 → 票数不足；其余 → 投票 */
  function btnLabel(player) {
    const mine = mineOf(player);
    if (mine >= MAX_PER_PLAYER) return '已投 ' + mine + ' 票 已投满';
    if (state.tickets <= 0) return '票数不足';
    if (mine > 0) return '已投 ' + mine + ' 票 继续支持';
    return '投票';
  }

  /* 只有投满或没有余票时才不可点；投过但仍有余量时可继续支持 */
  function btnDisabled(player) {
    return mineOf(player) >= MAX_PER_PLAYER || state.tickets <= 0;
  }

  /* 名次：按当前票数降序排，票数相同并列（同票同名次） */
  function rankOf(player) {
    const higher = PLAYERS.filter(p => p.votes > player.votes).length;
    return higher + 1;
  }

  function cardHTML(player) {
    const t = TEAMS[player.team] || TEAMS['4AM'];
    const mine = state.voted[player.id] || 0;
    const rank = rankOf(player);
    /* 卡面是纯图片：没有原画时才退回队色 + 徽章，避免出现空卡 */
    const art = player.image
      ? '<img class="vote-art-img" src="' + esc(player.image) + '" alt="' + esc(player.name) + ' 原画" decoding="async">'
      : '<span class="vote-spot" aria-hidden="true"></span>' +
        '<span class="vote-crest">' + crest(player) + '</span>';
    return '<article class="vote-card' + (mine ? ' is-voted' : '') + '"' +
        ' data-player-card="' + esc(player.id) + '"' +
        ' style="--c1:' + t.c1 + ';--c2:' + t.c2 + ';--edge:' + t.edge + '">' +
      '<div class="vote-art">' +
        art +
        '<span class="vote-rank">第 ' + rank + ' 名</span>' +
        '<button type="button" class="vote-share" data-vote-share="' + esc(player.id) + '"' +
          ' aria-label="分享并复制 ' + esc(player.name) + ' 的投票链接" title="分享">' +
          SHARE_ICON + '</button>' +
      '</div>' +
      '<div class="vote-info">' +
        '<h3 class="vote-name" title="' + esc(player.name) + '">' + esc(player.name) + '</h3>' +
        '<p class="vote-sub" title="' + esc(subtitleOf(player)) + '">' + esc(subtitleOf(player)) + '</p>' +
        '<div class="vote-stat"><b data-vote-count="' + esc(player.id) + '">' + fmt(player.votes) + '</b>' +
          '<small>票</small></div>' +
        '<button type="button" class="vote-btn' + (mine ? ' is-voted' : '') +
          '" data-vote="' + esc(player.id) + '"' +
          (btnDisabled(player) ? ' disabled' : '') +
          (mine ? ' aria-pressed="true"' : '') + '>' +
          btnLabel(player) +
        '</button>' +
      '</div>' +
    '</article>';
  }

  /* 默认只露三行：超过三行才加滚动（未超三行时保持自然高度，卡片不被压窄） */
  const VISIBLE_ROWS = 3;

  const scrollbarEl = document.getElementById('voteScrollbar');
  const thumbEl = document.getElementById('voteScrollThumb');

  /* 当前列数从实际排版读：桌面 4 列、H5 2 列，都由 CSS 决定，脚本不写死 */
  function columns() {
    const cols = getComputedStyle(gridEl).gridTemplateColumns;
    const n = cols.split(' ').filter(Boolean).length;
    return n > 0 ? n : 4;
  }

  function syncScrollable() {
    const cards = gridEl.querySelectorAll('.vote-card');
    const count = cards.length;
    if (count <= VISIBLE_ROWS * columns()) {
      gridEl.classList.remove('is-scrollable');
      gridEl.style.maxHeight = '';
      syncScrollbar();
      return;
    }
    gridEl.classList.add('is-scrollable');

    /* H5（窄画布）不套三行滚动：整页滚动更自然，也不和页面内嵌滚动抢手势。
       判断依据是画布宽度而不是 UA，桌面窄窗口仍按桌面规则走。 */
    const canvasW = parseFloat(getComputedStyle(document.getElementById('activity')).width) || 2560;
    if (canvasW < 1200) {
      gridEl.style.maxHeight = '';
      syncScrollbar();
      return;
    }

    /* 三行高度按卡片实测高度算，不写死像素：卡片高度若随内容变化也能贴合 */
    const cardH = cards[0].getBoundingClientRect().height;
    const gap = parseFloat(getComputedStyle(gridEl).rowGap) || 0;
    gridEl.style.maxHeight = (cardH * VISIBLE_ROWS + gap * (VISIBLE_ROWS - 1)) + 'px';
    syncScrollbar();
  }

  /* 自绘滚动条：轨道贴合网格高度，滑块按 scrollTop 同步 */
  function syncScrollbar() {
    if (!scrollbarEl || !thumbEl) return;
    /* 显隐交给 CSS（.vote-list:hover），这里只负责几何 */
    if (!gridEl.classList.contains('is-scrollable')) {
      scrollbarEl.hidden = true;
      return;
    }
    const viewH = gridEl.clientHeight;
    const totalH = gridEl.scrollHeight;
    if (totalH <= viewH) {
      scrollbarEl.hidden = true;
      return;
    }
    scrollbarEl.hidden = false;
    scrollbarEl.style.height = viewH + 'px';
    scrollbarEl.style.top = (gridEl.offsetTop) + 'px';
    const ratio = viewH / totalH;
    const thumbH = Math.max(36, Math.round(viewH * ratio));
    thumbEl.style.height = thumbH + 'px';
    const maxTop = viewH - thumbH;
    const scrollRatio = gridEl.scrollTop / Math.max(1, totalH - viewH);
    thumbEl.style.top = Math.round(maxTop * scrollRatio) + 'px';
  }

  function renderGrid() {
    const list = visiblePlayers();
    gridEl.innerHTML = list.map(cardHTML).join('');
    const listEl = gridEl.parentNode;
    if (listEl && listEl.classList.contains('vote-list')) listEl.hidden = list.length === 0;
    gridEl.hidden = list.length === 0;
    emptyEl.hidden = list.length > 0;
    syncScrollable();

    /* 搜索时给结果一个很轻的入场，避免大块内容硬切。
       动画用 fill-mode: both，结束后必须摘掉类，否则会一直压住 hover 位移。 */
    const cards = Array.prototype.slice.call(gridEl.querySelectorAll('.vote-card'));
    cards.forEach((el, i) => {
      el.style.animationDelay = Math.min(i * 40, 200) + 'ms';
      el.classList.add('is-in');
    });
    window.setTimeout(() => {
      cards.forEach(el => {
        el.classList.remove('is-in');
        el.style.animationDelay = '';
      });
    }, 900);

    updateCountHint();
  }

  function updateCountHint() {
    if (!countEl) return;
    const q = state.query.trim();
    countEl.innerHTML = q
      ? '搜索到 <b>' + visiblePlayers().length + '</b> 位选手'
      : '共 <b>' + PLAYERS.length + '</b> 位候选选手';
  }

  function renderBalance() {
    if (balanceEl) balanceEl.textContent = state.tickets;
    /* 只为「还没投过的人」更新按钮：投过的永远停在「已投票」 */
    gridEl.querySelectorAll('[data-vote]').forEach(btn => {
      const player = playerOf(btn.dataset.vote);
      if (!player) return;
      btn.textContent = btnLabel(player);
      btn.disabled = btnDisabled(player);
      btn.classList.toggle('is-voted', (state.voted[player.id] || 0) > 0);
    });
  }

  /* 单卡局部更新：不整表重绘，保证动画与滚动位置稳定 */
  function bumpCard(player) {
    const card = gridEl.querySelector('[data-player-card="' + player.id + '"]');
    if (!card) return;
    const countNode = card.querySelector('[data-vote-count]');
    const mine = state.voted[player.id] || 0;
    if (countNode) countNode.textContent = fmt(player.votes);
    card.classList.add('is-voted');
    /* 票数变了名次可能跟着变，卡片上的「第 x 名」重算 */
    const rank = rankOf(player);
    const rankEl = card.querySelector('.vote-rank');
    if (rankEl) rankEl.textContent = '第 ' + rank + ' 名';
    const btn = card.querySelector('[data-vote]');
    if (btn) {
      btn.textContent = btnLabel(player);
      btn.disabled = btnDisabled(player);
      btn.classList.toggle('is-voted', mine > 0);
      btn.setAttribute('aria-pressed', mine ? 'true' : 'false');
    }
    card.classList.remove('is-voted');
    void card.offsetWidth;
    card.classList.add('is-voted');
  }

  /* ------------------------------------------------------------------ 投票 */

  let toastTimer = 0;
  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* 复制到剪贴板：优先 Clipboard API（需 https/localhost），
     受限时退回 textarea + execCommand，保证 file:// 预览下也能用 */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      /* writeText 成功时 resolve 的是 undefined，必须显式转成 true，
         否则会被当成「复制失败」 */
      return navigator.clipboard.writeText(text).then(() => true, () => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
    document.body.appendChild(area);
    const ok = (() => {
      try {
        area.select();
        area.setSelectionRange(0, text.length);
        return document.execCommand('copy');
      } catch (e) {
        return false;
      } finally {
        document.body.removeChild(area);
      }
    })();
    return ok;
  }

  function share(playerId) {
    const player = playerOf(playerId);
    if (!player) return;
    const text = shareText(player);
    Promise.resolve(copyText(text)).then(ok => {
      showToast(ok ? '分享链接已复制到剪切板' : '复制失败，请手动长按复制链接');
    });
  }

  /* ---------------- 积分兑换弹窗 ---------------- */

  const exchangeDialog = document.getElementById('voteExchangeDialog');
  const exchangeEls = {
    points: document.getElementById('exchangePoints'),
    count: document.getElementById('exchangeCount'),
    countInline: document.getElementById('exchangeCountInline'),
    costInline: document.getElementById('exchangeCostInline'),
    confirm: document.getElementById('exchangeConfirm'),
  };

  /* 单次兑换上限：一次最多换 99 票，同时不超过可用积分 */
  const MAX_EXCHANGE = 99;

  const exchangePick = () => {
    const n = Number(exchangeEls.count && exchangeEls.count.value);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
  };

  const exchangeCap = () => Math.max(1, Math.min(MAX_EXCHANGE, Math.floor(state.points / POINTS_PER_TICKET)));

  function syncExchange() {
    if (exchangeEls.points) exchangeEls.points.textContent = fmt(state.points);
    const cap = exchangeCap();
    const pick = Math.min(Math.max(exchangePick(), 1), cap);
    if (exchangeEls.count) exchangeEls.count.value = String(pick);
    if (exchangeEls.countInline) exchangeEls.countInline.textContent = pick;
    if (exchangeEls.costInline) exchangeEls.costInline.textContent = fmt(pick * POINTS_PER_TICKET);
    const minus = exchangeDialog.querySelector('[data-exchange-step="-1"]');
    const plus = exchangeDialog.querySelector('[data-exchange-step="1"]');
    if (minus) minus.disabled = pick <= 1;
    if (plus) plus.disabled = pick >= cap;
    if (exchangeEls.confirm) {
      const cost = pick * POINTS_PER_TICKET;
      exchangeEls.confirm.disabled = cost > state.points;
      exchangeEls.confirm.textContent = '确认兑换';
    }
  }

  function openExchange() {
    if (exchangeEls.count) exchangeEls.count.value = '1';
    syncExchange();
    if (exchangeDialog.showModal) exchangeDialog.showModal(); else exchangeDialog.setAttribute('open', '');
  }

  function closeExchange() {
    if (exchangeDialog.close) exchangeDialog.close(); else exchangeDialog.removeAttribute('open');
  }

  function confirmExchange() {
    const pick = Math.min(Math.max(exchangePick(), 1), exchangeCap());
    const cost = pick * POINTS_PER_TICKET;
    if (cost > state.points) {
      showToast('可用积分不足，无法兑换');
      return;
    }
    state.points -= cost;
    state.tickets += pick;
    /* 兑换出来的票也是「获票」，记进获票记录 */
    state.gains.unshift({
      time: nextStamp(),
      source: '积分兑换（消耗 ' + fmt(cost) + ' 积分）',
      count: pick,
      state: '已到账'
    });
    closeExchange();
    renderBalance();
    renderGrid();
    layout();
    if (gainsDialog && gainsDialog.open) renderGains();
    showToast('兑换成功，已获得 ' + pick + ' 张赛事票');
  }

  /* ---------------- 投票弹窗 ---------------- */

  const voteDialog = document.getElementById('voteDialog');
  const voteEls = {
    avatar: document.getElementById('voteDialogAvatar'),
    name: document.getElementById('voteDialogName'),
    mine: document.getElementById('voteDialogMine'),
    left: document.getElementById('voteDialogLeft'),
    input: document.getElementById('voteStepperInput'),
    confirm: document.getElementById('voteConfirm'),
  };
  /* 弹窗里待确认的选手与票数 */
  let pendingVote = null;

  /* 单次最多可投的票数：每人最多 3 票，同时不超过剩余票数 */
  function maxPick(player) {
    const already = state.voted[player.id] || 0;
    return Math.max(0, Math.min(MAX_PER_PLAYER - already, state.tickets));
  }

  function currentPick() {
    const n = Number(voteEls.input && voteEls.input.value);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
  }

  function syncVoteDialog() {
    if (!pendingVote) return;
    const { player } = pendingVote;
    const cap = maxPick(player);
    const pick = Math.min(Math.max(currentPick(), 1), Math.max(cap, 1));
    if (voteEls.input) voteEls.input.value = String(pick);
    if (voteEls.mine) voteEls.mine.textContent = state.voted[player.id] || 0;
    if (voteEls.left) voteEls.left.textContent = state.tickets;
    if (voteEls.name) voteEls.name.textContent = player.name;
    if (voteEls.avatar) {
      /* 头像是背景图而不是 <img>：没有原画时只留浅灰占位块，不会出现破图 */
      voteEls.avatar.style.backgroundImage = player.image
        ? 'url("' + player.image.replace(/"/g, '%22') + '")'
        : 'none';
      voteEls.avatar.classList.toggle('is-empty', !player.image);
      voteEls.avatar.setAttribute('aria-label', player.name);
    }
    const minus = voteDialog.querySelector('[data-vote-step="-1"]');
    const plus = voteDialog.querySelector('[data-vote-step="1"]');
    if (minus) minus.disabled = pick <= 1;
    if (plus) plus.disabled = pick >= cap;
    if (voteEls.confirm) {
      voteEls.confirm.textContent = '确定投' + pick + '票';
      voteEls.confirm.disabled = cap <= 0;
    }
    pendingVote.pick = pick;
  }

  function openVoteDialog(playerId) {
    const player = playerOf(playerId);
    if (!player) return;
    if (state.tickets <= 0) {
      showToast('票数不足，完成任务即可获得更多赛事票');
      return;
    }
    if ((state.voted[player.id] || 0) >= MAX_PER_PLAYER) {
      showToast('每位选手最多可投 ' + MAX_PER_PLAYER + ' 票');
      return;
    }
    pendingVote = { player, pick: 1 };
    if (voteEls.input) voteEls.input.value = '1';
    syncVoteDialog();
    if (voteDialog.showModal) voteDialog.showModal(); else voteDialog.setAttribute('open', '');
  }

  function closeVoteDialog() {
    pendingVote = null;
    if (voteDialog.close) voteDialog.close(); else voteDialog.removeAttribute('open');
  }

  /* 真正扣票入账 */
  function commitVote(player, pick) {
    const n = Math.min(Math.max(1, Math.floor(pick)), state.tickets);
    state.tickets -= n;
    player.votes += n;
    state.voted[player.id] = (state.voted[player.id] || 0) + n;
    state.records.unshift({
      time: nextStamp(), player: player.name, team: player.title || '', count: n, state: '已计入'
    });
    bumpCard(player);
    renderBalance();
    if (recordsDialog && recordsDialog.open) renderRecords();
    /* 已投满或没有余票时重绘，把按钮切到「已投满 / 票数不足」 */
    if (state.tickets === 0 || (state.voted[player.id] || 0) >= MAX_PER_PLAYER) renderGrid();
    showToast('投票成功，你已为 ' + player.name + ' 投出 ' + n + ' 票');
  }

  /* 兼容外部直接调用的旧入口 */
  function vote(playerId, pick) {
    const player = playerOf(playerId);
    if (!player) return;
    if ((state.voted[playerId] || 0) >= MAX_PER_PLAYER) {
      showToast('每位选手最多可投 ' + MAX_PER_PLAYER + ' 票，你已为 ' + player.name + ' 投满');
      return;
    }
    if (state.tickets <= 0) {
      showToast('票数不足，完成任务即可获得更多赛事票');
      return;
    }
    commitVote(player, pick || 1);
  }

  /* ------------------------------------------------------------------ 记录 */

  const recordsDialog = document.getElementById('voteRecordsDialog');
  const recordsList = document.getElementById('voteRecordsList');
  const recordsMore = document.getElementById('voteRecordsMore');
  const gainsDialog = document.getElementById('voteGainsDialog');
  const gainsList = document.getElementById('voteGainsList');
  const gainsMore = document.getElementById('voteGainsMore');
  const gainsSummary = document.getElementById('voteGainsSummary');

  function recordRow(rec) {
    return '<li class="records-row">' +
      '<span class="rec-time">' + esc(rec.time) + '</span>' +
      '<span class="vote-rec-name">' + (rec.team ? '<span class="vote-rec-team">' + esc(rec.team) + '</span>' : '') +
        '<b>' + esc(rec.player) + '</b></span>' +
      '<span class="vote-rec-count">' + rec.count + ' 票</span>' +
      '<span class="rec-reward"><span class="vote-rec-state">' + esc(rec.state) + '</span></span>' +
    '</li>';
  }

  function renderRecords() {
    const total = state.records.length;
    recordsList.innerHTML = total
      ? state.records.map(recordRow).join('')
      : '<li class="records-empty">还没有投票记录，为心中的年度最佳选手投出第一票吧</li>';
    if (recordsMore) recordsMore.hidden = total === 0;
  }

  function gainRow(rec) {
    return '<li class="records-row">' +
      '<span class="rec-time">' + esc(rec.time) + '</span>' +
      '<span class="vote-rec-name"><b>' + esc(rec.source) + '</b></span>' +
      '<span class="vote-rec-count is-gain">+' + rec.count + ' 票</span>' +
      '<span class="rec-reward"><span class="vote-rec-state">' + esc(rec.state) + '</span></span>' +
    '</li>';
  }

  function renderGains() {
    const total = state.gains.length;
    gainsList.innerHTML = total
      ? state.gains.map(gainRow).join('')
      : '<li class="records-empty">还没有获得赛事票，完成任务即可获得</li>';
    if (gainsMore) gainsMore.hidden = total === 0;
    if (gainsSummary) {
      const sum = state.gains.reduce((n, g) => n + g.count, 0);
      gainsSummary.innerHTML = '活动期间累计获得 <b>' + sum + ' 票</b>，当前剩余 <b>' +
        state.tickets + ' 票</b>，投票记录可在「投票记录」中查看。';
    }
  }

  function openDialog(el) {
    if (!el) return;
    if (el.showModal) el.showModal(); else el.setAttribute('open', '');
  }

  function closeDialog(el) {
    if (!el) return;
    if (el.close) el.close(); else el.removeAttribute('open');
  }

  /* ---------- 规则说明 ---------- */

  const rulesDialog = document.getElementById('voteRulesDialog');
  const rulesBody = document.getElementById('voteRulesBody');

  const RULES = [
    {
      title: '参与方式',
      body: '活动期间，通过完成活动任务获得「赛事票」，使用赛事票为心中的年度最佳选手投票。' +
        '每投出 1 票消耗 1 张赛事票，每位选手最多可投 ' + MAX_PER_PLAYER + ' 票，投票后不可撤回。'
    },
    {
      title: '投票对象',
      body: '本次评比共有 ' + PLAYERS.length + ' 位候选英雄，均为本期赛事候选。' +
        '可在列表上方的搜索框中输入英雄名称或称号快速定位。'
    },
    {
      title: '票数获取',
      body: '完成每日任务可获得 2 张赛事票，完成单次任务可获得 1 张，绑定游戏账号额外获得 3 张。' +
        '所有赛事票的到账明细可在「获票记录」中查看。'
    },
    {
      title: '评比结果',
      body: '投票结束后，得票最高的英雄将获得「年度最佳选手」称号，并获得赛事专属展示资源。' +
        '最终结果以官方公告为准。'
    },
    {
      title: '其它说明',
      body: '同一账号异常投票（含多账号、脚本、刷票等）将取消全部票数并取消评奖资格；' +
        '活动最终解释权归 NN 所有。'
    }
  ];

  RULES.forEach((item, i) => {
    const section = document.createElement('section');
    section.className = 'rule-item';
    const h = document.createElement('h3');
    const num = document.createElement('span');
    num.textContent = String(i + 1);
    h.appendChild(num);
    h.appendChild(document.createTextNode(item.title));
    const p = document.createElement('p');
    p.textContent = item.body;
    section.appendChild(h);
    section.appendChild(p);
    rulesBody.appendChild(section);
  });

  /* ------------------------------------------------------------------ 事件 */

  gridEl.addEventListener('click', event => {
    /* 先拦分享按钮：它在卡面里，不能被当成投票 */
    const shareBtn = event.target.closest('[data-vote-share]');
    if (shareBtn) {
      event.preventDefault();
      share(shareBtn.dataset.voteShare);
      return;
    }
    const btn = event.target.closest('[data-vote]');
    if (!btn || btn.disabled) return;
    openVoteDialog(btn.dataset.vote);
  });

  /* ---------- 积分兑换弹窗交互 ---------- */
  document.querySelectorAll('[data-vote-exchange]').forEach(btn => {
    btn.addEventListener('click', openExchange);
  });

  exchangeDialog.addEventListener('click', event => {
    if (event.target === exchangeDialog) { closeExchange(); return; }
    if (event.target.closest('[data-exchange-cancel]')) { closeExchange(); return; }
    const step = event.target.closest('[data-exchange-step]');
    if (step && !step.disabled) {
      const next = exchangePick() + Number(step.dataset.exchangeStep);
      if (exchangeEls.count) exchangeEls.count.value = String(next);
      syncExchange();
      return;
    }
    if (event.target.closest('[data-exchange-confirm]')) confirmExchange();
  });

  /* ---------- 弹窗交互 ---------- */
  voteDialog.addEventListener('click', event => {
    if (event.target === voteDialog) { closeVoteDialog(); return; }
    const cancel = event.target.closest('[data-vote-cancel]');
    if (cancel) { closeVoteDialog(); return; }
    const step = event.target.closest('[data-vote-step]');
    if (step && !step.disabled) {
      const next = currentPick() + Number(step.dataset.voteStep);
      if (voteEls.input) voteEls.input.value = String(next);
      syncVoteDialog();
      return;
    }
    const confirm = event.target.closest('[data-vote-confirm]');
    if (confirm && !confirm.disabled && pendingVote) {
      const { player, pick } = pendingVote;
      closeVoteDialog();
      commitVote(player, pick);
    }
  });

  /* Esc 关闭（method=dialog 的默认行为）也要清掉待确认状态 */
  voteDialog.addEventListener('close', () => { pendingVote = null; });

  if (searchEl) {
    searchEl.addEventListener('input', () => {
      state.query = searchEl.value;
      if (clearEl) clearEl.hidden = state.query.length === 0;
      renderGrid();
      layout();
    });
    searchEl.addEventListener('keydown', event => {
      if (event.key === 'Escape' && searchEl.value) {
        searchEl.value = '';
        state.query = '';
        if (clearEl) clearEl.hidden = true;
        renderGrid();
        layout();
      }
    });
  }

  if (clearEl) {
    clearEl.addEventListener('click', () => {
      if (searchEl) searchEl.value = '';
      state.query = '';
      clearEl.hidden = true;
      renderGrid();
      layout();
      if (searchEl) searchEl.focus();
    });
  }

  document.querySelectorAll('[data-vote-records]').forEach(btn => {
    btn.addEventListener('click', () => { renderRecords(); openDialog(recordsDialog); });
  });
  document.querySelectorAll('[data-vote-gains]').forEach(btn => {
    btn.addEventListener('click', () => { renderGains(); openDialog(gainsDialog); });
  });
  document.querySelectorAll('[data-vote-rules]').forEach(btn => {
    btn.addEventListener('click', () => openDialog(rulesDialog));
  });
  document.querySelectorAll('[data-vote-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('dialog') && closeDialog(btn.closest('dialog'));
    });
  });
  [recordsDialog, gainsDialog, rulesDialog].forEach(el => {
    if (!el) return;
    el.addEventListener('click', event => {
      if (event.target === el) closeDialog(el);
    });
  });

  /* ------------------------------------------------------------------ 舞台 */

  function layout() {
    const main = document.getElementById('activity');
    const viewport = document.getElementById('viewport');
    const content = document.querySelector('.content');
    const footer = document.querySelector('.page-footer');
    if (!main || !content || !footer) return;

    const contentBottom = content.offsetTop + content.offsetHeight;
    const footerTop = Math.round(contentBottom + 120);
    footer.style.top = footerTop + 'px';
    /* 舞台高度到页脚底边为止，页脚下方不留空白 */
    const stageHeight = footerTop + footer.offsetHeight;
    main.style.height = stageHeight + 'px';

    /* 画布宽度从 CSS 读：桌面 2560，H5 为 375 原生宽 */
    const canvasW = parseFloat(getComputedStyle(main).width) || 2560;
    /* 用 clientWidth 而不是 innerWidth：后者含滚动条宽度，
       桌面/移动上有 15px 左右差异，会让画布被裁切 */
    const viewW = document.documentElement.clientWidth || window.innerWidth;
    /* H5：画布随视口铺满，不做整体缩放 */
    const isMobile = canvasW <= 768;
    const scale = isMobile ? 1 : Math.min(1, viewW / canvasW);
    main.style.transform = isMobile ? 'none' : 'scale(' + scale + ')';
    viewport.style.height = (stageHeight * scale) + 'px';
  }

  /* 卡面图片解码完成后重算一次舞台高度：图片是定高裁切，
     这条只是兜住极少数解码晚于首屏测量的情况 */
  function watchArt() {
    const imgs = gridEl.querySelectorAll('.vote-art-img');
    let pending = imgs.length;
    if (!pending) { layout(); return; }
    imgs.forEach(img => {
      const done = () => {
        pending -= 1;
        if (pending <= 0) { syncScrollable(); layout(); }
      };
      if (img.complete && img.naturalWidth) done();
      else {
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      }
    });
  }

  renderGrid();
  renderBalance();
  watchArt();
  layout();
  window.addEventListener('resize', syncScrollable);
  gridEl.addEventListener('scroll', syncScrollbar, { passive: true });
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  window.votePreview = { state, PLAYERS, RULES, renderGrid, layout, vote };
})();
