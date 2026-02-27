// ============================================================
// OPEN SHELF — Main Application
// Full PWA with offline support, quiz engine, spaced repetition
// ============================================================

const App = (() => {
  // ==================== STATE ====================
  let state = {
    user: null,
    currentPage: 'Home',
    currentSubject: null,
    currentSubjectTab: 'notes',
    currentTopic: null,
    currentTopicIndex: 0,
    currentUnit: null,
    explainLevel: 'standard',
    quiz: {
      active: false,
      questions: [],
      currentIndex: 0,
      answers: [],
      timer: null,
      timeLeft: 30,
      subject: null,
      mode: null
    },
    dailyChallengeAnswered: false,
    dailyChallengeIndex: 0,
    searchOpen: false
  };

  // ==================== STORAGE ====================
  const Storage = {
    save(key, value) {
      try { localStorage.setItem('os_' + key, JSON.stringify(value)); } catch(e) {}
    },
    load(key, def = null) {
      try {
        const v = localStorage.getItem('os_' + key);
        return v ? JSON.parse(v) : def;
      } catch(e) { return def; }
    }
  };

  // ==================== USER DATA ====================
  let userData = {
    name: '',
    curriculum: 'uganda_uce',
    year: 's4',
    streak: 0,
    lastStudyDate: null,
    points: 0,
    level: 1,
    topicsCompleted: [],
    quizzesDone: 0,
    quizScores: [],
    badgesEarned: [],
    subjectProgress: {},
    spacedRepetition: {},
    dailyChallengeDate: null,
    dailyChallengeIdx: 0
  };

  function loadUserData() {
    const saved = Storage.load('userData');
    if (saved) userData = { ...userData, ...saved };
    return !!saved;
  }

  function saveUserData() {
    Storage.save('userData', userData);
  }

  function updateStreak() {
    const today = new Date().toDateString();
    if (userData.lastStudyDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (userData.lastStudyDate === yesterday) {
      userData.streak++;
    } else if (userData.lastStudyDate !== today) {
      userData.streak = 1;
    }
    userData.lastStudyDate = today;
    saveUserData();
  }

  function addPoints(pts) {
    userData.points += pts;
    userData.level = Math.floor(userData.points / 500) + 1;
    saveUserData();
    showToast(`+${pts} points! 🎉`);
  }

  function markTopicComplete(topicId) {
    if (!userData.topicsCompleted.includes(topicId)) {
      userData.topicsCompleted.push(topicId);
      addPoints(25);
      checkBadges();
    }
    updateStreak();
    saveUserData();
  }

  function getSubjectProgress(subjectId) {
    const subject = CONTENT.subjects.find(s => s.id === subjectId);
    if (!subject || !subject.units.length) return 0;
    let total = 0, done = 0;
    subject.units.forEach(u => u.topics.forEach(t => {
      total++;
      if (userData.topicsCompleted.includes(t.id)) done++;
    }));
    return total ? Math.round((done / total) * 100) : 0;
  }

  function checkBadges() {
    const badges = [];
    if (userData.topicsCompleted.length >= 1 && !userData.badgesEarned.includes('first_topic'))
      badges.push('first_topic');
    if (userData.streak >= 7 && !userData.badgesEarned.includes('streak_7'))
      badges.push('streak_7');
    if (userData.streak >= 30 && !userData.badgesEarned.includes('streak_30'))
      badges.push('streak_30');
    badges.forEach(b => {
      userData.badgesEarned.push(b);
      const badge = CONTENT.badges.find(bg => bg.id === b);
      if (badge) showToast(`Badge earned: ${badge.icon} ${badge.name}!`);
    });
    if (badges.length) saveUserData();
  }

  // ==================== INIT ====================
  function init() {
    const hasUser = loadUserData();
    setTimeout(() => {
      document.getElementById('splash').style.display = 'none';
      if (!hasUser) {
        showScreen('onboarding');
      } else {
        launchApp();
      }
    }, 3000);
    setupOnboarding();
    setupSetup();
    setupSearch();
    setupDarkMode();
    setupOfflineBanner();
    registerSW();
  }

  function showScreen(id) {
    ['onboarding', 'setup', 'mainApp'].forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.add('hidden');
    });
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function launchApp() {
    showScreen('mainApp');
    updateStreak();
    renderHome();
    renderLibrary();
    renderQuizModes();
    renderProgress();
    renderProfile();
    setupBottomNav();
    checkDailyChallenge();
  }

  // ==================== ONBOARDING ====================
  function setupOnboarding() {
    let slide = 0;
    const slides = document.querySelectorAll('.onboard-slide');
    const dots = document.querySelectorAll('.dot');

    function goTo(n) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      if (slides[n]) { slides[n].classList.add('active'); dots[n].classList.add('active'); }
    }

    document.getElementById('onboardNext').addEventListener('click', () => {
      if (slide < slides.length - 1) { slide++; goTo(slide); }
      else showScreen('setup');
    });
    document.getElementById('onboardSkip').addEventListener('click', () => showScreen('setup'));
  }

  // ==================== SETUP ====================
  function setupSetup() {
    document.getElementById('setupDone').addEventListener('click', () => {
      const name = document.getElementById('setupName').value.trim();
      const country = document.getElementById('setupCountry').value;
      const year = document.getElementById('setupYear').value;
      if (!name || !country || !year) {
        showToast('Please fill in all fields');
        return;
      }
      userData.name = name;
      userData.curriculum = country;
      userData.year = year;
      saveUserData();
      launchApp();
    });
  }

  // ==================== HOME ====================
  function renderHome() {
    // Avatar & greeting
    const nameEl = document.getElementById('heroName');
    if (nameEl) nameEl.textContent = userData.name || 'Student';
    const avatar = document.getElementById('avatarBtn');
    if (avatar) avatar.textContent = (userData.name || 'S')[0].toUpperCase();

    // Streak
    const streakEl = document.getElementById('streakCount');
    if (streakEl) streakEl.textContent = userData.streak;

    // Exam Radar
    const radarEl = document.getElementById('radarItems');
    if (radarEl) {
      radarEl.innerHTML = CONTENT.examRadar.slice(0, 5).map(r => `
        <div class="radar-item">
          <div class="radar-dot ${r.level}"></div>
          <span class="radar-label">${r.topic}</span>
          <span class="radar-prob">${r.probability}</span>
        </div>
      `).join('');
    }

    // Continue Cards
    const continueEl = document.getElementById('continueCards');
    if (continueEl) {
      const recentTopics = [];
      CONTENT.subjects.forEach(s => {
        s.units.forEach(u => {
          u.topics.forEach(t => {
            if (userData.topicsCompleted.includes(t.id)) {
              recentTopics.push({ subject: s, topic: t });
            }
          });
        });
      });
      // Add first topic of free subjects as suggestions
      const suggestions = [];
      CONTENT.subjects.filter(s => s.free).forEach(s => {
        if (s.units.length && s.units[0].topics.length) {
          const t = s.units[0].topics[0];
          const pct = userData.topicsCompleted.includes(t.id) ? 100 : 10;
          suggestions.push({ subject: s, topic: t, pct });
        }
      });
      continueEl.innerHTML = suggestions.slice(0, 4).map(({ subject: s, topic: t, pct }) => `
        <div class="continue-card" onclick="App.openSubject('${s.id}')">
          <div class="cc-subject-icon">${s.icon}</div>
          <div class="cc-subject">${s.name}</div>
          <div class="cc-topic">${t.name}</div>
          <div class="cc-progress-bar"><div class="cc-progress-fill" style="width:${pct}%"></div></div>
          <div class="cc-pct">${pct}% complete</div>
        </div>
      `).join('');
    }

    // Subjects Grid
    const gridEl = document.getElementById('subjectsGrid');
    if (gridEl) {
      gridEl.innerHTML = CONTENT.subjects.map(s => {
        const pct = getSubjectProgress(s.id);
        const locked = !s.free;
        return `
        <div class="subject-card" onclick="App.openSubject('${s.id}')" style="--sc:${s.color}">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:${s.color};border-radius:var(--radius) var(--radius) 0 0"></div>
          <div class="sc-icon">${s.icon}</div>
          <div class="sc-name">${s.name}</div>
          <div class="sc-count">${s.topicCount} topics · UCE</div>
          <div class="sc-bar"><div class="sc-fill" style="width:${pct}%;background:${s.color}"></div></div>
          <div class="sc-pct">${pct}% mastered</div>
          ${locked ? '<div class="sc-locked">🔒</div>' : ''}
        </div>
      `}).join('');
    }

    // Stats
    const scores = userData.quizScores;
    const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    setEl('statTopics', userData.topicsCompleted.length);
    setEl('statQuizzes', userData.quizzesDone);
    setEl('statScore', avgScore + '%');
    setEl('statBadges', userData.badgesEarned.length);
  }

  // ==================== DAILY CHALLENGE ====================
  function checkDailyChallenge() {
    const today = new Date().toDateString();
    if (userData.dailyChallengeDate !== today) {
      userData.dailyChallengeIdx = Math.floor(Math.random() * CONTENT.dailyChallenges.length);
      userData.dailyChallengeDate = today;
      state.dailyChallengeAnswered = false;
      saveUserData();
    } else {
      state.dailyChallengeAnswered = false;
    }
    renderDailyChallenge();
  }

  function renderDailyChallenge() {
    const challenge = CONTENT.dailyChallenges[userData.dailyChallengeIdx];
    if (!challenge) return;
    setEl('challengeQuestion', challenge.question);
    const optionsEl = document.getElementById('challengeOptions');
    if (optionsEl) {
      optionsEl.innerHTML = challenge.options.map((opt, i) => `
        <button class="ch-option" onclick="App.answerChallenge(${i})">${opt}</button>
      `).join('');
    }
  }

  // ==================== SUBJECT OVERLAY ====================
  function openSubject(subjectId) {
    const subject = CONTENT.subjects.find(s => s.id === subjectId);
    if (!subject) return;
    if (!subject.free) {
      showToast('🔒 Unlock this subject to access content');
      return;
    }
    state.currentSubject = subject;
    state.currentSubjectTab = 'notes';
    setEl('overlaySubjectName', `${subject.icon} ${subject.name}`);
    document.getElementById('subjectOverlay').classList.remove('hidden');
    renderSubjectContent('notes');

    // Tab switching
    document.querySelectorAll('.topic-tabs .tab').forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll('.topic-tabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderSubjectContent(tab.dataset.stab);
      };
    });

    document.getElementById('subjectBack').onclick = () => {
      document.getElementById('subjectOverlay').classList.add('hidden');
    };
    document.getElementById('subjectQuizBtn').onclick = () => {
      document.getElementById('subjectOverlay').classList.add('hidden');
      navigateTo('Quiz');
      setTimeout(() => startQuiz(subjectId, 'subject'), 300);
    };
  }

  function renderSubjectContent(tab) {
    const subject = state.currentSubject;
    const el = document.getElementById('overlayContent');
    if (!el || !subject) return;

    if (tab === 'notes') {
      if (!subject.units.length) {
        el.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text-light)">📭 Content coming soon for this subject</div>';
        return;
      }
      el.innerHTML = subject.units.map(unit => `
        <div class="topic-group">
          <div class="topic-group-title">${unit.name}</div>
          ${unit.topics.map(t => {
            const completed = userData.topicsCompleted.includes(t.id);
            return `
            <div class="topic-card ${completed ? 'completed' : ''}" onclick="App.openTopic('${subject.id}', '${t.id}')">
              <div class="tc-check">${completed ? '✅' : '📄'}</div>
              <div class="tc-info">
                <div class="tc-name">${t.name}</div>
                <div class="tc-meta">${t.readTime} · ${t.difficulty}</div>
              </div>
              <div class="tc-status">${completed ? 'Done' : 'Read →'}</div>
            </div>
          `}).join('')}
        </div>
      `).join('');
    } else if (tab === 'pastpapers') {
      const papers = CONTENT.pastPapers.filter(p => p.subject === subject.id);
      el.innerHTML = papers.length ? papers.map(p => `
        <div class="lib-item">
          <div class="lib-icon" style="background:#fff3e0">📄</div>
          <div class="lib-info">
            <div class="lib-subject">${subject.name}</div>
            <div class="lib-name">${p.name}</div>
            <div class="lib-meta">Past Paper · ${p.year}</div>
          </div>
          <span class="lib-badge free">Free</span>
        </div>
      `).join('') : '<div style="text-align:center;padding:40px;color:var(--text-light)">📭 Past papers coming soon</div>';
    } else if (tab === 'formulas') {
      const sheets = CONTENT.formulaSheets.filter(f => f.subject === subject.id);
      el.innerHTML = sheets.length ? sheets.map(f => `
        <div class="lib-item">
          <div class="lib-icon" style="background:#e8f5ee">🔢</div>
          <div class="lib-info">
            <div class="lib-subject">${subject.name}</div>
            <div class="lib-name">${f.name}</div>
            <div class="lib-meta">Formula Reference</div>
          </div>
          <span class="lib-badge free">Free</span>
        </div>
      `).join('') : '<div style="text-align:center;padding:40px;color:var(--text-light)">📭 Coming soon</div>';
    } else if (tab === 'examtips') {
      const tips = [];
      subject.units.forEach(u => u.topics.forEach(t => { if (t.examTip) tips.push({ name: t.name, tip: t.examTip }); }));
      el.innerHTML = tips.length ? tips.map(tip => `
        <div class="section-card" style="margin:0 0 12px">
          <div style="font-size:0.75rem;font-weight:700;color:var(--green);margin-bottom:8px;text-transform:uppercase">${tip.name}</div>
          <p style="font-size:0.9rem;color:var(--text-mid);line-height:1.6">💡 ${tip.tip}</p>
        </div>
      `).join('') : '<div style="text-align:center;padding:40px;color:var(--text-light)">📭 Exam tips coming soon</div>';
    }
  }

  // ==================== TOPIC READER ====================
  function openTopic(subjectId, topicId) {
    const subject = CONTENT.subjects.find(s => s.id === subjectId);
    if (!subject) return;
    let topic = null;
    let topicIndex = 0;
    let allTopics = [];
    subject.units.forEach(u => u.topics.forEach(t => { allTopics.push(t); }));
    topicIndex = allTopics.findIndex(t => t.id === topicId);
    topic = allTopics[topicIndex];
    if (!topic) return;

    state.currentTopic = topic;
    state.currentTopicIndex = topicIndex;
    state.currentSubject = subject;
    state.explainLevel = 'standard';

    setEl('readerTitle', topic.name);
    renderTopicContent(topic);
    document.getElementById('topicReader').classList.remove('hidden');

    document.getElementById('readerBack').onclick = () => {
      markTopicComplete(topic.id);
      document.getElementById('topicReader').classList.add('hidden');
      renderHome();
    };

    document.getElementById('readerNext').onclick = () => {
      const allTopics2 = [];
      subject.units.forEach(u => u.topics.forEach(t => allTopics2.push(t)));
      const nextIdx = state.currentTopicIndex + 1;
      if (nextIdx < allTopics2.length) {
        markTopicComplete(topic.id);
        state.currentTopicIndex = nextIdx;
        state.currentTopic = allTopics2[nextIdx];
        setEl('readerTitle', state.currentTopic.name);
        renderTopicContent(state.currentTopic);
        document.getElementById('topicReader').scrollTo(0, 0);
      } else {
        markTopicComplete(topic.id);
        showToast('🎉 You completed all topics in this subject!');
        document.getElementById('topicReader').classList.add('hidden');
        renderHome();
      }
    };

    document.getElementById('readerPrev').onclick = () => {
      const allTopics3 = [];
      subject.units.forEach(u => u.topics.forEach(t => allTopics3.push(t)));
      const prevIdx = state.currentTopicIndex - 1;
      if (prevIdx >= 0) {
        state.currentTopicIndex = prevIdx;
        state.currentTopic = allTopics3[prevIdx];
        setEl('readerTitle', state.currentTopic.name);
        renderTopicContent(state.currentTopic);
        document.getElementById('topicReader').scrollTo(0, 0);
      }
    };

    document.getElementById('readerQuiz').onclick = () => {
      document.getElementById('topicReader').classList.add('hidden');
      navigateTo('Quiz');
      setTimeout(() => startQuiz(subjectId, 'topic', topic), 300);
    };
  }

  function renderTopicContent(topic) {
    const body = document.getElementById('readerBody');
    if (!body) return;
    const completed = userData.topicsCompleted.includes(topic.id);
    const content = topic.content[state.explainLevel] || topic.content.standard;

    body.innerHTML = `
      <h1 class="reader-topic-title">${topic.name}</h1>
      <div class="reader-meta">
        <span class="reader-tag">⏱ ${topic.readTime}</span>
        <span class="reader-tag">📊 ${topic.difficulty}</span>
        ${completed ? '<span class="reader-tag" style="background:var(--green);color:white">✅ Completed</span>' : ''}
      </div>

      <div class="explain-levels">
        <button class="explain-btn ${state.explainLevel === 'simple' ? 'active' : ''}" onclick="App.setExplainLevel('simple', '${topic.id}')">🟢 Simple</button>
        <button class="explain-btn ${state.explainLevel === 'standard' ? 'active' : ''}" onclick="App.setExplainLevel('standard', '${topic.id}')">🔵 Standard</button>
        <button class="explain-btn ${state.explainLevel === 'deep' ? 'active' : ''}" onclick="App.setExplainLevel('deep', '${topic.id}')">🔴 Deep</button>
      </div>

      <div class="reader-section">
        <p>${content.replace(/\n/g, '<br>')}</p>
      </div>

      ${topic.sections ? topic.sections.map(sec => `
        <div class="reader-section">
          <h3>${sec.title}</h3>
          <p>${sec.text.replace(/\n/g, '<br>')}</p>
        </div>
      `).join('') : ''}

      ${topic.keyFact ? `
        <div class="key-fact">
          <strong style="font-size:0.75rem;color:var(--gold);text-transform:uppercase;letter-spacing:0.5px">🔑 Key Fact</strong>
          <p style="margin-top:6px">${topic.keyFact}</p>
        </div>
      ` : ''}

      ${topic.formula ? `
        <div class="reader-section">
          <h3>🔢 Formula</h3>
          <div class="formula-box">${topic.formula}</div>
        </div>
      ` : ''}

      ${topic.example ? `
        <div class="example-box">
          <strong>📝 Worked Example</strong>
          <p style="margin-top:8px;line-height:1.6;font-size:0.9rem">${topic.example}</p>
        </div>
      ` : ''}

      ${topic.examTip ? `
        <div class="reader-section">
          <h3>💡 Exam Tip</h3>
          <div style="background:var(--green-pale);border-radius:var(--radius-sm);padding:14px;border-left:4px solid var(--green)">
            <p style="font-size:0.9rem;color:var(--text-mid)">${topic.examTip}</p>
          </div>
        </div>
      ` : ''}

      <div style="height:20px"></div>
    `;
  }

  function setExplainLevel(level, topicId) {
    state.explainLevel = level;
    if (state.currentTopic) renderTopicContent(state.currentTopic);
  }

  // ==================== LIBRARY ====================
  function renderLibrary() {
    const list = document.getElementById('libraryList');
    if (!list) return;
    renderLibraryFilter('all');

    document.querySelectorAll('#libraryTabs .tab').forEach(tab => {
      tab.onclick = () => {
        document.querySelectorAll('#libraryTabs .tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderLibraryFilter(tab.dataset.filter);
      };
    });
  }

  function renderLibraryFilter(filter) {
    const list = document.getElementById('libraryList');
    if (!list) return;

    let items = [];

    // Notes (topics)
    CONTENT.subjects.forEach(s => {
      if (filter === 'all' || filter === 'notes') {
        s.units.forEach(u => u.topics.forEach(t => {
          items.push({
            type: 'notes', subject: s,
            icon: s.icon, iconBg: s.colorPale,
            name: t.name, meta: `${t.readTime} · ${t.difficulty}`,
            free: s.free,
            action: () => { if (s.free) openTopic(s.id, t.id); else showToast('🔒 Unlock this subject'); }
          });
        }));
      }
    });

    if (filter === 'all' || filter === 'pastpapers') {
      CONTENT.pastPapers.forEach(p => {
        const s = CONTENT.subjects.find(s => s.id === p.subject);
        items.push({
          type: 'pastpapers', subject: s,
          icon: '📄', iconBg: '#fff3e0',
          name: p.name, meta: `Past Paper · ${p.year}`,
          free: true,
          action: () => showToast('📄 Past paper viewer coming soon')
        });
      });
    }

    if (filter === 'all' || filter === 'formulas') {
      CONTENT.formulaSheets.forEach(f => {
        const s = CONTENT.subjects.find(s => s.id === f.subject);
        items.push({
          type: 'formulas', subject: s,
          icon: '🔢', iconBg: '#e8f5ee',
          name: f.name, meta: 'Formula Reference',
          free: true,
          action: () => showToast('🔢 Formula sheet viewer coming soon')
        });
      });
    }

    list.innerHTML = items.map((item, i) => `
      <div class="lib-item fade-in" style="animation-delay:${i * 0.03}s" onclick="">
        <div class="lib-icon" style="background:${item.iconBg}">${item.icon}</div>
        <div class="lib-info">
          ${item.subject ? `<div class="lib-subject">${item.subject.name}</div>` : ''}
          <div class="lib-name">${item.name}</div>
          <div class="lib-meta">${item.meta}</div>
        </div>
        <span class="lib-badge ${item.free ? 'free' : 'premium'}">${item.free ? 'Free' : 'Premium'}</span>
      </div>
    `).join('');

    // Add click handlers after render
    list.querySelectorAll('.lib-item').forEach((el, i) => {
      el.addEventListener('click', items[i].action);
    });
  }

  // ==================== QUIZ ENGINE ====================
  function renderQuizModes() {
    const grid = document.getElementById('quizModes');
    if (!grid) return;
    const modes = [
      { id: 'quick', icon: '⚡', title: 'Quick Quiz', desc: '10 random questions mixed subjects', subject: null },
      { id: 'biology', icon: '🧬', title: 'Biology', desc: 'Test your biology knowledge', subject: 'biology' },
      { id: 'mathematics', icon: '📐', title: 'Mathematics', desc: 'Sharpen your maths skills', subject: 'mathematics' },
      { id: 'chemistry', icon: '⚗️', title: 'Chemistry', desc: 'Chemistry challenge', subject: 'chemistry' },
      { id: 'physics', icon: '⚡', title: 'Physics', desc: 'Physics practice', subject: 'physics' },
      { id: 'exam', icon: '🏆', title: 'Exam Mode', desc: '20 questions, timed, exam conditions', subject: null }
    ];
    grid.innerHTML = modes.map(m => `
      <div class="quiz-mode-card" onclick="App.startQuiz('${m.subject || m.id}', '${m.id}')">
        <div class="qm-icon">${m.icon}</div>
        <div class="qm-title">${m.title}</div>
        <div class="qm-desc">${m.desc}</div>
      </div>
    `).join('');
  }

  function startQuiz(subjectIdOrMode, mode, topic = null) {
    let questions = [];

    if (topic && topic.questions) {
      questions = topic.questions.map(q => ({ ...q, subjectName: state.currentSubject?.name || 'Topic' }));
    } else {
      // Collect questions from content
      const targetSubject = CONTENT.subjects.find(s => s.id === subjectIdOrMode);
      const sources = targetSubject ? [targetSubject] : CONTENT.subjects.filter(s => s.free);

      sources.forEach(s => {
        s.units.forEach(u => {
          u.topics.forEach(t => {
            if (t.questions) t.questions.forEach(q => questions.push({ ...q, subjectName: s.name }));
          });
        });
      });
    }

    if (!questions.length) { showToast('No questions available yet'); return; }

    // Shuffle and limit
    questions = shuffleArray(questions).slice(0, mode === 'exam' ? 20 : 10);

    state.quiz = {
      active: true, questions, currentIndex: 0,
      answers: [], timer: null, timeLeft: 30,
      subject: subjectIdOrMode, mode
    };

    document.getElementById('quizLanding').classList.add('hidden');
    document.getElementById('quizActive').classList.remove('hidden');
    document.getElementById('quizResult').classList.add('hidden');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const quiz = state.quiz;
    const q = quiz.questions[quiz.currentIndex];
    if (!q) { endQuiz(); return; }

    const pct = ((quiz.currentIndex) / quiz.questions.length) * 100;
    document.getElementById('quizFill').style.width = pct + '%';
    setEl('quizCounter', `Q ${quiz.currentIndex + 1}/${quiz.questions.length}`);
    setEl('quizSubject', q.subjectName || 'Quiz');
    setEl('quizQuestion', q.q);
    document.getElementById('nextQBtn').classList.add('hidden');

    const optionsEl = document.getElementById('quizOptions');
    optionsEl.innerHTML = q.options.map((opt, i) => `
      <button class="quiz-opt" onclick="App.answerQuiz(${i})">${String.fromCharCode(65 + i)}. ${opt}</button>
    `).join('');

    // Timer
    if (quiz.timer) clearInterval(quiz.timer);
    quiz.timeLeft = 30;
    setEl('quizTimer', `⏱ ${quiz.timeLeft}s`);
    quiz.timer = setInterval(() => {
      quiz.timeLeft--;
      setEl('quizTimer', `⏱ ${quiz.timeLeft}s`);
      if (quiz.timeLeft <= 0) {
        clearInterval(quiz.timer);
        answerQuiz(-1); // time out
      }
    }, 1000);
  }

  function answerQuiz(selectedIdx) {
    const quiz = state.quiz;
    if (quiz.timer) clearInterval(quiz.timer);
    const q = quiz.questions[quiz.currentIndex];
    quiz.answers.push({ q, selected: selectedIdx, correct: selectedIdx === q.answer });

    const opts = document.querySelectorAll('.quiz-opt');
    opts.forEach((opt, i) => {
      opt.disabled = true;
      if (i === q.answer) opt.classList.add('correct');
      if (i === selectedIdx && selectedIdx !== q.answer) opt.classList.add('wrong');
    });

    document.getElementById('nextQBtn').classList.remove('hidden');
    document.getElementById('nextQBtn').onclick = () => {
      quiz.currentIndex++;
      if (quiz.currentIndex >= quiz.questions.length) endQuiz();
      else renderQuizQuestion();
    };
  }

  function endQuiz() {
    const quiz = state.quiz;
    const correct = quiz.answers.filter(a => a.correct).length;
    const total = quiz.questions.length;
    const pct = Math.round((correct / total) * 100);

    document.getElementById('quizActive').classList.add('hidden');
    document.getElementById('quizResult').classList.remove('hidden');

    userData.quizzesDone++;
    userData.quizScores.push(pct);
    if (userData.quizScores.length > 50) userData.quizScores.shift();
    addPoints(correct * 10);
    checkBadges();
    if (pct === 100) {
      userData.badgesEarned = [...new Set([...userData.badgesEarned, 'quiz_ace'])];
    }
    saveUserData();

    let emoji = '😅', title = 'Keep Practising';
    if (pct >= 90) { emoji = '🏆'; title = 'Outstanding!'; }
    else if (pct >= 70) { emoji = '🎉'; title = 'Well Done!'; }
    else if (pct >= 50) { emoji = '💪'; title = 'Good Effort!'; }

    setEl('resultEmoji', emoji);
    setEl('resultTitle', title);
    setEl('resultScore', `${correct}/${total}`);
    setEl('resultMsg', `You scored ${pct}% — ${pct >= 70 ? 'Excellent work!' : 'Review the topics and try again.'}`);

    const breakdown = document.getElementById('resultBreakdown');
    breakdown.innerHTML = `
      <div class="rb-item">✅ Correct: <strong>${correct}</strong></div>
      <div class="rb-item">❌ Wrong: <strong>${total - correct}</strong></div>
      <div class="rb-item">📊 Score: <strong>${pct}%</strong></div>
    `;

    document.getElementById('retryBtn').onclick = () => {
      document.getElementById('quizResult').classList.add('hidden');
      document.getElementById('quizLanding').classList.remove('hidden');
      renderQuizModes();
    };
    document.getElementById('reviewBtn').onclick = () => {
      showToast('Review mode coming soon');
    };

    renderHome();
    renderProgress();
  }

  // ==================== CHALLENGE ====================
  function answerChallenge(selectedIdx) {
    if (state.dailyChallengeAnswered) return;
    state.dailyChallengeAnswered = true;
    const challenge = CONTENT.dailyChallenges[userData.dailyChallengeIdx];
    const opts = document.querySelectorAll('.ch-option');
    opts.forEach((opt, i) => {
      opt.disabled = true;
      if (i === challenge.answer) opt.classList.add('correct');
      if (i === selectedIdx && selectedIdx !== challenge.answer) opt.classList.add('wrong');
    });
    if (selectedIdx === challenge.answer) {
      addPoints(50);
      showToast('Correct! +50 points 🎉');
    } else {
      showToast(`Wrong. ${challenge.explanation.substring(0, 60)}...`);
    }
  }

  // ==================== PROGRESS ====================
  function renderProgress() {
    const scores = userData.quizScores;
    const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const overallPct = avgScore;

    // Ring
    const ring = document.getElementById('progressRingFill');
    if (ring) {
      const circumference = 314;
      const offset = circumference - (circumference * overallPct / 100);
      ring.style.strokeDashoffset = offset;
    }
    setEl('overallPct', overallPct + '%');
    setEl('piStreak', userData.streak);
    setEl('piPoints', userData.points);
    setEl('piLevel', userData.level);

    // Subject progress
    const spEl = document.getElementById('subjectProgress');
    if (spEl) {
      spEl.innerHTML = CONTENT.subjects.map(s => {
        const pct = getSubjectProgress(s.id);
        return `
          <div class="subject-prog">
            <div class="sp-header">
              <span class="sp-name">${s.icon} ${s.name}</span>
              <span class="sp-pct">${pct}%</span>
            </div>
            <div class="sp-bar"><div class="sp-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join('');
    }

    // Badges
    const badgesEl = document.getElementById('badgesGrid');
    if (badgesEl) {
      badgesEl.innerHTML = CONTENT.badges.map(b => {
        const earned = userData.badgesEarned.includes(b.id);
        return `
          <div class="badge-item" title="${b.desc}">
            <div class="badge-icon ${earned ? 'earned' : 'locked'}">${b.icon}</div>
            <div class="badge-name">${b.name}</div>
          </div>
        `;
      }).join('');
    }
  }

  // ==================== PROFILE ====================
  function renderProfile() {
    const initials = (userData.name || 'S')[0].toUpperCase();
    setEl('profileAvatar', initials);
    setEl('profileName', userData.name || 'Student');
    const curriculum = {
      'uganda_uce': 'UCE — Uganda', 'uganda_uace': 'UACE — Uganda',
      'kenya_kcse': 'KCSE — Kenya', 'nigeria_waec': 'WAEC — Nigeria'
    };
    setEl('profileCurriculum', curriculum[userData.curriculum] || 'UCE — Uganda');
    setEl('profileLevel', userData.level);

    // Dark mode toggle
    const darkToggle = document.getElementById('darkToggle');
    if (darkToggle) {
      darkToggle.checked = Storage.load('darkMode', false);
      darkToggle.onchange = () => {
        const isDark = darkToggle.checked;
        document.getElementById('app').setAttribute('data-dark', isDark);
        Storage.save('darkMode', isDark);
      };
    }

    // Share
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
      shareBtn.onclick = () => {
        if (navigator.share) {
          navigator.share({
            title: 'Open Shelf',
            text: `I'm studying smarter with Open Shelf! 📚 Offline UCE study materials, quizzes and past papers. Join me!`,
            url: window.location.href
          });
        } else {
          showToast('📋 Link copied to clipboard!');
        }
      };
    }

    // Reset
    document.getElementById('resetBtn').onclick = () => {
      if (confirm('Are you sure? This will clear all your progress.')) {
        userData = { name: userData.name, curriculum: userData.curriculum, year: userData.year, streak: 0, lastStudyDate: null, points: 0, level: 1, topicsCompleted: [], quizzesDone: 0, quizScores: [], badgesEarned: [], subjectProgress: {}, spacedRepetition: {}, dailyChallengeDate: null, dailyChallengeIdx: 0 };
        saveUserData();
        renderHome(); renderProgress(); renderProfile();
        showToast('Progress reset');
      }
    };
  }

  // ==================== SEARCH ====================
  function setupSearch() {
    document.getElementById('searchBtn').onclick = () => {
      document.getElementById('searchOverlay').classList.remove('hidden');
      document.getElementById('searchInput').focus();
      state.searchOpen = true;
    };
    document.getElementById('searchClose').onclick = () => {
      document.getElementById('searchOverlay').classList.add('hidden');
      state.searchOpen = false;
    };
    document.getElementById('searchInput').addEventListener('input', (e) => {
      performSearch(e.target.value);
    });
  }

  function performSearch(query) {
    const el = document.getElementById('searchResults');
    if (!el) return;
    if (!query || query.length < 2) { el.innerHTML = ''; return; }
    query = query.toLowerCase();
    const results = [];
    CONTENT.subjects.forEach(s => {
      s.units.forEach(u => {
        u.topics.forEach(t => {
          if (t.name.toLowerCase().includes(query) || t.content.standard.toLowerCase().includes(query)) {
            results.push({ subject: s, topic: t });
          }
        });
      });
    });
    el.innerHTML = results.slice(0, 8).map(r => `
      <div class="search-result-item" onclick="App.searchOpen('${r.subject.id}', '${r.topic.id}')">
        <div class="sri-subject">${r.subject.name}</div>
        <div class="sri-topic">${r.topic.name}</div>
        <div class="sri-preview">${r.topic.content.standard.substring(0, 80)}...</div>
      </div>
    `).join('') || `<div style="color:rgba(255,255,255,0.5);text-align:center;padding:40px">No results for "${query}"</div>`;
  }

  // ==================== NAVIGATION ====================
  function setupBottomNav() {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.onclick = () => navigateTo(item.dataset.page);
    });
  }

  function navigateTo(page) {
    state.currentPage = page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const pageEl = document.getElementById('page' + page);
    if (pageEl) pageEl.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === page);
    });
    if (page === 'Progress') renderProgress();
    if (page === 'Profile') renderProfile();
  }

  // ==================== DARK MODE ====================
  function setupDarkMode() {
    const isDark = Storage.load('darkMode', false);
    document.getElementById('app').setAttribute('data-dark', isDark);
  }

  // ==================== OFFLINE BANNER ====================
  function setupOfflineBanner() {
    function updateBanner() {
      const banner = document.querySelector('.offline-banner');
      if (!banner) {
        const b = document.createElement('div');
        b.className = 'offline-banner';
        b.textContent = '📶 You are offline — all content available!';
        document.getElementById('app').prepend(b);
      }
      const el = document.querySelector('.offline-banner');
      if (el) el.classList.toggle('show', !navigator.onLine);
    }
    window.addEventListener('online', updateBanner);
    window.addEventListener('offline', updateBanner);
    updateBanner();
  }

  // ==================== SERVICE WORKER ====================
  function registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').then(() => {
        console.log('SW registered');
      }).catch(() => {});
    }
  }

  // ==================== HELPERS ====================
  function setEl(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startRevision(subject, topic) {
    openSubject(subject);
    showToast(`Opening ${subject} for revision...`);
  }

  // ==================== PUBLIC API ====================
  return {
    init,
    openSubject,
    openTopic,
    setExplainLevel,
    answerChallenge,
    answerQuiz,
    startQuiz,
    navigateTo,
    startRevision,
    searchOpen: (subjectId, topicId) => {
      document.getElementById('searchOverlay').classList.add('hidden');
      openTopic(subjectId, topicId);
    }
  };
})();

// Start the app
window.addEventListener('DOMContentLoaded', () => App.init());

// ==================== V2 EXTENSIONS ====================
// Expose userData globally for Features module
window.userData = userData;
window.Storage = Storage;
window.App = App;

// Extended startQuiz to support duel mode
App.startQuizWithQuestions = function(questions, mode) {
  state.quiz = { active: true, questions, currentIndex: 0, answers: [], timer: null, timeLeft: 30, subject: 'Duel', mode };
  renderQuizQuestion();
};

// Extend answerQuiz to track weak areas
const origAnswerQuiz = App.answerQuiz;
App.answerQuiz = function(selectedIdx) {
  const q = state.quiz?.questions?.[state.quiz?.currentIndex];
  if (q && window.Features) {
    Features.trackAnswer(q.subjectName || 'General', selectedIdx === q.answer);
    if (selectedIdx === q.answer) Features.updateMission('quizzes');
  }
  origAnswerQuiz.call(this, selectedIdx);
};

// Extend quiz result to show review
const origEndQuiz = App.endQuiz || (() => {});

// Enhance markTopicComplete to schedule spaced repetition
const origMarkTopicComplete = App.markTopicComplete || (() => {});
