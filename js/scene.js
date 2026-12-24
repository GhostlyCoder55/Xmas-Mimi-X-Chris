
export function initScene(presents, onGiftSound) {
  const presentsRow = document.getElementById("presents-row");
  const noteCard = document.getElementById("gift-note-card");
  const standardNoteEl = document.getElementById("gift-note-standard");
  const noteBadge = document.getElementById("gift-note-badge");
  const noteTitle = document.getElementById("gift-note-title");
  const noteMsg = document.getElementById("gift-note-message");
  const noteClose = document.getElementById("gift-note-close");
  const couponWrap = document.getElementById("pixel-coupon-wrap");
  const couponBtn = document.getElementById("pixel-coupon-btn");
  const couponFrontTitle = document.getElementById("coupon-front-title");
  const couponFrontHint = document.getElementById("coupon-front-hint");
  const couponBackMsg = document.getElementById("coupon-back-message");
  const couponBackNote = document.getElementById("coupon-back-note");
  const couponClose = document.getElementById("coupon-close");
  const livingRoom = document.getElementById("living-room");
  const fireboxBtn = document.getElementById("firebox-btn");
  const pixelFlame = document.getElementById("pixel-flame");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activePresentBtn = null;

  function setCouponFlipped(flipped) {
    if (!couponBtn) return;
    couponBtn.classList.toggle("is-flipped", flipped);
    couponBtn.setAttribute("aria-pressed", String(flipped));
  }

  function closeDrawer() {
    if (noteCard) noteCard.hidden = true;
    if (activePresentBtn) {
      activePresentBtn.classList.remove("is-opened");
      activePresentBtn = null;
    }
  }

  if (presentsRow && Array.isArray(presents)) {
    presentsRow.innerHTML = "";

    presents.forEach((gift, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `present-box present-box--${gift.style || "burgundy"}`;
      btn.setAttribute("aria-label", `Open ${gift.label || `Christmas present ${index + 1}`}`);
      btn.innerHTML = `
        <span class="present-box__bow" aria-hidden="true"></span>
        <span class="present-box__lid" aria-hidden="true"></span>
        <span class="present-box__ribbon-v" aria-hidden="true"></span>
        <span class="present-box__ribbon-h" aria-hidden="true"></span>
        <span class="present-box__tag">${gift.tag || "Open"}</span>
      `;

      btn.addEventListener("click", () => {
        if (activePresentBtn && activePresentBtn !== btn) {
          activePresentBtn.classList.remove("is-opened");
        }

        const isSame = activePresentBtn === btn && !noteCard.hidden;
        if (isSame) {
          closeDrawer();
          return;
        }

        btn.classList.add("is-opened");
        activePresentBtn = btn;

        if (gift.type === "coupon" && couponWrap && standardNoteEl) {
          standardNoteEl.hidden = true;
          couponWrap.hidden = false;

          if (couponFrontTitle) couponFrontTitle.textContent = gift.frontTitle || "ONE MIMI'S WISH IS CHRIS'S COMMAND";
          if (couponFrontHint) couponFrontHint.textContent = `▪ ${gift.frontHint || "Tap to flip"} ▪`;
          if (couponBackMsg) {
            couponBackMsg.textContent =
              gift.backMessage ||
              "Show me this coupon and I'll automatically say YES. No questions, no negotiations, no complaints. You get your way.";
          }
          if (couponBackNote) couponBackNote.textContent = `▪ ${gift.backNote || "Redeemable once"} ▪`;

          // Always start unflipped; user taps the coupon to flip it
          setCouponFlipped(false);
          noteCard.hidden = false;
        } else {
          if (couponWrap) couponWrap.hidden = true;
          if (standardNoteEl) standardNoteEl.hidden = false;
          noteBadge.textContent = gift.tag || `Gift #${index + 1}`;
          noteTitle.textContent = gift.title || "A Little Christmas Note";
          noteMsg.textContent = gift.message || "";
          noteCard.hidden = false;
        }

        if (onGiftSound) onGiftSound();

        // Ensure opened gift note or coupon (and its Close button) sits clearly above the floating music player on mobile
        if (window.innerWidth <= 640 && noteCard) {
          window.requestAnimationFrame(() => {
            noteCard.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
          });
        }
      });

      presentsRow.appendChild(btn);
    });
  }

  if (couponBtn) {
    couponBtn.addEventListener("click", () => {
      const next = !couponBtn.classList.contains("is-flipped");
      setCouponFlipped(next);
      if (onGiftSound) onGiftSound();
    });
  }

  if (noteClose) {
    noteClose.addEventListener("click", closeDrawer);
  }
  if (couponClose) {
    couponClose.addEventListener("click", closeDrawer);
  }

  // 8-frame pixel-art chimney fire animation loop (frames 0..7 in 800% sprite sheet)
  if (pixelFlame) {
    const cozyLoop = [2, 3, 4, 5, 6, 7, 6, 5, 4, 3];
    const boostLoop = [4, 5, 6, 7, 6, 7, 5, 6];
    let step = 0;

    const setFlameFrame = (frameIdx) => {
      const pct = (frameIdx / 7) * 100;
      pixelFlame.style.backgroundPosition = `${pct}% 0%`;
    };

    if (reducedMotion) {
      setFlameFrame(5);
    } else {
      setFlameFrame(cozyLoop[0]);
      window.setInterval(() => {
        if (document.hidden) return;
        const isBoosted = livingRoom?.classList.contains("is-cozy-boost");
        const seq = isBoosted ? boostLoop : cozyLoop;
        setFlameFrame(seq[step % seq.length]);
        step += 1;
      }, 130);
    }
  }

  // Interactive Fireplace Glow & Roaring Flame Toggle
  if (fireboxBtn && livingRoom) {
    fireboxBtn.addEventListener("click", () => {
      livingRoom.classList.toggle("is-cozy-boost");
      if (onGiftSound) onGiftSound();
    });
  }
}
