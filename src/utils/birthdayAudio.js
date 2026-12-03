/**
 * Dedicated Birthday Audio Engine
 * Plays /audio.mp3 (Chintya Gabriella - Panjang Umur) natively with HTML5 Audio,
 * with a high-fidelity Web Audio API Romantic Music-Box synthesis fallback.
 */

class BirthdayAudioManager {
  constructor() {
    this.audioElement = null;
    this.audioCtx = null;
    this.isPlaying = false;
    this.mode = 'mp3'; // 'mp3' or 'synth'
    this.synthTimeout = null;
    this.listeners = new Set();
    this.audioUrl = '/audio.mp3';
  }

  init(audioUrl, existingElement = null) {
    if (typeof window === 'undefined') return;

    if (audioUrl) {
      this.audioUrl = audioUrl;
    }

    if (existingElement) {
      this.audioElement = existingElement;
    } else if (!this.audioElement) {
      const inDom = document.getElementById('bg-music-player');
      if (inDom) {
        this.audioElement = inDom;
      } else {
        this.audioElement = new Audio(this.audioUrl);
      }
    }

    if (this.audioElement) {
      this.audioElement.loop = true;
      this.audioElement.volume = 1.0;

      // Ensure proper event binding without duplicate triggers
      this.audioElement.onplaying = () => {
        this.isPlaying = true;
        this.notify();
      };

      this.audioElement.onpause = () => {
        if (this.mode === 'mp3') {
          this.isPlaying = false;
          this.notify();
        }
      };

      this.audioElement.onerror = (e) => {
        console.warn('[birthdayAudio] MP3 loading/playback error, falling back to Music Box:', e);
        if (this.isPlaying) {
          this.mode = 'synth';
          this.startMusicBox();
        }
      };

      this.unlockIOSAudio();
    }
  }

  unlockIOSAudio() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('touchend', unlock);
      window.removeEventListener('click', unlock);
    };
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('touchend', unlock, { once: true, passive: true });
    window.addEventListener('click', unlock, { once: true, passive: true });
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener({ isPlaying: this.isPlaying, mode: this.mode });
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => {
      try {
        fn({ isPlaying: this.isPlaying, mode: this.mode });
      } catch (err) {
        console.error('[birthdayAudio] listener error:', err);
      }
    });
  }

  setMode(newMode) {
    if (this.mode === newMode) return;
    const wasPlaying = this.isPlaying;
    if (wasPlaying) {
      this.pause();
    }
    this.mode = newMode;
    if (wasPlaying) {
      this.play();
    } else {
      this.notify();
    }
  }

  toggleMode() {
    this.setMode(this.mode === 'mp3' ? 'synth' : 'mp3');
  }

  async play() {
    this.isPlaying = true;

    if (this.mode === 'mp3') {
      if (!this.audioElement) {
        this.init(this.audioUrl);
      }

      if (this.audioElement) {
        try {
          this.stopMusicBox();
          this.audioElement.volume = 1.0;
          const p = this.audioElement.play();
          if (p !== undefined) {
            await p;
            this.isPlaying = true;
            this.notify();
            return;
          }
        } catch (err) {
          console.warn('[birthdayAudio] audioElement.play() failed, auto-fallback to synth:', err);
          this.mode = 'synth';
        }
      } else {
        this.mode = 'synth';
      }
    }

    // Fallback or explicit synth mode
    this.startMusicBox();
  }

  pause() {
    if (this.audioElement && !this.audioElement.paused) {
      this.audioElement.pause();
    }
    this.stopMusicBox();
    this.isPlaying = false;
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  /**
   * Harmonized Romantic Music-Box Happy Birthday Melody
   */
  startMusicBox() {
    if (this.synthTimeout) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!this.audioCtx || this.audioCtx.state === 'closed') {
      this.audioCtx = new AudioContextClass();
    }

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.isPlaying = true;
    this.notify();

    // Notes frequencies (Hz)
    const G4 = 392.00;
    const A4 = 440.00;
    const B4 = 493.88;
    const C5 = 523.25;
    const D5 = 587.33;
    const E5 = 659.25;
    const F5 = 698.46;
    const G5 = 783.99;

    // Happy birthday score with duration and gentle chord roots
    const score = [
      // Phrase 1: Happy birthday to you
      { note: G4, dur: 350, chord: 130.81 }, // C3
      { note: G4, dur: 250 },
      { note: A4, dur: 550 },
      { note: G4, dur: 550 },
      { note: C5, dur: 550 },
      { note: B4, dur: 1100, chord: 98.00 }, // G2
      { note: 0, dur: 350 },

      // Phrase 2: Happy birthday to you
      { note: G4, dur: 350, chord: 98.00 }, // G2
      { note: G4, dur: 250 },
      { note: A4, dur: 550 },
      { note: G4, dur: 550 },
      { note: D5, dur: 550 },
      { note: C5, dur: 1100, chord: 130.81 }, // C3
      { note: 0, dur: 350 },

      // Phrase 3: Happy birthday dear sweetheart
      { note: G4, dur: 350, chord: 130.81 }, // C3
      { note: G4, dur: 250 },
      { note: G5, dur: 600, chord: 174.61 }, // F3
      { note: E5, dur: 600 },
      { note: C5, dur: 600 },
      { note: B4, dur: 600 },
      { note: A4, dur: 1100, chord: 174.61 }, // F3
      { note: 0, dur: 350 },

      // Phrase 4: Happy birthday to you
      { note: F5, dur: 350, chord: 130.81 }, // C3
      { note: F5, dur: 250 },
      { note: E5, dur: 600 },
      { note: C5, dur: 600 },
      { note: D5, dur: 600, chord: 98.00 }, // G2
      { note: C5, dur: 1400, chord: 130.81 }, // C3
      { note: 0, dur: 1200 } // peaceful pause before repeat
    ];

    let step = 0;

    const playChime = (freq, duration, isBass = false) => {
      if (!this.audioCtx || this.audioCtx.state === 'closed' || freq === 0) return;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      // Sine + slight overtone for music box / celesta warmth
      osc.type = isBass ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

      const now = this.audioCtx.currentTime;
      const vol = isBass ? 0.12 : 0.25;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration / 1000) * 1.5);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + (duration / 1000) * 1.6);
    };

    const nextTick = () => {
      if (!this.isPlaying || this.mode !== 'synth') return;

      const item = score[step];
      if (item.note > 0) {
        playChime(item.note, item.dur, false);
      }
      if (item.chord) {
        playChime(item.chord, item.dur * 1.5, true);
      }

      step = (step + 1) % score.length;
      this.synthTimeout = setTimeout(nextTick, item.dur + 40);
    };

    nextTick();
  }

  stopMusicBox() {
    if (this.synthTimeout) {
      clearTimeout(this.synthTimeout);
      this.synthTimeout = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
  }
}

export const birthdayAudio = new BirthdayAudioManager();
