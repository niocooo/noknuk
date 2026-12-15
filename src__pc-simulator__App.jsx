import React, { useEffect, useState } from 'react';
import Sidebar from './src__pc-simulator__components__Sidebar.jsx';
import ComponentModal from './src__pc-simulator__components__ComponentModal.jsx';
import Dashboard from './src__pc-simulator__pages__Dashboard.jsx';
import LearningCenter from './src__pc-simulator__pages__LearningCenter.jsx';
import Simulator from './src__pc-simulator__pages__Simulator.jsx';
import Tutorial from './src__pc-simulator__pages__Tutorial.jsx';
import Inventory from './src__pc-simulator__pages__Inventory.jsx';
import Quiz from './src__pc-simulator__pages__Quiz.jsx';
import Challenge from './src__pc-simulator__pages__Challenge.jsx';
import Results from './src__pc-simulator__pages__Results.jsx';
import Settings from './src__pc-simulator__pages__Settings.jsx';

const STORAGE_KEY = 'pcbs-state-v1';

const DEFAULT_STATE = {
  learned: [],            // id komponen yang sudah dipelajari
  tutorialDone: {},       // id langkah tutorial yang selesai
  quizBest: null,         // nilai quiz terbaik
  quizHistory: [],        // riwayat quiz {score, total, date}
  challengeHistory: [],   // riwayat challenge {score, time, date}
  practiceHistory: [],    // riwayat praktik simulator/tutorial
  settings: { name: 'Siswa TKJ', animations: true }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed, settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) } };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [state, setState] = useState(loadState);
  const [modalComp, setModalComp] = useState(null);
  const [learningFocus, setLearningFocus] = useState(null);
  const [tutorialFocus, setTutorialFocus] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* abaikan */ }
  }, [state]);

  const update = (patch) => setState((s) => ({ ...s, ...patch }));

  const markLearned = (id) => {
    setState((s) => (s.learned.includes(id) ? s : { ...s, learned: [...s.learned, id] }));
  };

  const completeTutorialStep = (id) => {
    setState((s) => ({ ...s, tutorialDone: { ...s.tutorialDone, [id]: true } }));
  };

  const addPractice = (entry) => {
    setState((s) => ({ ...s, practiceHistory: [entry, ...s.practiceHistory].slice(0, 50) }));
  };

  const addQuizResult = (entry) => {
    setState((s) => ({
      ...s,
      quizBest: s.quizBest === null ? entry.score : Math.max(s.quizBest, entry.score),
      quizHistory: [entry, ...s.quizHistory].slice(0, 50)
    }));
  };

  const addChallengeResult = (entry) => {
    setState((s) => ({ ...s, challengeHistory: [entry, ...s.challengeHistory].slice(0, 50) }));
  };

  const resetAll = () => {
    setState(DEFAULT_STATE);
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* abaikan */ }
  };

  // Navigasi dari modal (Pelajari / Coba Pasang / Kembali ke Praktik)
  const navigateWithFocus = (target, compId) => {
    if (target === 'learning') setLearningFocus(compId);
    if (target === 'tutorial') setTutorialFocus(compId);
    setPage(target);
  };

  const common = {
    state, onNavigate: setPage, onOpenComponent: setModalComp,
    onLearned: markLearned, onNavigateWithFocus: navigateWithFocus, onPracticeResult: (entry) => { addPractice(entry); setState(s => ({...s, tutorialDone: Object.fromEntries(entry.completed.map(id => [id, true]))})); }
  };

  return (
    <div className="app">
      <Sidebar page={page} onNavigate={setPage} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main">
        <header className="topbar">
          <button className="hamburger" onClick={() => setSidebarOpen(true)} aria-label="Buka menu">☰</button>
          <div className="topbar-title">
            <span className="topbar-dot" />
            <span>PC BUILDING SIMULATOR</span>
          </div>
          <div className="topbar-user">
            <span className="avatar">{(state.settings.name || 'S').charAt(0).toUpperCase()}</span>
            <span className="topbar-name">{state.settings.name}</span>
          </div>
        </header>

        <main className="content">
          {page === 'dashboard' && <Dashboard {...common} />}
          {page === 'learning' && (
            <LearningCenter {...common} focusId={learningFocus} onFocusConsumed={() => setLearningFocus(null)} />
          )}
          {page === 'simulator' && <Simulator {...common} />}
          {page === 'tutorial' && (
            <Tutorial {...common} focusId={tutorialFocus} onFocusConsumed={() => setTutorialFocus(null)} />
          )}
          {page === 'inventory' && <Inventory {...common} />}
          {page === 'quiz' && <Quiz {...common} onQuizResult={addQuizResult} />}
          {page === 'challenge' && <Challenge {...common} onChallengeResult={addChallengeResult} />}
          {page === 'results' && <Results {...common} />}
          {page === 'settings' && <Settings {...common} onReset={resetAll} update={update} />}
        </main>
      </div>

      {modalComp && (
        <ComponentModal
          componentId={modalComp}
          onClose={() => setModalComp(null)}
          onNavigate={navigateWithFocus}
          onLearned={markLearned}
        />
      )}
    </div>
  );
}
