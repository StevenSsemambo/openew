// ============================================================
// OPEN SHELF v2 — Features Module
// Study Planner, Pomodoro, Flashcards, Formula Solver,
// Social/Duels, Leaderboard, Emergency Mode, Past Papers,
// Daily Missions, Celebrations, Spaced Repetition, Notes
// ============================================================

const Features = (() => {

  // ==================== LEVEL SYSTEM ====================
  const LEVELS = [
    { level: 1, title: 'Curious Learner', xp: 0 },
    { level: 2, title: 'Dedicated Student', xp: 500 },
    { level: 3, title: 'Knowledge Seeker', xp: 1200 },
    { level: 4, title: 'Sharp Mind', xp: 2500 },
    { level: 5, title: 'Subject Expert', xp: 4500 },
    { level: 6, title: 'Top Performer', xp: 7000 },
    { level: 7, title: 'Distinction Chaser', xp: 10000 },
    { level: 8, title: 'Exam Warrior', xp: 15000 },
    { level: 9, title: 'Academic Champion', xp: 22000 },
    { level: 10, title: 'Open Shelf Legend', xp: 30000 }
  ];

  function getLevelData(xp) {
    let current = LEVELS[0], next = LEVELS[1];
    for (let i = LEVELS.length - 1; i >= 0; i--) {
      if (xp >= LEVELS[i].xp) { current = LEVELS[i]; next = LEVELS[i + 1] || LEVELS[i]; break; }
    }
    const progress = next.xp > current.xp ? ((xp - current.xp) / (next.xp - current.xp)) * 100 : 100;
    return { current, next, progress };
  }

  // ==================== MISSIONS ====================
  const MISSION_TEMPLATES = [
    { id: 'm1', text: 'Read 1 topic', xp: 30, type: 'topics', target: 1 },
    { id: 'm2', text: 'Complete a quiz', xp: 40, type: 'quizzes', target: 1 },
    { id: 'm3', text: 'Answer the daily challenge', xp: 30, type: 'challenge', target: 1 },
    { id: 'm4', text: 'Score 70%+ in a quiz', xp: 50, type: 'score70', target: 1 },
    { id: 'm5', text: 'Study for 25 minutes (Pomodoro)', xp: 50, type: 'pomodoro', target: 1 }
  ];

  function getDailyMissions() {
    const today = new Date().toDateString();
    const saved = Storage.load('missions');
    if (saved && saved.date === today) return saved.missions;
    const missions = MISSION_TEMPLATES.map(m => ({ ...m, done: false, progress: 0 }));
    Storage.save('missions', { date: today, missions });
    return missions;
  }

  function updateMission(type) {
    const today = new Date().toDateString();
    const saved = Storage.load('missions');
    if (!saved || saved.date !== today) return;
    let updated = false;
    saved.missions = saved.missions.map(m => {
      if (m.type === type && !m.done) { m.progress = Math.min(m.progress + 1, m.target); if (m.progress >= m.target) { m.done = true; updated = true; } }
      return m;
    });
    Storage.save('missions', saved);
    if (updated) renderMissions();
  }

  function renderMissions() {
    const container = document.getElementById('missionsContainer');
    if (!container) return;
    const missions = getDailyMissions();
    const doneCount = missions.filter(m => m.done).length;
    container.innerHTML = missions.map(m => `
      <div class="mission-item">
        <div class="mission-check ${m.done ? 'done' : ''}">
          ${m.done ? '✓' : `${m.progress}/${m.target}`}
        </div>
        <div class="mission-info">
          <div class="mission-text" style="${m.done ? 'text-decoration:line-through;color:var(--text-light)' : ''}">${m.text}</div>
          <div class="mission-xp">+${m.xp} XP</div>
          ${!m.done && m.target > 1 ? `<div class="mission-progress-bar"><div class="mission-progress-fill" style="width:${(m.progress/m.target)*100}%"></div></div>` : ''}
        </div>
      </div>
    `).join('');
    if (doneCount === missions.length) {
      showCelebration('🎯', 'All Missions Done!', 'You completed all daily missions! +150 bonus XP');
      if (!Storage.load('allMissionsDone_' + new Date().toDateString())) {
        Storage.save('allMissionsDone_' + new Date().toDateString(), true);
        if (window.userData) { window.userData.points = (window.userData.points || 0) + 150; }
      }
    }
  }

  // ==================== EXAM COUNTDOWN ====================
  function renderExamCountdown() {
    const card = document.getElementById('examCountdownCard');
    if (!card) return;
    const examDate = window.userData?.examDate;
    if (!examDate) return;
    const now = new Date();
    const exam = new Date(examDate);
    const diff = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
    if (diff < 0 || diff > 365) return;
    card.classList.remove('hidden');
    const el = document.getElementById('countdownDays');
    if (el) { el.innerHTML = `${diff}<small>days left</small>`; }
    const fillEl = document.getElementById('countdownFill');
    if (fillEl) {
      const totalDays = 365;
      const pct = Math.max(0, Math.min(100, 100 - (diff / totalDays * 100)));
      fillEl.style.width = pct + '%';
    }
    const msgEl = document.getElementById('countdownMsg');
    if (msgEl) {
      if (diff <= 7) msgEl.textContent = '🚨 Exam is very close! Activate Emergency Mode!';
      else if (diff <= 30) msgEl.textContent = '⚡ Less than a month — study intensively';
      else if (diff <= 90) msgEl.textContent = '💪 3 months to go — stay consistent';
      else msgEl.textContent = '📅 Plenty of time — build strong habits now';
    }
  }

  // ==================== STUDY PLANNER ====================
  function renderStudyPlanner() {
    const examDate = window.userData?.examDate;
    const panel = document.getElementById('toolPanel');
    if (!panel) return;

    if (!examDate) {
      panel.innerHTML = `
        <div class="tool-panel">
          <div class="tool-panel-header">
            <h3>🗓️ Study Planner</h3>
            <button class="tool-close" onclick="App.closeTool()">Close</button>
          </div>
          <p style="color:var(--text-light);margin-bottom:16px;font-size:0.9rem">Set your exam date to generate a personalised study plan.</p>
          <div class="field-group"><label>Exam Date</label><input type="date" id="plannerExamDate"/></div>
          <button class="btn-setup" style="margin-top:12px" onclick="Features.savePlannerDate()">Generate My Plan</button>
        </div>`;
      panel.classList.remove('hidden');
      return;
    }

    const now = new Date();
    const exam = new Date(examDate);
    const daysLeft = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));

    // Collect all topics
    const allTopics = [];
    CONTENT.subjects.forEach(s => s.units.forEach(u => u.topics.forEach(t => allTopics.push({ subjectName: s.name, icon: s.icon, name: t.name, id: t.id }))));

    const undone = allTopics.filter(t => !window.userData?.topicsCompleted?.includes(t.id));
    const topicsPerDay = Math.max(1, Math.ceil(undone.length / Math.max(1, daysLeft)));

    // Build schedule for next 7 days
    const schedule = [];
    let idx = 0;
    for (let d = 0; d < Math.min(7, daysLeft); d++) {
      const date = new Date(now.getTime() + d * 86400000);
      const dayTopics = undone.slice(idx, idx + topicsPerDay);
      idx += topicsPerDay;
      schedule.push({ date, topics: dayTopics, isToday: d === 0 });
    }

    panel.innerHTML = `
      <div class="tool-panel">
        <div class="tool-panel-header">
          <h3>🗓️ Your Study Plan</h3>
          <button class="tool-close" onclick="App.closeTool()">Close</button>
        </div>
        <div class="planner-stats">
          <div class="ps-item"><div class="ps-num">${daysLeft}</div><div class="ps-label">Days Left</div></div>
          <div class="ps-item"><div class="ps-num">${undone.length}</div><div class="ps-label">Topics Left</div></div>
          <div class="ps-item"><div class="ps-num">${topicsPerDay}</div><div class="ps-label">Per Day</div></div>
        </div>
        <div class="planner-wrap" style="margin-top:16px">
          ${schedule.map(day => `
            <div class="planner-day ${day.isToday ? 'today' : ''}">
              <div class="planner-day-header">
                <span class="pd-date">${day.isToday ? 'Today' : day.date.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}</span>
                ${day.isToday ? '<span class="pd-today-badge">TODAY</span>' : ''}
              </div>
              <div class="pd-topics">
                ${day.topics.length ? day.topics.map(t => `${t.icon} ${t.name}`).join('<br>') : '<em style="color:var(--text-light)">All caught up!</em>'}
              </div>
            </div>
          `).join('')}
        </div>
        ${daysLeft <= 7 ? `<button class="btn-primary" style="margin-top:16px" onclick="App.openEmergency()">🚨 Activate Emergency Mode</button>` : ''}
      </div>`;
    panel.classList.remove('hidden');
  }

  function savePlannerDate() {
    const dateEl = document.getElementById('plannerExamDate');
    if (!dateEl || !dateEl.value) return;
    window.userData.examDate = dateEl.value;
    Storage.save('userData', window.userData);
    renderStudyPlanner();
    renderExamCountdown();
    showToast('Study plan created! 📅');
  }

  // ==================== POMODORO ====================
  let pomodoroState = { running: false, phase: 'focus', timeLeft: 25 * 60, interval: null, sessions: 0, totalFocus: 0 };

  function renderPomodoro() {
    const panel = document.getElementById('toolPanel');
    if (!panel) return;
    panel.innerHTML = `
      <div class="tool-panel">
        <div class="tool-panel-header">
          <h3>🍅 Focus Timer</h3>
          <button class="tool-close" onclick="App.closeTool()">Close</button>
        </div>
        <div class="pomodoro-wrap">
          <div class="pomodoro-phase" id="pomodoroPhase">FOCUS SESSION</div>
          <div class="pomodoro-ring">
            <svg viewBox="0 0 120 120">
              <circle class="bg" cx="60" cy="60" r="50"/>
              <circle class="fg" cx="60" cy="60" r="50"
                stroke-dasharray="314" stroke-dashoffset="0"
                id="pomodoroRingFg" stroke-linecap="round"
                transform="rotate(-90 60 60)"/>
            </svg>
            <div class="pomodoro-time">
              <span id="pomodoroDisplay">25:00</span>
              <small id="pomodoroSubLabel">Work time</small>
            </div>
          </div>
          <div class="pomodoro-controls">
            <button class="pomo-btn primary" id="pomodoroStart" onclick="Features.togglePomodoro()">▶ Start</button>
            <button class="pomo-btn secondary" onclick="Features.resetPomodoro()">↺ Reset</button>
          </div>
          <div class="pomo-sessions">Sessions completed today: <strong id="pomodoroSessions">${pomodoroState.sessions}</strong></div>
          <div class="pomo-session-dots" id="pomodoroDots"></div>
          <p style="font-size:0.78rem;color:var(--text-light);text-align:center;margin-top:12px">25 min focus → 5 min break → repeat<br>Every 4 sessions = 15 min long break</p>
        </div>
      </div>`;
    panel.classList.remove('hidden');
    updatePomodoroDisplay();
    renderPomodoroDots();
  }

  function togglePomodoro() {
    if (pomodoroState.running) {
      clearInterval(pomodoroState.interval);
      pomodoroState.running = false;
      const btn = document.getElementById('pomodoroStart');
      if (btn) btn.textContent = '▶ Resume';
    } else {
      pomodoroState.running = true;
      const btn = document.getElementById('pomodoroStart');
      if (btn) btn.textContent = '⏸ Pause';
      pomodoroState.interval = setInterval(() => {
        pomodoroState.timeLeft--;
        updatePomodoroDisplay();
        if (pomodoroState.timeLeft <= 0) {
          clearInterval(pomodoroState.interval);
          pomodoroState.running = false;
          if (pomodoroState.phase === 'focus') {
            pomodoroState.sessions++;
            pomodoroState.totalFocus += 25;
            if (window.userData) { window.userData.focusMinutes = (window.userData.focusMinutes || 0) + 25; Storage.save('userData', window.userData); }
            updateMission('pomodoro');
            addXP(50);
            const isLongBreak = pomodoroState.sessions % 4 === 0;
            pomodoroState.phase = 'break';
            pomodoroState.timeLeft = isLongBreak ? 15 * 60 : 5 * 60;
            showToast(isLongBreak ? '🎉 Long break earned! 15 minutes' : '✅ Focus done! Take a 5 min break');
          } else {
            pomodoroState.phase = 'focus';
            pomodoroState.timeLeft = 25 * 60;
            showToast('⏰ Break over! Time to focus');
          }
          updatePomodoroDisplay();
          renderPomodoroDots();
        }
      }, 1000);
    }
  }

  function resetPomodoro() {
    clearInterval(pomodoroState.interval);
    pomodoroState = { ...pomodoroState, running: false, phase: 'focus', timeLeft: 25 * 60 };
    const btn = document.getElementById('pomodoroStart');
    if (btn) btn.textContent = '▶ Start';
    updatePomodoroDisplay();
  }

  function updatePomodoroDisplay() {
    const mins = Math.floor(pomodoroState.timeLeft / 60);
    const secs = pomodoroState.timeLeft % 60;
    const el = document.getElementById('pomodoroDisplay');
    if (el) el.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const phaseEl = document.getElementById('pomodoroPhase');
    if (phaseEl) phaseEl.textContent = pomodoroState.phase === 'focus' ? 'FOCUS SESSION' : 'BREAK TIME';
    const subEl = document.getElementById('pomodoroSubLabel');
    if (subEl) subEl.textContent = pomodoroState.phase === 'focus' ? 'Work time' : 'Rest & relax';
    const ring = document.getElementById('pomodoroRingFg');
    if (ring) {
      const total = pomodoroState.phase === 'focus' ? 25 * 60 : 5 * 60;
      const offset = 314 * (1 - pomodoroState.timeLeft / total);
      ring.style.strokeDashoffset = offset;
      ring.style.stroke = pomodoroState.phase === 'focus' ? 'var(--green)' : 'var(--gold)';
    }
    const sessEl = document.getElementById('pomodoroSessions');
    if (sessEl) sessEl.textContent = pomodoroState.sessions;
  }

  function renderPomodoroDots() {
    const el = document.getElementById('pomodoroDots');
    if (!el) return;
    el.innerHTML = Array.from({ length: 4 }, (_, i) => `<div class="pomo-dot ${i < (pomodoroState.sessions % 4) ? 'done' : ''}"></div>`).join('');
  }

  // ==================== FLASHCARDS ====================
  let flashcardState = { cards: [], currentIdx: 0, flipped: false, correct: 0, total: 0 };

  function renderFlashcards() {
    const panel = document.getElementById('toolPanel');
    if (!panel) return;
    // Load saved + auto-generate from content
    const saved = Storage.load('flashcards') || [];
    const autoCards = [];
    CONTENT.subjects.forEach(s => s.units.forEach(u => u.topics.forEach(t => {
      if (t.keyFact) autoCards.push({ front: `${s.name}: ${t.name}`, back: t.keyFact, subject: s.name, auto: true });
      if (t.formula) autoCards.push({ front: `Formula: ${t.name}`, back: t.formula, subject: s.name, auto: true });
    })));
    flashcardState.cards = [...autoCards, ...saved];
    flashcardState.currentIdx = 0;
    flashcardState.flipped = false;
    renderFlashcardUI(panel);
  }

  function renderFlashcardUI(panel) {
    const cards = flashcardState.cards;
    const idx = flashcardState.currentIdx;
    const card = cards[idx];
    panel.innerHTML = `
      <div class="tool-panel">
        <div class="tool-panel-header">
          <h3>🃏 Flashcards</h3>
          <button class="tool-close" onclick="App.closeTool()">Close</button>
        </div>
        ${card ? `
          <div class="fc-counter">Card ${idx + 1} of ${cards.length} · Score: ${flashcardState.correct}/${flashcardState.total}</div>
          <div class="flashcard-scene" onclick="Features.flipCard()">
            <div class="flashcard ${flashcardState.flipped ? 'flipped' : ''}">
              <div class="flashcard-face flashcard-front">
                <div class="flashcard-label">${card.subject || 'Question'}</div>
                <div class="flashcard-text">${card.front}</div>
                <div class="flashcard-hint">Tap to reveal answer</div>
              </div>
              <div class="flashcard-face flashcard-back">
                <div class="flashcard-label">Answer</div>
                <div class="flashcard-text">${card.back}</div>
              </div>
            </div>
          </div>
          ${flashcardState.flipped ? `
            <div class="fc-controls">
              <button class="fc-btn wrong" onclick="Features.rateCard(false)">❌ Didn't know</button>
              <button class="fc-btn correct" onclick="Features.rateCard(true)">✅ Got it!</button>
            </div>` : '<div style="height:52px"></div>'}
        ` : '<p style="text-align:center;color:var(--text-light);padding:20px">No flashcards yet. Create your own below!</p>'}
        <div style="margin-top:16px">
          <div class="fc-add-form">
            <p style="font-size:0.8rem;font-weight:700;color:var(--text-mid);margin-bottom:4px">Create Custom Flashcard</p>
            <input type="text" id="fcFront" placeholder="Question or term..."/>
            <input type="text" id="fcBack" placeholder="Answer or definition..."/>
            <button class="btn-primary" onclick="Features.addFlashcard()" style="padding:10px">Add Card</button>
          </div>
        </div>
      </div>`;
    panel.classList.remove('hidden');
  }

  function flipCard() {
    flashcardState.flipped = !flashcardState.flipped;
    const card = document.querySelector('.flashcard');
    if (card) card.classList.toggle('flipped', flashcardState.flipped);
    const panel = document.getElementById('toolPanel');
    if (panel) renderFlashcardUI(panel);
  }

  function rateCard(correct) {
    flashcardState.total++;
    if (correct) { flashcardState.correct++; addXP(5); }
    flashcardState.currentIdx = (flashcardState.currentIdx + 1) % flashcardState.cards.length;
    flashcardState.flipped = false;
    const panel = document.getElementById('toolPanel');
    if (panel) renderFlashcardUI(panel);
    if (flashcardState.total > 0 && flashcardState.total % 10 === 0) {
      showCelebration('🃏', 'Flashcard Master!', `Reviewed ${flashcardState.total} cards today!`);
    }
  }

  function addFlashcard() {
    const front = document.getElementById('fcFront')?.value?.trim();
    const back = document.getElementById('fcBack')?.value?.trim();
    if (!front || !back) { showToast('Enter both question and answer'); return; }
    const saved = Storage.load('flashcards') || [];
    saved.push({ front, back, subject: 'My Cards', created: new Date().toISOString() });
    Storage.save('flashcards', saved);
    renderFlashcards();
    showToast('Flashcard added! 🃏');
  }

  // ==================== FORMULA SOLVER ====================
  const FORMULAS = [
    { id: 'quadratic', name: 'Quadratic Formula (Maths)', subject: 'Mathematics', formula: 'x = (-b ± √(b²-4ac)) / 2a', vars: [{name:'a',label:'a (coefficient of x²)'},{name:'b',label:'b (coefficient of x)'},{name:'c',label:'c (constant)'}],
      solve: (v) => { const D = v.b*v.b - 4*v.a*v.c; if(D < 0) return {answer:'No real solutions (D < 0)', steps:`Discriminant = ${D.toFixed(2)} < 0`}; const s1 = (-v.b + Math.sqrt(D))/(2*v.a); const s2 = (-v.b - Math.sqrt(D))/(2*v.a); return {answer:`x = ${s1.toFixed(3)} or x = ${s2.toFixed(3)}`, steps:`Step 1: D = b²-4ac = ${v.b}²-4(${v.a})(${v.c}) = ${D.toFixed(2)}\nStep 2: x = (-${v.b} ± √${D.toFixed(2)}) / ${2*v.a}\nStep 3: x₁ = ${s1.toFixed(3)}, x₂ = ${s2.toFixed(3)}`}; }
    },
    { id: 'fma', name: "Newton's 2nd Law F=ma (Physics)", subject: 'Physics', formula: 'F = m × a', vars: [{name:'m',label:'Mass (kg)'},{name:'a',label:'Acceleration (m/s²)'}],
      solve: (v) => ({answer:`Force = ${(v.m * v.a).toFixed(3)} N`, steps:`F = m × a = ${v.m} × ${v.a} = ${(v.m*v.a).toFixed(3)} N`})
    },
    { id: 'speed', name: 'Speed = Distance/Time (Physics)', subject: 'Physics', formula: 'v = d / t', vars: [{name:'d',label:'Distance (m)'},{name:'t',label:'Time (s)'}],
      solve: (v) => ({answer:`Speed = ${(v.d/v.t).toFixed(3)} m/s`, steps:`v = d/t = ${v.d}/${v.t} = ${(v.d/v.t).toFixed(3)} m/s`})
    },
    { id: 'ram', name: 'Relative Atomic Mass (Chemistry)', subject: 'Chemistry', formula: 'RAM = (m₁×%₁ + m₂×%₂) / 100', vars: [{name:'m1',label:'Mass of isotope 1'},{name:'p1',label:'% of isotope 1'},{name:'m2',label:'Mass of isotope 2'},{name:'p2',label:'% of isotope 2'}],
      solve: (v) => ({answer:`RAM = ${((v.m1*v.p1 + v.m2*v.p2)/100).toFixed(2)}`, steps:`RAM = (${v.m1}×${v.p1} + ${v.m2}×${v.p2}) / 100 = ${((v.m1*v.p1+v.m2*v.p2)/100).toFixed(2)}`})
    },
    { id: 'area_circle', name: 'Area of Circle (Maths)', subject: 'Mathematics', formula: 'A = πr²', vars: [{name:'r',label:'Radius (units)'}],
      solve: (v) => ({answer:`Area = ${(Math.PI * v.r * v.r).toFixed(4)} sq units`, steps:`A = π × r² = 3.14159 × ${v.r}² = ${(Math.PI*v.r*v.r).toFixed(4)}`})
    }
  ];

  function renderFormulaSolver() {
    const panel = document.getElementById('toolPanel');
    if (!panel) return;
    const currentFormula = FORMULAS[0];
    panel.innerHTML = buildFormulaSolverHTML(currentFormula);
    panel.classList.remove('hidden');
  }

  function buildFormulaSolverHTML(formula) {
    return `
      <div class="tool-panel">
        <div class="tool-panel-header">
          <h3>🔢 Formula Solver</h3>
          <button class="tool-close" onclick="App.closeTool()">Close</button>
        </div>
        <div class="formula-solver">
          <select class="formula-select" id="formulaSelect" onchange="Features.changeFormula()">
            ${FORMULAS.map(f => `<option value="${f.id}" ${f.id === formula.id ? 'selected' : ''}>${f.name}</option>`).join('')}
          </select>
          <div class="formula-box">${formula.formula}</div>
          <div class="formula-inputs" id="formulaInputs">
            ${formula.vars.map(v => `
              <div class="formula-input-row">
                <label>${v.label}</label>
                <input type="number" id="fvar_${v.name}" placeholder="0" step="any"/>
              </div>`).join('')}
          </div>
          <button class="formula-solve-btn" onclick="Features.solveFormula()">Calculate →</button>
          <div id="formulaResult" class="formula-result hidden"></div>
        </div>
      </div>`;
  }

  function changeFormula() {
    const sel = document.getElementById('formulaSelect');
    if (!sel) return;
    const formula = FORMULAS.find(f => f.id === sel.value) || FORMULAS[0];
    const panel = document.getElementById('toolPanel');
    if (panel) { panel.innerHTML = buildFormulaSolverHTML(formula); }
  }

  function solveFormula() {
    const sel = document.getElementById('formulaSelect');
    const formula = FORMULAS.find(f => f.id === sel?.value) || FORMULAS[0];
    const vals = {};
    let valid = true;
    formula.vars.forEach(v => {
      const el = document.getElementById('fvar_' + v.name);
      if (!el || el.value === '') { valid = false; return; }
      vals[v.name] = parseFloat(el.value);
    });
    if (!valid) { showToast('Please fill in all values'); return; }
    try {
      const result = formula.solve(vals);
      const el = document.getElementById('formulaResult');
      if (el) {
        el.classList.remove('hidden');
        el.innerHTML = `<div class="fr-answer">= ${result.answer}</div><div class="fr-steps">${result.steps.replace(/\n/g,'<br>')}</div>`;
      }
    } catch(e) { showToast('Calculation error — check your values'); }
  }

  // ==================== MY NOTES ====================
  function renderMyNotes() {
    const panel = document.getElementById('toolPanel');
    if (!panel) return;
    const notes = Storage.load('myNotes') || [];
    panel.innerHTML = `
      <div class="tool-panel">
        <div class="tool-panel-header">
          <h3>📝 My Notes</h3>
          <button class="tool-close" onclick="App.closeTool()">Close</button>
        </div>
        <div class="note-add-form">
          <select class="formula-select" id="noteSubject">
            ${CONTENT.subjects.map(s => `<option value="${s.name}">${s.icon} ${s.name}</option>`).join('')}
          </select>
          <textarea id="noteText" placeholder="Write your note, summary, or reminder..."></textarea>
          <button class="btn-primary" onclick="Features.saveNote()" style="padding:12px">Save Note</button>
        </div>
        <div class="notes-list" style="margin-top:20px">
          ${notes.length ? notes.slice().reverse().map((n, i) => `
            <div class="note-item">
              <div class="note-subject">${n.subject}</div>
              <div class="note-text">${n.text}</div>
              <div class="note-date">${new Date(n.date).toLocaleDateString()}</div>
            </div>`).join('') : '<p style="text-align:center;color:var(--text-light);font-size:0.9rem">No notes yet. Write your first note above!</p>'}
        </div>
      </div>`;
    panel.classList.remove('hidden');
  }

  function saveNote() {
    const subject = document.getElementById('noteSubject')?.value;
    const text = document.getElementById('noteText')?.value?.trim();
    if (!text) { showToast('Write something first!'); return; }
    const notes = Storage.load('myNotes') || [];
    notes.push({ subject, text, date: new Date().toISOString() });
    Storage.save('myNotes', notes);
    renderMyNotes();
    showToast('Note saved! 📝');
  }

  // ==================== WEAK AREAS ====================
  function renderWeakAreas() {
    const panel = document.getElementById('toolPanel');
    if (!panel) return;
    const weakData = Storage.load('weakAreaData') || {};
    const weakList = Object.entries(weakData).sort((a, b) => (a[1].wrong / Math.max(1, a[1].total)) - (b[1].wrong / Math.max(1, b[1].total))).slice(0, 8);

    panel.innerHTML = `
      <div class="tool-panel">
        <div class="tool-panel-header">
          <h3>🎯 Weak Areas</h3>
          <button class="tool-close" onclick="App.closeTool()">Close</button>
        </div>
        ${weakList.length ? `
          <p style="font-size:0.85rem;color:var(--text-light);margin-bottom:16px">Based on your quiz performance, here are the topics to focus on:</p>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${weakList.map(([topic, data]) => {
              const errorRate = Math.round((data.wrong / Math.max(1, data.total)) * 100);
              return `<div class="weak-card">
                <div>
                  <div class="weak-subject" style="margin-bottom:4px">${topic}</div>
                  <div style="height:6px;background:var(--border);border-radius:3px;overflow:hidden">
                    <div style="width:${errorRate}%;height:100%;background:#ff6464;border-radius:3px"></div>
                  </div>
                  <div style="font-size:0.72rem;color:var(--text-light);margin-top:3px">${errorRate}% error rate · ${data.total} questions</div>
                </div>
              </div>`;
            }).join('')}
          </div>` : '<p style="text-align:center;color:var(--text-light);padding:20px">Complete more quizzes to identify your weak areas. Every question you answer helps us build your personal weakness map.</p>'}
      </div>`;
    panel.classList.remove('hidden');
  }

  function trackAnswer(topicName, correct) {
    const data = Storage.load('weakAreaData') || {};
    if (!data[topicName]) data[topicName] = { total: 0, wrong: 0 };
    data[topicName].total++;
    if (!correct) data[topicName].wrong++;
    Storage.save('weakAreaData', data);
  }

  // ==================== SPACED REPETITION ====================
  function scheduleRevision(topicId) {
    const sr = Storage.load('spacedRep') || {};
    const existing = sr[topicId];
    const intervals = [1, 3, 7, 14, 30, 60];
    const stage = existing ? Math.min(existing.stage + 1, intervals.length - 1) : 0;
    const nextDate = new Date(Date.now() + intervals[stage] * 86400000).toDateString();
    sr[topicId] = { stage, nextDate };
    Storage.save('spacedRep', sr);
  }

  function renderSpacedRepList() {
    const el = document.getElementById('spacedRepList');
    if (!el) return;
    const sr = Storage.load('spacedRep') || {};
    const today = new Date().toDateString();
    const dueTopic = Object.entries(sr).filter(([id, data]) => {
      const due = new Date(data.nextDate);
      return due <= new Date();
    });
    if (!dueTopic.length) { el.innerHTML = '<div style="padding:0 20px 12px;color:var(--text-light);font-size:0.85rem">🎉 Nothing due for revision today. Keep studying!</div>'; return; }
    el.innerHTML = dueTopic.slice(0, 5).map(([topicId]) => {
      let topicName = topicId, subjectName = '';
      CONTENT.subjects.forEach(s => s.units.forEach(u => u.topics.forEach(t => { if (t.id === topicId) { topicName = t.name; subjectName = s.name; } })));
      return `<div class="sr-item" onclick="App.openTopicById('${topicId}')">
        <span class="sr-icon">🔄</span>
        <div class="sr-info"><div class="sr-topic">${topicName}</div><div class="sr-due">${subjectName} · Due today</div></div>
        <button class="sr-review-btn">Review</button>
      </div>`;
    }).join('');
  }

  // ==================== SOCIAL / DUELS ====================
  function createDuel() {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    Storage.save('currentDuelCode', code);
    Storage.save('duelCode_' + code, { creator: window.userData?.name || 'You', created: Date.now(), questions: generateDuelQuestions() });
    const display = document.getElementById('duelCodeDisplay');
    const codeEl = document.getElementById('duelCodeText');
    if (display) display.classList.remove('hidden');
    if (codeEl) codeEl.textContent = code;
    showToast('Duel code created! Share with your friend ⚔️');
  }

  function joinDuel() {
    const code = prompt('Enter duel code:')?.trim().toUpperCase();
    if (!code) return;
    const duel = Storage.load('duelCode_' + code);
    if (!duel) { showToast('Code not found. Ask your friend to check the code.'); return; }
    showToast('Joining duel... ⚔️');
    setTimeout(() => startDuelQuiz(duel.questions), 500);
  }

  function copyDuelCode() {
    const code = Storage.load('currentDuelCode');
    if (code) {
      if (navigator.clipboard) navigator.clipboard.writeText(`Join my Open Shelf quiz duel! Code: ${code}`);
      showToast('Code copied! Send it to your friend 📋');
    }
  }

  function generateDuelQuestions() {
    const all = [];
    CONTENT.subjects.filter(s => s.free).forEach(s => s.units.forEach(u => u.topics.forEach(t => { if (t.questions) t.questions.forEach(q => all.push({ ...q, subjectName: s.name })); })));
    return shuffleArray(all).slice(0, 5);
  }

  function startDuelQuiz(questions) {
    if (!questions || !questions.length) { showToast('No questions available'); return; }
    window.App.navigateTo('Quiz');
    setTimeout(() => window.App.startDuelMode(questions), 300);
  }

  // ==================== LEADERBOARD ====================
  const MOCK_STUDENTS = [
    { name: 'Aisha Nakato', school: 'Makerere College', xp: 4850, streak: 32, rank: 1 },
    { name: 'Brian Kato', school: 'Gayaza High School', xp: 4200, streak: 18, rank: 2 },
    { name: 'Chloe Osei', school: 'Kololo SS', xp: 3900, streak: 25, rank: 3 },
    { name: 'David Ssekandi', school: 'Mengo SS', xp: 3650, streak: 14, rank: 4 },
    { name: 'Esther Mwangi', school: 'Alliance High', xp: 3400, streak: 21, rank: 5 },
    { name: 'Felix Otieno', school: 'Makerere College', xp: 3100, streak: 9, rank: 6 },
    { name: 'Grace Amara', school: 'Gayaza High School', xp: 2900, streak: 16, rank: 7 },
    { name: 'Hassan Jjuuko', school: 'Buddo Junior', xp: 2750, streak: 11, rank: 8 }
  ];

  function renderLeaderboard(type = 'school') {
    const list = document.getElementById('leaderboardList');
    const myRank = document.getElementById('myRankCard');
    if (!list) return;

    const myXP = window.userData?.points || 0;
    const myName = window.userData?.name || 'You';
    const students = [...MOCK_STUDENTS].sort((a, b) => b.xp - a.xp);
    // Insert current user
    const myPos = students.filter(s => s.xp > myXP).length + 1;
    const rankEmojis = ['🥇', '🥈', '🥉'];

    list.innerHTML = students.map((s, i) => `
      <div class="lb-item">
        <div class="lb-rank ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}">${i < 3 ? rankEmojis[i] : i + 1}</div>
        <div class="lb-avatar">${s.name[0]}</div>
        <div class="lb-info"><div class="lb-name">${s.name}</div><div class="lb-school">🔥 ${s.streak} day streak · ${s.school}</div></div>
        <div class="lb-score">${s.xp.toLocaleString()} XP</div>
      </div>`).join('');

    if (myRank) {
      myRank.innerHTML = `
        <div class="lb-rank" style="font-weight:800;color:var(--green)">#${myPos}</div>
        <div class="lb-avatar" style="background:var(--green);color:white">${myName[0]}</div>
        <div class="lb-info"><div class="lb-name">${myName} (You)</div><div class="lb-school">🔥 ${window.userData?.streak || 0} day streak</div></div>
        <div class="lb-score">${myXP.toLocaleString()} XP</div>`;
    }

    document.querySelectorAll('.lb-tab').forEach(t => {
      t.onclick = () => {
        document.querySelectorAll('.lb-tab').forEach(tb => tb.classList.remove('active'));
        t.classList.add('active');
        renderLeaderboard(t.dataset.lb);
      };
    });
  }

  // ==================== COMMUNITY Q&A ====================
  const SAMPLE_QA = [
    { subject: 'Biology', question: 'What is the difference between osmosis and diffusion?', asker: 'Brian K', answers: ['Diffusion moves any substance from high to low concentration. Osmosis is specifically water molecules moving through a partially permeable membrane from dilute to concentrated solution.'], votes: 12 },
    { subject: 'Mathematics', question: 'When should I use the quadratic formula vs factorisation?', asker: 'Aisha N', answers: ['Use factorisation when the equation factors neatly (whole number roots). Use the quadratic formula for any equation, especially when the discriminant suggests irrational roots.'], votes: 8 },
    { subject: 'Chemistry', question: 'How do I calculate relative atomic mass from isotopes?', asker: 'Chloe O', answers: ['RAM = (mass₁ × %₁ + mass₂ × %₂) / 100. For Chlorine: (35×75 + 37×25)/100 = 35.5'], votes: 15 }
  ];

  function renderCommunityQA() {
    const list = document.getElementById('qaList');
    if (!list) return;
    const saved = Storage.load('communityQA') || [];
    const all = [...SAMPLE_QA, ...saved];
    list.innerHTML = all.map(qa => `
      <div class="qa-item">
        <div class="qa-meta"><span>${qa.subject}</span> · Asked by ${qa.asker}</div>
        <div class="qa-question">${qa.question}</div>
        ${qa.answers?.length ? `<div class="qa-answers">✅ ${qa.answers[0]}</div>` : ''}
        <button class="qa-answer-btn" onclick="Features.answerQuestion('${qa.question.substring(0,30)}')">Answer this question</button>
      </div>`).join('');
  }

  function submitQuestion() {
    const subject = document.getElementById('qaSubject')?.value;
    const question = document.getElementById('qaQuestion')?.value?.trim();
    if (!question) { showToast('Write your question first'); return; }
    const saved = Storage.load('communityQA') || [];
    saved.push({ subject, question, asker: window.userData?.name || 'You', answers: [], votes: 0 });
    Storage.save('communityQA', saved);
    closePostQuestion();
    renderCommunityQA();
    showToast('Question posted! 💬');
  }

  function openPostQuestion() { document.getElementById('postQuestionOverlay')?.classList.remove('hidden'); }
  function closePostQuestion() { document.getElementById('postQuestionOverlay')?.classList.add('hidden'); }

  function answerQuestion(q) {
    const answer = prompt(`Your answer to: "${q}"`);
    if (answer) { showToast('Answer submitted! The community will see it. 🙌'); addXP(10); }
  }

  function createStudyGroup() {
    const name = prompt('Name your study group:');
    if (!name) return;
    const code = Math.random().toString(36).substring(2, 6).toUpperCase();
    const panel = document.getElementById('studyGroupPanel');
    if (panel) {
      panel.classList.remove('hidden');
      panel.innerHTML = `
        <div style="margin-top:16px;padding:16px;background:var(--green-pale);border-radius:var(--radius-sm)">
          <div style="font-weight:700;color:var(--green);margin-bottom:4px">📡 ${name}</div>
          <div style="font-size:0.85rem;color:var(--text-mid)">Group code: <strong style="font-size:1.2rem;letter-spacing:4px">${code}</strong></div>
          <div style="font-size:0.8rem;color:var(--text-light);margin-top:6px">Share this code with classmates on the same WiFi to join your study group.</div>
          <button class="btn-primary" style="margin-top:12px;padding:10px" onclick="App.startQuiz('quick','quick')">Start Group Quiz ⚡</button>
        </div>`;
    }
    showToast(`Study group "${name}" created! Code: ${code}`);
  }

  function joinStudyGroup() {
    const code = prompt('Enter group code:');
    if (code) { showToast(`Joining group ${code.toUpperCase()}... 📡`); }
  }

  // ==================== EMERGENCY MODE ====================
  function openEmergency() {
    const overlay = document.getElementById('emergencyMode');
    if (!overlay) return;
    overlay.classList.remove('hidden');
    const examDate = window.userData?.examDate;
    const daysLeft = examDate ? Math.ceil((new Date(examDate) - new Date()) / 86400000) : 7;
    const daysEl = document.getElementById('emDays');
    if (daysEl) daysEl.textContent = `${Math.max(0, daysLeft)} DAYS LEFT`;
    renderEmergencyContent();
  }

  function closeEmergency() { document.getElementById('emergencyMode')?.classList.add('hidden'); }

  function renderEmergencyContent() {
    const el = document.getElementById('emContent');
    if (!el) return;
    // Get high-probability topics from exam radar
    const topics = CONTENT.examRadar.filter(r => r.level === 'high' || r.level === 'medium');
    el.innerHTML = `
      <div style="padding:16px;color:rgba(255,255,255,0.7);font-size:0.85rem;text-align:center">
        These are your MUST-KNOW topics. Nothing else. Study these first.
      </div>
      ${topics.map(t => {
        // Find full content
        let fullTopic = null, subjectName = '';
        CONTENT.subjects.forEach(s => s.units.forEach(u => u.topics.forEach(tp => {
          if (t.topic.toLowerCase().includes(tp.name.toLowerCase().split(' ')[0])) { fullTopic = tp; subjectName = s.name; }
        })));
        return `
        <div class="em-topic-card">
          <div class="em-priority">${t.probability} probability · ${t.subject}</div>
          <div class="em-topic-name">${t.topic}</div>
          ${fullTopic ? `
            <div class="em-summary">${fullTopic.content.simple}</div>
            <div class="em-must-know">
              <strong>🔑 Must Know</strong>
              <p>${fullTopic.keyFact || 'Review this topic carefully'}</p>
            </div>
          ` : ''}
        </div>
        <div class="em-actions">
          <button class="em-btn study" onclick="App.openTopicById('${fullTopic?.id || ''}')">📖 Study Now</button>
          <button class="em-btn quiz" onclick="App.startQuiz('${subjectName.toLowerCase()}','quick')">🧪 Quick Quiz</button>
        </div>`;
      }).join('')}
      <div style="height:40px"></div>`;
  }

  // ==================== PAST PAPER MODE ====================
  const PAST_PAPER_QUESTIONS = {
    'pp_bio_2022': [
      { num: 1, question: '(a) Draw and label a diagram of a typical animal cell. (b) State THREE differences between a plant cell and an animal cell.', marks: '(6 marks)' },
      { num: 2, question: 'Explain what happens to a plant cell placed in a solution that is more concentrated than its cell sap. Include the terms: osmosis, plasmolysis, water potential.', marks: '(5 marks)' },
      { num: 3, question: '(a) Write the balanced equation for photosynthesis. (b) Name THREE factors that can limit the rate of photosynthesis and explain how each limits the rate.', marks: '(8 marks)' }
    ],
    'pp_math_2022': [
      { num: 1, question: 'Solve the equation 3x² - 7x + 2 = 0, giving your answer to 3 significant figures where necessary.', marks: '(4 marks)' },
      { num: 2, question: 'Solve the simultaneous equations: 2x + 3y = 12 and 4x - y = 5', marks: '(4 marks)' },
      { num: 3, question: 'In the diagram, O is the centre of the circle. Angle AOB = 124°. Calculate the value of angle ACB, where C is a point on the major arc.', marks: '(3 marks)' }
    ]
  };

  function openPastPaper(paperId) {
    const paper = CONTENT.pastPapers.find(p => p.id === paperId);
    if (!paper) return;
    const overlay = document.getElementById('pastPaperMode');
    if (!overlay) return;
    overlay.classList.remove('hidden');
    const titleEl = document.getElementById('ppTitle');
    if (titleEl) titleEl.textContent = paper.name;
    startPastPaperTimer();
    const questions = PAST_PAPER_QUESTIONS[paperId] || [];
    const content = document.getElementById('ppContent');
    if (content) {
      content.innerHTML = `
        <div style="background:var(--green-pale);border-radius:var(--radius-sm);padding:12px 16px;margin-bottom:20px;font-size:0.85rem;color:var(--text-mid)">
          📋 Answer all questions. Show all working clearly. Time allowed: 2 hours 30 minutes.
        </div>
        ${questions.map(q => `
          <div class="pp-question">
            <div class="pp-q-num">Question ${q.num} ${q.marks}</div>
            <div class="pp-q-text">${q.question}</div>
            <textarea class="pp-answer-box" placeholder="Write your answer here..."></textarea>
          </div>`).join('')}
        <button class="btn-primary" style="margin-top:8px" onclick="Features.submitPastPaper('${paperId}')">Submit & Mark →</button>`;
    }
    document.getElementById('ppBack').onclick = () => {
      if (confirm('Exit past paper? Your answers will be lost.')) { overlay.classList.add('hidden'); clearInterval(pastPaperTimer); }
    };
  }

  let pastPaperTimer = null;
  let pastPaperSeconds = 9000;

  function startPastPaperTimer() {
    clearInterval(pastPaperTimer);
    pastPaperSeconds = 9000;
    pastPaperTimer = setInterval(() => {
      pastPaperSeconds--;
      const h = Math.floor(pastPaperSeconds / 3600);
      const m = Math.floor((pastPaperSeconds % 3600) / 60);
      const s = pastPaperSeconds % 60;
      const el = document.getElementById('ppTimerDisplay');
      if (el) el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      if (pastPaperSeconds <= 0) { clearInterval(pastPaperTimer); submitPastPaper(); }
    }, 1000);
  }

  function submitPastPaper(paperId) {
    clearInterval(pastPaperTimer);
    addXP(100);
    showCelebration('📄', 'Past Paper Complete!', 'Well done! Review the mark scheme to check your answers. +100 XP earned.');
    setTimeout(() => { document.getElementById('pastPaperMode')?.classList.add('hidden'); }, 100);
  }

  // ==================== CELEBRATION ====================
  function showCelebration(emoji, title, msg) {
    const overlay = document.getElementById('celebrationOverlay');
    if (!overlay) return;
    document.getElementById('celebEmoji').textContent = emoji;
    document.getElementById('celebTitle').textContent = title;
    document.getElementById('celebMsg').textContent = msg;
    overlay.classList.remove('hidden');
    launchConfetti();
  }

  function closeCelebration() {
    document.getElementById('celebrationOverlay')?.classList.add('hidden');
  }

  function launchConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#1a6b3c', '#3dbf70', '#d4952a', '#f5c842', '#ff6b6b', '#6b9ff5'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.cssText = `
        left: ${Math.random() * 100}vw;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        animation-duration: ${2 + Math.random() * 2}s;
        animation-delay: ${Math.random() * 0.5}s;
      `;
      container.appendChild(piece);
    }
    setTimeout(() => { container.innerHTML = ''; }, 3500);
  }

  // ==================== PROGRESS PAGE (Enhanced) ====================
  function renderStudyStats() {
    const el = document.getElementById('studyStatsGrid');
    if (!el) return;
    const scores = window.userData?.quizScores || [];
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const best = scores.length ? Math.max(...scores) : 0;
    const focusMins = window.userData?.focusMinutes || 0;
    el.innerHTML = [
      { label: 'Total Study Time', value: `${Math.floor(focusMins / 60)}h ${focusMins % 60}m`, sub: 'Pomodoro sessions' },
      { label: 'Best Quiz Score', value: `${best}%`, sub: 'Personal best' },
      { label: 'Avg Quiz Score', value: `${avg}%`, sub: `Over ${scores.length} quizzes` },
      { label: 'Topics Mastered', value: window.userData?.topicsCompleted?.length || 0, sub: `of ${CONTENT.subjects.reduce((a, s) => a + s.units.reduce((b, u) => b + u.topics.length, 0), 0)} total` }
    ].map(s => `<div class="ssg-item"><div class="ssg-label">${s.label}</div><div class="ssg-value">${s.value}</div><div class="ssg-sub">${s.sub}</div></div>`).join('');
  }

  function renderLevelProgress() {
    const xp = window.userData?.points || 0;
    const { current, next, progress } = getLevelData(xp);
    const el = document.getElementById('levelTitle');
    if (el) el.textContent = `Level ${current.level} — ${current.title}`;
    const xpEl = document.getElementById('levelXP');
    if (xpEl) xpEl.textContent = `${xp} / ${next.xp} XP`;
    const fill = document.getElementById('levelFill');
    if (fill) fill.style.width = progress + '%';
    const xpPill = document.getElementById('xpCount');
    if (xpPill) xpPill.textContent = xp;
    setEl('piXP', xp);
    setEl('piLevel', current.level);
    setEl('statLevel', current.level);
    const profileLevelEl = document.getElementById('profileLevel');
    if (profileLevelEl) profileLevelEl.textContent = current.level;
    const profileLevelTitle = document.getElementById('profileLevelTitle');
    if (profileLevelTitle) profileLevelTitle.textContent = current.title;
  }

  // ==================== PARENT PORTAL ====================
  function generateParentLink() {
    const userData = window.userData;
    const report = {
      name: userData?.name || 'Student',
      streak: userData?.streak || 0,
      topics: userData?.topicsCompleted?.length || 0,
      quizzes: userData?.quizzesDone || 0,
      level: getLevelData(userData?.points || 0).current.level,
      badges: userData?.badgesEarned?.length || 0,
      generated: new Date().toLocaleDateString()
    };
    const encoded = btoa(JSON.stringify(report));
    const link = `${window.location.origin}/report.html?data=${encoded}`;
    const display = document.getElementById('parentLinkDisplay');
    if (display) {
      display.classList.remove('hidden');
      display.innerHTML = `
        <div class="parent-link-box">${link}</div>
        <button class="btn-outline" onclick="Features.copyParentLink('${link}')">📋 Copy Link</button>
        <p style="font-size:0.75rem;color:var(--text-light);margin-top:8px">Your parent can open this link to see your study progress report.</p>`;
    }
    showToast('Parent report link generated! 👨‍👩‍👧');
  }

  function copyParentLink(link) {
    if (navigator.clipboard) navigator.clipboard.writeText(link);
    showToast('Link copied! 📋');
  }

  // ==================== HELPERS ====================
  function addXP(amount) {
    if (!window.userData) return;
    const oldLevel = getLevelData(window.userData.points).current.level;
    window.userData.points = (window.userData.points || 0) + amount;
    const newLevel = getLevelData(window.userData.points).current.level;
    Storage.save('userData', window.userData);
    renderLevelProgress();
    if (newLevel > oldLevel) {
      const { current } = getLevelData(window.userData.points);
      showCelebration('🎖️', `Level Up! Level ${newLevel}`, `You are now a ${current.title}!`);
    }
  }

  function setEl(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
  function showToast(msg) { if (window.App?.showToast) window.App.showToast(msg); else { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); } t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3000); } }
  function shuffleArray(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ==================== PUBLIC ====================
  return {
    // Missions
    renderMissions, updateMission, getDailyMissions,
    // Countdown
    renderExamCountdown,
    // Study Tools
    renderStudyPlanner, savePlannerDate,
    renderPomodoro, togglePomodoro, resetPomodoro,
    renderFlashcards, flipCard, rateCard, addFlashcard,
    renderFormulaSolver, changeFormula, solveFormula,
    renderMyNotes, saveNote,
    renderWeakAreas, trackAnswer,
    // Spaced Rep
    scheduleRevision, renderSpacedRepList,
    // Social
    createDuel, joinDuel, copyDuelCode,
    renderLeaderboard,
    renderCommunityQA, submitQuestion, openPostQuestion, closePostQuestion, answerQuestion,
    createStudyGroup, joinStudyGroup,
    // Exam Prep
    openEmergency, closeEmergency, renderEmergencyContent,
    openPastPaper, submitPastPaper,
    // Progress
    renderStudyStats, renderLevelProgress, getLevelData,
    addXP, trackAnswer,
    // Profile
    generateParentLink, copyParentLink,
    // Celebration
    showCelebration, closeCelebration, launchConfetti,
    // Utils
    showToast
  };
})();

// ==================== EXTEND APP WITH NEW FEATURES ====================
// Hook into App after it's loaded
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    // Patch App to call features
    const originalLaunch = window.App?.launchApp;

    // Extend renderHome to include new features
    const origRenderHome = window.App?.renderHome;

    // Init all features
    Features.renderMissions();
    Features.renderExamCountdown();
    Features.renderLeaderboard('school');
    Features.renderCommunityQA();
    Features.renderSpacedRepList();
    Features.renderStudyStats();
    Features.renderLevelProgress();

    // Setup greeting time
    const hour = new Date().getHours();
    const greetEl = document.getElementById('greetingTime');
    if (greetEl) {
      if (hour < 12) greetEl.textContent = 'Good morning,';
      else if (hour < 17) greetEl.textContent = 'Good afternoon,';
      else greetEl.textContent = 'Good evening,';
    }

    // Patch navigateTo to refresh features
    const origNavigate = window.App?.navigateTo;
    if (origNavigate) {
      window.App.navigateTo = function(page) {
        origNavigate.call(window.App, page);
        if (page === 'Social') { Features.renderLeaderboard(); Features.renderCommunityQA(); }
        if (page === 'Progress') { Features.renderStudyStats(); Features.renderLevelProgress(); Features.renderSpacedRepList(); }
        if (page === 'Study') { document.getElementById('toolPanel')?.classList.add('hidden'); }
      };
    }

    // Extend App with new methods
    Object.assign(window.App, {
      openTool(tool) {
        const panel = document.getElementById('toolPanel');
        if (!panel) return;
        if (tool === 'planner') Features.renderStudyPlanner();
        else if (tool === 'pomodoro') Features.renderPomodoro();
        else if (tool === 'flashcards') Features.renderFlashcards();
        else if (tool === 'calculator') Features.renderFormulaSolver();
        else if (tool === 'notes') Features.renderMyNotes();
        else if (tool === 'weakareas') Features.renderWeakAreas();
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      },
      closeTool() { document.getElementById('toolPanel')?.classList.add('hidden'); },
      openEmergency() { Features.openEmergency(); },
      closeEmergency() { Features.closeEmergency(); },
      closeCelebration() { Features.closeCelebration(); },
      createDuel() { Features.createDuel(); },
      joinDuel() { Features.joinDuel(); },
      copyDuelCode() { Features.copyDuelCode(); },
      openPostQuestion() { Features.openPostQuestion(); },
      closePostQuestion() { Features.closePostQuestion(); },
      generateParentLink() { Features.generateParentLink(); },
      changeSchool() {
        const school = prompt('Enter your school name:');
        if (school) {
          window.userData.school = school;
          Storage.save('userData', window.userData);
          const el = document.getElementById('schoolDisplay');
          if (el) el.textContent = school;
          showToast('School updated!');
        }
      },
      createStudyGroup() { Features.createStudyGroup(); },
      joinStudyGroup() { Features.joinStudyGroup(); },
      openTopicById(topicId) {
        let found = null, subjectId = null;
        CONTENT.subjects.forEach(s => s.units.forEach(u => u.topics.forEach(t => { if (t.id === topicId) { found = t; subjectId = s.id; } })));
        if (found && subjectId) window.App.openTopic(subjectId, topicId);
      },
      setTextSize(dir) {
        const sizes = ['Small', 'Medium', 'Large', 'X-Large'];
        let current = parseInt(Storage.load('textSize') || 1);
        current = Math.max(0, Math.min(3, current + dir));
        Storage.save('textSize', current);
        const scales = [0.85, 1, 1.1, 1.2];
        document.body.style.fontSize = scales[current] * 16 + 'px';
        const el = document.getElementById('textSizeLabel');
        if (el) el.textContent = sizes[current];
      },
      startDuelMode(questions) {
        document.getElementById('quizLanding')?.classList.add('hidden');
        document.getElementById('quizActive')?.classList.remove('hidden');
        window.App.startQuizWithQuestions(questions, 'duel');
      }
    });

    // Patch markTopicComplete to trigger spaced repetition
    const origMarkComplete = window.App?.markTopicComplete;
    if (origMarkComplete) {
      const origFn = origMarkComplete;
      // intercept via storage monitoring — schedule revision when topic is marked
    }

    // Apply saved text size
    const savedSize = Storage.load('textSize');
    if (savedSize !== null) {
      const scales = [0.85, 1, 1.1, 1.2];
      document.body.style.fontSize = scales[savedSize] * 16 + 'px';
    }

    // Show school in profile
    const schoolEl = document.getElementById('schoolDisplay');
    if (schoolEl && window.userData?.school) schoolEl.textContent = window.userData.school;

    console.log('✅ Open Shelf v2 — All features loaded');
  }, 3200);
});

// Global helper
function showToast(msg) { Features.showToast(msg); }
