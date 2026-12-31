(() => {
  'use strict';

  const STORAGE_KEY = 'finalExamSprint_v1';

  const BANKS = {
    ct: {
      key: 'ct',
      name: '计算思维与人工智能',
      kicker: '2026 秋季期末 · 634 题全解析 + 原图还原',
      desc: '单选 415 题 + 判断 219 题，100% 附带精校解析与干扰项剖析，已特别标星 79 道必考计算题及 4 道看图题。',
      questions: window.CT_QUESTIONS || [],
      types: [
        { val: 'all', label: '全部题型' },
        { val: 'single', label: '单项选择题 (415)' },
        { val: 'judge', label: '判断题 (219)' },
      ],
      hotTags: ['补码', 'ASCII', '汉字', '病毒', '防火墙', '递归', 'Neo4j', 'Cypher', '图灵', 'Cache', 'TCP/IP', '卷积'],
      strategies: [
        {
          step: 'STEP 1 · 1.5 小时',
          title: '背题模式速扫 + 狂点「斩题」',
          body: '先切到「⚡ 背题扫盲」，把一眼就会的常识题直接点「斩题」剔除，把 634 题瞬间压缩成真正陌生的 120 题硬骨头。',
          actionText: '去背题扫盲 →',
          action: () => openCramWith({ scope: 'active' }),
        },
        {
          step: 'STEP 2 · 1 小时',
          title: '吃透 79 道必考计算题 + 4 道看图题',
          body: '进制转换、原反补码、ASCII、点阵字形码与门电路分值最稳！集中刷一遍计算题专项，照着解析亲手算一遍就稳拿满分。',
          actionText: '刷 79 道计算题 →',
          action: () => launchPractice({ scope: 'calc', chapter: 'all', type: 'all', order: 'seq' }),
        },
        {
          step: 'STEP 3 · 1 小时',
          title: '错题清零 + 2 套全真模拟',
          body: '把「🎯 错题歼灭」清零（连对 2 次自动移出），再做 2 套 60 题限时模拟卷，稳定 90+ 即可放心上考场。',
          actionText: '开一套模拟考 →',
          action: () => switchView('mock'),
        },
      ],
      mockPresets: [
        {
          id: 'ct_std',
          title: '🎓 标准期末全真卷（60题 · 45分钟）',
          desc: '单选 40 题（1.5分/题）+ 判断 20 题（2分/题）= 100 分，全库均衡抽题。',
          minutes: 45,
          spec: [
            { type: 'single', count: 40, pts: 1.5 },
            { type: 'judge', count: 20, pts: 2 },
          ],
        },
        {
          id: 'ct_calc',
          title: '🧮 计算与硬核专项卷（40题 · 35分钟）',
          desc: '优先抽取必考计算题 + 看图题 + 错题，专治拉分硬骨头！',
          minutes: 35,
          preferHard: true,
          spec: [
            { type: 'single', count: 30, pts: 2.5 },
            { type: 'judge', count: 10, pts: 2.5 },
          ],
        },
        {
          id: 'ct_quick',
          title: '⚡ 15 分钟极速摸底（25题）',
          desc: '单选 15 题 + 判断 10 题，考前热身快速查漏补缺。',
          minutes: 15,
          spec: [
            { type: 'single', count: 15, pts: 4 },
            { type: 'judge', count: 10, pts: 4 },
          ],
        },
      ],
    },
    hist: {
      key: 'hist',
      name: '中国近现代史纲要',
      kicker: '全 14 单元题库 + 新版《导学与训练》二十大增补',
      desc: '单选 818 + 多选 366 + 判断 587 + 填空 278 = 2,049 题全覆盖，支持填空 Anki 极速翻牌背诵与历史时间轴速查。',
      questions: window.HISTORY_QUESTIONS || [],
      types: [
        { val: 'all', label: '全部题型' },
        { val: 'single', label: '单项选择题' },
        { val: 'multi', label: '多项选择题' },
        { val: 'judge', label: '判断题' },
        { val: 'fill', label: '填空题' },
      ],
      hotTags: ['南京条约', '马关条约', '辛丑条约', '辛亥革命', '五四运动', '遵义会议', '抗日战争', '三大战役', '十一届三中全会', '二十大', '中国式现代化', '民法典'],
      strategies: [
        {
          step: 'STEP 1 · 先抓大头',
          title: '先攻单选 & 判断（保底 70 分）',
          body: '近代史单选 + 判断题量占比最高且极易拿分！开启「答对秒跳」+ 键盘 1~4 极速刷题，配合「📖 急救宝典」时间轴事半功倍。',
          actionText: '极速刷单选 →',
          action: () => launchPractice({ type: 'single', scope: 'smart', chapter: 'all', order: 'smart' }),
        },
        {
          step: 'STEP 2 · 冲高分必杀',
          title: '多选背题扫盲 + 填空 Anki 翻牌',
          body: '多选题最易漏选！先用「⚡ 背题扫盲（极简仅看正确项）」刷出眼熟感；填空题用默认「翻牌自评」模式，不费手打字效率翻倍。',
          actionText: '多选极简背诵 →',
          action: () => openCramWith({ type: 'multi', onlyAns: true }),
        },
        {
          step: 'STEP 3 · 紧盯新考点',
          title: '新版二十大增补 + 全真模拟',
          body: '别漏掉《导学与训练》新版里的二十大、中国式现代化、民法典等最新高频考点！刷完后做 2 套模拟卷查缺补漏。',
          actionText: '刷二十大新题 →',
          action: () => launchPractice({ chapter: '新版增补：二十大与新时代核心题（导学与训练）', type: 'all', scope: 'all', order: 'seq' }),
        },
      ],
      mockPresets: [
        {
          id: 'hist_std',
          title: '🎓 标准期末全真卷（60题 · 50分钟）',
          desc: '单选 30（1.5分）+ 多选 10（2.5分）+ 判断 15（1分）+ 填空 5（3分）= 100 分。',
          minutes: 50,
          spec: [
            { type: 'single', count: 30, pts: 1.5 },
            { type: 'multi', count: 10, pts: 2.5 },
            { type: 'judge', count: 15, pts: 1 },
            { type: 'fill', count: 5, pts: 3 },
          ],
        },
        {
          id: 'hist_obj',
          title: '⚡ 客观题极速冲刺卷（55题 · 35分钟）',
          desc: '纯客观题：单选 30（1.5分）+ 多选 10（3分）+ 判断 15（1.67分≈25分）= 100 分。',
          minutes: 35,
          spec: [
            { type: 'single', count: 30, pts: 1.5 },
            { type: 'multi', count: 10, pts: 3 },
            { type: 'judge', count: 15, pts: 1.67 },
          ],
        },
        {
          id: 'hist_multi',
          title: '🔥 多选题魔鬼特训卷（25题 · 20分钟）',
          desc: '全库随机抽 25 道多选题（4分/题），专治多选漏选错选！',
          minutes: 20,
          spec: [
            { type: 'multi', count: 25, pts: 4 },
          ],
        },
      ],
    },
  };

  const TYPE_LABELS = {
    single: '单选题',
    multi: '多选题',
    judge: '判断题',
    fill: '填空题',
  };

  // --- Dual Persistence Engine (localStorage + IndexedDB) ---
  const IDB_NAME = 'FinalExamSprintDB';
  const IDB_STORE = 'kv';
  const IDB_KEY = 'state_v1';

  const storageHealth = {
    localStorage: false,
    indexedDB: false,
    persisted: false,
  };

  function defaultLastState() {
    return {
      subject: 'ct',
      view: 'dashboard',
      sessionStreak: 0,
      prac: {
        ct: { chapter: 'all', type: 'all', scope: 'smart', order: 'smart', qid: null },
        hist: { chapter: 'all', type: 'all', scope: 'smart', order: 'smart', qid: null },
      },
      cram: {
        ct: { chapter: 'all', type: 'all', scope: 'active', page: 1 },
        hist: { chapter: 'all', type: 'all', scope: 'active', page: 1 },
      },
    };
  }

  function normalizeStore(parsed) {
    const defLast = defaultLastState();
    const rawLast = parsed?.lastState || {};
    return {
      updatedAt: Number(parsed?.updatedAt || 0),
      records: parsed?.records && typeof parsed.records === 'object' ? parsed.records : {},
      settings: Object.assign({
        theme: 'light',
        autoNext: true,
        fillTypeMode: false,
        wrongClearThreshold: 2,
      }, parsed?.settings || {}),
      mockHistory: Array.isArray(parsed?.mockHistory) ? parsed.mockHistory : [],
      lastState: {
        subject: rawLast.subject === 'hist' ? 'hist' : 'ct',
        view: rawLast.view || 'dashboard',
        sessionStreak: Number(rawLast.sessionStreak || 0),
        prac: {
          ct: Object.assign({}, defLast.prac.ct, rawLast.prac?.ct || {}),
          hist: Object.assign({}, defLast.prac.hist, rawLast.prac?.hist || {}),
        },
        cram: {
          ct: Object.assign({}, defLast.cram.ct, rawLast.cram?.ct || {}),
          hist: Object.assign({}, defLast.cram.hist, rawLast.cram?.hist || {}),
        },
      },
    };
  }

  function testLocalStorage() {
    try {
      const k = '__fes_test__';
      localStorage.setItem(k, '1');
      const ok = localStorage.getItem(k) === '1';
      localStorage.removeItem(k);
      return ok;
    } catch {
      return false;
    }
  }
  storageHealth.localStorage = testLocalStorage();

  function openIDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return reject(new Error('no idb'));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('idb open error'));
    });
  }

  async function idbGet() {
    try {
      const db = await openIDB();
      storageHealth.indexedDB = true;
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async function idbSet(data) {
    try {
      const db = await openIDB();
      storageHealth.indexedDB = true;
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(data, IDB_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      return false;
    }
  }

  function loadStore() {
    try {
      if (storageHealth.localStorage) {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return normalizeStore(JSON.parse(raw));
      }
    } catch (e) {
      console.warn('Failed to load store:', e);
    }
    return normalizeStore(null);
  }

  let store = loadStore();

  function countRecordedQuestions(recObj = store.records) {
    let n = 0;
    for (const k in recObj) {
      const r = recObj[k];
      if (r && (r.attempts > 0 || r.killed || r.starred || r.inWrong)) n++;
    }
    return n;
  }

  function updateSaveStatusUI(failed = false) {
    const pill = $('#saveStatusPill');
    if (!pill) return;
    if (failed || (!storageHealth.localStorage && !storageHealth.indexedDB)) {
      pill.textContent = '⚠️ 存储受限·点此备份';
      pill.classList.add('warn');
      return;
    }
    pill.classList.remove('warn');
    const n = countRecordedQuestions();
    pill.textContent = n > 0 ? `✅ 已保存 ${n} 题` : '✅ 自动保存中';
  }

  function saveStore() {
    store.updatedAt = Date.now();
    store.lastState.subject = curSubject;
    store.lastState.view = curView;
    store.lastState.sessionStreak = sessionStreak;

    let lsOk = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      storageHealth.localStorage = true;
      lsOk = true;
    } catch (e) {
      storageHealth.localStorage = false;
      console.warn('Save localStorage error:', e);
    }
    idbSet(store).then((idbOk) => {
      updateSaveStatusUI(!lsOk && !idbOk);
    });
    updateSaveStatusUI(!lsOk && !storageHealth.indexedDB);
  }

  // --- Compact Sync Code Encoder / Decoder ---
  function getAllQidMap() {
    const all = [...BANKS.ct.questions, ...BANKS.hist.questions];
    const idToIdx = new Map();
    const idxToId = [];
    all.forEach((q, i) => {
      idToIdx.set(q.id, i);
      idxToId.push(q.id);
    });
    return { idToIdx, idxToId };
  }

  function bytesToBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function encodeSyncCode() {
    const { idToIdx } = getAllQidMap();
    const rows = [];
    for (const [qid, r] of Object.entries(store.records)) {
      if (!r || !(r.attempts > 0 || r.killed || r.starred || r.inWrong)) continue;
      const idx = idToIdx.get(qid);
      if (idx === undefined) continue;
      const fl = (r.inWrong ? 1 : 0) | (r.killed ? 2 : 0) | (r.starred ? 4 : 0);
      rows.push([idx, r.attempts || 0, r.correct || 0, r.wrong || 0, r.streak || 0, fl]);
    }
    const payload = {
      v: 2,
      t: store.updatedAt || Date.now(),
      r: rows,
      m: store.mockHistory.slice(-15),
      s: {
        subj: curSubject,
        streak: sessionStreak,
        ctQ: store.lastState.prac.ct.qid,
        hQ: store.lastState.prac.hist.qid,
      },
    };
    const jsonBytes = new TextEncoder().encode(JSON.stringify(payload));
    if (typeof CompressionStream !== 'undefined') {
      try {
        const cs = new CompressionStream('deflate-raw');
        const writer = cs.writable.getWriter();
        writer.write(jsonBytes);
        writer.close();
        const compressed = new Uint8Array(await new Response(cs.readable).arrayBuffer());
        return 'FES2:' + bytesToBase64Url(compressed);
      } catch {
        // Fallback to plain base64url
      }
    }
    return 'FES1:' + bytesToBase64Url(jsonBytes);
  }

  async function decodeSyncCode(rawCode) {
    const code = String(rawCode || '').trim().replace(/\s+/g, '');
    let jsonStr = '';
    if (code.startsWith('FES2:')) {
      if (typeof DecompressionStream === 'undefined') {
        throw new Error('当前浏览器不支持解压口令，请改用 JSON 文件备份');
      }
      const bytes = base64UrlToBytes(code.slice(5));
      const ds = new DecompressionStream('deflate-raw');
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const plain = new Uint8Array(await new Response(ds.readable).arrayBuffer());
      jsonStr = new TextDecoder().decode(plain);
    } else if (code.startsWith('FES1:')) {
      const bytes = base64UrlToBytes(code.slice(5));
      jsonStr = new TextDecoder().decode(bytes);
    } else {
      throw new Error('口令格式不正确（应以 FES2: 或 FES1: 开头）');
    }
    const payload = JSON.parse(jsonStr);
    const { idxToId } = getAllQidMap();
    const records = {};
    for (const row of (payload.r || [])) {
      const qid = idxToId[row[0]];
      if (!qid) continue;
      const fl = row[5] || 0;
      records[qid] = {
        attempts: row[1] || 0,
        correct: row[2] || 0,
        wrong: row[3] || 0,
        streak: row[4] || 0,
        inWrong: Boolean(fl & 1),
        killed: Boolean(fl & 2),
        starred: Boolean(fl & 4),
        lastAt: payload.t || Date.now(),
      };
    }
    return {
      updatedAt: payload.t || Date.now(),
      records,
      mockHistory: Array.isArray(payload.m) ? payload.m : [],
      hint: payload.s || {},
    };
  }

  function mergeRecordsIntoStore(incoming, overwrite = false) {
    if (overwrite) {
      store.records = incoming.records || {};
      store.mockHistory = incoming.mockHistory || [];
    } else {
      for (const [qid, inc] of Object.entries(incoming.records || {})) {
        const cur = store.records[qid];
        if (!cur || (inc.attempts || 0) >= (cur.attempts || 0)) {
          store.records[qid] = Object.assign({}, cur || {}, inc, {
            starred: Boolean(cur?.starred || inc.starred),
            killed: Boolean(cur?.killed || inc.killed),
          });
        } else {
          cur.starred = Boolean(cur.starred || inc.starred);
          cur.killed = Boolean(cur.killed || inc.killed);
        }
      }
      const seenDates = new Set(store.mockHistory.map((h) => h.date));
      for (const h of (incoming.mockHistory || [])) {
        if (!seenDates.has(h.date)) store.mockHistory.push(h);
      }
    }
    if (incoming.hint?.ctQ) store.lastState.prac.ct.qid = incoming.hint.ctQ;
    if (incoming.hint?.hQ) store.lastState.prac.hist.qid = incoming.hint.hQ;
    saveStore();
    updateGlobalBadges();
    renderCurrentView();
  }

  function checkEnvironmentBanner() {
    const ua = navigator.userAgent || '';
    const isWeChat = /MicroMessenger/i.test(ua);
    const isQQ = /\bQQ\//i.test(ua) || /MQQBrowser.*QQ/i.test(ua);
    const isWebView = isWeChat || isQQ || /Weibo|DingTalk/i.test(ua);
    const banner = $('#envBanner');
    const msg = $('#envBannerMsg');
    if (!storageHealth.localStorage && !storageHealth.indexedDB) {
      msg.textContent = '⚠️ 当前浏览器禁用了本地存储（可能是无痕/隐私模式），退出网页后刷题记录会丢失！请改用普通浏览器模式，或随时点击右侧复制「进度口令」备份。';
      banner.classList.remove('hidden');
    } else if (isWebView) {
      msg.textContent = '⚠️ 检测到你正在微信/QQ内置浏览器中打开，退出后部分手机会清空网页记录！建议点右上角「···」→「在浏览器中打开（Safari/Chrome）」以永久保存进度。';
      banner.classList.remove('hidden');
    }
  }

  function getRec(qid) {
    if (!store.records[qid]) {
      store.records[qid] = { attempts: 0, correct: 0, wrong: 0, streak: 0, inWrong: false, killed: false, starred: false, lastAt: 0 };
    }
    return store.records[qid];
  }

  // --- App Runtime State ---
  let curSubject = 'ct';
  let curView = 'dashboard';
  let sessionStreak = 0;

  // Practice State
  let pracQueue = [];
  let pracIndex = 0;
  let pracSessionMap = {}; // qid -> { selected, submitted, isCorrect, revealed, selfGraded }
  let autoNextTimer = null;

  // Cram State
  let cramPage = 1;
  const CRAM_PAGE_SIZE = 30;

  // Mock State
  let mockState = null; // { preset, questions, answers, flags, curIdx, secLeft, timerId, submitted }

  // Helper DOM
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const wrap = $('#toastWrap');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  function getBank(subj = curSubject) {
    return BANKS[subj];
  }

  function getChapters(subj = curSubject) {
    const seen = [];
    const counts = {};
    for (const q of BANKS[subj].questions) {
      if (!counts[q.chapter]) {
        seen.push(q.chapter);
        counts[q.chapter] = 0;
      }
      counts[q.chapter]++;
    }
    return seen.map((name) => ({ name, count: counts[name] }));
  }

  // --- Record Answer ---
  function recordResult(q, isCorrect) {
    const r = getRec(q.id);
    r.attempts++;
    r.lastAt = Date.now();
    if (isCorrect) {
      r.correct++;
      r.streak++;
      sessionStreak++;
      const thresh = Number(store.settings.wrongClearThreshold || 2);
      if (r.inWrong && r.streak >= thresh) {
        r.inWrong = false;
        showToast(`🎉 连续答对 ${thresh} 次，已移出错题本！`);
      }
    } else {
      r.wrong++;
      r.streak = 0;
      r.inWrong = true;
      r.killed = false;
      sessionStreak = 0;
    }
    saveStore();
    updateGlobalBadges();
  }

  function toggleStar(qid) {
    const r = getRec(qid);
    r.starred = !r.starred;
    saveStore();
    updateGlobalBadges();
    showToast(r.starred ? '⭐ 已加入收藏夹' : '已取消收藏');
    return r.starred;
  }

  function toggleKill(qid) {
    const r = getRec(qid);
    r.killed = !r.killed;
    if (r.killed) r.inWrong = false;
    saveStore();
    updateGlobalBadges();
    showToast(r.killed ? '🗡️ 已斩题（后续智能刷题将跳过）' : '已恢复到刷题队列');
    return r.killed;
  }

  function updateGlobalBadges() {
    $('#ctTotalBadge').textContent = BANKS.ct.questions.length;
    $('#histTotalBadge').textContent = BANKS.hist.questions.length;
    $('#streakNum').textContent = sessionStreak;
    const qs = getBank().questions;
    let wrongCnt = 0;
    for (const q of qs) {
      if (store.records[q.id]?.inWrong) wrongCnt++;
    }
    const wb = $('#wrongBadge');
    wb.textContent = wrongCnt;
    wb.classList.toggle('zero', wrongCnt === 0);
  }

  // --- Subject & View Switching ---
  function setSubject(subj) {
    if (mockState && !mockState.submitted) {
      if (!confirm('当前有正在进行的模拟考，切换科目将退出本次考试，确定吗？')) return;
      stopMockTimer();
      mockState = null;
    }
    curSubject = subj;
    document.body.setAttribute('data-subject', subj);
    $$('.subj-btn').forEach((b) => {
      const act = b.dataset.subj === subj;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });
    populateFilters();
    restoreSubjectFilters(subj);
    saveStore();
    updateGlobalBadges();
    renderCurrentView();
  }

  function restoreSubjectFilters(subj) {
    const pf = store.lastState.prac[subj] || {};
    const setIfValid = (sel, val, fallback) => {
      const el = $(sel);
      if (!el) return;
      const has = Array.from(el.options).some((o) => o.value === val && !o.hidden);
      el.value = has ? val : fallback;
    };
    setIfValid('#pracChapter', pf.chapter, 'all');
    setIfValid('#pracType', pf.type, 'all');
    setIfValid('#pracScope', pf.scope, 'smart');
    setIfValid('#pracOrder', pf.order, 'smart');

    const cf = store.lastState.cram[subj] || {};
    setIfValid('#cramChapter', cf.chapter, 'all');
    setIfValid('#cramType', cf.type, 'all');
    setIfValid('#cramScope', cf.scope, 'active');
    cramPage = Number(cf.page || 1);
  }

  function switchView(view) {
    clearTimeout(autoNextTimer);
    curView = view;
    $$('.nav-tab').forEach((t) => t.classList.toggle('active', t.dataset.view === view));
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
    saveStore();
    renderCurrentView();
    window.scrollTo(0, 0);
  }

  function renderCurrentView() {
    if (curView === 'dashboard') renderDashboard();
    else if (curView === 'practice') {
      if (!pracQueue.length || pracQueue[0]?._subj !== curSubject) {
        const lastQid = store.lastState.prac[curSubject]?.qid || null;
        rebuildPracticeQueue(lastQid);
      } else renderPracticeCard();
    } else if (curView === 'cram') renderCram();
    else if (curView === 'wrong') renderWrongView();
    else if (curView === 'mock') renderMockView();
    else if (curView === 'search') renderSearchView();
    else if (curView === 'cheatsheet') renderCheatsheet();
  }

  // --- Filters Population ---
  function populateFilters() {
    const bank = getBank();
    const chaps = getChapters();
    const chapOpts = `<option value="all">全部模块 / 章节 (${bank.questions.length}题)</option>` +
      chaps.map((c) => `<option value="${escHtml(c.name)}">${escHtml(c.name)} (${c.count})</option>`).join('');
    $('#pracChapter').innerHTML = chapOpts;
    $('#cramChapter').innerHTML = chapOpts;

    const typeOpts = bank.types.map((t) => `<option value="${t.val}">${t.label}</option>`).join('');
    $('#pracType').innerHTML = typeOpts;
    $('#cramType').innerHTML = typeOpts;

    // Show/hide CT-specific or Hist-specific toggles
    const isCT = curSubject === 'ct';
    $('#optScopeCalc').hidden = !isCT;
    $('#optScopeImg').hidden = !isCT;
    $('#cramOptCalc').hidden = !isCT;
    $('#fillModeToggleWrap').classList.toggle('hidden', isCT);
    if (!isCT && ($('#pracScope').value === 'calc' || $('#pracScope').value === 'img')) {
      $('#pracScope').value = 'smart';
    }
    if (!isCT && $('#cramScope').value === 'calc') {
      $('#cramScope').value = 'active';
    }
  }

  // =========================================================
  // VIEW 1: DASHBOARD
  // =========================================================
  function renderDashboard() {
    const bank = getBank();
    const qs = bank.questions;
    const total = qs.length;

    $('#heroKicker').textContent = bank.kicker;
    $('#heroTitle').textContent = bank.name;
    $('#heroDesc').textContent = bank.desc;
    $('#btnQuickSpecial').textContent = curSubject === 'ct' ? '🧮 攻克 79 道必考计算题' : '🔥 刷二十大新版增补题';

    const lastQid = store.lastState.prac[curSubject]?.qid;
    const lastQ = lastQid ? qs.find((q) => q.id === lastQid) : null;
    const resumeBtn = $('#btnResumeLast');
    if (resumeBtn) {
      if (lastQ) {
        resumeBtn.classList.remove('hidden');
        resumeBtn.textContent = `▶️ 继续上次（原#${lastQ.orig_num}）`;
      } else {
        resumeBtn.classList.add('hidden');
      }
    }

    let done = 0, mastered = 0, totalAtt = 0, totalCorr = 0, wrongCnt = 0, killedCnt = 0, starCnt = 0;
    for (const q of qs) {
      const r = store.records[q.id];
      if (!r) continue;
      if (r.attempts > 0 || r.killed) done++;
      if (r.killed || (r.streak >= 1 && !r.inWrong)) mastered++;
      totalAtt += r.attempts;
      totalCorr += r.correct;
      if (r.inWrong) wrongCnt++;
      if (r.killed) killedCnt++;
      if (r.starred) starCnt++;
    }

    const masteryPct = total ? Math.round((mastered / total) * 100) : 0;
    $('#dashMasteryPct').textContent = `${masteryPct}%`;
    const circum = 2 * Math.PI * 50;
    $('#masteryRing').style.strokeDashoffset = (circum * (1 - masteryPct / 100)).toFixed(2);

    $('#kpiDone').textContent = done;
    $('#kpiTotal').textContent = `/ ${total}`;
    $('#kpiDoneBar').style.width = `${total ? (done / total) * 100 : 0}%`;

    if (totalAtt > 0) {
      const acc = Math.round((totalCorr / totalAtt) * 100);
      $('#kpiAcc').textContent = `${acc}%`;
      $('#kpiAccHint').textContent = `累计作答 ${totalAtt} 次，答对 ${totalCorr} 次`;
    } else {
      $('#kpiAcc').textContent = '--';
      $('#kpiAccHint').textContent = '开始做题即刻评估';
    }

    $('#kpiWrong').textContent = wrongCnt;
    $('#kpiKilled').textContent = killedCnt;
    $('#kpiStarred').textContent = starCnt;

    // Strategy cards
    const sGrid = $('#strategyGrid');
    sGrid.innerHTML = '';
    bank.strategies.forEach((st) => {
      const div = document.createElement('div');
      div.className = 'strat-card';
      div.innerHTML = `
        <div>
          <div class="strat-step">${escHtml(st.step)}</div>
          <div class="strat-title">${escHtml(st.title)}</div>
          <div class="strat-body">${escHtml(st.body)}</div>
        </div>
        <div><button class="btn btn-secondary btn-sm">${escHtml(st.actionText)}</button></div>
      `;
      div.querySelector('button').addEventListener('click', st.action);
      sGrid.appendChild(div);
    });

    // Chapter heatmap
    const chaps = getChapters();
    const cGrid = $('#chapterGrid');
    cGrid.innerHTML = '';
    chaps.forEach((ch) => {
      const cqs = qs.filter((q) => q.chapter === ch.name);
      let cMast = 0, cWrong = 0;
      for (const q of cqs) {
        const r = store.records[q.id];
        if (r) {
          if (r.killed || (r.streak >= 1 && !r.inWrong)) cMast++;
          if (r.inWrong) cWrong++;
        }
      }
      const pct = Math.round((cMast / cqs.length) * 100);
      const card = document.createElement('div');
      card.className = 'chap-card';
      card.innerHTML = `
        <div class="chap-top">
          <div class="chap-name">${escHtml(ch.name)}</div>
          <div class="chap-cnt">${cMast}/${cqs.length}</div>
        </div>
        <div class="chap-bar"><div class="chap-bar-fill" style="width:${pct}%"></div></div>
        <div class="chap-meta">
          <span>掌握 ${pct}%</span>
          ${cWrong > 0 ? `<span class="chap-wrong">错题 ${cWrong}</span>` : `<span>点击开刷 →</span>`}
        </div>
      `;
      card.addEventListener('click', () => {
        launchPractice({ chapter: ch.name, type: 'all', scope: 'smart', order: 'smart' });
      });
      cGrid.appendChild(card);
    });
  }

  // =========================================================
  // VIEW 2: PRACTICE (SMART SPRINT)
  // =========================================================
  function launchPractice(opts = {}) {
    if (opts.chapter !== undefined) $('#pracChapter').value = opts.chapter;
    if (opts.type !== undefined) $('#pracType').value = opts.type;
    if (opts.scope !== undefined) $('#pracScope').value = opts.scope;
    if (opts.order !== undefined) $('#pracOrder').value = opts.order;
    rebuildPracticeQueue(opts.startQid);
    switchView('practice');
  }

  function rebuildPracticeQueue(startQid = null) {
    clearTimeout(autoNextTimer);
    const chap = $('#pracChapter').value;
    const type = $('#pracType').value;
    const scope = $('#pracScope').value;
    const order = $('#pracOrder').value;

    let list = getBank().questions.map((q) => Object.assign({}, q, { _subj: curSubject }));
    if (chap !== 'all') list = list.filter((q) => q.chapter === chap);
    if (type !== 'all') list = list.filter((q) => q.type === type);

    if (scope === 'smart' || scope === 'all') {
      list = list.filter((q) => !store.records[q.id]?.killed);
    } else if (scope === 'unseen') {
      list = list.filter((q) => !store.records[q.id]?.killed && !(store.records[q.id]?.attempts > 0));
    } else if (scope === 'wrong') {
      list = list.filter((q) => store.records[q.id]?.inWrong);
    } else if (scope === 'starred') {
      list = list.filter((q) => store.records[q.id]?.starred);
    } else if (scope === 'calc') {
      list = list.filter((q) => q.is_calc);
    } else if (scope === 'img') {
      list = list.filter((q) => q.images && q.images.length > 0);
    }

    if (order === 'shuffle') {
      list = shuffleArray(list);
    } else if (order === 'smart') {
      // Priority: 1) inWrong (higher wrong count first), 2) unseen, 3) lower streak / older reviewed
      list.sort((a, b) => {
        const ra = store.records[a.id];
        const rb = store.records[b.id];
        const pa = smartPriority(ra);
        const pb = smartPriority(rb);
        if (pa !== pb) return pa - pb;
        return (ra?.lastAt || 0) - (rb?.lastAt || 0);
      });
    }

    pracQueue = list;
    pracSessionMap = {};
    pracIndex = 0;
    if (startQid) {
      const idx = pracQueue.findIndex((q) => q.id === startQid);
      if (idx >= 0) pracIndex = idx;
    }
    store.lastState.prac[curSubject] = {
      chapter: chap,
      type,
      scope,
      order,
      qid: pracQueue[pracIndex]?.id || null,
    };
    saveStore();
    renderPracticeCard();
  }

  function smartPriority(r) {
    if (!r || r.attempts === 0) return 10; // unseen high priority (after wrong)
    if (r.inWrong) return Math.max(0, 5 - Math.min(r.wrong, 5)); // wrong highest priority
    if (r.streak === 1) return 20;
    return 30 + Math.min(r.streak, 10);
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderPracticeCard() {
    const stage = $('#practiceStage');
    const total = pracQueue.length;
    $('#pracCounter').textContent = total ? `${pracIndex + 1} / ${total}` : '0 / 0';
    $('#pracProgressFill').style.width = total ? `${((pracIndex + 1) / total) * 100}%` : '0%';
    $('#pracQueueInfo').textContent = total ? `当前队列共 ${total} 题` : '当前筛选无题目';
    renderDrawer();

    if (!total) {
      stage.innerHTML = `
        <div class="q-card empty-state">
          <div class="empty-ico">🎉</div>
          <h3>当前筛选条件下没有待刷题目啦！</h3>
          <p>可以切换章节、题型，或将范围改为「全部（含已斩题）」继续复习。</p>
          <div style="margin-top:16px">
            <button class="btn btn-primary" id="btnResetPracFilter">查看全部题目</button>
          </div>
        </div>
      `;
      $('#btnResetPracFilter').addEventListener('click', () => {
        launchPractice({ chapter: 'all', type: 'all', scope: 'all_inc_killed', order: 'seq' });
      });
      return;
    }

    const q = pracQueue[pracIndex];
    const rec = getRec(q.id);
    if (!pracSessionMap[q.id]) {
      pracSessionMap[q.id] = { selected: q.type === 'multi' ? [] : null, submitted: false, isCorrect: false, revealed: false, inputs: [] };
    }
    const st = pracSessionMap[q.id];

    const imgHtml = (q.images && q.images.length)
      ? q.images.map((src) => `<div class="q-img-wrap"><img src="${escHtml(src)}" alt="题目附图" /></div>`).join('')
      : '';

    let bodyHtml = '';
    if (q.type === 'single' || q.type === 'judge') {
      const clsGrid = q.type === 'judge' ? 'judge-grid' : '';
      bodyHtml = `<div class="options-list ${clsGrid}">` +
        q.options.map((opt, idx) => {
          let cls = 'opt-btn';
          if (st.submitted) {
            cls += ' locked';
            if (opt.key === q.answer) cls += ' correct';
            else if (opt.key === st.selected) cls += ' wrong';
          }
          const kHint = q.type === 'judge' ? (idx === 0 ? '1 / T' : '2 / F') : opt.key;
          return `
            <button class="${cls}" data-opt="${escHtml(opt.key)}">
              <span class="opt-key">${escHtml(kHint)}</span>
              <span class="opt-text">${escHtml(opt.text)}</span>
            </button>
          `;
        }).join('') +
      `</div>`;
    } else if (q.type === 'multi') {
      const ansSet = new Set(q.answer.split(''));
      const selSet = new Set(st.selected);
      bodyHtml = `<div class="options-list">` +
        q.options.map((opt) => {
          let cls = 'opt-btn';
          if (st.submitted) {
            cls += ' locked';
            if (ansSet.has(opt.key) && selSet.has(opt.key)) cls += ' correct';
            else if (ansSet.has(opt.key) && !selSet.has(opt.key)) cls += ' missed';
            else if (!ansSet.has(opt.key) && selSet.has(opt.key)) cls += ' wrong';
          } else if (selSet.has(opt.key)) {
            cls += ' selected';
          }
          return `
            <button class="${cls}" data-opt="${escHtml(opt.key)}">
              <span class="opt-key">${escHtml(opt.key)}</span>
              <span class="opt-text">${escHtml(opt.text)}</span>
            </button>
          `;
        }).join('') +
      `</div>` +
      (!st.submitted ? `<div style="margin-top:14px"><button class="btn btn-primary" id="btnSubmitMulti">确认提交 (Enter)</button> <span class="kbd-hint">按 A-E 或 1-5 多选</span></div>` : '');
    } else if (q.type === 'fill') {
      const typeMode = store.settings.fillTypeMode;
      const blanks = q.blanks || [q.answer];
      if (typeMode && !st.submitted) {
        bodyHtml = `
          <div class="fill-card-box">
            <div class="fill-inputs">
              ${blanks.map((_, i) => `
                <div class="fill-input-row">
                  <span>第 ${i + 1} 空</span>
                  <input type="text" class="fill-input" data-blank="${i}" value="${escHtml(st.inputs[i] || '')}" placeholder="输入答案..." />
                </div>
              `).join('')}
            </div>
            <button class="btn btn-primary" id="btnCheckFill">核对答案</button>
            <button class="btn btn-ghost" id="btnRevealFill">直接看答案</button>
          </div>
        `;
      } else if (!st.revealed && !st.submitted) {
        bodyHtml = `
          <div class="fill-card-box">
            <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:12px">💡 <strong>Anki 极速翻牌法</strong>：先在脑中默念这 ${blanks.length} 个空的答案，然后点击翻牌核对，比打字快 5 倍！</p>
            <button class="btn btn-primary" id="btnRevealFill">👀 显示答案 (Space)</button>
          </div>
        `;
      } else {
        const hlFull = renderFilledSentence(q);
        bodyHtml = `
          <div class="fill-card-box">
            <div class="fill-answer-reveal">
              <div style="font-weight:800;color:var(--ok);margin-bottom:6px">标准答案：${blanks.map((b) => `<span class="fill-blank-hl">${escHtml(b)}</span>`).join(' ')}</div>
              <div style="font-size:0.9rem;color:var(--text-muted)">完整句：${hlFull}</div>
            </div>
            ${!st.submitted ? `
              <div class="self-grade-row">
                <button class="btn btn-ok" id="btnSelfOk">✅ 记住了 (1)</button>
                <button class="btn btn-err" id="btnSelfWrong">❌ 没记住，记入错题本 (2)</button>
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    let feedbackHtml = '';
    if (st.submitted) {
      const ok = st.isCorrect;
      feedbackHtml = `
        <div class="feedback-box ${ok ? 'ok' : 'err'}">
          <div class="feedback-title">
            ${ok ? '✅ 回答正确！' : `❌ 回答有误 · 正确答案：${escHtml(q.answer)}`}
          </div>
          ${q.explanation ? `<div class="feedback-exp"><strong>【解析】</strong>${escHtml(q.explanation)}</div>` : ''}
        </div>
      `;
    }

    const qNumLabel = `原题 #${q.orig_num}`;
    stage.innerHTML = `
      <div class="q-card">
        <div class="q-header">
          <div class="q-badges">
            <span class="badge badge-type">${TYPE_LABELS[q.type]}</span>
            <span class="badge">${escHtml(q.chapter)}</span>
            ${q.is_calc ? '<span class="badge badge-calc">🧮 必考计算</span>' : ''}
            ${rec.inWrong ? `<span class="badge badge-wrong">错 ${rec.wrong} 次</span>` : (rec.correct > 0 ? `<span class="badge badge-killed">已做对 ${rec.correct} 次</span>` : '')}
            ${rec.killed ? `<span class="badge badge-killed">已斩题</span>` : ''}
            <span class="q-num-tag">${qNumLabel}</span>
          </div>
          <div class="q-tools">
            <button class="tool-pill ${rec.starred ? 'starred' : ''}" id="btnStarQ" title="收藏 (S)">${rec.starred ? '⭐ 已收藏' : '☆ 收藏'}</button>
            <button class="tool-pill ${rec.killed ? 'killed' : ''}" id="btnKillQ" title="太简单已掌握，后续跳过 (M)">${rec.killed ? '🗡️ 已斩' : '🗡️ 斩题'}</button>
          </div>
        </div>

        <div class="q-stem">${escHtml(q.question)}</div>
        ${imgHtml}
        ${bodyHtml}
        ${feedbackHtml}

        <div class="q-footer">
          <button class="btn btn-ghost" id="btnPrevQ" ${pracIndex === 0 ? 'disabled' : ''}>← 上一题</button>
          <span class="kbd-hint">快捷键：<kbd>1-5</kbd>/<kbd>A-E</kbd> 选答 · <kbd>Enter</kbd>/<kbd>→</kbd> 下题 · <kbd>S</kbd> 收藏 · <kbd>M</kbd> 斩题</span>
          <button class="btn btn-primary" id="btnNextQ">${pracIndex + 1 < total ? '下一题 →' : '本轮完成 🎉'}</button>
        </div>
      </div>
    `;

    // Bind events
    $$('#practiceStage .opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => handlePracticeOption(q, btn.dataset.opt));
    });
    $('#btnSubmitMulti')?.addEventListener('click', () => submitMultiPractice(q));
    $('#btnRevealFill')?.addEventListener('click', () => {
      st.revealed = true;
      renderPracticeCard();
    });
    $('#btnCheckFill')?.addEventListener('click', () => checkTypedFill(q));
    $('#btnSelfOk')?.addEventListener('click', () => gradeFill(q, true));
    $('#btnSelfWrong')?.addEventListener('click', () => gradeFill(q, false));
    $('#btnStarQ').addEventListener('click', () => { toggleStar(q.id); renderPracticeCard(); });
    $('#btnKillQ').addEventListener('click', () => {
      const k = toggleKill(q.id);
      renderPracticeCard();
      if (k && pracIndex + 1 < pracQueue.length) {
        setTimeout(() => goPractice(pracIndex + 1), 220);
      }
    });
    $('#btnPrevQ').addEventListener('click', () => goPractice(pracIndex - 1));
    $('#btnNextQ').addEventListener('click', () => {
      if (pracIndex + 1 < pracQueue.length) goPractice(pracIndex + 1);
      else {
        showToast('🎉 本轮队列全部刷完！已返回总览');
        switchView('dashboard');
      }
    });
  }

  function renderFilledSentence(q) {
    let text = escHtml(q.question);
    const blanks = q.blanks || [q.answer];
    let idx = 0;
    return text.replace(/____/g, () => {
      const b = blanks[idx++] || '';
      return `<span class="fill-blank-hl">${escHtml(b)}</span>`;
    });
  }

  function handlePracticeOption(q, key) {
    const st = pracSessionMap[q.id];
    if (st.submitted) return;
    if (q.type === 'multi') {
      const idx = st.selected.indexOf(key);
      if (idx >= 0) st.selected.splice(idx, 1);
      else st.selected.push(key);
      renderPracticeCard();
      return;
    }
    st.selected = key;
    st.submitted = true;
    st.isCorrect = (key === q.answer);
    recordResult(q, st.isCorrect);
    renderPracticeCard();
    if (st.isCorrect && store.settings.autoNext && pracIndex + 1 < pracQueue.length) {
      clearTimeout(autoNextTimer);
      autoNextTimer = setTimeout(() => goPractice(pracIndex + 1), 650);
    }
  }

  function submitMultiPractice(q) {
    const st = pracSessionMap[q.id];
    if (st.submitted) return;
    if (!st.selected.length) {
      showToast('请至少选择一个选项');
      return;
    }
    const chosen = st.selected.slice().sort().join('');
    st.submitted = true;
    st.isCorrect = (chosen === q.answer);
    recordResult(q, st.isCorrect);
    renderPracticeCard();
    if (st.isCorrect && store.settings.autoNext && pracIndex + 1 < pracQueue.length) {
      clearTimeout(autoNextTimer);
      autoNextTimer = setTimeout(() => goPractice(pracIndex + 1), 750);
    }
  }

  function normFill(s) {
    return String(s || '').replace(/[\s，,。、；;：:《》“”"‘’'（）()\-—]/g, '').toLowerCase();
  }

  function checkTypedFill(q) {
    const st = pracSessionMap[q.id];
    const inputs = $$('#practiceStage .fill-input').map((el) => el.value.trim());
    st.inputs = inputs;
    const blanks = q.blanks || [q.answer];
    const allMatch = blanks.every((b, i) => {
      const u = normFill(inputs[i]);
      const t = normFill(b);
      return u && (u === t || (t.length >= 4 && (t.includes(u) && u.length >= t.length * 0.7)));
    });
    st.revealed = true;
    st.submitted = true;
    st.isCorrect = allMatch;
    recordResult(q, allMatch);
    renderPracticeCard();
  }

  function gradeFill(q, ok) {
    const st = pracSessionMap[q.id];
    if (st.submitted) return;
    st.submitted = true;
    st.isCorrect = ok;
    recordResult(q, ok);
    renderPracticeCard();
    if (ok && store.settings.autoNext && pracIndex + 1 < pracQueue.length) {
      clearTimeout(autoNextTimer);
      autoNextTimer = setTimeout(() => goPractice(pracIndex + 1), 500);
    }
  }

  function goPractice(nextIdx) {
    clearTimeout(autoNextTimer);
    if (nextIdx < 0 || nextIdx >= pracQueue.length) return;
    pracIndex = nextIdx;
    if (pracQueue[pracIndex]) {
      store.lastState.prac[curSubject].qid = pracQueue[pracIndex].id;
      saveStore();
    }
    renderPracticeCard();
  }

  function renderDrawer() {
    const drawer = $('#cardDrawer');
    if (drawer.classList.contains('hidden')) return;
    const grid = $('#drawerGrid');
    const maxShow = Math.min(pracQueue.length, 300);
    let html = '';
    for (let i = 0; i < maxShow; i++) {
      const q = pracQueue[i];
      const st = pracSessionMap[q.id];
      const rec = store.records[q.id];
      let cls = 'drawer-cell';
      if (i === pracIndex) cls += ' current';
      else if (st?.submitted) cls += st.isCorrect ? ' ok' : ' err';
      else if (rec?.inWrong) cls += ' err';
      else if (rec && (rec.killed || rec.correct > 0)) cls += ' ok';
      html += `<button class="${cls}" data-idx="${i}">${i + 1}</button>`;
    }
    grid.innerHTML = html;
    grid.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => goPractice(Number(b.dataset.idx)));
    });
  }

  // =========================================================
  // VIEW 3: CRAM / FLASHCARD STREAM
  // =========================================================
  function openCramWith(opts = {}) {
    if (opts.chapter) $('#cramChapter').value = opts.chapter;
    if (opts.type) $('#cramType').value = opts.type;
    if (opts.scope) $('#cramScope').value = opts.scope;
    if (opts.onlyAns !== undefined) $('#chkCramOnlyAns').checked = opts.onlyAns;
    cramPage = 1;
    switchView('cram');
  }

  function renderCram() {
    const chap = $('#cramChapter').value;
    const type = $('#cramType').value;
    const scope = $('#cramScope').value;
    const mask = $('#chkCramMask').checked;
    const onlyAns = $('#chkCramOnlyAns').checked;

    let list = getBank().questions;
    if (chap !== 'all') list = list.filter((q) => q.chapter === chap);
    if (type !== 'all') list = list.filter((q) => q.type === type);
    if (scope === 'active') list = list.filter((q) => !store.records[q.id]?.killed);
    else if (scope === 'wrong') list = list.filter((q) => store.records[q.id]?.inWrong);
    else if (scope === 'starred') list = list.filter((q) => store.records[q.id]?.starred);
    else if (scope === 'calc') list = list.filter((q) => q.is_calc);

    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / CRAM_PAGE_SIZE));
    if (cramPage > totalPages) cramPage = totalPages;
    store.lastState.cram[curSubject] = { chapter: chap, type, scope, page: cramPage };
    saveStore();

    $('#cramCountInfo').textContent = `共 ${total} 题 · 第 ${cramPage} / ${totalPages} 页`;
    renderPagination('#cramPaginationTop', cramPage, totalPages);
    renderPagination('#cramPaginationBottom', cramPage, totalPages);

    const container = $('#cramList');
    if (!total) {
      container.innerHTML = `<div class="panel empty-state"><div class="empty-ico">✨</div><h3>没有符合条件的题目</h3></div>`;
      return;
    }

    const slice = list.slice((cramPage - 1) * CRAM_PAGE_SIZE, cramPage * CRAM_PAGE_SIZE);
    container.innerHTML = slice.map((q, idx) => {
      const rec = getRec(q.id);
      const ansSet = new Set(q.type === 'multi' ? q.answer.split('') : [q.answer]);
      let content = '';
      if (q.type === 'single' || q.type === 'multi') {
        const opts = onlyAns ? q.options.filter((o) => ansSet.has(o.key)) : q.options;
        content = `<div class="cram-opts">` +
          opts.map((o) => `<div class="cram-opt ${ansSet.has(o.key) ? 'ans' : ''}"><strong>${o.key}.</strong> ${escHtml(o.text)}</div>`).join('') +
        `</div>`;
      } else if (q.type === 'judge') {
        content = `<div class="cram-ans-line">答案：<span class="cram-ans-spoiler">${q.answer === '对' ? '✅ 正确' : '❌ 错误'}</span></div>`;
      } else {
        const blanks = q.blanks || [q.answer];
        content = `<div class="cram-ans-line">填空答案：<span class="cram-ans-spoiler">${blanks.map((b) => `<span class="fill-blank-hl">${escHtml(b)}</span>`).join(' ')}</span></div>`;
      }

      const imgs = (q.images && q.images.length)
        ? q.images.map((src) => `<div class="q-img-wrap"><img src="${escHtml(src)}" alt="附图" /></div>`).join('')
        : '';

      return `
        <div class="cram-card ${mask ? 'cram-mask' : ''} ${rec.killed ? 'is-killed' : ''}" data-qid="${q.id}">
          <div class="cram-head">
            <div class="q-badges">
              <span class="badge badge-type">${TYPE_LABELS[q.type]}</span>
              <span class="badge">${escHtml(q.chapter)}</span>
              ${q.is_calc ? '<span class="badge badge-calc">🧮 计算</span>' : ''}
              <span class="q-num-tag">#${(cramPage - 1) * CRAM_PAGE_SIZE + idx + 1} (原#${q.orig_num})</span>
            </div>
            <div class="q-tools">
              <button class="tool-pill ${rec.starred ? 'starred' : ''}" data-act="star">${rec.starred ? '⭐' : '☆'}</button>
              <button class="tool-pill ${rec.killed ? 'killed' : ''}" data-act="kill">${rec.killed ? '已斩' : '🗡️ 斩题'}</button>
            </div>
          </div>
          <div class="cram-q">${escHtml(q.question)}</div>
          ${imgs}
          ${content}
          ${q.explanation ? `<div class="cram-exp cram-ans-spoiler"><strong>解析：</strong>${escHtml(q.explanation)}</div>` : ''}
        </div>
      `;
    }).join('');

    container.querySelectorAll('.cram-card').forEach((card) => {
      const qid = card.dataset.qid;
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        if (mask) card.classList.toggle('revealed');
      });
      card.querySelector('[data-act="star"]').addEventListener('click', () => { toggleStar(qid); renderCram(); });
      card.querySelector('[data-act="kill"]').addEventListener('click', () => { toggleKill(qid); renderCram(); });
    });
  }

  function renderPagination(sel, page, totalPages) {
    const el = $(sel);
    el.innerHTML = `
      <button class="btn btn-sm btn-ghost" data-p="${page - 1}" ${page <= 1 ? 'disabled' : ''}>上一页</button>
      <span style="font-family:var(--font-mono);font-size:0.84rem;padding:0 6px">${page} / ${totalPages}</span>
      <button class="btn btn-sm btn-ghost" data-p="${page + 1}" ${page >= totalPages ? 'disabled' : ''}>下一页</button>
    `;
    el.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        cramPage = Number(b.dataset.p);
        renderCram();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // =========================================================
  // VIEW 4: WRONG BOOK
  // =========================================================
  function renderWrongView() {
    $('#wrongClearThreshold').value = String(store.settings.wrongClearThreshold || 2);
    const qs = getBank().questions.filter((q) => store.records[q.id]?.inWrong);
    qs.sort((a, b) => (store.records[b.id]?.wrong || 0) - (store.records[a.id]?.wrong || 0));

    const box = $('#wrongListContainer');
    if (!qs.length) {
      box.innerHTML = `
        <div class="empty-state">
          <div class="empty-ico">🏆</div>
          <h3>当前科目错题本已清空！</h3>
          <p>太强了！去做一套「📝 全真模拟」检验一下，或者切换另一科继续刷题吧。</p>
        </div>
      `;
      return;
    }

    box.innerHTML = `<div class="cram-list">` + qs.map((q) => {
      const r = store.records[q.id];
      const thresh = Number(store.settings.wrongClearThreshold || 2);
      return `
        <div class="cram-card">
          <div class="cram-head">
            <div class="q-badges">
              <span class="badge badge-type">${TYPE_LABELS[q.type]}</span>
              <span class="badge">${escHtml(q.chapter)}</span>
              <span class="badge badge-wrong">错 ${r.wrong} 次 · 连对 ${r.streak}/${thresh}</span>
            </div>
            <div class="q-tools">
              <button class="tool-pill" data-act="drill" data-qid="${q.id}">⚔️ 刷这题</button>
              <button class="tool-pill" data-act="remove" data-qid="${q.id}">✓ 移出</button>
            </div>
          </div>
          <div class="cram-q">${escHtml(q.question)}</div>
          <div class="cram-ans-line">正确答案：${escHtml(q.answer)}${q.type === 'single' ? ' · ' + escHtml(q.options.find((o) => o.key === q.answer)?.text || '') : ''}</div>
          ${q.explanation ? `<div class="cram-exp"><strong>解析：</strong>${escHtml(q.explanation)}</div>` : ''}
        </div>
      `;
    }).join('') + `</div>`;

    box.querySelectorAll('[data-act="drill"]').forEach((b) => {
      b.addEventListener('click', () => launchPractice({ chapter: 'all', type: 'all', scope: 'wrong', order: 'seq', startQid: b.dataset.qid }));
    });
    box.querySelectorAll('[data-act="remove"]').forEach((b) => {
      b.addEventListener('click', () => {
        getRec(b.dataset.qid).inWrong = false;
        saveStore();
        updateGlobalBadges();
        renderWrongView();
      });
    });
  }

  // =========================================================
  // VIEW 5: MOCK EXAM
  // =========================================================
  function renderMockView() {
    if (mockState && !mockState.submitted) {
      $('#mockSetup').classList.add('hidden');
      $('#mockReport').classList.add('hidden');
      $('#mockRunner').classList.remove('hidden');
      renderMockRunner();
      return;
    }
    if (mockState && mockState.submitted) {
      $('#mockSetup').classList.add('hidden');
      $('#mockRunner').classList.add('hidden');
      $('#mockReport').classList.remove('hidden');
      return;
    }
    $('#mockSetup').classList.remove('hidden');
    $('#mockRunner').classList.add('hidden');
    $('#mockReport').classList.add('hidden');

    const bank = getBank();
    $('#mockPresets').innerHTML = bank.mockPresets.map((p) => `
      <div class="mock-preset-card">
        <div>
          <h3>${escHtml(p.title)}</h3>
          <p style="margin-top:6px">${escHtml(p.desc)}</p>
        </div>
        <button class="btn btn-primary" data-preset="${p.id}">开始限时模考</button>
      </div>
    `).join('');

    $$('#mockPresets button').forEach((b) => {
      b.addEventListener('click', () => startMock(b.dataset.preset));
    });

    const hist = store.mockHistory.filter((h) => h.subject === curSubject).slice(-6).reverse();
    const hWrap = $('#mockHistoryWrap');
    if (hist.length) {
      hWrap.innerHTML = `
        <h3 style="margin:22px 0 10px;font-size:0.95rem">📈 最近模考记录</h3>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${hist.map((h) => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:var(--surface-alt);border-radius:10px;border:1px solid var(--border);font-size:0.86rem">
              <span><strong>${escHtml(h.title)}</strong> · ${new Date(h.date).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              <span style="font-family:var(--font-mono);font-weight:800;color:${h.score >= 60 ? 'var(--ok)' : 'var(--err)'}">${h.score} / 100 分（对 ${h.correctCount}/${h.total}）</span>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      hWrap.innerHTML = '';
    }
  }

  function startMock(presetId) {
    const bank = getBank();
    const preset = bank.mockPresets.find((p) => p.id === presetId);
    if (!preset) return;

    const picked = [];
    for (const sp of preset.spec) {
      let pool = bank.questions.filter((q) => q.type === sp.type);
      if (preset.preferHard) {
        const hard = shuffleArray(pool.filter((q) => q.is_calc || store.records[q.id]?.inWrong || (q.images && q.images.length)));
        const rest = shuffleArray(pool.filter((q) => !hard.includes(q)));
        pool = hard.concat(rest);
      } else {
        pool = shuffleArray(pool);
      }
      pool.slice(0, sp.count).forEach((q) => picked.push(Object.assign({}, q, { _pts: sp.pts })));
    }

    mockState = {
      preset,
      questions: picked,
      answers: {}, // idx -> value
      flags: new Set(),
      curIdx: 0,
      secLeft: preset.minutes * 60,
      timerId: null,
      submitted: false,
    };
    mockState.timerId = setInterval(() => {
      if (!mockState || mockState.submitted) return;
      mockState.secLeft--;
      updateMockTimer();
      if (mockState.secLeft <= 0) {
        showToast('⏰ 考试时间到，自动交卷评分！');
        submitMock();
      }
    }, 1000);
    renderMockView();
  }

  function stopMockTimer() {
    if (mockState?.timerId) clearInterval(mockState.timerId);
  }

  function updateMockTimer() {
    if (!mockState) return;
    const m = Math.floor(mockState.secLeft / 60);
    const s = mockState.secLeft % 60;
    const el = $('#mockTimer');
    el.textContent = `⏱️ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    el.classList.toggle('urgent', mockState.secLeft <= 300);
  }

  function renderMockRunner() {
    if (!mockState) return;
    const { questions, answers, flags, curIdx, preset } = mockState;
    $('#mockPaperName').textContent = preset.title;
    const answeredCount = Object.keys(answers).filter((k) => {
      const v = answers[k];
      return Array.isArray(v) ? v.some((x) => x && x.trim()) : Boolean(v);
    }).length;
    $('#mockAnsweredStat').textContent = `已答 ${answeredCount} / ${questions.length}`;
    updateMockTimer();

    // Nav Grid
    $('#mockNavGrid').innerHTML = questions.map((_, i) => {
      const v = answers[i];
      const done = Array.isArray(v) ? v.some((x) => x && x.trim()) : Boolean(v);
      let cls = 'mnav-btn';
      if (i === curIdx) cls += ' cur';
      else if (done) cls += ' done';
      if (flags.has(i)) cls += ' flag';
      return `<button class="${cls}" data-i="${i}">${i + 1}</button>`;
    }).join('');
    $$('#mockNavGrid button').forEach((b) => {
      b.addEventListener('click', () => { mockState.curIdx = Number(b.dataset.i); renderMockRunner(); });
    });

    const q = questions[curIdx];
    const curAns = answers[curIdx];
    const imgHtml = (q.images && q.images.length)
      ? q.images.map((src) => `<div class="q-img-wrap"><img src="${escHtml(src)}" alt="附图" /></div>`).join('')
      : '';

    let bodyHtml = '';
    if (q.type === 'single' || q.type === 'judge') {
      bodyHtml = `<div class="options-list ${q.type === 'judge' ? 'judge-grid' : ''}">` +
        q.options.map((o) => `
          <button class="opt-btn ${curAns === o.key ? 'selected' : ''}" data-k="${escHtml(o.key)}">
            <span class="opt-key">${escHtml(o.key)}</span>
            <span class="opt-text">${escHtml(o.text)}</span>
          </button>
        `).join('') + `</div>`;
    } else if (q.type === 'multi') {
      const set = new Set(Array.isArray(curAns) ? curAns : []);
      bodyHtml = `<div class="options-list">` +
        q.options.map((o) => `
          <button class="opt-btn ${set.has(o.key) ? 'selected' : ''}" data-k="${escHtml(o.key)}">
            <span class="opt-key">${escHtml(o.key)}</span>
            <span class="opt-text">${escHtml(o.text)}</span>
          </button>
        `).join('') + `</div>`;
    } else if (q.type === 'fill') {
      const blanks = q.blanks || [q.answer];
      const vals = Array.isArray(curAns) ? curAns : [];
      bodyHtml = `<div class="fill-card-box"><div class="fill-inputs">` +
        blanks.map((_, i) => `
          <div class="fill-input-row">
            <span>第 ${i + 1} 空</span>
            <input type="text" class="fill-input" data-bi="${i}" value="${escHtml(vals[i] || '')}" placeholder="输入答案..." />
          </div>
        `).join('') + `</div></div>`;
    }

    $('#mockQuestionArea').innerHTML = `
      <div class="q-card">
        <div class="q-header">
          <div class="q-badges">
            <span class="badge badge-type">第 ${curIdx + 1} 题 · ${TYPE_LABELS[q.type]} (${q._pts}分)</span>
            <span class="badge">${escHtml(q.chapter)}</span>
          </div>
          <button class="tool-pill ${flags.has(curIdx) ? 'starred' : ''}" id="btnMockFlag">${flags.has(curIdx) ? '🚩 已标记' : '🏳️ 标记待查'}</button>
        </div>
        <div class="q-stem">${escHtml(q.question)}</div>
        ${imgHtml}
        ${bodyHtml}
        <div class="q-footer">
          <button class="btn btn-ghost" id="btnMockPrev" ${curIdx === 0 ? 'disabled' : ''}>← 上一题</button>
          <button class="btn btn-primary" id="btnMockNext">${curIdx + 1 < questions.length ? '下一题 →' : '检查并交卷'}</button>
        </div>
      </div>
    `;

    $$('#mockQuestionArea .opt-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.dataset.k;
        if (q.type === 'multi') {
          const arr = Array.isArray(mockState.answers[curIdx]) ? mockState.answers[curIdx].slice() : [];
          const p = arr.indexOf(k);
          if (p >= 0) arr.splice(p, 1);
          else arr.push(k);
          mockState.answers[curIdx] = arr;
        } else {
          mockState.answers[curIdx] = k;
        }
        renderMockRunner();
      });
    });

    $$('#mockQuestionArea .fill-input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const arr = Array.isArray(mockState.answers[curIdx]) ? mockState.answers[curIdx].slice() : [];
        arr[Number(inp.dataset.bi)] = inp.value;
        mockState.answers[curIdx] = arr;
      });
    });

    $('#btnMockFlag').addEventListener('click', () => {
      if (flags.has(curIdx)) flags.delete(curIdx);
      else flags.add(curIdx);
      renderMockRunner();
    });
    $('#btnMockPrev').addEventListener('click', () => { mockState.curIdx--; renderMockRunner(); });
    $('#btnMockNext').addEventListener('click', () => {
      if (curIdx + 1 < questions.length) { mockState.curIdx++; renderMockRunner(); }
      else submitMock();
    });
  }

  function submitMock() {
    if (!mockState || mockState.submitted) return;
    stopMockTimer();
    mockState.submitted = true;

    let rawScore = 0, maxScore = 0, correctCount = 0;
    const chapStats = {};
    const details = mockState.questions.map((q, i) => {
      maxScore += q._pts;
      const u = mockState.answers[i];
      let ok = false;
      let userText = '未作答';
      if (q.type === 'single' || q.type === 'judge') {
        userText = u || '未作答';
        ok = (u === q.answer);
      } else if (q.type === 'multi') {
        const chosen = Array.isArray(u) ? u.slice().sort().join('') : '';
        userText = chosen || '未作答';
        ok = (chosen === q.answer);
      } else if (q.type === 'fill') {
        const blanks = q.blanks || [q.answer];
        const arr = Array.isArray(u) ? u : [];
        userText = arr.some((x) => x && x.trim()) ? arr.join('；') : '未作答';
        ok = blanks.every((b, bi) => {
          const ua = normFill(arr[bi]);
          const ta = normFill(b);
          return ua && (ua === ta || (ta.length >= 4 && ta.includes(ua) && ua.length >= ta.length * 0.7));
        });
      }
      if (ok) { rawScore += q._pts; correctCount++; }
      recordResult(q, ok);

      if (!chapStats[q.chapter]) chapStats[q.chapter] = { ok: 0, total: 0 };
      chapStats[q.chapter].total++;
      if (ok) chapStats[q.chapter].ok++;
      return { q, ok, userText };
    });

    const finalScore = Math.min(100, Math.round((rawScore / maxScore) * 100));
    store.mockHistory.push({
      subject: curSubject,
      title: mockState.preset.title,
      score: finalScore,
      correctCount,
      total: details.length,
      date: Date.now(),
    });
    saveStore();

    const wrongDetails = details.filter((d) => !d.ok);
    const reportEl = $('#mockReport');
    reportEl.innerHTML = `
      <div class="score-banner">
        <div style="font-size:0.9rem;color:var(--text-muted);margin-bottom:6px">${escHtml(mockState.preset.title)} · 交卷成绩单</div>
        <div class="score-big ${finalScore >= 60 ? 'pass' : 'fail'}">${finalScore} <span style="font-size:1.2rem">分</span></div>
        <div style="margin-top:8px;color:var(--text-muted)">答对 <strong>${correctCount}</strong> / ${details.length} 题 · 本次错题已全部自动收入「错题本」</div>
        <div style="margin-top:16px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button class="btn btn-primary" id="btnMockBack">返回模考大厅</button>
          ${wrongDetails.length ? `<button class="btn btn-secondary" id="btnMockDrillWrong">⚔️ 立即去刷错题本</button>` : ''}
        </div>
      </div>

      <div class="panel">
        <div class="panel-head"><h2>📊 各模块得分诊断（优先补弱项）</h2></div>
        <div class="chapter-grid">
          ${Object.entries(chapStats).sort((a, b) => (a[1].ok / a[1].total) - (b[1].ok / b[1].total)).map(([name, st]) => {
            const p = Math.round((st.ok / st.total) * 100);
            return `
              <div class="chap-card" style="cursor:default">
                <div class="chap-top"><div class="chap-name">${escHtml(name)}</div><div class="chap-cnt">${st.ok}/${st.total} (${p}%)</div></div>
                <div class="chap-bar"><div class="chap-bar-fill" style="width:${p}%;background:${p < 60 ? 'var(--err)' : p < 85 ? 'var(--warn)' : 'var(--ok)'}"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>📋 本卷错题解析 (${wrongDetails.length} 题)</h2>
        </div>
        ${wrongDetails.length ? `<div class="cram-list">` + wrongDetails.map(({ q, userText }, i) => `
          <div class="cram-card">
            <div class="cram-head">
              <div class="q-badges">
                <span class="badge badge-type">${TYPE_LABELS[q.type]}</span>
                <span class="badge">${escHtml(q.chapter)}</span>
                <span class="badge badge-wrong">你的答案：${escHtml(userText)}</span>
              </div>
            </div>
            <div class="cram-q">${i + 1}. ${escHtml(q.question)}</div>
            <div class="cram-ans-line">正确答案：${escHtml(q.answer)}${q.type === 'single' ? ' · ' + escHtml(q.options.find((o) => o.key === q.answer)?.text || '') : ''}</div>
            ${q.explanation ? `<div class="cram-exp"><strong>解析：</strong>${escHtml(q.explanation)}</div>` : ''}
          </div>
        `).join('') + `</div>` : '<div class="empty-state"><div class="empty-ico">💯</div><h3>全对满分！期末稳了！</h3></div>'}
      </div>
    `;

    $('#btnMockBack').addEventListener('click', () => { mockState = null; renderMockView(); });
    $('#btnMockDrillWrong')?.addEventListener('click', () => { mockState = null; switchView('wrong'); });
    renderMockView();
  }

  // =========================================================
  // VIEW 6: SEARCH
  // =========================================================
  function renderSearchView() {
    const bank = getBank();
    $('#searchHotTags').innerHTML = `<span style="font-size:0.78rem;color:var(--text-light);align-self:center">高频热搜：</span>` +
      bank.hotTags.map((t) => `<button class="hot-tag" data-tag="${escHtml(t)}">${escHtml(t)}</button>`).join('');
    $$('#searchHotTags button').forEach((b) => {
      b.addEventListener('click', () => {
        $('#searchInput').value = b.dataset.tag;
        runSearch();
      });
    });
    runSearch();
  }

  function runSearch() {
    const kw = $('#searchInput').value.trim();
    const scope = $('#searchScopeSelect').value;
    const meta = $('#searchMeta');
    const resBox = $('#searchResults');

    if (!kw) {
      meta.textContent = '输入任意关键词即可秒搜全库题目、选项、答案与解析。';
      resBox.innerHTML = '';
      return;
    }

    const pool = scope === 'all'
      ? [
          ...BANKS.ct.questions.map((q) => ({ q, subj: 'ct', subjName: '计算思维' })),
          ...BANKS.hist.questions.map((q) => ({ q, subj: 'hist', subjName: '近代史纲' })),
        ]
      : getBank().questions.map((q) => ({ q, subj: curSubject, subjName: getBank().name }));

    const low = kw.toLowerCase();
    const hits = pool.filter(({ q }) => {
      const blob = [q.question, q.answer, q.explanation || '', ...(q.options || []).map((o) => o.text)].join(' ').toLowerCase();
      return blob.includes(low);
    });

    meta.textContent = `找到 ${hits.length} 条相关题目${hits.length > 60 ? '（仅展示前 60 条，可增加关键词缩小范围）' : ''}`;
    const re = new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const hl = (txt) => escHtml(txt).replace(re, (m) => `<mark>${m}</mark>`);

    resBox.innerHTML = hits.slice(0, 60).map(({ q, subj, subjName }) => `
      <div class="cram-card">
        <div class="cram-head">
          <div class="q-badges">
            <span class="badge badge-type">${subjName} · ${TYPE_LABELS[q.type]}</span>
            <span class="badge">${escHtml(q.chapter)}</span>
          </div>
          <button class="tool-pill" data-jump-subj="${subj}" data-jump-id="${q.id}">去刷此题 →</button>
        </div>
        <div class="cram-q">${hl(q.question)}</div>
        ${(q.type === 'single' || q.type === 'multi') ? `<div class="cram-opts">${q.options.map((o) => `<div class="cram-opt ${(q.type === 'multi' ? q.answer.includes(o.key) : q.answer === o.key) ? 'ans' : ''}"><strong>${o.key}.</strong> ${hl(o.text)}</div>`).join('')}</div>` : ''}
        <div class="cram-ans-line">答案：${hl(q.answer)}</div>
        ${q.explanation ? `<div class="cram-exp"><strong>解析：</strong>${hl(q.explanation)}</div>` : ''}
      </div>
    `).join('');

    resBox.querySelectorAll('[data-jump-id]').forEach((b) => {
      b.addEventListener('click', () => {
        const s = b.dataset.jumpSubj;
        const qid = b.dataset.jumpId;
        if (s !== curSubject) setSubject(s);
        launchPractice({ chapter: 'all', type: 'all', scope: 'all_inc_killed', order: 'seq', startQid: qid });
      });
    });
  }

  // =========================================================
  // VIEW 7: CHEATSHEET
  // =========================================================
  function renderCheatsheet() {
    $('#cheatTitle').textContent = `📖 ${getBank().name} · 考前救急宝典`;
    const cards = (window.CHEATSHEETS || {})[curSubject] || [];
    $('#cheatGrid').innerHTML = cards.map((c) => `
      <div class="cheat-card">
        <h3>${c.title}</h3>
        <div>${c.html}</div>
      </div>
    `).join('');
  }

  // =========================================================
  // MODALS (SHORTCUTS & BACKUP)
  // =========================================================
  function openModal(title, html) {
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = html;
    $('#modalBackdrop').classList.remove('hidden');
  }
  function closeModal() { $('#modalBackdrop').classList.add('hidden'); }

  function openShortcutsModal() {
    openModal('⌨️ 键盘极速刷题快捷键', `
      <p style="color:var(--text-muted);margin-bottom:12px">在「🚀 智能刷题」页面中手不离键盘，刷题速度直接翻倍：</p>
      <ul style="padding-left:20px;line-height:2">
        <li><kbd>1</kbd>–<kbd>5</kbd> 或 <kbd>A</kbd>–<kbd>E</kbd>：选择对应选项（判断题可用 <kbd>1</kbd>/<kbd>T</kbd> 选正确，<kbd>2</kbd>/<kbd>F</kbd> 选错误）</li>
        <li><kbd>Enter</kbd>：多选题提交答案；已提交时直接切下一题</li>
        <li><kbd>→</kbd> / <kbd>←</kbd>：下一题 / 上一题</li>
        <li><kbd>Space</kbd>：填空翻牌模式显示答案</li>
        <li><kbd>S</kbd>：收藏 / 取消收藏当前题</li>
        <li><kbd>M</kbd>：一键「斩题」（已会题永久跳过）</li>
      </ul>
    `);
  }

  async function copyQuickSyncCode() {
    const code = await encodeSyncCode();
    try {
      await navigator.clipboard.writeText(code);
      showToast('✅ 进度口令已复制！发给微信文件传输助手即可防丢/跨设备同步');
    } catch {
      openBackupModal();
      showToast('请手动全选复制口令');
    }
  }

  function openBackupModal() {
    const recCount = countRecordedQuestions();
    const lastSaved = store.updatedAt ? new Date(store.updatedAt).toLocaleString('zh-CN') : '尚未保存';
    openModal('💾 刷题进度防丢、同步与恢复', `
      <div class="storage-diag">
        <span class="diag-chip ${storageHealth.localStorage ? 'ok' : 'err'}">localStorage: ${storageHealth.localStorage ? '正常' : '受限'}</span>
        <span class="diag-chip ${storageHealth.indexedDB ? 'ok' : 'err'}">IndexedDB 热备: ${storageHealth.indexedDB ? '正常' : '待启用'}</span>
        <span class="diag-chip">已记录: ${recCount} 题</span>
      </div>
      <p style="color:var(--text-muted);font-size:0.84rem;margin-bottom:12px">
        系统已开启 <strong>localStorage + IndexedDB 双引擎自动保存</strong>（上次保存：${escHtml(lastSaved)}）。<br/>
        💡 <strong>防丢秘籍</strong>：请用系统浏览器（Chrome/Edge/Safari）普通模式打开，<strong>不要在微信/QQ内置浏览器或无痕模式下长期刷题</strong>；跨手机/电脑同步请直接用下方「进度口令」。
      </p>

      <div style="margin-bottom:14px">
        <div style="font-weight:700;font-size:0.88rem;margin-bottom:6px">🔑 进度口令（跨设备 / 防清缓存神器）</div>
        <textarea class="sync-textarea" id="syncCodeBox" placeholder="正在生成进度口令...（也可以把之前的口令粘贴到这里点恢复）"></textarea>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
          <button class="btn btn-primary btn-sm" id="btnCopySyncCode">📋 复制进度口令</button>
          <button class="btn btn-secondary btn-sm" id="btnCopySyncUrl">🔗 复制带进度书签链接</button>
          <button class="btn btn-ok btn-sm" id="btnApplySyncMerge">♻️ 粘贴口令并合并恢复</button>
        </div>
      </div>

      <hr style="border:none;border-top:1px solid var(--border);margin:14px 0" />
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px">
        <button class="btn btn-ghost btn-sm" id="btnExportJson">⬇️ 导出 JSON 文件</button>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer">
          ⬆️ 导入 JSON 文件
          <input type="file" id="inpImportJson" accept=".json" style="display:none" />
        </label>
        <button class="btn btn-ghost btn-sm danger-text" id="btnResetAll" style="margin-left:auto">重置全部进度</button>
      </div>
    `);

    encodeSyncCode().then((code) => {
      const box = $('#syncCodeBox');
      if (box) box.value = code;
    });

    $('#btnCopySyncCode').addEventListener('click', async () => {
      const box = $('#syncCodeBox');
      const code = box.value.trim() || await encodeSyncCode();
      box.value = code;
      try {
        await navigator.clipboard.writeText(code);
        showToast('✅ 已复制进度口令！发到微信文件传输助手即可随时找回');
      } catch {
        box.select();
        document.execCommand('copy');
        showToast('✅ 已复制进度口令');
      }
    });

    $('#btnCopySyncUrl').addEventListener('click', async () => {
      const code = await encodeSyncCode();
      const base = location.href.split('#')[0];
      const url = `${base}#sync=${encodeURIComponent(code)}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast('✅ 已复制专属恢复链接！收藏为书签，点开即刻还原进度');
      } catch {
        $('#syncCodeBox').value = url;
        $('#syncCodeBox').select();
        showToast('已填入输入框，请手动复制链接');
      }
    });

    $('#btnApplySyncMerge').addEventListener('click', async () => {
      let raw = $('#syncCodeBox').value.trim();
      const m = raw.match(/#sync=([^\s]+)/);
      if (m) raw = decodeURIComponent(m[1]);
      if (!raw) { showToast('请先粘贴进度口令'); return; }
      try {
        const decoded = await decodeSyncCode(raw);
        const cnt = Object.keys(decoded.records).length;
        mergeRecordsIntoStore(decoded, false);
        closeModal();
        showToast(`✅ 成功恢复并合并了 ${cnt} 道题的刷题记录！`);
      } catch (err) {
        showToast(`❌ 恢复失败：${err.message || '口令格式无效'}`);
      }
    });

    $('#btnExportJson').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `期末速通进度备份_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      showToast('✅ 备份已导出');
    });

    $('#inpImportJson').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || typeof data.records !== 'object') throw new Error('格式不对');
          store = normalizeStore(data);
          saveStore();
          updateGlobalBadges();
          renderCurrentView();
          closeModal();
          showToast('✅ 进度已成功恢复！');
        } catch {
          showToast('❌ 备份文件格式无效');
        }
      };
      reader.readAsText(file);
    });

    $('#btnResetAll').addEventListener('click', () => {
      if (!confirm('确定要清空所有刷题记录、错题本、收藏和斩题数据吗？此操作不可撤销！')) return;
      store.records = {};
      store.mockHistory = [];
      store.lastState = defaultLastState();
      sessionStreak = 0;
      saveStore();
      updateGlobalBadges();
      renderCurrentView();
      closeModal();
      showToast('已重置全部刷题进度');
    });
  }

  // =========================================================
  // GLOBAL KEYBOARD HANDLER
  // =========================================================
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (!$('#modalBackdrop').classList.contains('hidden')) {
      if (e.key === 'Escape') closeModal();
      return;
    }
    if (curView !== 'practice' || !pracQueue.length) return;

    const q = pracQueue[pracIndex];
    const st = pracSessionMap[q.id];
    const k = e.key.toLowerCase();

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (pracIndex + 1 < pracQueue.length) goPractice(pracIndex + 1);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (pracIndex > 0) goPractice(pracIndex - 1);
      return;
    }
    if (k === 's') {
      e.preventDefault();
      toggleStar(q.id);
      renderPracticeCard();
      return;
    }
    if (k === 'm') {
      e.preventDefault();
      const killed = toggleKill(q.id);
      renderPracticeCard();
      if (killed && pracIndex + 1 < pracQueue.length) setTimeout(() => goPractice(pracIndex + 1), 200);
      return;
    }

    if (q.type === 'single' || q.type === 'multi') {
      const idxMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
      if (k in idxMap && !st.submitted) {
        const opt = q.options[idxMap[k]];
        if (opt) { e.preventDefault(); handlePracticeOption(q, opt.key); }
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (q.type === 'multi' && !st.submitted) submitMultiPractice(q);
        else if (st.submitted && pracIndex + 1 < pracQueue.length) goPractice(pracIndex + 1);
      }
    } else if (q.type === 'judge') {
      if (!st.submitted && (k === '1' || k === 't' || k === 'a')) {
        e.preventDefault(); handlePracticeOption(q, '对');
      } else if (!st.submitted && (k === '2' || k === 'f' || k === 'b')) {
        e.preventDefault(); handlePracticeOption(q, '错');
      } else if (e.key === 'Enter' && st.submitted && pracIndex + 1 < pracQueue.length) {
        e.preventDefault(); goPractice(pracIndex + 1);
      }
    } else if (q.type === 'fill') {
      if (e.key === ' ' && !st.revealed && !st.submitted) {
        e.preventDefault(); st.revealed = true; renderPracticeCard();
      } else if (st.revealed && !st.submitted && k === '1') {
        e.preventDefault(); gradeFill(q, true);
      } else if (st.revealed && !st.submitted && k === '2') {
        e.preventDefault(); gradeFill(q, false);
      } else if (e.key === 'Enter' && st.submitted && pracIndex + 1 < pracQueue.length) {
        e.preventDefault(); goPractice(pracIndex + 1);
      }
    }
  });

  // =========================================================
  // INIT & EVENT WIRING
  // =========================================================
  function init() {
    // Apply saved theme & toggles
    document.body.setAttribute('data-theme', store.settings.theme || 'light');
    $('#themeToggle').textContent = store.settings.theme === 'dark' ? '☀️' : '🌙';
    $('#chkAutoNext').checked = store.settings.autoNext;
    $('#chkFillType').checked = store.settings.fillTypeMode;

    // Subject buttons
    $$('.subj-btn').forEach((b) => b.addEventListener('click', () => setSubject(b.dataset.subj)));
    // Nav tabs
    $$('.nav-tab').forEach((t) => t.addEventListener('click', () => switchView(t.dataset.view)));

    // Top utilities
    $('#themeToggle').addEventListener('click', () => {
      store.settings.theme = store.settings.theme === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', store.settings.theme);
      $('#themeToggle').textContent = store.settings.theme === 'dark' ? '☀️' : '🌙';
      saveStore();
    });
    $('#shortcutsBtn').addEventListener('click', openShortcutsModal);
    $('#backupBtn').addEventListener('click', openBackupModal);
    $('#saveStatusPill').addEventListener('click', openBackupModal);
    $('#btnBannerBackup').addEventListener('click', copyQuickSyncCode);
    $('#btnDismissBanner').addEventListener('click', () => $('#envBanner').classList.add('hidden'));
    $('#modalClose').addEventListener('click', closeModal);
    $('#modalBackdrop').addEventListener('click', (e) => { if (e.target.id === 'modalBackdrop') closeModal(); });

    // Dashboard CTAs
    $('#btnQuickSprint').addEventListener('click', () => launchPractice({ chapter: 'all', type: 'all', scope: 'smart', order: 'smart' }));
    $('#btnResumeLast').addEventListener('click', () => {
      restoreSubjectFilters(curSubject);
      const qid = store.lastState.prac[curSubject]?.qid || null;
      rebuildPracticeQueue(qid);
      switchView('practice');
    });
    $('#btnQuickSpecial').addEventListener('click', () => {
      if (curSubject === 'ct') launchPractice({ chapter: 'all', type: 'all', scope: 'calc', order: 'seq' });
      else launchPractice({ chapter: '新版增补：二十大与新时代核心题（导学与训练）', type: 'all', scope: 'all', order: 'seq' });
    });
    $('#btnQuickMock').addEventListener('click', () => switchView('mock'));
    $('#kpiWrongCard').addEventListener('click', () => switchView('wrong'));
    $('#btnPracticeUnseen').addEventListener('click', () => launchPractice({ chapter: 'all', type: 'all', scope: 'unseen', order: 'seq' }));
    $('#btnPracticeStarred').addEventListener('click', () => launchPractice({ chapter: 'all', type: 'all', scope: 'starred', order: 'seq' }));

    // Practice filters
    ['#pracChapter', '#pracType', '#pracScope', '#pracOrder'].forEach((sel) => {
      $(sel).addEventListener('change', () => rebuildPracticeQueue());
    });
    $('#chkAutoNext').addEventListener('change', (e) => { store.settings.autoNext = e.target.checked; saveStore(); });
    $('#chkFillType').addEventListener('change', (e) => {
      store.settings.fillTypeMode = e.target.checked;
      saveStore();
      renderPracticeCard();
    });
    $('#btnToggleCardDrawer').addEventListener('click', () => {
      $('#cardDrawer').classList.toggle('hidden');
      renderDrawer();
    });
    $('#btnCloseDrawer').addEventListener('click', () => $('#cardDrawer').classList.add('hidden'));

    // Cram filters
    ['#cramChapter', '#cramType', '#cramScope', '#chkCramMask', '#chkCramOnlyAns'].forEach((sel) => {
      $(sel).addEventListener('change', () => { cramPage = 1; renderCram(); });
    });

    // Wrong book controls
    $('#wrongClearThreshold').addEventListener('change', (e) => {
      store.settings.wrongClearThreshold = Number(e.target.value);
      saveStore();
      renderWrongView();
    });
    $('#btnStartWrongDrill').addEventListener('click', () => {
      launchPractice({ chapter: 'all', type: 'all', scope: 'wrong', order: 'smart' });
    });
    $('#btnClearWrong').addEventListener('click', () => {
      if (!confirm('确定清空当前科目的错题本吗？')) return;
      for (const q of getBank().questions) {
        if (store.records[q.id]) store.records[q.id].inWrong = false;
      }
      saveStore();
      updateGlobalBadges();
      renderWrongView();
      showToast('已清空当前科目错题本');
    });

    // Mock controls
    $('#btnAbortMock').addEventListener('click', () => {
      if (!confirm('确定要退出当前模拟考吗？')) return;
      stopMockTimer();
      mockState = null;
      renderMockView();
    });
    $('#btnSubmitMock').addEventListener('click', () => {
      if (confirm('确定要交卷评分吗？')) submitMock();
    });

    // Search
    let sTimer = null;
    $('#searchInput').addEventListener('input', () => {
      clearTimeout(sTimer);
      sTimer = setTimeout(runSearch, 160);
    });
    $('#searchScopeSelect').addEventListener('change', runSearch);
    $('#btnClearSearch').addEventListener('click', () => { $('#searchInput').value = ''; runSearch(); });

    // Restore last subject, streak & view!
    curSubject = store.lastState.subject || 'ct';
    sessionStreak = store.lastState.sessionStreak || 0;
    document.body.setAttribute('data-subject', curSubject);
    $$('.subj-btn').forEach((b) => {
      const act = b.dataset.subj === curSubject;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    populateFilters();
    restoreSubjectFilters(curSubject);
    updateGlobalBadges();
    updateSaveStatusUI();
    checkEnvironmentBanner();

    // Restore last view (if practice/cram/wrong/cheatsheet, jump right back!)
    const savedView = store.lastState.view;
    if (savedView && ['practice', 'cram', 'wrong', 'cheatsheet'].includes(savedView)) {
      curView = savedView;
      $$('.nav-tab').forEach((t) => t.classList.toggle('active', t.dataset.view === savedView));
      $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${savedView}`));
      renderCurrentView();
    } else {
      renderDashboard();
    }

    // Request persistent browser storage so mobile browsers don't auto-evict data
    if (navigator.storage?.persist) {
      navigator.storage.persist().then((ok) => { storageHealth.persisted = ok; }).catch(() => {});
    }

    // Flush state on tab hide / close
    window.addEventListener('pagehide', () => saveStore());
    window.addEventListener('beforeunload', () => saveStore());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveStore();
    });

    // Check URL #sync= bookmark restoration
    const hashMatch = location.hash.match(/#sync=([^&]+)/);
    if (hashMatch) {
      decodeSyncCode(decodeURIComponent(hashMatch[1])).then((decoded) => {
        const cnt = Object.keys(decoded.records).length;
        mergeRecordsIntoStore(decoded, false);
        history.replaceState(null, '', location.pathname + location.search);
        showToast(`🔗 已从专属书签自动恢复 ${cnt} 道题的刷题进度！`);
      }).catch(() => {
        showToast('⚠️ 链接中的进度参数解析失败');
      });
    }

    // Async IndexedDB recovery check: if localStorage was wiped or older, recover automatically!
    idbGet().then((idbData) => {
      updateSaveStatusUI();
      if (!idbData) {
        if (countRecordedQuestions() > 0) idbSet(store);
        return;
      }
      const normIdb = normalizeStore(idbData);
      const lsCnt = countRecordedQuestions(store.records);
      const idbCnt = countRecordedQuestions(normIdb.records);
      if ((lsCnt === 0 && idbCnt > 0) || (normIdb.updatedAt > store.updatedAt && idbCnt >= lsCnt)) {
        store = normIdb;
        curSubject = store.lastState.subject || 'ct';
        sessionStreak = store.lastState.sessionStreak || 0;
        document.body.setAttribute('data-subject', curSubject);
        $$('.subj-btn').forEach((b) => b.classList.toggle('active', b.dataset.subj === curSubject));
        populateFilters();
        restoreSubjectFilters(curSubject);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
        updateGlobalBadges();
        updateSaveStatusUI();
        renderCurrentView();
        showToast(`♻️ 已自动从本地数据库恢复 ${idbCnt} 道题的刷题记录！`);
      }
    });
  }

  init();
})();
