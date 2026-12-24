
export function initCharacters(charConfig, onTapSound) {
  const wrapEl = document.getElementById("characters-sprite-wrap");
  const btnEl = document.getElementById("characters-btn");
  const speechEl = document.getElementById("character-speech");
  const heartsLayer = document.getElementById("pixel-hearts-layer");

  if (!wrapEl || !btnEl) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let idleTimer = null;
  let speechTimer = null;
  let tapCount = 0;

  function spawnPixelHearts() {
    if (!heartsLayer || reducedMotion) return;
    const count = 4;
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = i % 2 === 0 ? "♥" : "✦";
      const startX = (Math.random() - 0.5) * 90;
      const endX = startX + (Math.random() - 0.5) * 45;
      heart.style.setProperty("--hx", `${startX}px`);
      heart.style.setProperty("--hx-end", `${endX}px`);
      heart.style.animationDelay = `${i * 90}ms`;
      heartsLayer.appendChild(heart);
      window.setTimeout(() => heart.remove(), 1500);
    }
  }

  function showSpeechBubble() {
    if (!speechEl || !charConfig.tapMessages?.length) return;
    const msg = charConfig.tapMessages[tapCount % charConfig.tapMessages.length];
    tapCount += 1;
    speechEl.textContent = msg;
    speechEl.classList.add("is-visible");
    if (speechTimer) clearTimeout(speechTimer);
    speechTimer = window.setTimeout(() => {
      speechEl.classList.remove("is-visible");
    }, 3200);
  }

  // ---- Mode 1: Combined Couple Sprite (preloaded from uploaded pixel art) ----
  if (charConfig.mode !== "separate") {
    const frames = charConfig.coupleFrames;
    const sequence = charConfig.idleSequence || [{ frame: "smile", duration: 2000 }];

    // Preload all frames so swaps are instantaneous
    Object.values(frames).forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    const img = document.createElement("img");
    img.className = "pixel-art character-img";
    img.src = frames.smile || Object.values(frames)[0];
    img.alt = charConfig.alt || "Mimi and Chris pixel-art characters";
    wrapEl.innerHTML = "";
    wrapEl.appendChild(img);

    let seqIndex = 0;

    function runIdleStep() {
      const step = sequence[seqIndex % sequence.length];
      if (frames[step.frame]) {
        img.src = frames[step.frame];
      }
      seqIndex += 1;
      idleTimer = window.setTimeout(runIdleStep, step.duration);
    }

    if (!reducedMotion && sequence.length > 1) {
      idleTimer = window.setTimeout(runIdleStep, sequence[0].duration);
    }

    btnEl.addEventListener("click", () => {
      if (idleTimer) clearTimeout(idleTimer);
      if (frames.wink) {
        img.src = frames.wink;
      }

      wrapEl.classList.remove("is-excited");
      // Force reflow so hop replays cleanly on repeated taps
      void wrapEl.offsetWidth;
      wrapEl.classList.add("is-excited");

      spawnPixelHearts();
      showSpeechBubble();
      if (onTapSound) onTapSound();

      if (!reducedMotion) {
        idleTimer = window.setTimeout(() => {
          wrapEl.classList.remove("is-excited");
          runIdleStep();
        }, 1400);
      }
    });

    return;
  }

  // ---- Mode 2: Separate Mimi & Chris Sprites (optional future swap) ----
  wrapEl.innerHTML = "";
  const pair = [charConfig.mimi, charConfig.chris].filter(Boolean);
  const imgs = pair.map((char) => {
    const img = document.createElement("img");
    img.className = "pixel-art character-img character-img--single";
    img.src = char.frames[0];
    img.alt = char.name;
    wrapEl.appendChild(img);

    if (!reducedMotion && char.frames.length > 1) {
      let idx = 0;
      window.setInterval(() => {
        idx = (idx + 1) % char.frames.length;
        img.src = char.frames[idx];
      }, char.frameDurationMs || 600);
    }
    return img;
  });

  btnEl.addEventListener("click", () => {
    wrapEl.classList.remove("is-excited");
    void wrapEl.offsetWidth;
    wrapEl.classList.add("is-excited");
    spawnPixelHearts();
    showSpeechBubble();
    if (onTapSound) onTapSound();
    window.setTimeout(() => wrapEl.classList.remove("is-excited"), 500);
  });

  return imgs;
}
