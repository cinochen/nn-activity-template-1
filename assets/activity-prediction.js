/* ============================================================================
   activity-prediction.js — 「最强预言家：赛事竞猜赢海量积分」
   ----------------------------------------------------------------------------
   本地可交互预览：不连接任何积分/竞猜服务，所有状态仅存在于页面内存中。
   设计规范见 assets/activity-prediction.css 与 活动模板1设计规范.md。
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ 数据层 */

  /* 演示用“当下”：以活动时间线为起点，随页面打开时长真实走秒 */
  const CLOCK = { base: new Date(2026, 8, 26, 19, 12, 0), started: Date.now(), step: 7 };
  const now = () => new Date(CLOCK.base.getTime() + (Date.now() - CLOCK.started));
  const pad = n => String(n).padStart(2, '0');

  function stamp(d) {
    return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  /* 每次参与竞猜，记录时间前进 7 分钟，保证列表时间递增 */
  let cursor = CLOCK.base.getTime();
  function nextStamp() {
    const next = Math.max(now().getTime(), cursor + CLOCK.step * 60000);
    cursor = next;
    return stamp(new Date(next));
  }

  const TEAMS = {
    '4AM': { name: '4AM', full: 'Four Angry Men', mark: '4AM', c1: '#FF6A4D', c2: '#7C1B10', edge: '#FFC2AE' },
    '17': { name: '17', full: '17GAMING', mark: '17', c1: '#FFB44A', c2: '#8A4A0E', edge: '#FFE2B4' },
    'PeRo': { name: 'PeRo', full: 'Petrichor Road', mark: 'P', c1: '#3ED8CD', c2: '#0B656B', edge: '#B9FFF7' },
    'NH': { name: 'NH', full: 'NewHappy', mark: 'NH', c1: '#FFD966', c2: '#A87B10', edge: '#FFF0BE' },
    'Tianba': { name: 'Tianba', full: 'Tianba', mark: 'TB', c1: '#B98CFF', c2: '#4E2F92', edge: '#E4D4FF' },
    'WBG': { name: 'WBG', full: 'Weibo Gaming', mark: 'WBG', c1: '#63DCFF', c2: '#12618F', edge: '#C8F2FF' },
    'Tyloo': { name: 'Tyloo', full: 'Tyloo', mark: 'TY', c1: '#FF8A4F', c2: '#9B2A11', edge: '#FFD4B4' },
    'GenG': { name: 'Gen.G', full: 'Gen.G', mark: 'GG', c1: '#F3CB58', c2: '#6A5312', edge: '#FFF2C2' },
    'DNW': { name: 'DNW', full: 'Danawa e-sports', mark: 'DN', c1: '#5AC8FA', c2: '#0F4C81', edge: '#CDEBFF' },
    'SQ': { name: 'SQ', full: 'Soniqs', mark: 'SQ', c1: '#FF7A9C', c2: '#8A1235', edge: '#FFD0DB' },
    'CES': { name: 'CES', full: 'CERBERUS Esports', mark: 'CES', c1: '#FFA53D', c2: '#7A3A05', edge: '#FFE0BB' },
    'KRG': { name: 'KRG', full: 'Korea Global', mark: 'KR', c1: '#8FE388', c2: '#1F6B2A', edge: '#D6FFCF' }
  };

  /* 各题每支战队的实时参与数据：votes 人数，pct 占比。
     实际接入时由服务端下发，这里用于预览。 */
  const STATS = {
    'playin-1': {
      '4AM': { votes: 1820, pct: 21 },
      '17': { votes: 1246, pct: 14 },
      'PeRo': { votes: 1523, pct: 17 },
      'NH': { votes: 692, pct: 8 },
      'Tianba': { votes: 485, pct: 6 },
      'WBG': { votes: 623, pct: 7 },
      'Tyloo': { votes: 346, pct: 4 },
      'GenG': { votes: 208, pct: 2 },
      'DNW': { votes: 712, pct: 8 },
      'SQ': { votes: 415, pct: 5 },
      'CES': { votes: 389, pct: 4 },
      'KRG': { votes: 296, pct: 3 }
    },
    'playin-2': {
      '4AM': { votes: 902, pct: 12 },
      '17': { votes: 1508, pct: 20 },
      'PeRo': { votes: 1204, pct: 16 },
      'NH': { votes: 662, pct: 9 },
      'Tianba': { votes: 482, pct: 6 },
      'WBG': { votes: 603, pct: 8 },
      'Tyloo': { votes: 361, pct: 5 },
      'GenG': { votes: 302, pct: 4 },
      'DNW': { votes: 540, pct: 7 },
      'SQ': { votes: 458, pct: 6 },
      'CES': { votes: 377, pct: 5 },
      'KRG': { votes: 148, pct: 2 }
    },
    'playin-3': {
      '4AM': { votes: 1105, pct: 15 },
      '17': { votes: 988, pct: 13 },
      'PeRo': { votes: 1740, pct: 24 },
      'NH': { votes: 520, pct: 7 },
      'Tianba': { votes: 410, pct: 6 },
      'WBG': { votes: 580, pct: 8 },
      'Tyloo': { votes: 290, pct: 4 },
      'GenG': { votes: 175, pct: 2 },
      'DNW': { votes: 602, pct: 8 },
      'SQ': { votes: 395, pct: 5 },
      'CES': { votes: 330, pct: 5 },
      'KRG': { votes: 206, pct: 3 }
    },
    'swiss-1': {
      '4AM': { votes: 2415, pct: 24 },
      '17': { votes: 1908, pct: 19 },
      'PeRo': { votes: 2210, pct: 22 },
      'NH': { votes: 804, pct: 8 },
      'Tianba': { votes: 603, pct: 6 },
      'WBG': { votes: 1005, pct: 10 },
      'Tyloo': { votes: 503, pct: 5 },
      'GenG': { votes: 604, pct: 6 }
    },
    'swiss-2': {
      '4AM': { votes: 2010, pct: 22 },
      '17': { votes: 1830, pct: 20 },
      'PeRo': { votes: 1930, pct: 21 },
      'NH': { votes: 740, pct: 8 },
      'Tianba': { votes: 560, pct: 6 },
      'WBG': { votes: 1090, pct: 12 },
      'Tyloo': { votes: 460, pct: 5 },
      'GenG': { votes: 550, pct: 6 }
    },
    'semifinal-1': {
      '4AM': { votes: 3120, pct: 31 },
      '17': { votes: 2210, pct: 22 },
      'PeRo': { votes: 2810, pct: 28 },
      'NH': { votes: 1910, pct: 19 }
    },
    'semifinal-2': {
      '4AM': { votes: 2400, pct: 26 },
      '17': { votes: 2760, pct: 30 },
      'PeRo': { votes: 2320, pct: 25 },
      'NH': { votes: 1760, pct: 19 }
    },
    'final-1': {
      '4AM': { votes: 4280, pct: 54 },
      '17': { votes: 3650, pct: 46 }
    }
  };

  /* 某题某队的参与数据，缺失时给 0 兜底。
     界面当前只展示 pct；votes 作为原始人数保留，便于后续扩展 */ 
  function statOf(itemId, teamKey) {
    const s = (STATS[itemId] || {})[teamKey];
    return s || { votes: 0, pct: 0 };
  }

  /* 每个分类（场次）下可以有多道竞猜题；题与题之间用左右箭头切换。
     每题有独立的 id（用于参与记录、正确答案、参与数据）。 */
  const ROUNDS = [
    {
      id: 'playin',
      name: '入围赛',
      full: '入围赛竞猜',
      multiplier: 1.5,
      cost: 100,
      items: [
        {
          id: 'playin-1',
          short: '首日吃鸡',
          question: '入围赛首日，哪支战队能率先吃鸡？',
          hint: '每场竞猜独立结算，参与后结果不可修改',
          teams: ['4AM', '17', 'PeRo', 'NH', 'Tianba', 'WBG', 'Tyloo', 'GenG', 'DNW', 'SQ', 'CES', 'KRG']
        },
        {
          id: 'playin-2',
          short: '首日最高淘汰',
          question: '入围赛首日，哪支战队能拿下最高淘汰数？',
          hint: '以官方赛后数据面板为准',
          teams: ['4AM', '17', 'PeRo', 'NH', 'Tianba', 'WBG', 'Tyloo', 'GenG', 'DNW', 'SQ', 'CES', 'KRG']
        },
        {
          id: 'playin-3',
          short: '首日满编进圈',
          question: '入围赛首日，哪支战队能满编进入决赛圈？',
          hint: '满编指决赛圈内 4 人全部存活',
          teams: ['4AM', '17', 'PeRo', 'NH', 'Tianba', 'WBG', 'Tyloo', 'GenG', 'DNW', 'SQ', 'CES', 'KRG']
        }
      ]
    },
    {
      id: 'swiss',
      name: '瑞士轮',
      full: '瑞士轮竞猜',
      multiplier: 1.5,
      cost: 100,
      items: [
        {
          id: 'swiss-1',
          short: '首日吃鸡',
          question: '瑞士轮首日，哪支战队能率先吃鸡？',
          hint: '每场竞猜独立结算，参与后结果不可修改',
          teams: ['4AM', '17', 'PeRo', 'NH', 'Tianba', 'WBG', 'Tyloo', 'GenG']
        },
        {
          id: 'swiss-2',
          short: '首日出线',
          question: '瑞士轮首日，哪支战队能率先拿到出线名额？',
          hint: '按三胜出线规则判定',
          teams: ['4AM', '17', 'PeRo', 'NH', 'Tianba', 'WBG', 'Tyloo', 'GenG']
        }
      ]
    },
    {
      id: 'semifinal',
      name: '四强',
      full: '四强竞猜',
      multiplier: 2,
      cost: 100,
      items: [
        {
          id: 'semifinal-1',
          short: '率先晋级',
          question: '四强赛，哪支战队能率先晋级决赛？',
          hint: '四强席位已定，竞猜按晋级结果结算',
          teams: ['4AM', '17', 'PeRo', 'NH']
        },
        {
          id: 'semifinal-2',
          short: '单局最高分',
          question: '四强赛，哪支战队能拿下单局最高积分？',
          hint: '单局积分含排名分与淘汰分',
          teams: ['4AM', '17', 'PeRo', 'NH']
        }
      ]
    },
    {
      id: 'final',
      name: '决赛',
      full: '决赛竞猜',
      multiplier: 3,
      cost: 100,
      items: [
        {
          id: 'final-1',
          short: '冠军',
          question: '总决赛，哪支战队能捧起冠军奖杯？',
          hint: '决赛按最终排名结算，猜中即得冠军倍率积分',
          teams: ['4AM', '17']
        }
      ]
    }
  ];

  const state = {
    balance: 5000,
    roundId: 'swiss',
    /* 每个分类当前停留在第几题 */
    slide: { playin: 0, swiss: 0, semifinal: 0, final: 0 },
    /* 按题 id 记录用户已参与的战队 */
    bets: {
      'playin-1': { team: '4AM', time: '2026.09.23 19:42', cost: 100, multiplier: 1.5 }
    },
    /* 按题 id 记录已结算的正确答案 */
    results: {
      'playin-1': 'PeRo'
    },
    records: [
      { time: '2026.09.23 19:42', round: '入围赛竞猜', question: '入围赛首日，哪支战队能率先吃鸡？', team: '4AM', cost: 100, reward: 0, state: 'lost' },
      { time: '2026.09.22 21:06', round: '入围赛竞猜', question: '入围赛第三日，哪支战队能拿下最高淘汰数？', team: 'Tianba', cost: 100, reward: 150, state: 'won' },
      { time: '2026.09.21 20:24', round: '入围赛竞猜', question: '入围赛第二日，哪支战队能满编进入决赛圈？', team: 'WBG', cost: 100, reward: 0, state: 'lost' },
      { time: '2026.09.20 19:58', round: '入围赛竞猜', question: '入围赛揭幕战，哪支战队能拿下首胜？', team: '17', cost: 100, reward: 150, state: 'won' }
    ]
  };

  /* ---------- 分类 / 单题 的取值助手 ---------- */
  const roundOf = id => ROUNDS.find(r => r.id === id);

  /* 某分类下的题目列表 */
  function itemsOf(rid) {
    const r = roundOf(rid);
    return (r && r.items) || [];
  }

  /* 某分类当前停留的题（索引越界时收敛到合法范围） */
  function currentItem(rid) {
    const list = itemsOf(rid);
    if (!list.length) return null;
    const i = Math.min(Math.max(state.slide[rid] || 0, 0), list.length - 1);
    return list[i];
  }

  /* 当前题在分类内的序号信息 */
  function slideInfo(rid) {
    const list = itemsOf(rid);
    const i = Math.min(Math.max(state.slide[rid] || 0, 0), Math.max(list.length - 1, 0));
    return { index: i, total: list.length, hasPrev: i > 0, hasNext: i < list.length - 1 };
  }

  /* 状态文案
     · 未到开赛时间            → 待开始
     · 开赛中、未参与          → 可参与
     · 开赛中、已参与          → 待结算（等结果）
     · 已过截止时间、已参与    → 待结算（封盘后等结算）
     · 已过截止时间、未参与    → 已封盘（不能再参与）
     · 已出正确答案            → 已中奖 / 未猜中 */
  const STATE_TEXT = {
    upcoming: '待开始',
    open: '可参与',
    pending: '待结算',
    sealed: '已封盘',
    won: '已中奖',
    lost: '未猜中'
  };

  /* 场次是否已出结果（有正确答案且过截止时间） */
  function resultOf(id) {
    return (state.results && state.results[id]) || null;
  }

  /* 每道题的开猜 / 截止时刻。卡片头的时间与状态都由它推导：
       now < start          → 待开始，显示「… 开始」
       start ≤ now < end    → 可参与；已参与的显示「… 截止」+ 待结算
       now ≥ end            → 已封盘（已参与的仍为待结算，等结果） */
  const WINDOWS = {
    'playin-1': { start: new Date(2026, 8, 20, 20, 0), end: new Date(2026, 8, 23, 20, 0) },
    'playin-2': { start: new Date(2026, 8, 20, 20, 0), end: new Date(2026, 8, 23, 20, 0) },
    'playin-3': { start: new Date(2026, 8, 20, 20, 0), end: new Date(2026, 8, 23, 20, 0) },
    'swiss-1': { start: new Date(2026, 8, 24, 20, 0), end: new Date(2026, 8, 26, 20, 0) },
    'swiss-2': { start: new Date(2026, 8, 24, 20, 0), end: new Date(2026, 8, 26, 20, 0) },
    'semifinal-1': { start: new Date(2026, 9, 1, 20, 0), end: new Date(2026, 9, 3, 20, 0) },
    'semifinal-2': { start: new Date(2026, 9, 1, 20, 0), end: new Date(2026, 9, 3, 20, 0) },
    'final-1': { start: new Date(2026, 9, 15, 20, 0), end: new Date(2026, 9, 17, 20, 0) }
  };

  /* 2026年9月26日 20:00 */
  function timeText(d) {
    return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 ' +
      pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  /* 场次阶段：upcoming 未开始 / open 进行中 / ended 已结束 */
  function phaseOf(id) {
    const w = WINDOWS[id];
    if (!w) return 'open';
    const t = now().getTime();
    if (t < w.start.getTime()) return 'upcoming';
    if (t >= w.end.getTime()) return 'ended';
    return 'open';
  }

  /* 卡头时间：未开始显示开赛时间，进行中/已结束显示截止时间 */
  function whenText(id) {
    const w = WINDOWS[id];
    if (!w) return null;
    const t = now().getTime();
    return t < w.start.getTime()
      ? timeText(w.start) + ' 开始'
      : timeText(w.end) + ' 截止';
  }

  /* ------------------------------------------------------------------ 工具 */

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const fmt = n => Number(n).toLocaleString('en-US');
  const betOf = id => state.bets[id] || null;

  function settledOf(id) {
    const answer = resultOf(id);
    if (!answer) return null;
    const w = WINDOWS[id];
    if (!w || now().getTime() < w.end.getTime()) return null;
    const bet = betOf(id);
    if (!bet) return { answer, hit: null };
    return { answer, hit: bet.team === answer ? 'won' : 'lost' };
  }

  function crest(teamKey, extraClass) {
    const t = TEAMS[teamKey];
    const id = 'crest-' + teamKey.replace(/[^a-zA-Z0-9]/g, '') + (extraClass ? '-' + extraClass : '');
    const mark = t.mark;
    const size = mark.length >= 3 ? 20 : mark.length === 2 ? 30 : 40;
    return (
      '<svg viewBox="0 0 96 96" role="img" aria-label="' + esc(t.full) + ' 队徽">' +
      '<defs><linearGradient id="' + id + '" x1="0.1" y1="0" x2="0.9" y2="1">' +
      '<stop offset="0" stop-color="' + t.c1 + '"/><stop offset="1" stop-color="' + t.c2 + '"/>' +
      '</linearGradient></defs>' +
      '<path d="M48 4 L87 20 V49 C87 70 70 84 48 92 C26 84 9 70 9 49 V20 Z" fill="url(#' + id + ')" ' +
      'stroke="rgba(255,255,255,.30)" stroke-width="2"/>' +
      '<path d="M48 10 L81 24 V49 C81 66 66 78 48 85 C30 78 15 66 15 49 V24 Z" fill="none" ' +
      'stroke="rgba(10,5,2,.28)" stroke-width="2"/>' +
      '<path d="M30 30 H66" stroke="rgba(255,255,255,.42)" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="48" y="59" text-anchor="middle" font-family="MiSans VF, MiSans, sans-serif" ' +
      'font-size="' + size + '" font-weight="700" fill="#fff" letter-spacing="1">' + esc(mark) + '</text>' +
      '<path d="M33 70 L48 63 L63 70" fill="none" stroke="' + t.edge + '" stroke-width="3" ' +
      'stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------ 渲染 */

  const tabsEl = document.getElementById('predictionTabs');
  const cardEl = document.getElementById('predictionCard');

  function renderTabs() {
    tabsEl.innerHTML = ROUNDS.map(r => {
      const sel = r.id === state.roundId;
      return '<button type="button" role="tab" aria-selected="' + sel + '" data-round="' + r.id + '">' +
        '<span>' + esc(r.name) + '</span>' +
        '</button>';
    }).join('');
  }

  /* 锦旗卡：旗面 + 沿折角轮廓的单层封边（252×252，底摆 V 形缺口顶点 50%,100%） */
  function flagShape() {
    return '<span class="team-flag" aria-hidden="true"></span>' +
      '<svg class="team-flag-edge" viewBox="0 0 252 252" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="flag-line" d="M1 1 H251 V229.3 L126 251 L1 229.3 Z" vector-effect="non-scaling-stroke"/>' +
      '</svg>';
  }

  function renderCard() {
    const r = roundOf(state.roundId);
    const item = currentItem(r.id);
    if (!item) { cardEl.innerHTML = ''; return; }
    const slide = slideInfo(r.id);

    const bet = betOf(item.id);
    const phase = phaseOf(item.id);
    const upcoming = phase === 'upcoming';
    const sealed = phase === 'ended';
    const settled = settledOf(item.id);
    /* 已出结果优先；封盘后已参与→待结算，未参与→已封盘；开赛中→可参与 */
    const status = settled
      ? (settled.hit || 'sealed')
      : bet ? 'pending' : upcoming ? 'upcoming' : sealed ? 'sealed' : 'open';
    const when = whenText(item.id);

    /* 标题行：问题 + 右侧进度 1/3 与左右翻页箭头 */
    const nav =
      '<div class="prediction-slide">' +
        (slide.total > 1
          ? '<span class="prediction-count" title="' + esc(item.short) + '"><b>' +
              (slide.index + 1) + '</b>/' + slide.total + '</span>' +
            '<button type="button" class="slide-arrow prev" data-slide="-1"' +
              (slide.hasPrev ? '' : ' disabled') + ' aria-label="上一题：' +
              esc(slide.hasPrev ? itemsOf(r.id)[slide.index - 1].short : '已经是第一题') + '">‹</button>' +
            '<button type="button" class="slide-arrow next" data-slide="1"' +
              (slide.hasNext ? '' : ' disabled') + ' aria-label="下一题：' +
              esc(slide.hasNext ? itemsOf(r.id)[slide.index + 1].short : '已经是最后一题') + '">›</button>'
          : '') +
      '</div>';

    const stateTag = '<div class="prediction-state is-' + status + '">' + STATE_TEXT[status] + '</div>';

    /* 标题行：左侧问题 + 状态徽标，右侧「1/2 + 左右箭头」；翻页与标题同高 */
    const head =
      '<div class="prediction-card-head">' +
        '<div class="prediction-question">' +
          '<h3>' + esc(item.question) + '</h3>' +
          stateTag +
          nav +
        '</div>' +
        /* 标题下方：仅显示截止/开始时间 */
        '<div class="prediction-sub">' +
          (when ? '<span class="prediction-when">' + esc(when) + '</span>' : '') +
        '</div>' +
      '</div>';

    const grid =
      '<div class="prediction-grid' + (item.teams.length <= 2 ? ' is-duo' : '') + '" data-count="' + item.teams.length + '">' +
        item.teams.map(key => {
          const t = TEAMS[key];
          const stat = statOf(item.id, key);
          const picked = bet && bet.team === key;
          const isAnswer = !!settled && settled.answer === key;
          const locked = !picked && (!!bet || upcoming || sealed);
          return '<button type="button" class="team-option' +
              (picked ? ' is-bet' : '') + (isAnswer ? ' is-answer' : '') + (locked ? ' is-locked' : '') + '"' +
            ' data-pred-team="' + esc(key) + '"' + (locked ? ' disabled' : '') +
            ' aria-pressed="' + (picked ? 'true' : 'false') + '">' +
            flagShape() +
            '<span class="team-crest">' + crest(key, item.id) + '</span>' +
            '<span class="team-name">' + esc(t.name) + '</span>' +
            '<span class="team-full">' + stat.pct + '%人参与</span>' +
            (isAnswer ? '<span class="team-answer">正确答案</span>' : '') +
          '</button>';
        }).join('') +
      '</div>';

    cardEl.innerHTML = head + grid;
    cardEl.dataset.predRound = r.id;
    cardEl.dataset.predItem = item.id;
  }

  function render() {
    renderTabs();
    renderCard();
    /* 换场次会改变卡片高度（8 支 / 4 支 / 2 支战队），页脚与舞台要重新贴合 */
    layout();
  }

  /* ------------------------------------------------------------------ 竞猜记录 */

  const recordsList = document.getElementById('recordsList');
  const recordsMore = document.getElementById('recordsMore');

  function recordRow(rec) {
    const reward = rec.reward > 0 ? '+' + fmt(rec.reward) : '0';
    const cls = rec.reward > 0 ? '' : ' is-zero';
    return '<li class="records-row">' +
      '<span class="rec-time">' + esc(rec.time) + '</span>' +
      '<span class="rec-content"><span class="rec-type">' + esc(rec.round) + '</span>' +
        '<span class="rec-question" title="' + esc(rec.question) + '">' + esc(rec.question) + '</span></span>' +
      '<span class="rec-cost">' + fmt(rec.cost) + ' 积分</span>' +
      '<span class="rec-reward"><b class="' + cls.trim() + '">' + reward + '</b>' +
        '<span class="rec-state is-' + rec.state + '">' + STATE_TEXT[rec.state] + '</span></span>' +
    '</li>';
  }

  function renderRecords() {
    const total = state.records.length;
    recordsList.innerHTML = total
      ? state.records.map(recordRow).join('')
      : '<li class="records-empty">还没有竞猜记录，选择战队参与第一场竞猜吧</li>';
    /* 有记录时才显示「没有更多了」 */
    if (recordsMore) recordsMore.hidden = total === 0;
  }

  /* ------------------------------------------------------------------ 弹窗 */

  const payDialog = document.getElementById('predictionPayDialog');
  const recordsDialog = document.getElementById('predictionRecordsDialog');
  const toastEl = document.getElementById('predictionToast');
  const payEls = {
    question: document.getElementById('payQuestion'),
    crest: document.getElementById('payCrest'),
    team: document.getElementById('payTeam'),
    round: document.getElementById('payRound'),
    cost: document.getElementById('payCost'),
    gain: document.getElementById('payGain'),
    costInline: document.getElementById('payCostInline'),
    multiplierInline: document.getElementById('payMultiplierInline'),
    balance: document.getElementById('payBalance'),
    confirm: payDialog.querySelector('[data-pay-confirm]')
  };
  let pending = null;
  let toastTimer = 0;

  function openPay(teamKey) {
    const r = roundOf(state.roundId);
    const item = currentItem(r.id);
    if (!item || teamKey === undefined) return;
    if (betOf(item.id)) return;
    const t = TEAMS[teamKey];
    if (!t) return;
    pending = { round: r, item, team: teamKey };
    const put = (el, value) => { if (el) el.textContent = value; };
    put(payEls.question, item.question);
    if (payEls.crest) payEls.crest.innerHTML = crest(teamKey, 'pay');
    put(payEls.team, t.name);
    put(payEls.round, r.full);
    put(payEls.cost, r.cost);
    if (payEls.gain) payEls.gain.innerHTML = Math.round(r.cost * r.multiplier) + '<small>积分</small>';
    put(payEls.costInline, r.cost);
    put(payEls.multiplierInline, r.multiplier);
    put(payEls.balance, '参与后余额 ' + fmt(state.balance - r.cost) + ' 积分');
    if (payDialog.showModal) payDialog.showModal(); else payDialog.setAttribute('open', '');
  }

  function closePay() {
    pending = null;
    if (payDialog.close) payDialog.close(); else payDialog.removeAttribute('open');
  }

  function confirmPay() {
    if (!pending) return;
    const { round, item, team } = pending;
    if (phaseOf(item.id) === 'upcoming') {
      showToast('本场竞猜尚未开始，请留意开赛时间');
      return;
    }
    if (phaseOf(item.id) === 'ended') {
      showToast('本场竞猜已封盘，不可再参与');
      return;
    }
    if (betOf(item.id)) {
      showToast('本题已参与，请勿重复参与');
      return;
    }
    if (state.balance < round.cost) {
      showToast('积分不足，请先前往任务中心赚取积分');
      return;
    }
    const time = nextStamp();
    state.balance -= round.cost;
    state.bets[item.id] = { team, time, cost: round.cost, multiplier: round.multiplier };
    state.records.unshift({
      time, round: round.full, question: item.question,
      team, cost: round.cost, reward: 0, state: 'pending'
    });
    pending = null;
    if (payDialog.close) payDialog.close();
    render();
    if (recordsDialog.open) renderRecords();
    showToast('参与成功，已锁定 ' + TEAMS[team].name + '，等待结算');
  }

  function openRecords() {
    renderRecords();
    if (recordsDialog.showModal) recordsDialog.showModal(); else recordsDialog.setAttribute('open', '');
  }

  function closeRecords() {
    if (recordsDialog.close) recordsDialog.close(); else recordsDialog.removeAttribute('open');
  }

  /* ---------- 竞猜规则 ---------- */

  const rulesDialog = document.getElementById('predictionRulesDialog');
  const rulesBody = document.getElementById('rulesBody');

  const RULES = [
    {
      title: '参与方式',
      body: '使用账户积分参与，每题固定消耗 ' + ROUNDS[0].cost +
        ' 积分，每场限 1 次。确认后所选战队锁定，不可修改。'
    },
    {
      title: '场次与倍率',
      body: '分入围赛、瑞士轮、四强、决赛四阶段，倍率依次为 ' + ROUNDS[0].multiplier +
        '、' + ROUNDS[0].multiplier + '、' + ROUNDS[2].multiplier + '、' +
        ROUNDS[3].multiplier + ' 倍。同一阶段可含多题，用箭头切换。'
    },
    {
      title: '封盘与结算',
      body: '到达截止时间即封盘，封盘后不可再参与。比赛结束 24 小时内按官方结果自动结算，奖励直接发放至账户。'
    },
    {
      title: '其它说明',
      body: '未猜中不返还积分；结果因官方原因调整时以公告为准，异常参与取消资格'
    }
  ];

  function renderRules() {
    rulesBody.innerHTML = RULES.map((item, i) =>
      '<div class="rule-item">' +
        '<h3><span>' + (i + 1) + '</span>' + esc(item.title) + '</h3>' +
        '<p>' + esc(item.body) + '</p>' +
      '</div>'
    ).join('');
  }

  function openRules() {
    renderRules();
    if (rulesDialog.showModal) rulesDialog.showModal(); else rulesDialog.setAttribute('open', '');
  }

  function closeRules() {
    if (rulesDialog.close) rulesDialog.close(); else rulesDialog.removeAttribute('open');
  }

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* ------------------------------------------------------------------ 事件 */

  let introTimer = 0;
  function playIntro() {
    cardEl.classList.remove('pred-in');
    void cardEl.offsetWidth;
    cardEl.classList.add('pred-in');
    window.clearTimeout(introTimer);
    introTimer = window.setTimeout(() => cardEl.classList.remove('pred-in'), 900);
  }

  tabsEl.addEventListener('click', event => {
    const btn = event.target.closest('[data-round]');
    if (!btn || btn.dataset.round === state.roundId) return;
    state.roundId = btn.dataset.round;
    renderTabs();
    cardEl.classList.remove('pred-in');
    void cardEl.offsetWidth;
    renderCard();
    layout();
    playIntro();
  });

  cardEl.addEventListener('click', event => {
    /* 先处理左右翻页，避免误触到卡片内的其它按钮 */
    const arrow = event.target.closest('[data-slide]');
    if (arrow) {
      if (arrow.disabled) return;
      const step = Number(arrow.dataset.slide) || 0;
      const list = itemsOf(state.roundId);
      const info = slideInfo(state.roundId);
      const next = Math.min(Math.max(info.index + step, 0), list.length - 1);
      if (next === info.index) return;
      state.slide[state.roundId] = next;
      cardEl.classList.remove('pred-in');
      void cardEl.offsetWidth;
      renderCard();
      layout();
      playIntro();
      return;
    }
    const btn = event.target.closest('[data-pred-team]');
    if (!btn || btn.disabled) return;
    openPay(btn.dataset.predTeam);
  });

  document.querySelectorAll('[data-pred-records]').forEach(btn => {
    btn.addEventListener('click', openRecords);
  });
  document.querySelectorAll('[data-pred-rules]').forEach(btn => {
    btn.addEventListener('click', openRules);
  });
  document.querySelectorAll('[data-records-close]').forEach(btn => {
    btn.addEventListener('click', closeRecords);
  });
  document.querySelectorAll('[data-rules-close]').forEach(btn => {
    btn.addEventListener('click', closeRules);
  });
  payDialog.querySelector('[data-pay-cancel]').addEventListener('click', closePay);
  payEls.confirm.addEventListener('click', confirmPay);

  recordsDialog.addEventListener('click', event => {
    if (event.target === recordsDialog) closeRecords();
  });
  rulesDialog.addEventListener('click', event => {
    if (event.target === rulesDialog) closeRules();
  });
  payDialog.addEventListener('click', event => {
    if (event.target === payDialog) closePay();
  });
  /* Esc 关闭（method=dialog 的默认行为）也要清掉待确认的选项 */
  payDialog.addEventListener('close', () => { pending = null; });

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

    const canvasW = parseFloat(getComputedStyle(main).width) || 2560;
    /* 用 clientWidth 而不是 innerWidth：后者含滚动条宽度，
       桌面/移动上有 15px 左右差异，会让画布被裁切 */
    const viewW = document.documentElement.clientWidth || window.innerWidth;
    /* H5：画布 375 原生宽随视口铺满，不做整体缩放 */
    const isMobile = canvasW <= 768;
    const scale = isMobile ? 1 : Math.min(1, viewW / canvasW);
    main.style.transform = isMobile ? 'none' : 'scale(' + scale + ')';
    viewport.style.height = (stageHeight * scale) + 'px';
  }

  render();
  playIntro();
  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('load', layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  window.predictionPreview = { state, ROUNDS, TEAMS, RULES, render, layout };
})();
