
export function initPlayer(musicConfig) {
  const playerEl = document.getElementById("music-player");
  const audioEl = document.getElementById("bg-audio");
  const toggleBtn = document.getElementById("player-toggle-btn");
  const playIcon = document.getElementById("player-play-icon");
  const titleEl = document.getElementById("player-title");
  const artistEl = document.getElementById("player-artist");

  if (!playerEl || !audioEl) {
    return { startPlayback: () => {}, playSparkle: () => {} };
  }

  // Hydrate metadata
  titleEl.textContent = musicConfig.title;
  artistEl.textContent = musicConfig.artist;

  const volume = typeof musicConfig.defaultVolume === "number" ? musicConfig.defaultVolume : 1.0;
  let isPlaying = false;
  let audioCtx = null;

  if (musicConfig.src) {
    audioEl.src = musicConfig.src;
    audioEl.loop = musicConfig.loop !== false;
    audioEl.volume = volume;
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function setPlayingState(playing) {
    isPlaying = playing;
    playerEl.classList.toggle("is-playing", playing);
    playIcon.textContent = playing ? "❚❚" : "▶";
    toggleBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  async function startPlayback() {
    playerEl.hidden = false;
    if (!musicConfig.src) {
      setPlayingState(false);
      return;
    }

    try {
      audioEl.volume = volume;
      await audioEl.play();
      setPlayingState(true);
    } catch {
      setPlayingState(false);
    }
  }

  function pausePlayback() {
    audioEl.pause();
    setPlayingState(false);
  }

  function togglePlayback() {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }

  // Gentle one-shot sparkle chime for opening the gift or tapping presents
  function playSparkle() {
    if (volume <= 0.01) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [783.99, 1046.5, 1318.5];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now + idx * 0.065);
      g.gain.setValueAtTime(0.0001, now + idx * 0.065);
      g.gain.exponentialRampToValueAtTime(0.07, now + idx * 0.065 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.36);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.38);
    });
  }

  // Sync UI if audio ends or is paused externally
  audioEl.addEventListener("play", () => setPlayingState(true));
  audioEl.addEventListener("pause", () => setPlayingState(false));

  toggleBtn.addEventListener("click", togglePlayback);

  return { startPlayback, pausePlayback, togglePlayback, playSparkle };
}
