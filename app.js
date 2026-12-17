(function () {
  const DECK = window.SAHISA_DECK;
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") || "presenter"; // presenter | stage | solo

  const toFa = (n) => Number(n).toLocaleString("fa-IR");

  const SAHISA_LEAF_SVG = `
    <svg class="brand-mark-svg" viewBox="0 0 36.51 60.78" aria-hidden="true">
      <path fill="currentColor" d="M32.95,1.77c.24-.54.25-1.16-.13-1.77C4.62,0-12.3,47.69,10.9,54.82c1.73.53,3.64.78,5.49.86v5.1h3.49v-5.11c2.18-.12,4.17-.42,5.5-.84,12.31-3.9,11.1-18.84,11.1-21.4,0-10.13-11.14-14.87-3.53-31.65Z"/>
    </svg>
  `;

  const SAHISA_WORDMARK_SVG = `
    <svg class="brand-wordmark-svg" viewBox="0 0 118.54 36.27" role="img" aria-label="سهیسا">
      <path fill="currentColor" d="M36.73,14.48c.74,1.74,1.23,3.43,1.46,5.07-.15.13-.38.23-.69.31-.31.08-.61.12-.92.12-.62,0-1.29-.18-2.04-.54-.74-.36-1.26-.81-1.54-1.34l1.08-3.96h-3.27c-.26,1.23-.67,2.29-1.23,3.17-.56.88-1.28,1.59-2.15,2.11-.87.53-1.88.79-3.04.79-.26,0-.6-.04-1.04-.13-.44-.09-.81-.23-1.13-.42-.32-.19-.48-.42-.48-.67,0-.36.18-.99.54-1.9.36-.91.65-1.66.88-2.25l.15-.46h-3c-1.02,2.64-2.32,4.25-3.88,4.84-1.08.36-2.24.54-3.5.54h-3.96c-.74-.03-1.47-.1-2.19-.23-.72-.13-1.31-.33-1.79-.6-.47-.27-.71-.65-.71-1.13.08-4.58.12-9.21.12-13.87,0-1.2-.15-2.51-.46-3.92L0,1.88c.28,1.05.46,2.08.54,3.09.08,1.01.12,2.02.12,3.02v8.76c0,.56.01,1.14.04,1.73.38,4.71,2.89,7.07,7.53,7.07h2.8c.9,0,1.81-.04,2.75-.12.93-.08,1.86-.28,2.77-.6.91-.32,1.59-.71,2.06-1.17.15.64.68,1.19,1.58,1.65.9.46,1.75.69,2.57.69,1.43,0,2.85-.27,4.25-.81,1.4-.54,2.56-1.27,3.48-2.19.67.61,1.7,1.22,3.11,1.83,1.41.6,2.6.9,3.57.9.84,0,1.54-.28,2.09-.83.55-.55.99-1.22,1.33-2,.33-.78.57-1.58.71-2.4.14-.82.21-1.54.21-2.15,0-2.05-.51-4.33-1.54-6.84l-3.23,2.96Z"/>
      <polygon fill="currentColor" points="112.74 4.11 104.21 8.22 103.94 10.37 112.43 6.26 112.74 4.11"/>
      <path fill="currentColor" d="M117,11.53l-3.23,2.96c.74,1.74,1.23,3.43,1.46,5.07-.15.13-.39.23-.69.31-.31.07-.61.11-.92.11-.62,0-1.29-.18-2.04-.54-.74-.36-1.25-.81-1.53-1.35l1.07-3.95h-3.27c-.26,1.23-.67,2.28-1.23,3.17-.56.88-1.28,1.59-2.15,2.11-.87.53-1.88.79-3.04.79-.25,0-.6-.05-1.03-.14-.44-.09-.82-.23-1.14-.43-.32-.19-.48-.41-.48-.67,0-.36.18-.99.54-1.9.36-.91.65-1.66.89-2.25l.15-.46h-3c-1.03,2.64-2.32,4.25-3.88,4.84-1.08.36-3.65.84-4.91.84.02-.24.04-.62.04-.88,0-1.85-.55-3.51-1.65-5-1.1-1.48-2.43-2.77-4-3.86-1.56-1.09-3.1-2-4.63-2.73-1.52-.73-2.85-1.32-3.98-1.78l-2.31,5.42,1.81.73c-.79.59-1.58,1.54-2.36,2.84-.78,1.31-1.17,2.61-1.17,3.92,0,.46.06,1.2.11,1.43l-15.04-.39-1.65,5.46c1.49.11,3.26.38,5.3.83.21.05.42.1.62.14,1.69.42,2.77.91,3.23,1.49-1.05.79-2.44,1.45-4.17,1.96-1.73.51-3.33.77-4.79.77-1.77,0-3.21-.41-4.32-1.23-1.11-.82-1.67-2.17-1.67-4.03,0-1.41.25-2.81.77-4.21.51-1.4,1.17-2.85,1.96-4.36l-3.11-.39c-.89,1.79-1.64,3.61-2.24,5.46-.6,1.85-.9,3.73-.9,5.65,0,2.87.86,5.08,2.59,6.65,1.73,1.56,3.99,2.34,6.78,2.34,1.97,0,3.96-.4,5.96-1.21,2-.81,3.67-1.96,5.03-3.48.36-.43.78-1.04,1.25-1.81s.71-1.41.71-1.92c0-.59-.19-1.07-.57-1.44-.39-.37-.92-.66-1.61-.86h5.85c2.35,0,4.4-.17,6.03-.88.97.36,2.05.49,3.21.66,3.68.53,8.42.22,8.42.22.89,0,1.81-.04,2.75-.11.93-.08,1.85-.28,2.77-.6.91-.32,1.59-.71,2.06-1.17.15.64.68,1.19,1.57,1.65.9.46,1.75.69,2.57.69,1.43,0,2.85-.27,4.25-.81,1.39-.54,2.56-1.27,3.48-2.19.67.62,1.71,1.23,3.11,1.83,1.41.6,2.6.9,3.57.9.85,0,1.54-.28,2.1-.83.55-.55.99-1.21,1.32-1.99.33-.78.57-1.58.71-2.4.14-.82.21-1.54.21-2.15,0-2.05-.51-4.33-1.54-6.84ZM74.48,15.48c.64-.84,1.24-1.27,1.81-1.27.62,0,1.19.32,1.71.96.53.64.79,1.27.79,1.88,0,.36-.26.82-.79,1.4-.52.57-.98.86-1.36.86-.43,0-1.06-.18-1.88-.56s-1.23-.76-1.23-1.17c0-.57.32-1.27.96-2.12ZM81.4,15.17c.1.08.53.42,1.29,1.02.75.6,1.42,1.25,2,1.96.53.64.82,1.24.85,1.77-.73.13-1.62.23-2.64.22-.84-.01-1.59-.1-2.22-.22.34-.62.87-1.71.87-3.13,0-.77-.05-1.31-.15-1.62Z"/>
    </svg>
  `;

  function preloadAllImages() {
    const priorityUrls = new Set();
    const firstSlide = DECK.slides[0];
    if (firstSlide && firstSlide.heroImage) priorityUrls.add(firstSlide.heroImage);
    priorityUrls.forEach((url) => {
      const img = new Image();
      img.fetchPriority = "high";
      img.src = url;
    });

    setTimeout(() => {
      const urls = new Set();
      DECK.slides.forEach((s) => {
        [s.heroImage, s.image, s.mainImage].forEach((u) => u && urls.add(u));
        (s.altViews || []).forEach((av) => av.image && urls.add(av.image));
        (s.details || []).forEach((d) => {
          if (d.macroImage) urls.add(d.macroImage);
          if (d.baseImage) urls.add(d.baseImage);
        });
      });
      urls.forEach((url) => {
        if (priorityUrls.has(url)) return;
        const img = new Image();
        img.src = url;
      });
    }, 350);
  }

  // Linear timeline across all slides and garment detail zoom steps
  const timeline = [];
  DECK.slides.forEach((slide, slideIdx) => {
    if (slide.type !== "garment") {
      timeline.push({
        slideIdx,
        detailIdx: -1,
        altViewIdx: -1,
        phase: "slide",
        label: slide.title || slide.chapter,
      });
    } else {
      timeline.push({
        slideIdx,
        detailIdx: -1,
        altViewIdx: -1,
        phase: "intro",
        label: `${slide.name} · نمای کامل`,
      });
      (slide.details || []).forEach((d, dIdx) => {
        timeline.push({
          slideIdx,
          detailIdx: dIdx,
          altViewIdx: -1,
          phase: "detail",
          label: `${slide.name} · ${d.title}`,
        });
      });
      if ((slide.details || []).length > 0) {
        timeline.push({
          slideIdx,
          detailIdx: -1,
          altViewIdx: -1,
          phase: "zoom-out",
          label: `${slide.name} · جمع‌بندی نمای کل`,
        });
      }
    }
  });

  let state = {
    stepIdx: 0,
    slideIdx: 0,
    detailIdx: -1,
    altViewIdx: -1,
    phase: "slide",
    blankStage: false,
  };

  let stageWindow = null;
  let stageConnected = false;
  let popupBlocked = false;
  let presenterMounted = false;
  let utilityOpen = false;
  let calibrationMode = false;
  let calibZoom = 2.2;
  let lastCalibration = null;
  let copyFeedback = false;
  let timerSeconds = 0;
  let timerRunning = false;
  let stageVideoStatus = "آماده پخش";

  let renderedStageSlideIdx = -1;
  let activeMacroSrc = "";
  let macroRevealTimer = null;
  let hintDismissed = false;
  let hintAutoHideTimer = null;

  const LS_SYNC_KEY = "sahisa-deck-main-sync-ls";
  const channel =
    typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("sahisa-deck-main-sync") : null;

  function postMessageDual(targetWin, payload) {
    if (channel) {
      try {
        channel.postMessage(payload);
      } catch (_) {}
    }
    const recipients = [stageWindow, targetWin, window.opener].filter((w) => w && !w.closed);
    recipients.forEach((w) => {
      try {
        w.postMessage(payload, "*");
      } catch (_) {}
    });
  }

  function broadcastState(targetWin) {
    const payload = { type: "STATE_SYNC", state, ts: Date.now() };
    postMessageDual(targetWin, payload);
    try {
      localStorage.setItem(LS_SYNC_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function sendVideoCommand(cmd) {
    if (mode === "solo") {
      executeVideoCommand(cmd);
      return;
    }
    const payload = { type: "VIDEO_CMD", cmd, ts: Date.now() };
    postMessageDual(null, payload);
    try {
      localStorage.setItem(LS_SYNC_KEY + "-vcmd", JSON.stringify(payload));
    } catch (_) {}
  }

  function applyState(nextState, shouldBroadcast = true) {
    const prevSlideIdx = state.slideIdx;
    state = { ...state, ...nextState };
    if (prevSlideIdx !== state.slideIdx) {
      lastCalibration = null;
      stageVideoStatus = "آماده پخش";
    }
    render();
    if (shouldBroadcast) broadcastState();
  }

  function goToTimelineStep(idx) {
    const clamped = Math.max(0, Math.min(timeline.length - 1, idx));
    const item = timeline[clamped];
    applyState({
      stepIdx: clamped,
      slideIdx: item.slideIdx,
      detailIdx: item.detailIdx,
      altViewIdx: item.altViewIdx,
      phase: item.phase,
    });
  }

  function jumpToSlide(slideIdx, detailIdx = -1, altViewIdx = -1) {
    const foundIdx = timeline.findIndex(
      (t) =>
        t.slideIdx === slideIdx &&
        t.detailIdx === detailIdx &&
        (detailIdx >= 0 || t.phase !== "zoom-out")
    );
    applyState({
      stepIdx: foundIdx >= 0 ? foundIdx : state.stepIdx,
      slideIdx,
      detailIdx,
      altViewIdx,
      phase: detailIdx >= 0 ? "detail" : "manual",
    });
  }

  function nextStep() {
    if (state.stepIdx < timeline.length - 1) goToTimelineStep(state.stepIdx + 1);
  }

  function prevStep() {
    if (state.stepIdx > 0) goToTimelineStep(state.stepIdx - 1);
  }

  function zoomOutCurrent() {
    const currentSlide = DECK.slides[state.slideIdx];
    if (currentSlide && currentSlide.type === "garment") {
      jumpToSlide(state.slideIdx, -1, -1);
    }
  }

  function toggleBlankStage() {
    applyState({ blankStage: !state.blankStage });
  }

  function executeVideoCommand(cmd) {
    const vid = document.getElementById("stage-video-player");
    if (!vid) return;
    if (cmd === "toggle") {
      if (vid.paused) {
        vid.play().catch(() => {
          vid.muted = true;
          vid.play().catch(() => {});
        });
      } else {
        vid.pause();
      }
    } else if (cmd === "play") {
      vid.play().catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    } else if (cmd === "pause") {
      vid.pause();
    } else if (cmd === "restart") {
      vid.currentTime = 0;
      vid.play().catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    } else if (cmd === "mute") {
      vid.muted = !vid.muted;
      reportVideoStatus(vid);
    }
  }

  function reportVideoStatus(vid) {
    if (!vid) return;
    const statusText = vid.ended
      ? "پخش پایان یافت"
      : vid.paused
      ? "متوقف"
      : vid.muted
      ? "در حال پخش (بی‌صدا)"
      : "در حال پخش (باصدا)";
    stageVideoStatus = statusText;
    if (mode === "stage") {
      postMessageDual(null, { type: "VIDEO_STATUS", status: statusText });
    } else {
      const el = document.getElementById("presenter-video-status");
      if (el) el.textContent = statusText;
    }
  }

  function handleIncomingSync(msg, sourceWin) {
    if (!msg || !msg.type) return;
    if (msg.type === "STATE_SYNC" && mode === "stage") {
      applyState(msg.state, false);
    } else if (msg.type === "VIDEO_CMD" && mode === "stage") {
      executeVideoCommand(msg.cmd);
    } else if ((msg.type === "STAGE_READY" || msg.type === "REQUEST_STATE") && mode === "presenter") {
      if (sourceWin && !sourceWin.closed) stageWindow = sourceWin;
      stageConnected = true;
      popupBlocked = false;
      broadcastState(sourceWin);
      updateSyncUI();
    } else if (msg.type === "REQUEST_STAGE_STATUS" && mode === "stage") {
      postMessageDual(null, { type: "STAGE_READY" });
    } else if (msg.type === "VIDEO_STATUS" && mode === "presenter") {
      stageVideoStatus = msg.status || "آماده پخش";
      const el = document.getElementById("presenter-video-status");
      if (el) el.textContent = stageVideoStatus;
    } else if (msg.type === "STAGE_CLOSED" && mode === "presenter") {
      stageConnected = false;
      updateSyncUI();
    }
  }

  if (channel) {
    channel.onmessage = (ev) => handleIncomingSync(ev.data, null);
  }
  window.addEventListener("message", (ev) => handleIncomingSync(ev.data, ev.source));
  window.addEventListener("storage", (ev) => {
    if (ev.key === LS_SYNC_KEY && ev.newValue && mode === "stage") {
      try {
        const parsed = JSON.parse(ev.newValue);
        if (parsed.type === "STATE_SYNC") applyState(parsed.state, false);
      } catch (_) {}
    } else if (ev.key === LS_SYNC_KEY + "-vcmd" && ev.newValue && mode === "stage") {
      try {
        const parsed = JSON.parse(ev.newValue);
        if (parsed.type === "VIDEO_CMD") executeVideoCommand(parsed.cmd);
      } catch (_) {}
    }
  });

  if (mode === "stage") {
    window.addEventListener("pagehide", () => postMessageDual(null, { type: "STAGE_CLOSED" }));
    document.addEventListener("fullscreenchange", () => {
      const hint = document.getElementById("stage-fs-hint");
      if (hint) hint.style.display = document.fullscreenElement || hintDismissed ? "none" : "inline-flex";
    });
  }

  window.addEventListener("keydown", (e) => {
    if (mode === "stage") return;
    const targetEl = e.target;
    if (targetEl && targetEl.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === " " && targetEl && targetEl.closest("button, a")) return;

    const curSlide = DECK.slides[state.slideIdx];
    if (["ArrowLeft", "PageDown", " "].includes(e.key)) {
      e.preventDefault();
      nextStep();
    } else if (["ArrowRight", "PageUp"].includes(e.key)) {
      e.preventDefault();
      prevStep();
    } else if (e.key === "Escape" || e.key.toLowerCase() === "z") {
      e.preventDefault();
      zoomOutCurrent();
    } else if (e.key.toLowerCase() === "b") {
      e.preventDefault();
      toggleBlankStage();
    } else if (curSlide && curSlide.type === "video" && e.key.toLowerCase() === "p") {
      e.preventDefault();
      sendVideoCommand("toggle");
    } else if (curSlide && curSlide.type === "video" && e.key.toLowerCase() === "r") {
      e.preventDefault();
      sendVideoCommand("restart");
    } else if (curSlide && curSlide.type === "video" && e.key.toLowerCase() === "m") {
      e.preventDefault();
      sendVideoCommand("mute");
    }
  });

  function computeZoomTransform(detail) {
    if (!detail) return "translate3d(0%, 0%, 0) scale(1)";
    const z = detail.zoom || 2.2;
    const rawTx = (50 - detail.x) * z;
    const rawTy = (50 - detail.y) * z;
    const maxShift = (z - 1) * 50;
    const tx = Math.max(-maxShift, Math.min(maxShift, rawTx));
    const ty = Math.max(-maxShift, Math.min(maxShift, rawTy));
    return `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${z})`;
  }

  function isFrame23(slide, altIdx, activeDetail) {
    if (activeDetail && activeDetail.baseImage) return false;
    if (altIdx >= 0 && slide.altViews && slide.altViews[altIdx]) {
      const img = slide.altViews[altIdx].image || "";
      return img.includes("03-neshat") || img.includes("09-ghazaleh");
    }
    return Boolean(slide.isPortrait23);
  }

  function formatInlineLtr(text, forceLtr) {
    if (!text) return "";
    if (forceLtr) {
      return text
        .split(/\s+\|\s+/)
        .map((part) => `<bdi dir="ltr">${part.trim()}</bdi>`)
        .join("<br />");
    }
    return text.replace(/(@[A-Za-z0-9_.]+|sahisa\.ir|https:\/\/sahisa\.ir)/g, '<bdi dir="ltr">$1</bdi>');
  }

  function buildGarmentInfoHtml(slide, activeDetail, activeAlt, interactiveTabs) {
    const stepTabsHtml = interactiveTabs
      ? `
      <div class="stage-step-rail">
        <button type="button" data-step-detail="-1" class="stage-step-tab ${
          !activeDetail ? "is-active" : ""
        }">نمای کامل</button>
        ${(slide.details || [])
          .map(
            (d, idx) => `
          <button type="button" data-step-detail="${idx}" class="stage-step-tab ${
            state.detailIdx === idx ? "is-active" : ""
          }">${toFa(idx + 1)}. ${d.title}</button>
        `
          )
          .join("")}
      </div>
    `
      : "";

    return `
      <div class="garment-meta-strip">
        <span>${slide.roleTag}</span>
        ${slide.code ? `<span class="meta-sep">·</span><span>${slide.code}</span>` : ""}
        ${activeAlt ? `<span class="meta-sep">·</span><span>${activeAlt.label}</span>` : ""}
      </div>

      <h1 class="garment-title">${slide.name}</h1>

      <div class="garment-context-bar">
        ${(slide.palette || [])
          .map(
            (p) => `
          <span class="swatch-item">
            <span class="swatch-dot" style="background:${p.hex};"></span>
            ${p.name}
          </span>
        `
          )
          .join("")}
      </div>

      ${
        activeDetail
          ? `
        <div class="detail-panel">
          <h2 class="detail-panel-title">${activeDetail.title}</h2>
          <p class="detail-panel-desc">${activeDetail.description}</p>
          ${
            activeDetail.bullets && activeDetail.bullets.length
              ? `
            <ul class="detail-bullets-grid">
              ${activeDetail.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          `
              : ""
          }
          <div class="spec-ledger">
            ${(activeDetail.specs || [])
              .map(
                (sp) => `
              <div class="spec-ledger-row">
                <div class="spec-label">${sp.label}</div>
                <div class="spec-value">${sp.value}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
          : `
        <p class="garment-summary">${activeAlt ? activeAlt.note : slide.summary}</p>
        <div class="spec-ledger">
          ${(slide.overviewTags || [])
            .map(
              (t) => `
            <div class="spec-ledger-row">
              <div class="spec-label">${t.label}</div>
              <div class="spec-value">${t.value}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `
      }

      ${stepTabsHtml}
    `;
  }

  function renderStageMarkup(isSolo) {
    const slide = DECK.slides[state.slideIdx];
    const progressPct = ((state.stepIdx + 1) / timeline.length) * 100;

    let bodyHtml = "";

    if (slide.type === "hero") {
      bodyHtml = `
        <div class="hero-editorial">
          <div class="hero-copy-col">
            ${slide.quote ? `<div class="hero-quote">${slide.quote}</div>` : ""}
            <h1 class="hero-title">${slide.title}</h1>
            ${slide.subtitle ? `<p class="hero-subtitle">${slide.subtitle}</p>` : ""}
            ${
              slide.facts && slide.facts.length
                ? `
            <div class="hero-facts-ledger">
              ${slide.facts
                .map(
                  (f) => `
                <div class="hero-fact-row">
                  <span class="hero-fact-label">${f.label}</span>
                  <span class="hero-fact-value">${f.value}</span>
                </div>
              `
                )
                .join("")}
            </div>
            `
                : ""
            }
          </div>

          <div class="hero-media-col">
            <div class="hero-portrait-frame">
              <img src="${slide.heroImage}" alt="${slide.title}" />
            </div>
          </div>
        </div>
      `;
    } else if (slide.type === "science") {
      const hasHighlight = typeof slide.activeCardIdx === "number";
      bodyHtml = `
        <div class="editorial-spread">
          <div class="editorial-lead-col">
            <h1 class="stage-h1 ${slide.strongTitle ? "is-strong-title" : ""}">${slide.title}</h1>
            ${slide.lead ? `<p class="stage-lead">${slide.lead}</p>` : ""}
          </div>
          <div class="editorial-index-list">
            ${(slide.cards || [])
              .map((c, idx) => {
                const cls = hasHighlight
                  ? idx === slide.activeCardIdx
                    ? "is-highlighted"
                    : "is-dimmed"
                  : "";
                return `
                <div class="editorial-index-item ${cls}">
                  <span class="editorial-index-num ${slide.circleSteps ? "is-circle" : ""}">${c.num}</span>
                  <div>
                    <h2>${c.title}</h2>
                    <p>${c.desc}</p>
                  </div>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      `;
    } else if (slide.type === "roles" || slide.type === "section-roles") {
      bodyHtml = `
        <div class="roles-spread">
          <div class="roles-copy-col">
            <h1 class="stage-h1">${slide.title}</h1>
            <p class="stage-lead">${slide.lead}</p>
            <div class="roles-list">
              ${(slide.cards || [])
                .map(
                  (c) => `
                <div class="roles-item">
                  <span class="roles-item-tag">${c.num}</span>
                  <h2>${c.title}</h2>
                  <p>${c.desc}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div class="roles-media-col">
            <div class="roles-portrait-frame">
              <img src="${slide.image}" alt="${slide.title}" />
            </div>
          </div>
        </div>
      `;
    } else if (slide.type === "garment") {
      const hasDetail = state.detailIdx >= 0 && slide.details[state.detailIdx];
      const activeDetail = hasDetail ? slide.details[state.detailIdx] : null;
      const activeAlt =
        state.altViewIdx >= 0 && slide.altViews && slide.altViews[state.altViewIdx]
          ? slide.altViews[state.altViewIdx]
          : null;
      const shownImage =
        activeDetail && activeDetail.baseImage
          ? activeDetail.baseImage
          : activeAlt
          ? activeAlt.image
          : slide.mainImage;
      const portrait23 = isFrame23(slide, state.altViewIdx, activeDetail);

      bodyHtml = `
        <div class="garment-stage-layout" data-garment-slide="${slide.id}">
          <div class="garment-visual-column">
            <div id="stage-garment-frame" class="garment-frame ${portrait23 ? "is-portrait-23" : ""}">
              <div id="stage-zoom-layer" class="garment-zoom-layer" style="transform: translate3d(0%, 0%, 0) scale(1);">
                <img id="stage-main-img" class="garment-main-img" src="${shownImage}" alt="${slide.name}" />
              </div>

              <div id="stage-macro-layer" class="garment-macro-layer">
                <img id="stage-macro-img" class="garment-macro-img" alt="" />
              </div>

              <div id="stage-pip-preview" class="stage-pip-preview">
                <img id="stage-pip-img" src="${shownImage}" alt="نمای کل" />
                <span id="stage-pip-target" class="stage-pip-target"></span>
              </div>
            </div>
          </div>

          <div id="stage-garment-info" class="garment-info-column">
            ${buildGarmentInfoHtml(slide, activeDetail, activeAlt, isSolo)}
          </div>
        </div>
      `;
    } else if (slide.type === "video") {
      bodyHtml = `
        <div id="stage-video-spread" class="video-spread">
          <div id="stage-video-frame" class="video-stage-frame">
            <video
              id="stage-video-player"
              class="video-stage-player"
              src="${slide.video}"
              playsinline
              preload="auto"
              ${isSolo ? "controls" : ""}
            ></video>
          </div>
          <div class="video-info-col">
            <h1 class="stage-h1">${slide.title}</h1>
            ${slide.subtitle ? `<p class="stage-lead">${slide.subtitle}</p>` : ""}
            <div class="video-bullets-list">
              ${(slide.bullets || [])
                .map(
                  (b) => `
                <div class="video-bullet-row">
                  <h2>${b.title}</h2>
                  <p>${b.desc}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    } else if (slide.type === "closing-statement") {
      bodyHtml = `
        <div class="closing-statement-spread">
          <h1>${slide.title}</h1>
          <p>${slide.subtitle}</p>
          <div class="closing-statement-tagline">${slide.tagline}</div>
        </div>
      `;
    } else if (slide.type === "process-closing") {
      bodyHtml = `
        <div class="process-closing-wrap">
          <div class="process-header">
            <h1 class="stage-h1">${slide.title}</h1>
            <p class="stage-lead">${slide.lead}</p>
          </div>
          <div class="process-seam-line">
            ${(slide.steps || [])
              .map(
                (st) => `
              <div class="process-node">
                <span class="process-num-label">گام ${st.num}</span>
                <h2>${st.title}</h2>
                <p>${st.desc}</p>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="closing-contact-bar">
            ${(slide.contacts || [])
              .map(
                (c) => `
              <div>
                <div class="closing-contact-cell-label">${c.label}</div>
                <div class="closing-contact-cell-value">${formatInlineLtr(c.value, c.ltr)}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="stage-shell ${isSolo ? "is-solo" : ""}">
        <header class="stage-header">
          <div class="brand-lockup">
            ${SAHISA_LEAF_SVG}
            ${SAHISA_WORDMARK_SVG}
          </div>
          <div class="stage-chapter-label">${toFa(state.slideIdx + 1)} از ${toFa(DECK.slides.length)}</div>
        </header>

        <main class="stage-main">${bodyHtml}</main>

        <footer class="stage-footer">
          <span class="stage-brand-footer">مزون سهیسا</span>
          <div class="stage-progress-track">
            <div id="stage-progress-fill" class="stage-progress-fill" style="width:${progressPct.toFixed(1)}%;"></div>
          </div>
          <span>از تحقیق تا تولید</span>
        </footer>
      </div>
      ${
        state.blankStage
          ? `
        <div class="stage-blank-overlay" role="status" aria-label="توقف موقت نمایش">
          ${SAHISA_LEAF_SVG}
          ${SAHISA_WORDMARK_SVG}
          <p>«سادگی، به رنگ تو»</p>
          <span>SAHISA.IR</span>
        </div>
      `
          : ""
      }
    `;
  }

  function revealDecodedMacro(macroLayer, macroImg, macroUrl, title, immediate) {
    const applyVisible = () => {
      if (activeMacroSrc !== macroUrl) return;
      macroLayer.classList.add("is-active");
    };

    const startLoad = () => {
      if (macroImg.getAttribute("src") !== macroUrl) {
        macroImg.setAttribute("src", macroUrl);
      }
      macroImg.setAttribute("alt", title);
      if (typeof macroImg.decode === "function") {
        macroImg
          .decode()
          .then(applyVisible)
          .catch(() => {
            if (macroImg.complete) applyVisible();
          });
      } else if (macroImg.complete) {
        applyVisible();
      } else {
        macroImg.onload = applyVisible;
      }
    };

    if (immediate) startLoad();
    else macroRevealTimer = setTimeout(startLoad, 620);
  }

  function updateMountedGarmentStage(isSolo) {
    const slide = DECK.slides[state.slideIdx];
    if (!slide || slide.type !== "garment") return;

    const hasDetail = state.detailIdx >= 0 && slide.details[state.detailIdx];
    const activeDetail = hasDetail ? slide.details[state.detailIdx] : null;
    const activeAlt =
      state.altViewIdx >= 0 && slide.altViews && slide.altViews[state.altViewIdx]
        ? slide.altViews[state.altViewIdx]
        : null;

    const frame = document.getElementById("stage-garment-frame");
    const zoomLayer = document.getElementById("stage-zoom-layer");
    const mainImg = document.getElementById("stage-main-img");
    const macroLayer = document.getElementById("stage-macro-layer");
    const macroImg = document.getElementById("stage-macro-img");
    const pip = document.getElementById("stage-pip-preview");
    const pipImg = document.getElementById("stage-pip-img");
    const pipTarget = document.getElementById("stage-pip-target");
    const infoCol = document.getElementById("stage-garment-info");
    const progressFill = document.getElementById("stage-progress-fill");

    if (!zoomLayer || !mainImg) return;

    const targetSrc =
      activeDetail && activeDetail.baseImage
        ? activeDetail.baseImage
        : activeAlt
        ? activeAlt.image
        : slide.mainImage;

    if (mainImg.getAttribute("src") !== targetSrc) mainImg.setAttribute("src", targetSrc);
    if (pipImg && pipImg.getAttribute("src") !== targetSrc) pipImg.setAttribute("src", targetSrc);
    if (frame) {
      frame.classList.toggle("is-portrait-23", isFrame23(slide, state.altViewIdx, activeDetail));
    }

    if (macroRevealTimer) {
      clearTimeout(macroRevealTimer);
      macroRevealTimer = null;
    }

    const nextTransform = activeDetail
      ? computeZoomTransform(activeDetail)
      : "translate3d(0%, 0%, 0) scale(1)";

    requestAnimationFrame(() => {
      zoomLayer.style.transform = nextTransform;
    });

    const nextMacroUrl = activeDetail && activeDetail.macroImage ? activeDetail.macroImage : "";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (macroLayer && macroImg) {
      if (!nextMacroUrl) {
        activeMacroSrc = "";
        macroLayer.classList.remove("is-active");
      } else if (nextMacroUrl === activeMacroSrc && macroLayer.classList.contains("is-active")) {
        macroImg.setAttribute("alt", activeDetail.title);
      } else {
        activeMacroSrc = nextMacroUrl;
        macroLayer.classList.remove("is-active");
        revealDecodedMacro(macroLayer, macroImg, nextMacroUrl, activeDetail.title, reducedMotion);
      }
    }

    if (pip && pipTarget) {
      pip.classList.toggle("is-visible", Boolean(activeDetail));
      if (activeDetail) {
        pipTarget.style.left = `${activeDetail.x}%`;
        pipTarget.style.top = `${activeDetail.y}%`;
      }
    }

    if (infoCol) {
      infoCol.innerHTML = buildGarmentInfoHtml(slide, activeDetail, activeAlt, isSolo);
      if (isSolo) wireSoloStepTabs();
    }

    if (progressFill) {
      const progressPct = ((state.stepIdx + 1) / timeline.length) * 100;
      progressFill.style.width = `${progressPct.toFixed(1)}%`;
    }
  }

  function wireSoloStepTabs() {
    document.querySelectorAll(".stage-step-tab[data-step-detail]").forEach((btn) => {
      btn.onclick = () => {
        jumpToSlide(state.slideIdx, Number(btn.dataset.stepDetail), -1);
      };
    });
  }

  /* =================================================
     PRESENTER CONSOLE — OPERATE MODE
     ================================================= */
  function formatTimer(sec) {
    const m = Math.floor(sec / 60).toLocaleString("fa-IR", { minimumIntegerDigits: 2 });
    const s = (sec % 60).toLocaleString("fa-IR", { minimumIntegerDigits: 2 });
    return `${m}:${s}`;
  }

  function updateSyncUI() {
    const dot = document.getElementById("sync-dot");
    const txt = document.getElementById("sync-text");
    const alertBox = document.getElementById("presenter-popup-alert");
    if (dot) dot.classList.toggle("is-online", stageConnected);
    if (txt) {
      txt.textContent = stageConnected ? "متصل به پنجره نمایش" : "پنجره نمایش باز نشده است";
    }
    if (alertBox) {
      alertBox.style.display = popupBlocked ? "flex" : "none";
    }
  }

  function mountPresenterShell() {
    const app = document.getElementById("app");
    app.innerHTML = `
      <div class="presenter-shell">
        <header class="presenter-topbar">
          <div class="presenter-top-group">
            <strong style="color:var(--sahisa-peach);font-size:1.02rem;">کنسول سخنران سهیسا</strong>
            <span class="sync-status">
              <span id="sync-dot" class="sync-dot"></span>
              <span id="sync-text">پنجره نمایش باز نشده است</span>
            </span>
          </div>

          <div class="presenter-top-group">
            <button id="btn-open-stage" type="button" class="p-btn p-btn-primary">
              باز کردن پنجره نمایش
            </button>
            <button id="btn-blank-stage" type="button" class="p-btn">
              پرده لوگو (B)
            </button>
            <button id="btn-solo" type="button" class="p-btn">پیش‌نمایش تک‌صفحه</button>
            <button id="btn-utility" type="button" class="p-btn">تنظیمات و کالیبراسیون</button>
            <div class="timer-group">
              <span class="timer-box" id="timer-display">۰۰:۰۰</span>
              <button id="btn-timer-toggle" type="button" class="p-btn">شروع</button>
              <button id="btn-timer-reset" type="button" class="p-btn" aria-label="بازنشانی زمان">صفر</button>
            </div>
          </div>
        </header>

        <div id="presenter-popup-alert" class="presenter-alert" style="display:none;">
          <span>مرورگر پنجره بازشو (Popup) را مسدود کرد. روی لینک مقابل کلیک کنید:</span>
          <a href="index.html?mode=stage" target="_blank">باز کردن دستی پنجره نمایش</a>
        </div>

        <div class="presenter-workspace">
          <section id="presenter-left-panel" class="presenter-panel"></section>
          <section id="presenter-right-panel" class="presenter-panel"></section>
        </div>

        <footer class="presenter-bottombar">
          <div id="presenter-jump-pills" class="jump-pills"></div>
          <span class="shortcut-legend">کلیدها: ← جلو · → عقب · Esc نمای کل · P پخش ویدیو · B پرده لوگو</span>
        </footer>
      </div>
    `;

    presenterMounted = true;

    document.getElementById("btn-open-stage").onclick = () => {
      const opened = window.open(
        "index.html?mode=stage",
        "SahisaStageWindow",
        "width=1280,height=720,menubar=no,toolbar=no,location=no,status=no"
      );
      if (!opened) {
        popupBlocked = true;
        stageConnected = false;
        updateSyncUI();
      } else {
        popupBlocked = false;
        stageWindow = opened;
        updateSyncUI();
      }
    };

    document.getElementById("btn-blank-stage").onclick = toggleBlankStage;
    document.getElementById("btn-solo").onclick = () => {
      window.location.search = "?mode=solo";
    };
    document.getElementById("btn-utility").onclick = () => {
      utilityOpen = !utilityOpen;
      if (!utilityOpen) calibrationMode = false;
      updatePresenterPanels();
    };
    document.getElementById("btn-timer-toggle").onclick = () => {
      timerRunning = !timerRunning;
      document.getElementById("btn-timer-toggle").textContent = timerRunning ? "توقف" : "شروع";
    };
    document.getElementById("btn-timer-reset").onclick = () => {
      timerSeconds = 0;
      timerRunning = false;
      document.getElementById("timer-display").textContent = formatTimer(0);
      document.getElementById("btn-timer-toggle").textContent = "شروع";
    };
  }

  function buildPresenterReferenceHtml(slide) {
    if (slide.type === "hero") {
      return (slide.facts || [])
        .map((f) => `<div class="presenter-qa-row"><strong>${f.label}:</strong> ${f.value}</div>`)
        .join("");
    }
    if (slide.type === "science" || slide.type === "roles" || slide.type === "section-roles") {
      return (slide.cards || [])
        .map((c) => `<div class="presenter-qa-row"><strong>${c.num} · ${c.title}:</strong> ${c.desc}</div>`)
        .join("");
    }
    if (slide.type === "video") {
      const rows = (slide.allBullets || []).length
        ? slide.allBullets.map((t, i) => `<div class="presenter-qa-row"><strong>نکته ${toFa(i + 1)}:</strong> ${t}</div>`).join("")
        : (slide.bullets || [])
            .map((b) => `<div class="presenter-qa-row"><strong>${b.title}:</strong> ${b.desc}</div>`)
            .join("");
      return `
        <div class="presenter-video-controls">
          <button type="button" id="btn-vid-toggle" class="p-btn p-btn-primary">پخش / توقف (P)</button>
          <button type="button" id="btn-vid-restart" class="p-btn">شروع مجدد (R)</button>
          <button type="button" id="btn-vid-mute" class="p-btn">قطع/وصل صدا (M)</button>
          <span class="video-status-pill">وضعیت: <strong id="presenter-video-status">${stageVideoStatus}</strong></span>
        </div>
        ${rows}
      `;
    }
    if (slide.type === "closing-statement") {
      return `<div class="presenter-qa-row"><strong>جمع‌بندی:</strong> ${slide.tagline}</div>`;
    }
    if (slide.type === "process-closing") {
      const stepsHtml = (slide.steps || [])
        .map((st) => `<div class="presenter-qa-row"><strong>گام ${st.num} (${st.title}):</strong> ${st.desc}</div>`)
        .join("");
      const contactsHtml = (slide.contacts || [])
        .map(
          (c) =>
            `<div class="presenter-qa-row"><strong>${c.label}:</strong> ${formatInlineLtr(
              c.value,
              c.ltr
            )}</div>`
        )
        .join("");
      return stepsHtml + contactsHtml;
    }
    return "";
  }

  function updatePresenterPanels() {
    if (!presenterMounted) mountPresenterShell();

    const slide = DECK.slides[state.slideIdx];
    const nextItem = timeline[state.stepIdx + 1] || null;
    const currentDetail =
      slide.type === "garment" && state.detailIdx >= 0 ? slide.details[state.detailIdx] : null;
    const activeAlt =
      slide.type === "garment" && state.altViewIdx >= 0 && slide.altViews
        ? slide.altViews[state.altViewIdx]
        : null;

    let speakerNote = slide.speakerNote;
    if (currentDetail) speakerNote = currentDetail.speakerNote;
    else if (state.phase === "zoom-out" && slide.summaryNote) speakerNote = slide.summaryNote;
    else if (activeAlt && activeAlt.note) speakerNote = activeAlt.note;

    const blankBtn = document.getElementById("btn-blank-stage");
    if (blankBtn) {
      blankBtn.classList.toggle("p-btn-accent", state.blankStage);
      blankBtn.textContent = state.blankStage ? "بازگشت از پرده لوگو (B)" : "پرده لوگو (B)";
    }
    const utilBtn = document.getElementById("btn-utility");
    if (utilBtn) {
      const isGarment = slide.type === "garment";
      utilBtn.disabled = !isGarment;
      utilBtn.title = isGarment ? "" : "کالیبراسیون فقط روی اسلایدهای مدل لباس فعال است";
      if (!isGarment) {
        utilityOpen = false;
        calibrationMode = false;
      }
      utilBtn.classList.toggle("p-btn-calib-active", isGarment && utilityOpen);
    }
    updateSyncUI();

    const leftPanel = document.getElementById("presenter-left-panel");
    const rightPanel = document.getElementById("presenter-right-panel");
    const jumpContainer = document.getElementById("presenter-jump-pills");

    if (slide.type === "garment") {
      const shownImage =
        currentDetail && currentDetail.baseImage
          ? currentDetail.baseImage
          : activeAlt
          ? activeAlt.image
          : slide.mainImage;
      const portrait23 = isFrame23(slide, state.altViewIdx, currentDetail);
      const hidePinsForAlt = Boolean(activeAlt);

      leftPanel.innerHTML = `
        <div class="panel-heading">
          <span>نقشه نقاط و جزئیات: ${slide.name}</span>
          <span>گام ${toFa(state.stepIdx + 1)} از ${toFa(timeline.length)}</span>
        </div>

        <div class="hotspot-split">
          <div class="hotspot-canvas-wrap">
            <div id="hotspot-map-frame" class="hotspot-map-frame ${portrait23 ? "is-portrait-23" : ""} ${
        calibrationMode ? "is-calibrating" : ""
      }">
              <img src="${shownImage}" alt="${slide.name}" />
              ${
                !hidePinsForAlt
                  ? (slide.details || [])
                      .map((d, idx) =>
                        d.baseImage && state.detailIdx !== idx
                          ? ""
                          : `
                    <button
                      type="button"
                      class="hotspot-pin ${state.detailIdx === idx ? "is-active" : ""} ${
                              calibrationMode ? "is-calib-ghost" : ""
                            }"
                      data-detail-idx="${idx}"
                      style="left:${d.x}%; top:${d.y}%;"
                      aria-label="${d.title}"
                    >
                      ${toFa(idx + 1)}
                    </button>
                  `
                      )
                      .join("")
                  : ""
              }
              ${
                calibrationMode && lastCalibration
                  ? `<span class="calib-crosshair" style="left:${lastCalibration.x}%; top:${lastCalibration.y}%;"></span>`
                  : ""
              }
            </div>
          </div>

          <div class="hotspot-rail">
            <button type="button" id="btn-full-view" class="hotspot-rail-item ${
              state.detailIdx === -1 && state.altViewIdx === -1 ? "is-active" : ""
            }">
              <div class="hotspot-rail-title">نمای کامل مدل</div>
              <div class="hotspot-rail-sub">بازگشت به قاب اصلی لباس</div>
            </button>

            ${(slide.details || [])
              .map(
                (d, idx) => `
              <button type="button" class="hotspot-rail-item ${
                state.detailIdx === idx ? "is-active" : ""
              }" data-detail-idx="${idx}">
                <div class="hotspot-rail-title">${toFa(idx + 1)}. ${d.title}</div>
                <div class="hotspot-rail-sub">${d.badge}${d.macroImage ? " · ماکرو واقعی" : " · زوم اپتیکال"}</div>
              </button>
            `
              )
              .join("")}

            ${(slide.altViews || [])
              .map(
                (av, idx) => `
              <button type="button" class="hotspot-rail-item alt-view-btn ${
                state.altViewIdx === idx ? "is-active" : ""
              }" data-alt-idx="${idx}">
                <div class="hotspot-rail-title">${av.label}</div>
                <div class="hotspot-rail-sub">تغییر نمای لباس روی پرده</div>
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        ${
          slide.verbatimText
            ? `
          <details class="presenter-verbatim-box" open>
            <summary>متن کامل و عینی کارفرما (${slide.name}) · مرجع پاسخ‌گویی در جلسه</summary>
            <div class="presenter-verbatim-text">${slide.verbatimText}</div>
          </details>
        `
            : ""
        }

        ${
          utilityOpen
            ? `
          <div class="calibration-box">
            <div class="calib-header-row">
              <strong>ابزار کالیبراسیون مختصات زوم</strong>
              <div class="calib-controls-inline">
                <label class="calib-zoom-label">بزرگ‌نمایی:
                  <select id="calib-zoom-select" class="calib-zoom-select">
                    <option value="1.8" ${calibZoom === 1.8 ? "selected" : ""}>1.8x</option>
                    <option value="2.2" ${calibZoom === 2.2 ? "selected" : ""}>2.2x</option>
                    <option value="2.5" ${calibZoom === 2.5 ? "selected" : ""}>2.5x</option>
                  </select>
                </label>
                <button type="button" id="btn-toggle-calib" class="p-btn ${
                  calibrationMode ? "p-btn-calib-active" : ""
                }">
                  ${calibrationMode ? "لغو انتخاب روی عکس" : "فعال‌سازی کلیک روی عکس"}
                </button>
              </div>
            </div>
            ${
              calibrationMode
                ? `
              <div class="calib-header-row">
                <code style="flex:1;">${
                  lastCalibration
                    ? `x: ${lastCalibration.x}, y: ${lastCalibration.y}, zoom: ${calibZoom}`
                    : "روی عکس لباس کلیک کنید تا نقطه انتخاب شود..."
                }</code>
                ${
                  lastCalibration
                    ? `<button type="button" id="btn-copy-calib" class="p-btn p-btn-calib-active">${
                        copyFeedback ? "کپی شد" : "کپی مختصات"
                      }</button>`
                    : ""
                }
              </div>
            `
                : `<div class="calib-hint-text">برای یافتن مختصات دقیق نقطه جدید، دکمه «فعال‌سازی کلیک روی عکس» را بزنید.</div>`
            }
          </div>
        `
            : ""
        }
      `;
    } else {
      leftPanel.innerHTML = `
        <div class="panel-heading">
          <span>محتوای اسلاید روی پرده (مرجع Q&amp;A)</span>
          <span>گام ${toFa(state.stepIdx + 1)} از ${toFa(timeline.length)}</span>
        </div>

        <div class="presenter-qa-ref">
          <div class="presenter-qa-heading">${slide.title}</div>
          ${
            slide.subtitle || slide.lead
              ? `<div class="presenter-qa-lead">${slide.subtitle || slide.lead}</div>`
              : ""
          }
          ${buildPresenterReferenceHtml(slide)}
        </div>
      `;
    }

    rightPanel.innerHTML = `
      <div class="panel-heading">
        <span>یادداشت سخنران و مرجع پاسخ‌گویی</span>
        <span>اسلاید ${toFa(state.slideIdx + 1)} از ${toFa(DECK.slides.length)}</span>
      </div>

      <div class="speaker-notes-card">
        <h3>نکته سخنران در این مرحله</h3>
        <p>${speakerNote || "بدون یادداشت اضافی."}</p>
      </div>

      ${
        slide.type === "garment"
          ? `
        <div class="presenter-qa-ref">
          <div class="presenter-qa-heading">
            ${currentDetail ? `مشخصات بخش فعال: ${currentDetail.title}` : "مشخصات کلی مدل برای پاسخ به سوالات"}
          </div>
          ${(currentDetail ? currentDetail.specs : slide.overviewTags)
            .map((sp) => `<div class="presenter-qa-row"><strong>${sp.label}:</strong> ${sp.value}</div>`)
            .join("")}
          ${
            currentDetail && currentDetail.macroImage
              ? `
            <div class="presenter-macro-thumb">
              <img src="${currentDetail.macroImage}" alt="پیش‌نمایش ماکرو" />
              <span>تصویر ماکروی واقعی هم‌اکنون روی پرده نمایش داده می‌شود.</span>
            </div>
          `
              : ""
          }
        </div>
      `
          : ""
      }

      <div class="next-preview-box">
        <strong>گام بعدی:</strong>
        ${nextItem ? nextItem.label : "پایان ارائه"}
      </div>

      <div class="presenter-controls-row" style="margin-top:auto;">
        <button id="btn-prev" type="button" class="p-btn" ${state.stepIdx === 0 ? "disabled" : ""}>
          → قبلی
        </button>
        <button id="btn-next" type="button" class="p-btn p-btn-accent" style="flex:1;justify-content:center;" ${
          state.stepIdx >= timeline.length - 1 ? "disabled" : ""
        }>
          بعدی ←
        </button>
      </div>
    `;

    jumpContainer.innerHTML = DECK.slides
      .map(
        (s, idx) => `
      <button type="button" class="jump-pill ${state.slideIdx === idx ? "is-active" : ""}" data-slide-idx="${idx}">
        ${toFa(idx + 1)}. ${s.type === "garment" ? s.name : s.chapter}
      </button>
    `
      )
      .join("");

    const activeJump = jumpContainer.querySelector(".jump-pill.is-active");
    if (activeJump) {
      activeJump.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    }

    document.getElementById("btn-prev").onclick = prevStep;
    document.getElementById("btn-next").onclick = nextStep;

    const btnVidToggle = document.getElementById("btn-vid-toggle");
    const btnVidRestart = document.getElementById("btn-vid-restart");
    const btnVidMute = document.getElementById("btn-vid-mute");
    if (btnVidToggle) btnVidToggle.onclick = () => sendVideoCommand("toggle");
    if (btnVidRestart) btnVidRestart.onclick = () => sendVideoCommand("restart");
    if (btnVidMute) btnVidMute.onclick = () => sendVideoCommand("mute");

    const btnFull = document.getElementById("btn-full-view");
    if (btnFull) btnFull.onclick = () => jumpToSlide(state.slideIdx, -1, -1);

    document.querySelectorAll(".alt-view-btn").forEach((btn) => {
      btn.onclick = () => jumpToSlide(state.slideIdx, -1, Number(btn.dataset.altIdx));
    });

    document.querySelectorAll("[data-detail-idx]").forEach((el) => {
      el.onclick = (ev) => {
        if (calibrationMode && el.classList.contains("hotspot-pin")) return;
        ev.stopPropagation();
        jumpToSlide(state.slideIdx, Number(el.dataset.detailIdx), -1);
      };
    });

    document.querySelectorAll(".jump-pill").forEach((pill) => {
      pill.onclick = () => jumpToSlide(Number(pill.dataset.slideIdx), -1, -1);
    });

    const toggleCalibBtn = document.getElementById("btn-toggle-calib");
    if (toggleCalibBtn) {
      toggleCalibBtn.onclick = () => {
        calibrationMode = !calibrationMode;
        updatePresenterPanels();
      };
    }

    const zoomSelect = document.getElementById("calib-zoom-select");
    if (zoomSelect) {
      zoomSelect.onchange = (ev) => {
        calibZoom = Number(ev.target.value);
        updatePresenterPanels();
      };
    }

    const copyCalibBtn = document.getElementById("btn-copy-calib");
    if (copyCalibBtn && lastCalibration) {
      copyCalibBtn.onclick = () => {
        const snippet = `x: ${lastCalibration.x}, y: ${lastCalibration.y}, zoom: ${calibZoom}`;
        navigator.clipboard?.writeText(snippet).catch(() => {});
        copyFeedback = true;
        updatePresenterPanels();
        setTimeout(() => {
          copyFeedback = false;
          updatePresenterPanels();
        }, 1400);
      };
    }

    const mapFrame = document.getElementById("hotspot-map-frame");
    if (mapFrame && calibrationMode) {
      mapFrame.onclick = (ev) => {
        const rect = mapFrame.getBoundingClientRect();
        const x = Math.max(0, Math.min(100, Math.round(((ev.clientX - rect.left) / rect.width) * 100)));
        const y = Math.max(0, Math.min(100, Math.round(((ev.clientY - rect.top) / rect.height) * 100)));
        lastCalibration = { x, y };
        copyFeedback = false;
        updatePresenterPanels();
      };
    }
  }

  function wireStageVideoElement() {
    const vid = document.getElementById("stage-video-player");
    const frame = document.getElementById("stage-video-frame");
    const spread = document.getElementById("stage-video-spread");
    if (!vid) return;

    const updateAspect = () => {
      if (vid.videoWidth && vid.videoHeight && frame && spread) {
        const isPortrait = vid.videoHeight > vid.videoWidth;
        frame.classList.toggle("is-portrait-video", isPortrait);
        spread.classList.toggle("is-portrait-layout", isPortrait);
      }
    };

    vid.onloadedmetadata = updateAspect;
    if (vid.readyState >= 1) updateAspect();
    vid.onplay = () => reportVideoStatus(vid);
    vid.onpause = () => reportVideoStatus(vid);
    vid.onended = () => reportVideoStatus(vid);
    vid.onvolumechange = () => reportVideoStatus(vid);

    if (mode === "stage") {
      vid.play().catch(() => {
        vid.muted = true;
        vid.play().catch(() => reportVideoStatus(vid));
      });
    }
  }

  function renderStageView(isSolo) {
    const slide = DECK.slides[state.slideIdx];
    const canReuseGarmentDom =
      slide.type === "garment" &&
      renderedStageSlideIdx === state.slideIdx &&
      !state.blankStage &&
      !document.querySelector(".stage-blank-overlay") &&
      document.getElementById("stage-zoom-layer");

    if (canReuseGarmentDom) {
      updateMountedGarmentStage(isSolo);
      return;
    }

    activeMacroSrc = "";
    const app = document.getElementById("app");
    const showHint = !isSolo && !document.fullscreenElement && !hintDismissed;

    app.innerHTML = `
      ${renderStageMarkup(isSolo)}
      ${
        showHint
          ? `
        <div id="stage-fs-hint" class="stage-fullscreen-hint">
          <span>پنجره را به تی‌وی وال ببرید و</span>
          <button id="btn-stage-fs" type="button">تمام‌صفحه کنید (F11)</button>
          <button id="btn-stage-fs-close" type="button" class="hint-dismiss" aria-label="بستن راهنما">×</button>
        </div>
      `
          : ""
      }
      ${
        isSolo
          ? `
        <div class="solo-floating-bar">
          <button id="solo-prev" type="button" ${state.stepIdx === 0 ? "disabled" : ""}>→ قبلی</button>
          ${slide.type === "garment" ? `<button id="solo-zoomout" type="button">نمای کل</button>` : ""}
          <button id="solo-next" type="button" class="solo-primary" ${
            state.stepIdx >= timeline.length - 1 ? "disabled" : ""
          }>بعدی ←</button>
          <button id="solo-presenter" type="button">کنسول دوصفحه‌ای</button>
        </div>
      `
          : ""
      }
    `;

    renderedStageSlideIdx = state.slideIdx;
    if (slide.type === "garment" && !state.blankStage) {
      updateMountedGarmentStage(isSolo);
    }
    if (slide.type === "video" && !state.blankStage) {
      wireStageVideoElement();
    }

    if (isSolo) {
      wireSoloStepTabs();
      document.getElementById("solo-prev").onclick = prevStep;
      document.getElementById("solo-next").onclick = nextStep;
      const zBtn = document.getElementById("solo-zoomout");
      if (zBtn) zBtn.onclick = zoomOutCurrent;
      document.getElementById("solo-presenter").onclick = () => {
        window.location.search = "?mode=presenter";
      };
    } else {
      const fsBtn = document.getElementById("btn-stage-fs");
      const fsClose = document.getElementById("btn-stage-fs-close");
      if (fsBtn) {
        fsBtn.onclick = () => document.documentElement.requestFullscreen?.().catch(() => {});
      }
      if (fsClose) {
        fsClose.onclick = () => {
          hintDismissed = true;
          const hint = document.getElementById("stage-fs-hint");
          if (hint) hint.style.display = "none";
        };
      }
      if (!hintAutoHideTimer && showHint) {
        hintAutoHideTimer = setTimeout(() => {
          hintDismissed = true;
          const hint = document.getElementById("stage-fs-hint");
          if (hint) hint.style.display = "none";
        }, 7000);
      }
    }
  }

  function render() {
    if (mode === "stage") renderStageView(false);
    else if (mode === "solo") renderStageView(true);
    else updatePresenterPanels();
  }

  preloadAllImages();

  if (mode === "presenter") {
    postMessageDual(null, { type: "REQUEST_STAGE_STATUS" });
    setInterval(() => {
      if (stageWindow && stageWindow.closed && stageConnected) {
        stageConnected = false;
        stageWindow = null;
        updateSyncUI();
      }
      if (timerRunning) {
        timerSeconds += 1;
        const el = document.getElementById("timer-display");
        if (el) el.textContent = formatTimer(timerSeconds);
      }
    }, 1000);
  }

  if (mode === "stage") {
    postMessageDual(null, { type: "STAGE_READY" });
  }

  render();
})();
