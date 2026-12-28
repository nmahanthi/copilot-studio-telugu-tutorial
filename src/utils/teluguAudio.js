/**
 * Single persistent HTMLAudioElement Telugu Audio Controller.
 * Exposes direct access to the audio element so the 60fps Video Player
 * locks every frame & subtitle directly to audio.currentTime with zero drift.
 */
class TeluguAudioPlayer {
  constructor() {
    this.el = typeof Audio !== 'undefined' ? new Audio() : null;
    this.rate = 1.0;
    this.muted = false;
    this.currentId = null;
    this.onProgress = null;
    this.onState = null;
    this.onEnded = null;
    this.onError = null;

    if (this.el) {
      this.el.preload = 'auto';

      this.el.addEventListener('timeupdate', () => {
        if (!this.el.duration || !this.onProgress) return;
        const pct = Math.min(100, (this.el.currentTime / this.el.duration) * 100);
        this.onProgress(pct, this.el.currentTime, this.el.duration);
      });

      this.el.addEventListener('loadedmetadata', () => {
        if (this.el.duration && this.onProgress) {
          this.onProgress(0, 0, this.el.duration);
        }
      });

      this.el.addEventListener('play', () => this.onState && this.onState(true));
      this.el.addEventListener('pause', () => this.onState && this.onState(false));
      this.el.addEventListener('ended', () => {
        if (this.onProgress) this.onProgress(100, this.el.duration || 0, this.el.duration || 0);
        if (this.onState) this.onState(false);
        if (this.onEnded) this.onEnded();
      });
      this.el.addEventListener('error', () => {
        if (this.onState) this.onState(false);
        if (this.onError) this.onError('Could not load Telugu lecture audio. Click Play to retry.');
      });
    }
  }

  getElement() {
    return this.el;
  }

  setRate(rate) {
    this.rate = rate;
    if (this.el) this.el.playbackRate = rate;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.el) this.el.muted = muted;
  }

  seek(pct) {
    if (!this.el || !this.el.duration) return;
    const clamped = Math.max(0, Math.min(100, pct));
    this.el.currentTime = (clamped / 100) * this.el.duration;
  }

  seekSeconds(sec) {
    if (!this.el) return;
    const dur = this.el.duration || sec;
    this.el.currentTime = Math.max(0, Math.min(dur, sec));
  }

  skip(deltaSec) {
    if (!this.el || !this.el.duration) return;
    this.el.currentTime = Math.max(0, Math.min(this.el.duration, this.el.currentTime + deltaSec));
  }

  pause() {
    if (this.el && !this.el.paused) this.el.pause();
  }

  resume() {
    if (this.el && this.el.src) {
      this.el.playbackRate = this.rate;
      this.el.muted = this.muted;
      this.el.play().catch((err) => {
        if (this.onError) this.onError(err?.message || 'Click Play to enable audio.');
      });
      return true;
    }
    return false;
  }

  stop() {
    if (this.el) {
      this.el.pause();
      try {
        this.el.currentTime = 0;
      } catch {
        // ignore
      }
    }
    if (this.onState) this.onState(false);
  }

  playUnit(unitId, { onProgress, onState, onEnded, onError } = {}) {
    if (!this.el) return;
    this.onProgress = onProgress;
    this.onState = onState;
    this.onEnded = onEnded;
    this.onError = onError;
    this.currentId = unitId;

    this.el.pause();
    this.el.src = `./audio/${unitId}.mp3?v=sync2`;
    this.el.load();
    this.el.playbackRate = this.rate;
    this.el.muted = this.muted;

    const p = this.el.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (this.onState) this.onState(false);
        if (this.onError) this.onError('Click Play to start the synchronized video lecture.');
      });
    }
  }
}

export const teluguAudio = new TeluguAudioPlayer();
