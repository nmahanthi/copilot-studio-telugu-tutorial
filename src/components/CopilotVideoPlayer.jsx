import React, { useEffect, useRef, useState } from 'react';
import {
  Gauge,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import VideoScreens from './VideoScreens.jsx';
import { teluguAudio } from '../utils/teluguAudio.js';

function fmtTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

const SCENE_TO_NAV = {
  cs_home: 'Home',
  cs_environments: 'Solutions',
  cs_create_agent: 'Agents',
  cs_agent_types: 'Agents',
  cs_topics_list: 'Topics',
  cs_canvas: 'Topics',
  cs_entities: 'Settings',
  cs_variables_fx: 'Topics',
  cs_knowledge: 'Knowledge',
  cs_orchestration: 'Settings',
  cs_moderation: 'Settings',
  cs_tools: 'Tools',
  cs_flows: 'Flows',
  cs_triggers: 'Overview',
  cs_activity_map: 'Activity',
  cs_publish: 'Channels',
  cs_analytics: 'Analytics',
};

const NAV_ITEMS = ['Home', 'Agents', 'Overview', 'Topics', 'Knowledge', 'Tools', 'Flows', 'Channels', 'Analytics', 'Activity', 'Settings', 'Solutions'];

export default function CopilotVideoPlayer({
  unit,
  unitTimings,
  isPlaying,
  speed,
  muted,
  audioErr,
  onTogglePlay,
  onReplay,
  onSkip,
  onCycleSpeed,
  onToggleMute,
  onSeekSeconds,
}) {
  const frameRef = useRef(null);
  const [liveTime, setLiveTime] = useState(0);
  const [duration, setDuration] = useState(unitTimings?.duration || 0);
  const [showCC, setShowCC] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync duration when unit changes
  useEffect(() => {
    setLiveTime(0);
    setDuration(unitTimings?.duration || 0);
  }, [unit.id, unitTimings]);

  // True 60fps direct hardware audio clock sync! Zero drift!
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const el = teluguAudio.getElement();
      if (el && teluguAudio.currentId === unit.id) {
        setLiveTime(el.currentTime || 0);
        if (el.duration && !Number.isNaN(el.duration)) {
          setDuration(el.duration);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [unit.id]);

  // Listen for Fullscreen exits
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!frameRef.current) return;
    if (!document.fullscreenElement) {
      frameRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Find exact millisecond SentenceBoundary cue!
  const cues = unitTimings?.cues || [];
  const chapters = unitTimings?.chapters || [];
  let activeCue = cues[0] || {
    scene: 'cs_home',
    highlight: 'overview',
    cx: 50,
    cy: 48,
    chapter: unit.titleEn,
    text: 'Click Play to start the synchronized Telugu video lecture.',
    start: 0,
    end: 1,
  };

  if (cues.length > 0) {
    for (let i = 0; i < cues.length; i++) {
      const c = cues[i];
      const nextStart = i < cues.length - 1 ? cues[i + 1].start : c.end + 10;
      if (liveTime >= c.start && liveTime < nextStart) {
        activeCue = c;
        break;
      }
    }
  }

  const totalDur = duration || unitTimings?.duration || 1;
  const pct = Math.min(100, (liveTime / totalDur) * 100);
  const cueSpan = Math.max(0.1, activeCue.end - activeCue.start);
  const cuePct = Math.max(0, Math.min(100, ((liveTime - activeCue.start) / cueSpan) * 100));
  const activeNav = SCENE_TO_NAV[activeCue.scene] || 'Home';

  return (
    <section ref={frameRef} className={`vp-shell ${isFullscreen ? 'is-fs' : ''}`}>
      {/* 16:9 REAL-TIME COPILOT STUDIO HD VIDEO SCREEN */}
      <div className="vp-canvas" onClick={onTogglePlay} role="button" tabIndex={0} aria-label="Toggle video playback">
        {/* Authentic Copilot Studio Top App Chrome */}
        <div className="vp-chrome-top">
          <div className="vp-chrome-left">
            <span className="vp-waffle" aria-hidden="true">⋮⋮⋮</span>
            <strong>Microsoft Copilot Studio</strong>
            <span className="vp-url">copilotstudio.microsoft.com</span>
          </div>
          <div className="vp-chrome-right">
            <span className="vp-chapter-pill">📍 {activeCue.chapter}</span>
            <span className="vp-env-pill">Env: Contoso-Dev</span>
          </div>
        </div>

        {/* Copilot Studio Main Workspace (Left Rail + Active Screen) */}
        <div className="vp-workspace">
          <aside className="vp-rail">
            {NAV_ITEMS.map((item) => (
              <div key={item} className={`vp-rail-item ${activeNav === item ? 'active' : ''}`}>
                {item}
              </div>
            ))}
          </aside>

          <div className="vp-stage-body">
            <VideoScreens scene={activeCue.scene} highlight={activeCue.highlight} />
          </div>
        </div>

        {/* Smooth Instructor Mouse Pointer locked to exact spoken UI element */}
        <div
          className="vp-cursor"
          style={{ left: `${activeCue.cx}%`, top: `${activeCue.cy}%` }}
          aria-hidden="true"
        >
          <span className="vp-cursor-ring" />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#0078d4" stroke="#ffffff" strokeWidth="1.8">
            <path d="M5 3l14 9-7 1.8L9 21 5 3z" />
          </svg>
        </div>

        {/* Exact Millisecond-Synced YouTube-Style Telugu Caption Bar */}
        {showCC && (
          <div className="vp-captions" onClick={(e) => e.stopPropagation()}>
            <div className="vp-caption-box">
              <p>{activeCue.text}</p>
              <div className="vp-caption-bar">
                <div className="vp-caption-fill" style={{ width: `${cuePct}%` }} />
              </div>
            </div>
          </div>
        )}

        {/* Center Play Overlay when Paused */}
        {!isPlaying && (
          <div className="vp-center-overlay">
            <div className="vp-big-play">
              <Play size={30} fill="#ffffff" />
            </div>
            <span>
              {audioErr || (liveTime > 1 ? 'Click to Resume Synchronized Video' : '▶ Watch Real-Time Telugu Video Lesson')}
            </span>
          </div>
        )}
      </div>

      {/* CLICKABLE CHAPTER TIMELINE & PRO VIDEO CONTROLS */}
      <div className="vp-controls">
        {/* Chapter Quick-Jump Pills */}
        {chapters.length > 0 && (
          <div className="vp-chapters-bar">
            {chapters.slice(0, 7).map((ch, idx) => {
              const isCurr = ch.label === activeCue.chapter;
              return (
                <button
                  key={`${ch.label}_${idx}`}
                  className={`vp-ch-chip ${isCurr ? 'active' : ''}`}
                  onClick={() => onSeekSeconds(ch.start)}
                  title={`Jump to ${fmtTime(ch.start)} — ${ch.label}`}
                >
                  <span>{fmtTime(ch.start)}</span> {ch.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Video Scrubber with Chapter Markers */}
        <div className="vp-scrubber-wrap">
          <span className="vp-time">{fmtTime(liveTime)}</span>
          <div className="vp-track-box">
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(pct * 10)}
              onChange={(e) => onSeekSeconds((Number(e.target.value) / 1000) * totalDur)}
              className="vp-range"
              aria-label="Seek video timeline"
            />
            {chapters.map((ch, i) => (
              <span
                key={i}
                className="vp-marker"
                style={{ left: `${Math.min(99, (ch.start / totalDur) * 100)}%` }}
                title={`${fmtTime(ch.start)} • ${ch.label}`}
              />
            ))}
          </div>
          <span className="vp-time">{fmtTime(totalDur)}</span>
        </div>

        {/* Bottom Buttons Row */}
        <div className="vp-btn-row">
          <div className="vp-btn-group">
            <button className="vp-btn primary" onClick={onTogglePlay}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              <span>{isPlaying ? 'Pause' : 'Play Video'}</span>
            </button>
            <button className="vp-btn" onClick={() => onSkip(-10)}>
              -10s
            </button>
            <button className="vp-btn" onClick={() => onSkip(10)}>
              +10s
            </button>
            <button className="vp-btn" onClick={onReplay} title="Restart Video">
              <RotateCcw size={15} />
            </button>
          </div>

          <div className="vp-btn-group">
            <button className={`vp-btn ${showCC ? 'on' : ''}`} onClick={() => setShowCC((v) => !v)} title="Toggle Telugu Captions">
              <Subtitles size={15} /> CC
            </button>
            <button className="vp-btn" onClick={onCycleSpeed} title="Playback Speed">
              <Gauge size={15} /> {speed}x
            </button>
            <button className="vp-btn" onClick={onToggleMute} title="Mute / Unmute">
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
            <button className="vp-btn" onClick={toggleFullscreen} title="Fullscreen">
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
