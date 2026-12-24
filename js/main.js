import { SITE_CONFIG } from "../config.js?v=4";
import { initSnow } from "./snow.js";
import { initPlayer } from "./player.js";
import { initOpening } from "./opening.js?v=2";
import { initCharacters } from "./characters.js?v=2";
import { initScene } from "./scene.js?v=7";
import { initLetter } from "./letter.js?v=2";

function hydrateStaticCopy() {
  document.title = `Merry Christmas, ${SITE_CONFIG.recipientName} ❤️`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined) el.textContent = value;
  };

  // Opening
  setText("opening-eyebrow", SITE_CONFIG.opening.eyebrow);
  setText("opening-headline", SITE_CONFIG.opening.headline);
  setText("opening-subtitle", SITE_CONFIG.opening.subtitle);
  setText("opening-btn-label", SITE_CONFIG.opening.buttonLabel);

  // Finale
  setText("finale-eyebrow", SITE_CONFIG.finale.eyebrow);
  setText("finale-headline", SITE_CONFIG.finale.headline);
  setText("finale-closing", SITE_CONFIG.finale.closing);
  setText("finale-replay-label", SITE_CONFIG.finale.replayLabel);

  const cameoImg = document.getElementById("finale-cameo-img");
  if (cameoImg && SITE_CONFIG.characters.coupleFrames?.wink) {
    cameoImg.src = SITE_CONFIG.characters.coupleFrames.wink;
  }
}

function initScrollReveals() {
  const nodes = document.querySelectorAll(".reveal-on-scroll");
  if (!nodes.length) return;

  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-inview"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  nodes.forEach((node) => observer.observe(node));
}

function bootstrap() {
  hydrateStaticCopy();
  initSnow();

  const player = initPlayer(SITE_CONFIG.music);

  initOpening(() => {
    player.playSparkle();
    player.startPlayback();
  });

  initCharacters(SITE_CONFIG.characters, () => player.playSparkle());
  initScene(SITE_CONFIG.presents, () => player.playSparkle());
  initLetter(SITE_CONFIG.letter);
  initScrollReveals();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
