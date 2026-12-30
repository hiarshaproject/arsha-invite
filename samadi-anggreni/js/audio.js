/**
 * ============================================================================
 * BACKGROUND MUSIC CONTROLLER
 * Mendukung file MP3 lokal (assets/audio/wedding-music.mp3) dan juga
 * memiliki synthesizer ambient lembut bernuansa Bali (Web Audio API) sebagai
 * musik bawaan agar tombol Play/Pause langsung aktif tanpa error.
 * ============================================================================
 */

window.WeddingAudio = (function () {
  let audioEl = null;
  let audioCtx = null;
  let masterGain = null;
  let synthTimer = null;
  let isPlaying = false;
  let mode = 'synth'; // 'file' atau 'synth'
  let stepIndex = 0;

  // Tangga nada pentatonik lembut ala pelog/slendro modern dalam nuansa hangat
  const chords = [
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // G6
    [164.81, 196.0, 246.94, 329.63]  // Em7
  ];
  const chimes = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0];

  function setupFileAudio() {
    const cfg = window.WEDDING_CONFIG.audio;
    if (!cfg.enableMp3File || !cfg.src) return false;
    audioEl = new Audio(cfg.src);
    audioEl.loop = true;
    audioEl.volume = cfg.volume ?? 0.42;
    audioEl.preload = 'metadata';
    mode = 'file';
    return true;
  }

  function ensureSynth() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return true;
  }

  function playNote(freq, startOffset, duration, volume, type = 'sine') {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(volume, now + Math.min(0.18, duration * 0.2));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.08);
  }

  function scheduleBar() {
    if (!isPlaying) return;
    const chord = chords[stepIndex % chords.length];
    // Warm ambient pad tones
    chord.forEach((freq, idx) => {
      playNote(freq, idx * 0.08, 4.4, 0.055, 'sine');
    });
    // Delicate harp / gamelan-inspired chime melody
    const c1 = chimes[(stepIndex * 2) % chimes.length];
    const c2 = chimes[(stepIndex * 2 + 1) % chimes.length];
    playNote(c1, 0.6, 2.3, 0.04, 'triangle');
    playNote(c2, 2.25, 2.4, 0.032, 'triangle');
    stepIndex += 1;
  }

  function updateUI() {
    const btn = document.getElementById('audioToggleBtn');
    if (!btn) return;
    btn.classList.toggle('is-playing', isPlaying);
    btn.setAttribute('aria-pressed', String(isPlaying));
    btn.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
  }

  async function play() {
    if (isPlaying) return true;
    if (!audioEl && window.WEDDING_CONFIG.audio.enableMp3File) {
      setupFileAudio();
    }

    if (mode === 'file' && audioEl) {
      try {
        await audioEl.play();
        isPlaying = true;
        updateUI();
        return true;
      } catch (err) {
        console.warn('File MP3 tidak dapat diputar, beralih ke audio ambient:', err);
        mode = 'synth';
      }
    }

    if (!ensureSynth()) return false;
    isPlaying = true;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setTargetAtTime(0.55, audioCtx.currentTime, 0.45);
    scheduleBar();
    synthTimer = setInterval(scheduleBar, 3800);
    updateUI();
    return true;
  }

  function pause() {
    isPlaying = false;
    if (audioEl) {
      audioEl.pause();
    }
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    if (audioCtx && masterGain) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
    }
    updateUI();
  }

  function toggle() {
    if (isPlaying) {
      pause();
      return false;
    }
    play();
    return true;
  }

  return {
    play,
    pause,
    toggle,
    isPlaying: () => isPlaying
  };
})();
