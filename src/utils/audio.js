/**
 * Audio Manager with HTML5 Audio & Web Audio API fallback
 * Plays custom local MP3 if available, or gentle romantic melody if no file is uploaded yet.
 */

class RomanticAudioManager {
  constructor() {
    this.audioElement = null;
    this.audioContext = null;
    this.isPlaying = false;
    this.synthInterval = null;
    this.onStateChange = null;
  }

  init(audioUrl, onStateChange) {
    this.onStateChange = onStateChange;

    if (typeof window === 'undefined') return;

    this.audioElement = new Audio(audioUrl || '/audio.mp3');
    this.audioElement.loop = true;

    this.audioElement.addEventListener('playing', () => {
      this.isPlaying = true;
      if (this.onStateChange) this.onStateChange(true);
    });

    this.audioElement.addEventListener('pause', () => {
      this.isPlaying = false;
      if (this.onStateChange) this.onStateChange(false);
    });

    this.audioElement.addEventListener('error', () => {
      // If custom mp3 is not found in public/, failover smoothly
      console.info("Custom audio file not found. Web Audio synth ready for fallback.");
    });
  }

  async play() {
    if (!this.audioElement) {
      this.init('/audio.mp3', this.onStateChange);
    }

    try {
      this.audioElement.volume = 1.0;
      const playPromise = this.audioElement.play();
      if (playPromise !== undefined) {
        await playPromise;
        this.isPlaying = true;
        if (this.onStateChange) this.onStateChange(true);
      }
    } catch (err) {
      console.warn("HTML5 audio failed to play, using synthesizer fallback:", err);
      this.startSynthesizedRomanticMelody();
    }
  }

  pause() {
    if (this.audioElement && !this.audioElement.paused) {
      this.audioElement.pause();
    }
    this.stopSynthesizedRomanticMelody();
    this.isPlaying = false;
    if (this.onStateChange) this.onStateChange(false);
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  /**
   * Generates a sweet, gentle music-box / kalimba birthday chime
   * using Web Audio API when no local MP3 file is placed in public/
   */
  startSynthesizedRomanticMelody() {
    if (this.synthInterval) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    this.audioContext = new AudioContextClass();
    this.isPlaying = true;
    if (this.onStateChange) this.onStateChange(true);

    // Sweet romantic melody notes (Happy Birthday / Romantic Chime frequencies)
    // C4, D4, E4, F4, G4, A4, B4, C5, etc.
    const melody = [
      { note: 261.63, dur: 400 }, // C4
      { note: 261.63, dur: 400 }, // C4
      { note: 293.66, dur: 600 }, // D4
      { note: 261.63, dur: 600 }, // C4
      { note: 349.23, dur: 600 }, // F4
      { note: 329.63, dur: 900 }, // E4
      { note: 0, dur: 300 },      // pause
      { note: 261.63, dur: 400 }, // C4
      { note: 261.63, dur: 400 }, // C4
      { note: 293.66, dur: 600 }, // D4
      { note: 261.63, dur: 600 }, // C4
      { note: 392.00, dur: 600 }, // G4
      { note: 349.23, dur: 900 }, // F4
      { note: 0, dur: 300 },      // pause
      { note: 261.63, dur: 400 }, // C4
      { note: 261.63, dur: 400 }, // C4
      { note: 523.25, dur: 600 }, // C5
      { note: 440.00, dur: 600 }, // A4
      { note: 349.23, dur: 600 }, // F4
      { note: 329.63, dur: 600 }, // E4
      { note: 293.66, dur: 600 }, // D4
      { note: 0, dur: 300 },      // pause
      { note: 466.16, dur: 400 }, // Bb4
      { note: 466.16, dur: 400 }, // Bb4
      { note: 440.00, dur: 600 }, // A4
      { note: 349.23, dur: 600 }, // F4
      { note: 392.00, dur: 600 }, // G4
      { note: 349.23, dur: 1200 },// F4
      { note: 0, dur: 800 }       // loop pause
    ];

    let noteIndex = 0;

    const playTone = (freq, duration) => {
      if (!this.audioContext || this.audioContext.state === 'closed' || freq === 0) return;

      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.type = 'sine'; // soft gentle chime
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

      gain.gain.setValueAtTime(0.0001, this.audioContext.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, this.audioContext.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + (duration / 1000));

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.start();
      osc.stop(this.audioContext.currentTime + (duration / 1000));
    };

    const nextNote = () => {
      if (!this.isPlaying) return;
      const current = melody[noteIndex];
      playTone(current.note, current.dur);

      noteIndex = (noteIndex + 1) % melody.length;
      this.synthInterval = setTimeout(nextNote, current.dur + 50);
    };

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume().then(() => nextNote());
    } else {
      nextNote();
    }
  }

  stopSynthesizedRomanticMelody() {
    if (this.synthInterval) {
      clearTimeout(this.synthInterval);
      this.synthInterval = null;
    }
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}

export const audioManager = new RomanticAudioManager();
