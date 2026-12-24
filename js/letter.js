
export function initLetter(letterConfig) {
  const titleEl = document.getElementById("letter-title");
  const dateEl = document.getElementById("letter-date");
  const salutationEl = document.getElementById("letter-salutation");
  const bodyEl = document.getElementById("letter-body");
  const closingEl = document.getElementById("letter-closing");
  const signoffEl = document.getElementById("letter-signoff");
  const signatureEl = document.getElementById("letter-signature");
  const paperEl = document.getElementById("letter-paper");
  const controlsEl = document.getElementById("letter-controls");
  const skipBtn = document.getElementById("letter-skip-btn");

  if (!bodyEl || !letterConfig) return;

  titleEl.textContent = letterConfig.title;
  dateEl.textContent = letterConfig.dateLabel;
  salutationEl.textContent = letterConfig.salutation;
  signoffEl.textContent = letterConfig.signoff;
  signatureEl.textContent = letterConfig.signature;

  const paragraphs = letterConfig.paragraphs || [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let timerId = null;
  let hasStarted = false;
  let isFinished = false;

  function hideControls() {
    if (controlsEl) controlsEl.hidden = true;
  }

  function renderInstant() {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    bodyEl.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.className = "letter-paragraph";
      p.textContent = text;
      bodyEl.appendChild(p);
    });
    closingEl.classList.add("is-visible");
    hideControls();
    isFinished = true;
    hasStarted = true;
  }

  function startTypewriter() {
    if (hasStarted) return;
    if (reducedMotion) {
      renderInstant();
      return;
    }

    hasStarted = true;
    isFinished = false;
    bodyEl.innerHTML = "";
    closingEl.classList.remove("is-visible");
    if (controlsEl) controlsEl.hidden = false;

    let pIdx = 0;
    let charIdx = 0;
    let currentP = null;
    const cursor = document.createElement("span");
    cursor.className = "letter-cursor";
    cursor.setAttribute("aria-hidden", "true");

    function typeNext() {
      if (pIdx >= paragraphs.length) {
        cursor.remove();
        closingEl.classList.add("is-visible");
        hideControls();
        isFinished = true;
        return;
      }

      if (!currentP) {
        currentP = document.createElement("p");
        currentP.className = "letter-paragraph";
        bodyEl.appendChild(currentP);
      }

      const fullText = paragraphs[pIdx];
      charIdx += 1;
      currentP.textContent = fullText.slice(0, charIdx);
      currentP.appendChild(cursor);

      if (charIdx >= fullText.length) {
        pIdx += 1;
        charIdx = 0;
        currentP = null;
        timerId = window.setTimeout(typeNext, 420);
      } else {
        const ch = fullText[charIdx - 1];
        const delay = ch === "." || ch === "!" || ch === "?" ? 120 : ch === "," ? 70 : 24;
        timerId = window.setTimeout(typeNext, delay);
      }
    }

    typeNext();
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", renderInstant);
  }

  // Trigger letter reveal once when scrolled into view
  if (reducedMotion) {
    renderInstant();
  } else if ("IntersectionObserver" in window && paperEl) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            startTypewriter();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.28 }
    );
    observer.observe(paperEl);
  } else {
    renderInstant();
  }

  return { isFinished: () => isFinished };
}
