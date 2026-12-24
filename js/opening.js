
export function initOpening(onOpenCallback) {
  const openingEl = document.getElementById("opening-screen");
  const openBtn = document.getElementById("open-surprise-btn");
  const experienceEl = document.getElementById("experience");
  const replayBtn = document.getElementById("replay-experience-btn");

  if (!openingEl || !openBtn || !experienceEl) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isOpening = false;

  function openSurprise() {
    if (isOpening) return;
    isOpening = true;

    // Trigger soundtrack & sparkle immediately inside the click gesture
    if (onOpenCallback) onOpenCallback();

    openingEl.classList.add("is-opening");
    experienceEl.setAttribute("aria-hidden", "false");
    experienceEl.classList.add("is-visible");

    const revealDelay = reducedMotion ? 60 : 880;
    window.setTimeout(() => {
      openingEl.classList.add("is-opened");
      document.body.classList.remove("is-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
      isOpening = false;
    }, revealDelay);
  }

  openBtn.addEventListener("click", openSurprise);

  // Replay from the opening card (without restarting the soundtrack!)
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      openingEl.classList.remove("is-opening", "is-opened");
      document.body.classList.add("is-locked");
    });
  }
}
