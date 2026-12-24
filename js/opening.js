
export function initOpening(onOpenCallback) {
  const openingEl = document.getElementById("opening-screen");
  const openBtn = document.getElementById("open-surprise-btn");
  const experienceEl = document.getElementById("experience");
  const replayBtn = document.getElementById("replay-experience-btn");
  const welcomePopup = document.getElementById("welcome-popup");

  if (!openingEl || !openBtn || !experienceEl) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const POPUP_DURATION_MS = 5000;
  let isOpening = false;
  let popupHideTimer = null;
  let popupCleanupTimer = null;

  function hideWelcomePopup(immediate = false) {
    if (!welcomePopup) return;
    window.clearTimeout(popupHideTimer);
    window.clearTimeout(popupCleanupTimer);
    welcomePopup.classList.remove("is-visible");
    if (immediate || reducedMotion) {
      welcomePopup.hidden = true;
      return;
    }
    popupCleanupTimer = window.setTimeout(() => {
      welcomePopup.hidden = true;
    }, 460);
  }

  function showWelcomePopup() {
    if (!welcomePopup) return;
    window.clearTimeout(popupHideTimer);
    window.clearTimeout(popupCleanupTimer);
    welcomePopup.hidden = false;
    // Trigger reflow so the entrance transition plays cleanly
    void welcomePopup.offsetWidth;
    welcomePopup.classList.add("is-visible");
    popupHideTimer = window.setTimeout(() => hideWelcomePopup(false), POPUP_DURATION_MS);
  }

  if (welcomePopup) {
    welcomePopup.addEventListener("click", () => hideWelcomePopup(false));
  }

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
      showWelcomePopup();
    }, revealDelay);
  }

  openBtn.addEventListener("click", openSurprise);

  // Replay from the opening card (without restarting the soundtrack!)
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      hideWelcomePopup(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      openingEl.classList.remove("is-opening", "is-opened");
      document.body.classList.add("is-locked");
    });
  }
}
