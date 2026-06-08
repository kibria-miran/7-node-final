const API = `${window.location.origin}/api`;
let user, chapters, currentChapter, currentSectionIdx = 0, continueEnabled = false;
let currentModule = 'nodejs';
let hintIndex = 0;

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('mq-theme', theme);
}
// restore saved theme on load
(function() {
  const saved = localStorage.getItem('mq-theme') || '';
  document.documentElement.setAttribute('data-theme', saved);
  document.addEventListener('DOMContentLoaded', () => {
    const sel = document.getElementById('theme-select');
    if (sel) sel.value = saved;
  });
})();

/* ── Offline cache ── */
function clearChapterCache() {
  Object.keys(localStorage).filter(k => k.startsWith('mq_ch_')).forEach(k => localStorage.removeItem(k));
}
function cacheChapter(id, data) {
  try { localStorage.setItem(`mq_ch_${id}`, JSON.stringify(data)); } catch(e) {}
}
function getCachedChapter(id) {
  try { const d = localStorage.getItem(`mq_ch_${id}`); return d ? JSON.parse(d) : null; } catch(e) { return null; }
}

/* ── Background animation: Matrix rain ── */
function initStars() {
  const canvas = document.createElement('canvas');
  canvas.id = 'stars-canvas';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');

  const CHARS = 'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF<>{}[]|/\\'.split('');
  const FONT_SIZE = 14;
  let W, H, cols, drops;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / FONT_SIZE);
    drops = Array.from({ length: cols }, () => Math.random() * -50);
  }

  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, W, H);

    ctx.font = FONT_SIZE + 'px Share Tech Mono';

    for (let i = 0; i < drops.length; i++) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];
      const y = drops[i] * FONT_SIZE;

      // Bright white head
      ctx.fillStyle = '#aaffaa';
      ctx.fillText(char, i * FONT_SIZE, y);

      // Dim green trail (previous char)
      if (drops[i] > 1) {
        ctx.fillStyle = '#008f11';
        ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * FONT_SIZE, y - FONT_SIZE);
      }

      if (y > H && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.5;
    }
  }

  setInterval(draw, 33);
}

/* ── Hero classes ── */
const CLASSES = [
  { name: 'Architect', emoji: '🏗️', desc: 'Master of structure and design', color: '#4a7fd4' },
  { name: 'Sage',      emoji: '🧙', desc: 'Wielder of logic and wisdom',    color: '#d44a4a' },
  { name: 'Rogue',     emoji: '⚡', desc: 'Fast, efficient, unconventional', color: '#4ad47a' },
  { name: 'Guardian',  emoji: '🛡️', desc: 'Resilient and dependable',       color: '#d4a84a' },
];

/* ── Init ── */
window.addEventListener('DOMContentLoaded', async () => {
  // Fix #12: Only clear cache on version mismatch, not every load
  const CACHE_VERSION = '2.0';
  if (localStorage.getItem('mq_cache_version') !== CACHE_VERSION) {
    Object.keys(localStorage).filter(k => k.startsWith('mq_ch_')).forEach(k => localStorage.removeItem(k));
    localStorage.setItem('mq_cache_version', CACHE_VERSION);
  }
  initStars();

  // Fix #13: Safe JSON parse for saved user
  const savedRaw = localStorage.getItem('mq_user');
  let savedUser = null;
  if (savedRaw) {
    try { savedUser = JSON.parse(savedRaw); } catch (_) { localStorage.removeItem('mq_user'); }
  }
  if (savedUser) {
    user = savedUser;
    if (user.classColor) document.documentElement.style.setProperty('--accent', user.classColor);
    document.getElementById('hero-select-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    updateTopBar();
    await syncUserFromDB();
    await loadChapters();
    // Resume last position
    const last = JSON.parse(localStorage.getItem('mq_last') || 'null');
    if (last) openChapter(last.chapterId, last.sectionIdx);
  } else {
    showHeroSelect();
  }
});

async function syncUserFromDB() {
  if (!user?._id) return;
  try {
    const res = await fetch(`${API}/user/${user._id}`);
    if (!res.ok) {
      if (res.status === 404) { localStorage.removeItem('mq_user'); user = null; }
      return;
    }
    const fresh = await res.json();
    user = { ...fresh, classColor: user.classColor };
    localStorage.setItem('mq_user', JSON.stringify(user));
    updateTopBar();
  } catch (e) {
    console.warn('Could not sync user from DB, using cached data');
  }
}

/* ── Hero Select ── */
let selectedClass = null;

function showHeroSelect() {
  document.getElementById('hero-select-screen').classList.remove('hidden');
  renderClassCards();
  document.getElementById('hero-name-input').addEventListener('input', checkStartReady);
  document.getElementById('start-quest-btn').addEventListener('click', startQuest);
}

function renderClassCards() {
  const container = document.getElementById('class-cards');
  container.innerHTML = '';
  for (const cls of CLASSES) {
    const card = document.createElement('div');
    card.className = 'class-card';
    card.dataset.class = cls.name;
    card.innerHTML = `
      <span class="class-emoji">${cls.emoji}</span>
      <span class="class-name">${cls.name}</span>
      <span class="class-desc">${cls.desc}</span>
    `;
    card.addEventListener('click', () => {
      selectedClass = cls.name;
      document.querySelectorAll('.class-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      document.documentElement.style.setProperty('--accent', cls.color);
      checkStartReady();
    });
    container.appendChild(card);
  }
}

function checkStartReady() {
  const nameOk = document.getElementById('hero-name-input').value.trim().length > 0;
  document.getElementById('start-quest-btn').disabled = !(nameOk && selectedClass);
}

async function startQuest() {
  const name = document.getElementById('hero-name-input').value.trim();
  const cls = CLASSES.find(c => c.name === selectedClass);
  const btn = document.getElementById('start-quest-btn');
  btn.disabled = true;
  btn.textContent = '[ INITIALIZING... ]';

  try {
    const res = await fetch(`${API}/user`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, heroClass: cls.name, classColor: cls.color })
    });
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    user = await res.json();
    user.classColor = cls.color;
    localStorage.setItem('mq_user', JSON.stringify(user));
    document.getElementById('hero-select-screen').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');
    updateTopBar();
    loadChapters();
  } catch (err) {
    btn.disabled = false;
    btn.textContent = '[ INITIALIZE ]';
    showModal(`Failed to create character: ${err.message}\nMake sure the server is running.`);
  }
}

/* ── Top Bar ── */
function updateTopBar() {
  if (!user) return;
  document.getElementById('hero-badge').textContent = `${user.name} [Lv.${user.level} ${user.heroClass}]`;
  const xpInLevel = user.totalXP % 500;
  document.getElementById('xp-bar-fill').style.width = Math.min(100, (xpInLevel / 500) * 100) + '%';
  document.getElementById('xp-label').textContent = `XP ${xpInLevel}/500`;
  document.getElementById('streak-label').textContent = user.streak > 0 ? `🔥 ${user.streak}-day streak` : '';
}

/* ── Chapters ── */
async function loadChapters() {
  try {
    const res = await fetch(`${API}/chapters?userId=${user._id}&module=${currentModule}`);
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    chapters = await res.json();
    chapters.forEach(ch => { if (ch.id) cacheChapter(ch.id, ch); });
    const ob = document.getElementById('offline-banner');
    if (ob) ob.remove();
    renderSidebar();
    renderDashboard();
    renderModuleProgress();
  } catch (err) {
    console.error('Failed to load chapters:', err);
    showModal('⚠️ Failed to connect to backend. Make sure the server is running on port 5000.');
  }
}

// Fix #9: debounce switchModule to prevent multiple simultaneous loadChapters calls
let switchModuleTimer = null;
function switchModule(mod) {
  if (currentChapter && !confirm('Leave this lesson and switch modules?')) return;
  clearTimeout(switchModuleTimer);
  switchModuleTimer = setTimeout(async () => {
    currentModule = mod;
    document.querySelectorAll('.mod-btn').forEach(b => b.classList.toggle('active', b.dataset.module === mod));
    await loadChapters();
    if (currentChapter) showDashboard();
  }, 150);
}

/* ── Sidebar ── */
function renderSidebar() {
  const list = document.getElementById('chapter-list');
  list.innerHTML = '';
  if (!chapters) return;
  let lastZone = '';
  for (const ch of chapters) {
    if (ch.zone !== lastZone) {
      lastZone = ch.zone;
      const h = document.createElement('div');
      h.className = 'zone-heading';
      h.textContent = `${ch.zoneEmoji || ''} ${ch.zone}`;
      list.appendChild(h);
    }
    const link = document.createElement('div');
    link.className = ['chapter-link', ch.isLocked ? 'locked' : '', ch.isCompleted ? 'completed' : '', currentChapter?.id === ch.id ? 'current' : ''].filter(Boolean).join(' ');
    link.textContent = ch.title;
    if (!ch.isLocked) link.addEventListener('click', () => openChapter(ch.id));
    list.appendChild(link);
  }
}

/* ── Dashboard ── */
function renderDashboard() {
  const zones = {};
  (chapters || []).forEach(ch => {
    if (!zones[ch.zone]) zones[ch.zone] = { emoji: ch.zoneEmoji, num: ch.zoneNum, chapters: [] };
    zones[ch.zone].chapters.push(ch);
  });

  document.getElementById('zone-map').innerHTML = Object.entries(zones)
    .sort(([,a],[,b]) => a.num - b.num)
    .map(([zone, data]) => `
      <div class="zone-section">
        <div class="zone-banner">${data.emoji} ZONE ${data.num} — ${zone.toUpperCase()}</div>
        <div class="quest-cards">
          ${data.chapters.map(ch => `
            <div class="quest-card ${ch.isLocked ? 'locked' : ''}" ${ch.isLocked ? '' : `onclick="openChapter('${ch.id}')"`}>
              <div class="quest-card-title">${escHtml(ch.title)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
}

function renderModuleProgress() {
  if (!chapters || !chapters.length) return;
  const done = chapters.filter(ch => ch.isCompleted).length;
  const total = chapters.length;
  const pct = Math.round((done / total) * 100);
  document.getElementById('module-progress').innerHTML = `
    <div style="font-family:var(--font-ui);font-size:0.8rem;color:var(--muted-text);padding:0.2rem 0.1rem;">
      ${done}/${total} complete
      <div style="height:3px;background:rgba(255,255,255,0.08);margin-top:0.3rem;border-radius:2px;">
        <div style="width:${pct}%;height:100%;background:var(--accent);border-radius:2px;transition:width 0.4s;"></div>
      </div>
    </div>`;
}

/* ── Open Chapter ── */
async function openChapter(chapterId, resumeSectionIdx = 0) {
  const ch = chapters ? chapters.find(c => c.id === chapterId) : null;
  if (ch?.isLocked) {
    showModal('🔒 Complete the previous chapter first to unlock this one!');
    return;
  }

  let offline = false;
  try {
    const res = await fetch(`${API}/chapters/${chapterId}`);
    if (!res.ok) throw new Error();
    currentChapter = await res.json();
    cacheChapter(chapterId, currentChapter);
  } catch (err) {
    const cached = getCachedChapter(chapterId);
    if (cached?.sections?.length) { currentChapter = cached; offline = true; }
    else { showModal('⚠️ Connection error. Is the server running?'); return; }
  }

  if (!currentChapter.sections?.length) {
    showModal('This chapter has no content yet.');
    return;
  }

  if (offline) showOfflineBanner();

  currentSectionIdx = resumeSectionIdx;
  continueEnabled = false;
  hintIndex = 0;

  document.getElementById('dashboard-view').classList.add('hidden');
  document.getElementById('lesson-view').classList.remove('hidden');
  document.getElementById('lesson-zone-label').textContent = `${currentChapter.zoneEmoji || ''} ${currentChapter.zone || ''}`;
  document.getElementById('lesson-title').textContent = currentChapter.title;
  document.getElementById('next-btn').classList.add('disabled');

  localStorage.setItem('mq_last', JSON.stringify({ chapterId, sectionIdx: currentSectionIdx }));
  updateProgressBar();
  updateNav();
  renderSection(currentChapter.sections[currentSectionIdx]);
  renderSidebar();
}

function showOfflineBanner() {
  if (document.getElementById('offline-banner')) return;
  const b = document.createElement('div');
  b.id = 'offline-banner';
  b.textContent = '📶 Offline Mode — showing cached content';
  document.body.appendChild(b);
}

/* ── Section Rendering ── */
function renderSection(section) {
  const display = document.getElementById('section-display');
  display.innerHTML = '';

  if (section.type === 'read') {
    const block = document.createElement('div');
    block.className = 'section-block read';

    if (section.heading) {
      const h = document.createElement('h2');
      h.className = 'section-heading';
      h.textContent = section.heading;
      block.appendChild(h);
    }

    // Render paragraphs with inline term highlighting
    const content = section.content || '';
    const palette = getZonePalette();
    content.split('\n\n').map(p => p.trim()).filter(Boolean).forEach((paraText, i) => {
      const p = document.createElement('p');
      p.className = 'read-paragraph';
      p.style.color = palette[i % palette.length];
      p.style.opacity = '0';
      p.style.transform = 'translateY(16px)';
      p.style.transition = `opacity 0.5s ease ${i * 0.18}s, transform 0.5s ease ${i * 0.18}s`;
      // Highlight `backtick` terms inline
      p.innerHTML = escHtml(paraText).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
      block.appendChild(p);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
      }));
    });

    // Key concept callout
    if (section.keyTerm) {
      const callout = document.createElement('div');
      callout.className = 'key-term-callout';
      callout.innerHTML = `<span class="key-term-label">KEY CONCEPT</span><span class="key-term-text">${escHtml(section.keyTerm)}</span>`;
      block.appendChild(callout);
    }

    // Summary box if present
    if (section.summary) {
      const sum = document.createElement('div');
      sum.className = 'summary-box';
      sum.innerHTML = `<span class="summary-label">📌 SUMMARY</span><p>${escHtml(section.summary)}</p>`;
      block.appendChild(sum);
    }

    display.appendChild(block);
    awardXP(10, 'read_section');
    enableContinue();

  } else if (section.type === 'note') {
    display.innerHTML = `
      <div class="section-block note-block">
        <div class="note-label">💡 NOTE</div>
        <p class="note-text">${escHtml(section.content || '')}</p>
      </div>`;
    setTimeout(() => { awardXP(10, 'read_section'); enableContinue(); }, 800);

  } else if (section.type === 'diagram') {
    display.innerHTML = `
      <div class="section-block code-block">
        <div class="code-caption">${escHtml(section.caption || 'Diagram')}</div>
        <pre class="diagram-pre">${escHtml(section.content || '')}</pre>
        ${section.note ? `<div class="diagram-note">${escHtml(section.note)}</div>` : ''}
      </div>`;
    setTimeout(() => { awardXP(10, 'read_section'); enableContinue(); }, 800);

  } else if (section.type === 'code') {
    const explanationsHtml = section.lineExplanations?.length
      ? `<ul class="line-explanations">${section.lineExplanations.map(e => `<li>${escHtml(e)}</li>`).join('')}</ul>`
      : '';
    display.innerHTML = `
      <div class="section-block code-block">
        <div class="code-caption">${escHtml(section.caption || 'Code Example')}</div>
        ${section.captionNote ? `<div class="caption-note">${escHtml(section.captionNote)}</div>` : ''}
        <div class="code-area">
          <button class="copy-btn" onclick="copyCode(this)">[ COPY ]</button>
          <div class="code-lines">${buildCodeLines(section.code || '')}</div>
        </div>
        ${explanationsHtml}
      </div>`;
    setTimeout(() => { awardXP(10, 'read_section'); enableContinue(); }, 800);

  } else if (section.type === 'tryit') {
    // No editor — show instruction, starter code as read-only, and a "Mark Complete" button
    display.innerHTML = `
      <div class="section-block tryit">
        <div class="tryit-label">⚡ TRY IT</div>
        <p class="tryit-instruction">${escHtml(section.instruction || 'Practice this in your own code editor.')}</p>
        ${section.starterCode ? `
          <div class="code-area" style="margin-top:0.8rem;">
            <div class="code-caption" style="margin-bottom:0.4rem;">Starter Code</div>
            <button class="copy-btn" onclick="copyCode(this)">[ COPY ]</button>
            <div class="code-lines">${buildCodeLines(section.starterCode)}</div>
          </div>` : ''}
        ${section.hints?.length ? `
          <details class="hint-details" style="margin-top:0.8rem;">
            <summary>💡 Show Hints</summary>
            <ul style="margin-top:0.5rem;padding-left:1.2rem;">${section.hints.map(h => `<li style="color:var(--muted-text);margin:0.3rem 0;font-size:0.95rem;">${escHtml(h)}</li>`).join('')}</ul>
          </details>` : ''}
        <button class="terminal-btn" style="margin-top:1rem;" onclick="markTryItDone(this)">[ ✓ MARK COMPLETE ]</button>
      </div>`;

  } else if (section.type === 'challenge') {
    display.innerHTML = `
      <div class="section-block challenge-block">
        <div class="challenge-label">⚔️ BOSS CHALLENGE</div>
        <p class="challenge-desc">${escHtml(section.description || section.title || 'Complete this challenge in your code editor.')}</p>
        ${section.starterCode ? `
          <div class="code-area" style="margin-top:0.8rem;">
            <div class="code-caption" style="margin-bottom:0.4rem;">Starter Code</div>
            <button class="copy-btn" onclick="copyCode(this)">[ COPY ]</button>
            <div class="code-lines">${buildCodeLines(section.starterCode)}</div>
          </div>` : ''}
        ${section.hints?.length ? `
          <details class="hint-details" style="margin-top:0.8rem;">
            <summary>💡 Show Hints</summary>
            <ul style="margin-top:0.5rem;padding-left:1.2rem;">${section.hints.map(h => `<li style="color:var(--muted-text);margin:0.3rem 0;font-size:0.95rem;">${escHtml(h)}</li>`).join('')}</ul>
          </details>` : ''}
        <button class="terminal-btn challenge-done-btn" style="margin-top:1rem;" onclick="markChallengeDone(this)">[ ⚔️ CHALLENGE COMPLETE ]</button>
      </div>`;

  } else {
    display.innerHTML = `<div class="section-block read"><p class="read-paragraph">Unknown section type: ${escHtml(section.type)}</p></div>`;
    enableContinue();
  }
}

async function markTryItDone(btn) {
  btn.textContent = '[ ✓ DONE! ]';
  btn.disabled = true;
  await awardXP(25, 'tryit_pass');
  enableContinue();
}

async function markChallengeDone(btn) {
  btn.textContent = '[ ✓ BOSS DEFEATED! ]';
  btn.disabled = true;
  await awardXP(100, 'boss_complete');
  await loadChapters();
  renderSidebar();
  renderDashboard();
  enableContinue();
}

/* ── Zone-aware paragraph colors ── */
// Fix #10: differentiated palettes per zone
const ZONE_PALETTES = {
  1: ['#00ff41', '#00cc33', '#aaffaa', '#00ff41', '#00cc33'], // Node — green
  2: ['#4a9eff', '#2277dd', '#aaccff', '#4a9eff', '#2277dd'], // Express — blue
  3: ['#aa44ff', '#8822dd', '#ddaaff', '#aa44ff', '#8822dd'], // MongoDB — purple
  4: ['#00cccc', '#009999', '#aaffff', '#00cccc', '#009999'], // React — teal
};

function getZonePalette() {
  return ZONE_PALETTES[currentChapter?.zoneNum || 1] || ZONE_PALETTES[1];
}

/* ── Code renderer ── */
function buildCodeLines(code) {
  return code.split('\n').map((line, i) => {
    let safe = line.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    safe = safe.replace(/(\/\/.*$)/, '<span style="color:var(--green-dim);font-style:italic">$1</span>');
    safe = safe.replace(/(&quot;[^&]*&quot;|&#039;[^&]*&#039;|'[^']*'|"[^"]*")/g, '<span class="str">$1</span>');
    safe = safe.replace(/\b(const|let|var|function|return|require|import|export|default|if|else|for|while|async|await|new|class|this|module|exports)\b/g, '<span class="kw">$1</span>');
    return `<div class="code-line"><span class="line-num">${i + 1}</span><span class="line-code">${safe}</span></div>`;
  }).join('');
}

function copyCode(btn) {
  const codeLines = btn.closest('.code-area').querySelectorAll('.line-code');
  const text = Array.from(codeLines).map(el => el.textContent).join('\n');
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '[ COPIED! ]';
    setTimeout(() => { btn.textContent = '[ COPY ]'; }, 1500);
  });
}

/* ── Keyboard shortcuts ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && continueEnabled &&
      !document.getElementById('info-modal') &&
      document.getElementById('rankup-modal').classList.contains('hidden') &&
      document.activeElement.tagName !== 'TEXTAREA' &&
      document.activeElement.tagName !== 'INPUT') {
    nextSection();
  }
});
let xpInFlight = false;

async function awardXP(amount, action) {
  // Fix #6: scope by chapter+section so one section can't block another
  const key = `${currentChapter?.id}:${currentSectionIdx}:${action}`;
  if (xpInFlight === key) return;
  xpInFlight = key;

  const popup = document.getElementById('xp-popup');
  const span = document.createElement('span');
  span.className = 'xp-float';
  span.textContent = `+${amount} XP`;
  popup.appendChild(span);
  setTimeout(() => span.remove(), 1500);

  if (action && currentChapter && user) {
    try {
      const res = await fetch(`${API}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user._id, chapterId: currentChapter.id, action, sectionIndex: currentSectionIdx })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          const prevLevel = user.level;
          user.totalXP = data.user.totalXP;
          user.level = data.user.level;
          user.streak = data.user.streak;
          localStorage.setItem('mq_user', JSON.stringify(user));
          updateTopBar();
          if (user.level > prevLevel) showRankUp(user.level);
          xpInFlight = false;
          return;
        }
      }
    } catch (e) {
      console.warn('Could not sync XP with backend');
    }
  }

  // Fallback: local update
  const prevLevel = user.level;
  user.totalXP += amount;
  user.level = Math.floor(user.totalXP / 500) + 1;
  localStorage.setItem('mq_user', JSON.stringify(user));
  updateTopBar();
  if (user.level > prevLevel) showRankUp(user.level);
  xpInFlight = false;
}

/* ── Navigation ── */
function enableContinue() {
  continueEnabled = true;
  document.getElementById('next-btn').classList.remove('disabled');
}

function nextSection() {
  if (!continueEnabled) return;
  hintIndex = 0;
  if (currentSectionIdx < currentChapter.sections.length - 1) {
    currentSectionIdx++;
    continueEnabled = false;
    document.getElementById('next-btn').classList.add('disabled');
    localStorage.setItem('mq_last', JSON.stringify({ chapterId: currentChapter.id, sectionIdx: currentSectionIdx }));
    renderSection(currentChapter.sections[currentSectionIdx]);
    updateProgressBar();
    updateNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    localStorage.removeItem('mq_last');
    showModal(`🎉 PROTOCOL COMPLETE — "${currentChapter.title}"\n\nReturn to the hub to select your next target.`, showDashboard);
  }
}

function prevSection() {
  if (currentSectionIdx > 0) {
    currentSectionIdx--;
    hintIndex = 0;
    continueEnabled = true;
    document.getElementById('next-btn').classList.remove('disabled');
    renderSection(currentChapter.sections[currentSectionIdx]);
    updateProgressBar();
    updateNav();
  }
}

function updateProgressBar() {
  const total = currentChapter.sections.length;
  const pct = ((currentSectionIdx + 1) / total) * 100;
  document.getElementById('lesson-progress-fill').style.width = pct + '%';
  document.getElementById('lesson-progress-label').textContent = `SEGMENT ${currentSectionIdx + 1} / ${total}`;
}

function updateNav() {
  document.getElementById('prev-btn').classList.toggle('hidden', currentSectionIdx === 0);
}

function showDashboard() {
  currentChapter = null;
  document.getElementById('lesson-view').classList.add('hidden');
  document.getElementById('dashboard-view').classList.remove('hidden');
  renderSidebar();
  renderDashboard();
}

function closeRankUp() {
  document.getElementById('rankup-modal').classList.add('hidden');
}

function showRankUp(level) {
  document.getElementById('rankup-text').textContent = `You reached Level ${level}!`;
  document.getElementById('rankup-modal').classList.remove('hidden');
}

function showModal(message, onClose) {
  const existing = document.getElementById('info-modal');
  if (existing) existing.remove();
  const modal = document.createElement('div');
  modal.id = 'info-modal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.75);display:flex;align-items:center;justify-content:center;z-index:999;';
  modal.innerHTML = `
    <div style="background:var(--bg-card);border:1px solid var(--accent,#d44a4a);padding:2rem;max-width:480px;width:90%;font-family:var(--font-ui);color:var(--warm-text);white-space:pre-wrap;border-radius:8px;box-shadow:0 0 20px rgba(212,74,74,0.15);">
      <p style="margin:0 0 1.5rem;">${escHtml(message)}</p>
      <button class="terminal-btn" id="info-modal-ok">[ OK ]</button>
    </div>`;
  document.body.appendChild(modal);
  const close = () => { modal.remove(); if (onClose) onClose(); };
  document.getElementById('info-modal-ok').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
}

function escHtml(str) {
  if (!str) return '';
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* ── Keyboard shortcuts ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && continueEnabled &&
      !document.getElementById('info-modal') &&
      document.getElementById('rankup-modal').classList.contains('hidden') &&
      document.activeElement.tagName !== 'TEXTAREA' &&
      document.activeElement.tagName !== 'INPUT') {
    nextSection();
  }
  // Ctrl+Enter inside CodeMirror editor
  if (e.key === 'Enter' && e.ctrlKey && document.activeElement.closest('.CodeMirror')) {
    e.preventDefault();
    const section = document.getElementById('tryit-editor')?.dataset?.section;
    if (section) {
      const type = JSON.parse(section).type;
      type === 'challenge' ? runChallenge() : runTryIt();
    }
  }
});
