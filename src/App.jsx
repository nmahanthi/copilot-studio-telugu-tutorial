import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Info,
  Lightbulb,
  ListOrdered,
  Terminal,
  Wrench,
} from 'lucide-react';
import { ALL_UNITS, MODULES, TOTAL_UNITS } from './data/courseData.js';
import PracticeLab from './components/PracticeLab.jsx';
import CopilotVideoPlayer from './components/CopilotVideoPlayer.jsx';
import { teluguAudio } from './utils/teluguAudio.js';

const STORAGE_KEY = 'copilot_studio_telugu_progress_v2';

export default function App() {
  const [view, setView] = useState('course'); // 'course' | 'lab'
  const [lang, setLang] = useState('te'); // 'te' | 'teng' | 'en'
  const [unitFlatIdx, setUnitFlatIdx] = useState(0);
  const [showFullTranscript, setShowFullTranscript] = useState(false);

  // Exact millisecond SentenceBoundary timings loaded from /audio/timings.json
  const [timingsMap, setTimingsMap] = useState({});

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioErr, setAudioErr] = useState('');
  const [autoNext, setAutoNext] = useState(true);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  // Progress & quizzes
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.completedIds || [];
    } catch {
      return [];
    }
  });
  const [quizAnswers, setQuizAnswers] = useState({});

  const unit = ALL_UNITS[unitFlatIdx];
  const currentModule = MODULES[unit.moduleIndex];
  const unitTimings = timingsMap[unit.id];

  useEffect(() => {
    fetch('./audio/timings.json?v=sync2')
      .then((r) => r.json())
      .then((data) => setTimingsMap(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ completedIds }));
    } catch {
      // ignore
    }
  }, [completedIds]);

  useEffect(() => {
    if (view !== 'course') {
      teluguAudio.stop();
      setIsPlaying(false);
    }
    return () => teluguAudio.stop();
  }, [view]);

  const markDone = (id) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const playUnitByIndex = (idx) => {
    const target = ALL_UNITS[idx];
    if (!target) return;
    setAudioErr('');
    markDone(target.id);

    teluguAudio.setRate(speed);
    teluguAudio.setMuted(muted);
    teluguAudio.playUnit(target.id, {
      onState: (playing) => setIsPlaying(playing),
      onError: (msg) => setAudioErr(msg),
      onEnded: () => {
        if (autoNext && idx < ALL_UNITS.length - 1) {
          const nextIdx = idx + 1;
          setUnitFlatIdx(nextIdx);
          playUnitByIndex(nextIdx);
        } else {
          setIsPlaying(false);
        }
      },
    });
  };

  const togglePlay = () => {
    const el = teluguAudio.getElement();
    if (isPlaying) {
      teluguAudio.pause();
      setIsPlaying(false);
    } else if (
      teluguAudio.currentId === unit.id &&
      el &&
      el.currentTime > 0 &&
      el.currentTime < (el.duration || 9999) - 0.3 &&
      teluguAudio.resume()
    ) {
      setAudioErr('');
    } else {
      playUnitByIndex(unitFlatIdx);
    }
  };

  const selectUnit = (idx, startAudio = false) => {
    setUnitFlatIdx(idx);
    setAudioErr('');
    if (startAudio) {
      playUnitByIndex(idx);
    } else {
      teluguAudio.stop();
      setIsPlaying(false);
    }
  };

  const handleCompleteAndNext = () => {
    markDone(unit.id);
    if (unitFlatIdx < ALL_UNITS.length - 1) {
      selectUnit(unitFlatIdx + 1, true);
    } else {
      teluguAudio.stop();
      setView('lab');
    }
  };

  const handleSeekSeconds = (sec) => {
    if (teluguAudio.currentId !== unit.id) {
      playUnitByIndex(unitFlatIdx);
      setTimeout(() => teluguAudio.seekSeconds(sec), 220);
    } else {
      teluguAudio.seekSeconds(sec);
    }
  };

  const handleSkip = (deltaSec) => {
    if (teluguAudio.currentId !== unit.id) return;
    teluguAudio.skip(deltaSec);
  };

  const cycleSpeed = () => {
    const speeds = [0.85, 1.0, 1.25];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
    teluguAudio.setRate(next);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    teluguAudio.setMuted(next);
  };

  const copySnippet = () => {
    if (!unit.snippet) return;
    navigator.clipboard?.writeText(unit.snippet.code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 1600);
  };

  const getText = (obj, base) => {
    if (lang === 'te') return obj[`${base}Te`];
    if (lang === 'teng') return obj[`${base}Teng`] || obj[`${base}Te`];
    return obj[`${base}En`];
  };

  const earnedXp = useMemo(
    () => ALL_UNITS.filter((u) => completedIds.includes(u.id)).reduce((s, u) => s + u.xp, 0),
    [completedIds]
  );

  const pctDone = Math.round((completedIds.length / TOTAL_UNITS) * 100);

  return (
    <div className="ms-shell">
      {/* MICROSOFT LEARN STYLE TOP HEADER */}
      <header className="ms-topbar">
        <div className="ms-brand">
          <div className="ms-logo-grid" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div>
            <strong>Copilot Studio Video Training</strong>
            <span>తెలుగు రియల్-టైమ్ వీడియో & ఆడియో ట్యుటోరియల్ (17 Units)</span>
          </div>
        </div>

        <nav className="ms-nav">
          <button className={view === 'course' ? 'active' : ''} onClick={() => setView('course')}>
            <BookOpen size={16} /> Video Course (17 Units)
          </button>
          <button className={view === 'lab' ? 'active' : ''} onClick={() => setView('lab')}>
            <Wrench size={16} /> Copilot Studio Practice Lab
          </button>
        </nav>

        <div className="ms-top-right">
          <div className="lang-toggle" title="Switch Reading Language (Video Voice is Telugu)">
            <button className={lang === 'te' ? 'active' : ''} onClick={() => setLang('te')}>
              తెలుగు
            </button>
            <button className={lang === 'teng' ? 'active' : ''} onClick={() => setLang('teng')}>
              Tenglish
            </button>
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>
              EN
            </button>
          </div>

          <div className="xp-badge" title="Course Progress">
            <Award size={15} />
            <span>
              {earnedXp} XP ({pctDone}%)
            </span>
          </div>
        </div>
      </header>

      {view === 'lab' ? (
        <main className="ms-lab-main">
          <PracticeLab />
        </main>
      ) : (
        <div className="ms-layout">
          {/* LEFT TABLE OF CONTENTS */}
          <aside className="ms-sidebar">
            <div className="toc-header">
              <span>COURSE CURRICULUM</span>
              <small>
                {completedIds.length}/{TOTAL_UNITS} completed
              </small>
            </div>

            <div className="toc-modules">
              {MODULES.map((mod) => (
                <div key={mod.id} className="toc-module">
                  <div className="toc-mod-title">
                    <span>{getText(mod, 'title')}</span>
                    <small>{mod.duration}</small>
                  </div>
                  <div className="toc-unit-list">
                    {mod.units.map((u) => {
                      const flatIdx = ALL_UNITS.findIndex((x) => x.id === u.id);
                      const active = flatIdx === unitFlatIdx;
                      const done = completedIds.includes(u.id);
                      const dur = timingsMap[u.id]?.duration;
                      const durStr = dur ? `${Math.floor(dur / 60)}:${String(Math.floor(dur % 60)).padStart(2, '0')}` : '';
                      return (
                        <button
                          key={u.id}
                          className={`toc-unit-btn ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                          onClick={() => selectUnit(flatIdx, true)}
                        >
                          <span className="toc-dot">{done ? <Check size={12} /> : u.unitNumber}</span>
                          <span className="toc-unit-name">
                            {getText(u, 'title')}
                            {durStr && <em className="toc-dur"> ({durStr})</em>}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* MAIN VIDEO PLAYER + DEEP STUDY GUIDE */}
          <main className="ms-content">
            <div className="unit-header">
              <div className="breadcrumb">
                <span>{getText(currentModule, 'title')}</span>
                <span>•</span>
                <strong>
                  Unit {unit.unitNumber} of {TOTAL_UNITS}
                </strong>
                <span className="meta-chip">
                  <Clock size={13} /> {unit.readTime}
                </span>
                <span className="meta-chip xp">
                  <Award size={13} /> +{unit.xp} XP
                </span>
              </div>
              <h1>{getText(unit, 'title')}</h1>
            </div>

            {/* 16:9 REAL-TIME MILLISECOND-SYNCED COPILOT STUDIO VIDEO PLAYER */}
            <CopilotVideoPlayer
              unit={unit}
              unitTimings={unitTimings}
              isPlaying={isPlaying}
              speed={speed}
              muted={muted}
              audioErr={audioErr}
              onTogglePlay={togglePlay}
              onReplay={() => playUnitByIndex(unitFlatIdx)}
              onSkip={handleSkip}
              onCycleSpeed={cycleSpeed}
              onToggleMute={toggleMute}
              onSeekSeconds={handleSeekSeconds}
            />

            {/* AUTO-PLAY NEXT + FULL TRANSCRIPT DRAWER */}
            <div className="transcript-bar">
              <label className="auto-label">
                <input type="checkbox" checked={autoNext} onChange={(e) => setAutoNext(e.target.checked)} />
                Auto-play next video unit when finished
              </label>
              <button className="link-btn" onClick={() => setShowFullTranscript((v) => !v)}>
                {showFullTranscript ? 'Hide Full Telugu Transcript' : 'Read Full Telugu Lecture Transcript'}
              </button>
            </div>
            {showFullTranscript && <div className="audio-transcript">{getText(unit, 'audio')}</div>}

            {/* DEEP TECHNICAL EXPLANATION SECTIONS */}
            {unit.sections.map((sec, idx) => (
              <section key={idx} className="lesson-section">
                <h2>{lang === 'en' ? sec.headingEn : sec.headingTe}</h2>
                <p className="lesson-prose">{lang === 'en' ? sec.bodyEn : sec.bodyTe}</p>
              </section>
            ))}

            {/* STEP-BY-STEP IN COPILOT STUDIO */}
            {unit.clickPath?.length > 0 && (
              <section className="clickpath-card">
                <h3>
                  <ListOrdered size={17} /> Step-by-Step in Microsoft Copilot Studio
                </h3>
                <ol>
                  {unit.clickPath.map((stepStr, idx) => (
                    <li key={idx}>{stepStr}</li>
                  ))}
                </ol>
              </section>
            )}

            {/* REFERENCE TABLE */}
            {unit.table && (
              <div className="table-wrap">
                <table className="ms-learn-table">
                  <thead>
                    <tr>
                      {unit.table.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {unit.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* POWER FX / ADAPTIVE CARD / EMBED SNIPPET */}
            {unit.snippet && (
              <section className="snippet-card">
                <div className="snippet-head">
                  <span>
                    <Terminal size={15} /> {unit.snippet.title}
                  </span>
                  <button className="ms-btn-outline small" onClick={copySnippet}>
                    {copiedSnippet ? <Check size={14} /> : <Copy size={14} />}
                    {copiedSnippet ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <pre>
                  <code>{unit.snippet.code}</code>
                </pre>
              </section>
            )}

            {/* MICROSOFT LEARN CALLOUT */}
            {unit.callout && (
              <div className={`alert-box alert-${unit.callout.type}`}>
                <div className="alert-head">
                  {unit.callout.type === 'important' ? (
                    <AlertTriangle size={16} />
                  ) : unit.callout.type === 'tip' ? (
                    <Lightbulb size={16} />
                  ) : (
                    <Info size={16} />
                  )}
                  <strong>
                    {unit.callout.type.toUpperCase()}: {unit.callout.title}
                  </strong>
                </div>
                <p>{lang === 'en' ? unit.callout.en : unit.callout.te}</p>
              </div>
            )}

            {/* UNIT KNOWLEDGE CHECK */}
            {unit.quiz && (
              <section className="quiz-box">
                <h3>
                  <Award size={17} /> Check Your Knowledge (Unit {unit.unitNumber})
                </h3>
                <p className="quiz-q">{lang === 'en' ? unit.quiz.qEn : unit.quiz.qTe}</p>
                <div className="quiz-opts">
                  {unit.quiz.options.map((opt, idx) => {
                    const picked = quizAnswers[unit.id];
                    let cls = 'quiz-choice';
                    if (picked !== undefined) {
                      if (idx === unit.quiz.correct) cls += ' right';
                      else if (idx === picked) cls += ' wrong';
                    }
                    return (
                      <button
                        key={idx}
                        className={cls}
                        onClick={() => {
                          setQuizAnswers((prev) => ({ ...prev, [unit.id]: idx }));
                          if (idx === unit.quiz.correct) markDone(unit.id);
                        }}
                      >
                        {lang === 'en' ? opt.en : opt.te}
                      </button>
                    );
                  })}
                </div>
                {quizAnswers[unit.id] !== undefined && (
                  <div className={`quiz-msg ${quizAnswers[unit.id] === unit.quiz.correct ? 'ok' : 'bad'}`}>
                    {lang === 'en' ? unit.quiz.explainEn : unit.quiz.explainTe}
                  </div>
                )}
              </section>
            )}

            {/* UNIT NAVIGATION FOOTER */}
            <footer className="unit-footer">
              <button
                className="ms-btn-outline"
                onClick={() => selectUnit(unitFlatIdx - 1, true)}
                disabled={unitFlatIdx === 0}
              >
                <ChevronLeft size={16} /> Previous Unit
              </button>

              <button className="ms-btn-primary" onClick={handleCompleteAndNext}>
                <CheckCircle2 size={16} />
                {unitFlatIdx < ALL_UNITS.length - 1
                  ? `Complete & Watch Unit ${unit.unitNumber + 1}`
                  : 'Finish Course & Open Practice Lab'}
                <ChevronRight size={16} />
              </button>
            </footer>
          </main>
        </div>
      )}
    </div>
  );
}
