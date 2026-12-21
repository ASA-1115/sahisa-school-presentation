(function () {
  const DECK = window.SAHISA_DECK;
  const SAMPLE_IDS = ["model-nasim", "model-roz", "model-banel"];
  const SAMPLE_MODELS = SAMPLE_IDS.map((id) =>
    DECK.slides.find((s) => s.id === id)
  ).filter(Boolean);

  const VARIANTS = [
    { id: "A", label: "A · کاروسل افقی عنوان گام‌ها" },
    { id: "B", label: "B · استپر عمودی کنار عکس" },
    { id: "C", label: "C · استپر عمودی لبه چپ" },
    { id: "D", label: "D · نوار پله‌ای زیر قاب عکس" },
  ];

  const toFa = (n) => Number(n).toLocaleString("fa-IR");

  const SAHISA_LEAF_SVG = `
    <svg class="brand-mark-svg" viewBox="0 0 36.51 60.78" aria-hidden="true">
      <path fill="currentColor" d="M32.95,1.77c.24-.54.25-1.16-.13-1.77C4.62,0-12.3,47.69,10.9,54.82c1.73.53,3.64.78,5.49.86v5.1h3.49v-5.11c2.18-.12,4.17-.42,5.5-.84,12.31-3.9,11.1-18.84,11.1-21.4,0-10.13-11.14-14.87-3.53-31.65Z"/>
    </svg>
  `;

  const SAHISA_WORDMARK_SVG = `
    <svg class="brand-wordmark-svg" viewBox="0 0 118.54 36.27" role="img" aria-label="سهی‌سا">
      <path fill="currentColor" d="M36.73,14.48c.74,1.74,1.23,3.43,1.46,5.07-.15.13-.38.23-.69.31-.31.08-.61.12-.92.12-.62,0-1.29-.18-2.04-.54-.74-.36-1.26-.81-1.54-1.34l1.08-3.96h-3.27c-.26,1.23-.67,2.29-1.23,3.17-.56.88-1.28,1.59-2.15,2.11-.87.53-1.88.79-3.04.79-.26,0-.6-.04-1.04-.13-.44-.09-.81-.23-1.13-.42-.32-.19-.48-.42-.48-.67,0-.36.18-.99.54-1.9.36-.91.65-1.66.88-2.25l.15-.46h-3c-1.02,2.64-2.32,4.25-3.88,4.84-1.08.36-2.24.54-3.5.54h-3.96c-.74-.03-1.47-.1-2.19-.23-.72-.13-1.31-.33-1.79-.6-.47-.27-.71-.65-.71-1.13.08-4.58.12-9.21.12-13.87,0-1.2-.15-2.51-.46-3.92L0,1.88c.28,1.05.46,2.08.54,3.09.08,1.01.12,2.02.12,3.02v8.76c0,.56.01,1.14.04,1.73.38,4.71,2.89,7.07,7.53,7.07h2.8c.9,0,1.81-.04,2.75-.12.93-.08,1.86-.28,2.77-.6.91-.32,1.59-.71,2.06-1.17.15.64.68,1.19,1.58,1.65.9.46,1.75.69,2.57.69,1.43,0,2.85-.27,4.25-.81,1.4-.54,2.56-1.27,3.48-2.19.67.61,1.7,1.22,3.11,1.83,1.41.6,2.6.9,3.57.9.84,0,1.54-.28,2.09-.83.55-.55.99-1.22,1.33-2,.33-.78.57-1.58.71-2.4.14-.82.21-1.54.21-2.15,0-2.05-.51-4.33-1.54-6.84l-3.23,2.96Z"/>
      <polygon fill="currentColor" points="112.74 4.11 104.21 8.22 103.94 10.37 112.43 6.26 112.74 4.11"/>
      <path fill="currentColor" d="M117,11.53l-3.23,2.96c.74,1.74,1.23,3.43,1.46,5.07-.15.13-.39.23-.69.31-.31.07-.61.11-.92.11-.62,0-1.29-.18-2.04-.54-.74-.36-1.25-.81-1.53-1.35l1.07-3.95h-3.27c-.26,1.23-.67,2.28-1.23,3.17-.56.88-1.28,1.59-2.15,2.11-.87.53-1.88.79-3.04.79-.25,0-.6-.05-1.03-.14-.44-.09-.82-.23-1.14-.43-.32-.19-.48-.41-.48-.67,0-.36.18-.99.54-1.9.36-.91.65-1.66.89-2.25l.15-.46h-3c-1.03,2.64-2.32,4.25-3.88,4.84-1.08.36-3.65.84-4.91.84.02-.24.04-.62.04-.88,0-1.85-.55-3.51-1.65-5-1.1-1.48-2.43-2.77-4-3.86-1.56-1.09-3.1-2-4.63-2.73-1.52-.73-2.85-1.32-3.98-1.78l-2.31,5.42,1.81.73c-.79.59-1.58,1.54-2.36,2.84-.78,1.31-1.17,2.61-1.17,3.92,0,.46.06,1.2.11,1.43l-15.04-.39-1.65,5.46c1.49.11,3.26.38,5.3.83.21.05.42.1.62.14,1.69.42,2.77.91,3.23,1.49-1.05.79-2.44,1.45-4.17,1.96-1.73.51-3.33.77-4.79.77-1.77,0-3.21-.41-4.32-1.23-1.11-.82-1.67-2.17-1.67-4.03,0-1.41.25-2.81.77-4.21.51-1.4,1.17-2.85,1.96-4.36l-3.11-.39c-.89,1.79-1.64,3.61-2.24,5.46-.6,1.85-.9,3.73-.9,5.65,0,2.87.86,5.08,2.59,6.65,1.73,1.56,3.99,2.34,6.78,2.34,1.97,0,3.96-.4,5.96-1.21,2-.81,3.67-1.96,5.03-3.48.36-.43.78-1.04,1.25-1.81s.71-1.41.71-1.92c0-.59-.19-1.07-.57-1.44-.39-.37-.92-.66-1.61-.86h5.85c2.35,0,4.4-.17,6.03-.88.97.36,2.05.49,3.21.66,3.68.53,8.42.22,8.42.22.89,0,1.81-.04,2.75-.11.93-.08,1.85-.28,2.77-.6.91-.32,1.59-.71,2.06-1.17.15.64.68,1.19,1.57,1.65.9.46,1.75.69,2.57.69,1.43,0,2.85-.27,4.25-.81,1.39-.54,2.56-1.27,3.48-2.19.67.62,1.71,1.23,3.11,1.83,1.41.6,2.6.9,3.57.9.85,0,1.54-.28,2.1-.83.55-.55.99-1.21,1.32-1.99.33-.78.57-1.58.71-2.4.14-.82.21-1.54.21-2.15,0-2.05-.51-4.33-1.54-6.84ZM74.48,15.48c.64-.84,1.24-1.27,1.81-1.27.62,0,1.19.32,1.71.96.53.64.79,1.27.79,1.88,0,.36-.26.82-.79,1.4-.52.57-.98.86-1.36.86-.43,0-1.06-.18-1.88-.56s-1.23-.76-1.23-1.17c0-.57.32-1.27.96-2.12ZM81.4,15.17c.1.08.53.42,1.29,1.02.75.6,1.42,1.25,2,1.96.53.64.82,1.24.85,1.77-.73.13-1.62.23-2.64.22-.84-.01-1.59-.1-2.22-.22.34-.62.87-1.71.87-3.13,0-.77-.05-1.31-.15-1.62Z"/>
    </svg>
  `;

  const params = new URLSearchParams(window.location.search);
  const initialVariant = ["A", "B", "C", "D"].includes(params.get("variant"))
    ? params.get("variant")
    : "A";
  const initialModelIdx = Math.max(
    0,
    SAMPLE_MODELS.findIndex((m) => m.id === params.get("model"))
  );

  const labState = {
    variant: initialVariant,
    modelIdx: initialModelIdx,
    detailIdx: -1, // -1 = full view, 0..N-1 = zoom/macro step
    altViewIdx: -1, // -1 = mainImage, 0..N-1 = altViews[i]
  };

  let activeMacroSrc = "";
  let macroRevealTimer = null;
  let stepSwapTimer = null;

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

  function getStepsForSlide(slide) {
    return [
      {
        detailIdx: -1,
        numLabel: "کل",
        shortLabel: "نمای کامل",
        subLabel: "معرفی کلی",
        fullTitle: "نمای کامل مدل",
        thumbSrc: slide.mainImage,
        thumbPos: "50% 15%",
      },
      ...(slide.details || []).map((d, idx) => ({
        detailIdx: idx,
        numLabel: toFa(idx + 1),
        shortLabel: d.badge || d.title,
        subLabel: d.macroImage ? "ماکروی واقعی" : "زوم اپتیکال",
        fullTitle: d.title,
        thumbSrc: d.macroImage || d.baseImage || slide.mainImage,
        thumbPos: d.macroImage ? "50% 50%" : `${d.x}% ${d.y}%`,
      })),
    ];
  }

  function buildVerticalRailHtml(steps, activeDetailIdx, extraCls) {
    return `
      <nav class="lab-vertical-rail ${extraCls}" aria-label="گام‌های معرفی لباس">
        ${steps
          .map(
            (st) => `
          <button
            type="button"
            class="lab-rail-step ${st.detailIdx === activeDetailIdx ? "is-active" : ""}"
            data-step-target="${st.detailIdx}"
          >
            <span class="lab-rail-badge">${st.numLabel}</span>
            <span class="lab-rail-text">
              <span class="lab-rail-title">${st.shortLabel}</span>
              <span class="lab-rail-sub">${st.subLabel}</span>
            </span>
          </button>
        `
          )
          .join("")}
      </nav>
    `;
  }

  function buildStepBodyInnerHtml(slide, activeDetail, activeAlt) {
    if (!activeDetail) {
      return `
        <p class="lab-step-desc">${activeAlt ? activeAlt.note : slide.summary}</p>
      `;
    }
    const bullets = activeDetail.bullets || [];
    return `
      <p class="lab-step-desc">${activeDetail.description}</p>
      ${
        bullets.length
          ? `
        <div class="lab-editorial-bullets">
          ${bullets
            .map(
              (b, idx) => `
            <div class="lab-editorial-bullet-row">
              <span class="lab-editorial-bullet-num">${toFa(idx + 1)}</span>
              <span class="lab-editorial-bullet-text">${b}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }
    `;
  }

  function buildSpecGridHtml(slide, activeDetail) {
    const items = activeDetail ? activeDetail.specs || [] : slide.overviewTags || [];
    return items
      .map(
        (sp) => `
      <div class="lab-spec-row">
        <div class="lab-spec-label">${sp.label}</div>
        <div class="lab-spec-value">${sp.value}</div>
      </div>
    `
      )
      .join("");
  }

  function buildCarouselHtml(steps, activeDetailIdx) {
    return `
      <div class="lab-carousel-shell" role="region" aria-label="کاروسل گام‌های مدل">
        <button type="button" id="lab-carousel-prev" class="lab-carousel-arrow" aria-label="گام قبلی">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div id="lab-carousel-viewport" class="lab-carousel-viewport">
          <div id="lab-carousel-track" class="lab-carousel-track">
            ${steps
              .map(
                (st) => `
              <button
                type="button"
                class="lab-carousel-item ${st.detailIdx === activeDetailIdx ? "is-active" : ""}"
                data-step-target="${st.detailIdx}"
              >
                <span class="editorial-index-num is-circle">${st.numLabel}</span>
                <span class="lab-carousel-title">${st.fullTitle}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
        <button type="button" id="lab-carousel-next" class="lab-carousel-arrow" aria-label="گام بعدی">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    `;
  }

  function buildThumbStripHtml(steps, activeDetailIdx) {
    return `
      <nav class="lab-thumb-strip" aria-label="نوار مراحل جزئیات">
        ${steps
          .map(
            (st) => `
          <button
            type="button"
            class="lab-thumb-card ${st.detailIdx === activeDetailIdx ? "is-active" : ""}"
            data-step-target="${st.detailIdx}"
          >
            <span class="lab-thumb-media">
              <img src="${st.thumbSrc}" alt="" style="object-position: ${st.thumbPos};" />
            </span>
            <span class="lab-thumb-meta">
              <span class="lab-thumb-num">${st.detailIdx < 0 ? "کل" : `گام ${st.numLabel}`}</span>
              <span class="lab-thumb-label">${st.shortLabel}</span>
            </span>
          </button>
        `
          )
          .join("")}
      </nav>
    `;
  }

  function syncCarouselTrackPosition(immediate) {
    if (labState.variant !== "A") return;
    const viewport = document.getElementById("lab-carousel-viewport");
    const track = document.getElementById("lab-carousel-track");
    if (!viewport || !track) return;

    viewport.scrollLeft = 0;
    const items = Array.from(track.querySelectorAll(".lab-carousel-item"));
    const activeIdx = items.findIndex((el) => Number(el.dataset.stepTarget) === labState.detailIdx);
    if (activeIdx < 0) return;

    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 28;
    let rightOffset = 0;
    for (let i = 0; i < activeIdx; i += 1) {
      rightOffset += items[i].offsetWidth + gap;
    }
    const activeEl = items[activeIdx];
    const vpRect = viewport.getBoundingClientRect();
    const vpCenter = vpRect.left + vpRect.width / 2;
    const naturalCenter = vpRect.right - (rightOffset + activeEl.offsetWidth / 2);
    const deltaX = vpCenter - naturalCenter;

    if (immediate) {
      track.style.transition = "none";
      track.style.transform = `translateX(${deltaX.toFixed(1)}px)`;
      void track.offsetWidth;
      requestAnimationFrame(() => {
        track.style.transition = "";
      });
    } else {
      requestAnimationFrame(() => {
        track.style.transform = `translateX(${deltaX.toFixed(1)}px)`;
      });
    }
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

  /* Mount full shell cleanly when switching model or variant A/B/C/D */
  function mountLabShell() {
    const slide = SAMPLE_MODELS[labState.modelIdx];
    const steps = getStepsForSlide(slide);
    const activeDetail =
      labState.detailIdx >= 0 && slide.details[labState.detailIdx]
        ? slide.details[labState.detailIdx]
        : null;
    const activeAlt =
      labState.altViewIdx >= 0 && slide.altViews && slide.altViews[labState.altViewIdx]
        ? slide.altViews[labState.altViewIdx]
        : null;

    const initialSrc =
      activeDetail && activeDetail.baseImage
        ? activeDetail.baseImage
        : activeAlt
        ? activeAlt.image
        : slide.mainImage;

    const railBHtml =
      labState.variant === "B" ? buildVerticalRailHtml(steps, labState.detailIdx, "is-photo-edge") : "";
    const railCHtml =
      labState.variant === "C" ? buildVerticalRailHtml(steps, labState.detailIdx, "is-slide-left") : "";

    const stepHeaderHtml =
      labState.variant === "A"
        ? buildCarouselHtml(steps, labState.detailIdx)
        : `
          <div id="lab-step-active-title" class="lab-step-active-title">
            <span class="editorial-index-num is-circle">${
              activeDetail ? toFa(labState.detailIdx + 1) : "کل"
            }</span>
            <span>${activeDetail ? activeDetail.title : "نمای کامل مدل"}</span>
          </div>
        `;

    const layoutCls =
      labState.variant === "B"
        ? "has-rail-b"
        : labState.variant === "C"
        ? "has-rail-c"
        : labState.variant === "D"
        ? "has-variant-d"
        : "";

    const root = document.getElementById("lab-root");
    root.innerHTML = `
      <header class="lab-toolbar">
        <div class="lab-toolbar-group" role="tablist" aria-label="انتخاب چیدمان">
          <span class="lab-toolbar-label">چیدمان گام‌ها:</span>
          ${VARIANTS.map(
            (v) => `
            <button
              type="button"
              role="tab"
              aria-selected="${labState.variant === v.id}"
              class="lab-pill-btn ${labState.variant === v.id ? "is-active" : ""}"
              data-variant-btn="${v.id}"
            >${v.label}</button>
          `
          ).join("")}
        </div>

        <div class="lab-toolbar-group" aria-label="مدل‌های نمونه و کنترل گام">
          <span class="lab-toolbar-label">مدل نمونه:</span>
          ${SAMPLE_MODELS.map(
            (m, idx) => `
            <button
              type="button"
              class="lab-pill-btn ${labState.modelIdx === idx ? "is-active" : ""}"
              data-model-btn="${idx}"
            >${m.name}</button>
          `
          ).join("")}
          <span id="lab-step-badge" class="lab-step-badge"></span>
          <button type="button" id="lab-btn-prev" class="lab-pill-btn">→ قبلی</button>
          <button type="button" id="lab-btn-next" class="lab-pill-btn">بعدی ←</button>
        </div>
      </header>

      <div class="lab-stage-shell">
        <header class="stage-header">
          <div class="brand-lockup">
            ${SAHISA_LEAF_SVG}
            ${SAHISA_WORDMARK_SVG}
          </div>
          <div id="lab-stage-counter" class="stage-chapter-label"></div>
        </header>

        <main class="lab-stage-main">
          <div class="lab-garment-layout ${layoutCls}">
            ${railBHtml}

            <div class="lab-visual-column">
              <div id="lab-garment-frame" class="lab-garment-frame ${
                slide.isPortrait23 ? "is-portrait-23" : ""
              }">
                <div id="lab-zoom-layer" class="garment-zoom-layer" style="transform: translate3d(0%, 0%, 0) scale(1);">
                  <img id="lab-main-img" class="garment-main-img" src="${initialSrc}" alt="${slide.name}" />
                </div>

                <div id="lab-macro-layer" class="garment-macro-layer">
                  <img id="lab-macro-img" class="garment-macro-img" alt="" />
                </div>

                <div id="lab-pip-preview" class="lab-pip-preview">
                  <img id="lab-pip-img" src="${initialSrc}" alt="نقشه نمای کل" />
                  <span id="lab-pip-target" class="lab-pip-target"></span>
                </div>
              </div>

              ${
                (slide.altViews || []).length
                  ? `
                <div class="lab-altviews-bar" role="group" aria-label="نماها و رنگ‌های جایگزین">
                  <button
                    type="button"
                    class="lab-altview-chip ${labState.altViewIdx === -1 ? "is-active" : ""}"
                    data-altview-btn="-1"
                  >
                    <span class="lab-altview-dot"></span>
                    <span>نمای اصلی</span>
                  </button>
                  ${slide.altViews
                    .map(
                      (av, idx) => `
                    <button
                      type="button"
                      class="lab-altview-chip ${labState.altViewIdx === idx ? "is-active" : ""}"
                      data-altview-btn="${idx}"
                    >
                      <span class="lab-altview-dot"></span>
                      <span>${av.label}</span>
                    </button>
                  `
                    )
                    .join("")}
                </div>
              `
                  : ""
              }

              ${labState.variant === "D" ? buildThumbStripHtml(steps, labState.detailIdx) : ""}
            </div>

            <section class="lab-info-column" aria-label="مشخصات و توضیحات مدل">
              <div class="lab-info-header">
                <div class="lab-meta-row">
                  <span>${slide.roleTag}</span>
                  ${slide.code ? `<span class="meta-sep">·</span><span>${slide.code}</span>` : ""}
                </div>
                <div class="lab-title-palette-row">
                  <h1 class="lab-garment-title">${slide.name}</h1>
                  <div class="lab-palette-strip">
                    ${(slide.palette || [])
                      .map(
                        (p) => `
                      <span class="swatch-item">
                        <span class="swatch-dot" style="background:${p.hex};"></span>
                        <span>${p.name}</span>
                      </span>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              </div>

              <div class="lab-step-zone">
                ${stepHeaderHtml}
                <div id="lab-step-body-content" class="lab-step-body-content">
                  ${buildStepBodyInnerHtml(slide, activeDetail, activeAlt)}
                </div>
              </div>

              <div class="lab-spec-card">
                <div id="lab-spec-grid" class="lab-spec-grid">
                  ${buildSpecGridHtml(slide, activeDetail)}
                </div>
              </div>
            </section>

            ${railCHtml}
          </div>
        </main>

        <footer class="stage-footer">
          <span class="stage-brand-footer">سهی‌سا</span>
          <div class="stage-progress-track">
            <div id="lab-progress-fill" class="stage-progress-fill"></div>
          </div>
          <span>از تحقیق تا تولید</span>
        </footer>
      </div>
    `;

    wireShellEvents();
    updateMountedLabState(true);
  }

  /* Lightweight state & transform update WITHOUT wiping navigation DOM */
  function updateMountedLabState(immediate) {
    const slide = SAMPLE_MODELS[labState.modelIdx];
    const details = slide.details || [];
    const activeDetail =
      labState.detailIdx >= 0 && details[labState.detailIdx]
        ? details[labState.detailIdx]
        : null;
    const activeAlt =
      labState.altViewIdx >= 0 && slide.altViews && slide.altViews[labState.altViewIdx]
        ? slide.altViews[labState.altViewIdx]
        : null;

    // 1. Update toolbar & progress indicators
    const stepBadge = document.getElementById("lab-step-badge");
    const stageCounter = document.getElementById("lab-stage-counter");
    const progressFill = document.getElementById("lab-progress-fill");
    const btnPrev = document.getElementById("lab-btn-prev");
    const btnNext = document.getElementById("lab-btn-next");

    const stepNumber = labState.detailIdx + 2; // 1 = full view, 2..4 = detail
    const totalSteps = details.length + 1;

    if (stepBadge) {
      stepBadge.textContent = activeDetail
        ? `گام ${toFa(labState.detailIdx + 1)} از ${toFa(details.length)}`
        : "نمای کامل";
    }
    if (stageCounter) {
      stageCounter.textContent = activeDetail
        ? `${slide.name} · گام ${toFa(labState.detailIdx + 1)} از ${toFa(details.length)}`
        : `${slide.name} · نمای کامل`;
    }
    if (progressFill) {
      progressFill.style.width = `${((stepNumber / totalSteps) * 100).toFixed(1)}%`;
    }
    if (btnPrev) btnPrev.disabled = labState.detailIdx <= -1;
    if (btnNext) btnNext.disabled = labState.detailIdx >= details.length - 1;

    // 2. Update optical zoom, baseImage switch, macro crossfade & PiP
    const zoomLayer = document.getElementById("lab-zoom-layer");
    const mainImg = document.getElementById("lab-main-img");
    const macroLayer = document.getElementById("lab-macro-layer");
    const macroImg = document.getElementById("lab-macro-img");
    const pip = document.getElementById("lab-pip-preview");
    const pipImg = document.getElementById("lab-pip-img");
    const pipTarget = document.getElementById("lab-pip-target");

    const targetSrc =
      activeDetail && activeDetail.baseImage
        ? activeDetail.baseImage
        : activeAlt
        ? activeAlt.image
        : slide.mainImage;

    if (mainImg && mainImg.getAttribute("src") !== targetSrc) {
      mainImg.setAttribute("src", targetSrc);
    }
    if (pipImg && pipImg.getAttribute("src") !== targetSrc) {
      pipImg.setAttribute("src", targetSrc);
    }

    if (macroRevealTimer) {
      clearTimeout(macroRevealTimer);
      macroRevealTimer = null;
    }

    const nextTransform = activeDetail
      ? computeZoomTransform(activeDetail)
      : "translate3d(0%, 0%, 0) scale(1)";

    if (zoomLayer) {
      if (immediate) {
        zoomLayer.style.transform = nextTransform;
      } else {
        requestAnimationFrame(() => {
          zoomLayer.style.transform = nextTransform;
        });
      }
    }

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
        revealDecodedMacro(
          macroLayer,
          macroImg,
          nextMacroUrl,
          activeDetail.title,
          immediate || reducedMotion
        );
      }
    }

    if (pip && pipTarget) {
      pip.classList.toggle("is-visible", Boolean(activeDetail));
      if (activeDetail) {
        pipTarget.style.left = `${activeDetail.x}%`;
        pipTarget.style.top = `${activeDetail.y}%`;
      }
    }

    // 3. Update active state in whichever navigation component is mounted (NO DOM destruction)
    document.querySelectorAll("[data-step-target]").forEach((btn) => {
      const targetIdx = Number(btn.dataset.stepTarget);
      const isAct = targetIdx === labState.detailIdx;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-current", isAct ? "step" : "false");
    });

    document.querySelectorAll("[data-altview-btn]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.altviewBtn) === labState.altViewIdx);
    });

    if (labState.variant === "A") {
      const prevArrow = document.getElementById("lab-carousel-prev");
      const nextArrow = document.getElementById("lab-carousel-next");
      if (prevArrow) prevArrow.disabled = labState.detailIdx <= -1;
      if (nextArrow) nextArrow.disabled = labState.detailIdx >= details.length - 1;
      syncCarouselTrackPosition(immediate);
    } else {
      const titleEl = document.getElementById("lab-step-active-title");
      if (titleEl) {
        const badge = activeDetail ? toFa(labState.detailIdx + 1) : "کل";
        const label = activeDetail ? activeDetail.title : "نمای کامل مدل";
        titleEl.innerHTML = `<span class="editorial-index-num is-circle">${badge}</span><span>${label}</span>`;
      }
    }

    // 4. Smoothly update Zone 2 copy & Zone 3 specs inside mounted containers
    const bodyEl = document.getElementById("lab-step-body-content");
    const specGrid = document.getElementById("lab-spec-grid");
    if (stepSwapTimer) {
      clearTimeout(stepSwapTimer);
      stepSwapTimer = null;
    }

    if (immediate || reducedMotion) {
      if (bodyEl) bodyEl.innerHTML = buildStepBodyInnerHtml(slide, activeDetail, activeAlt);
      if (specGrid) specGrid.innerHTML = buildSpecGridHtml(slide, activeDetail);
    } else {
      if (bodyEl) bodyEl.classList.add("is-updating");
      stepSwapTimer = setTimeout(() => {
        if (bodyEl) {
          bodyEl.innerHTML = buildStepBodyInnerHtml(slide, activeDetail, activeAlt);
          bodyEl.classList.remove("is-updating");
        }
        if (specGrid) {
          specGrid.innerHTML = buildSpecGridHtml(slide, activeDetail);
        }
      }, 110);
    }
  }

  function setStep(nextDetailIdx) {
    const slide = SAMPLE_MODELS[labState.modelIdx];
    const maxIdx = (slide.details || []).length - 1;
    const clamped = Math.max(-1, Math.min(maxIdx, nextDetailIdx));
    if (clamped === labState.detailIdx) return;
    labState.detailIdx = clamped;
    updateMountedLabState(false);
  }

  function wireShellEvents() {
    document.querySelectorAll("[data-variant-btn]").forEach((btn) => {
      btn.onclick = () => {
        const nextVar = btn.dataset.variantBtn;
        if (nextVar === labState.variant) return;
        labState.variant = nextVar;
        activeMacroSrc = "";
        mountLabShell();
      };
    });

    document.querySelectorAll("[data-model-btn]").forEach((btn) => {
      btn.onclick = () => {
        const nextModel = Number(btn.dataset.modelBtn);
        if (nextModel === labState.modelIdx) return;
        labState.modelIdx = nextModel;
        labState.detailIdx = -1;
        labState.altViewIdx = -1;
        activeMacroSrc = "";
        mountLabShell();
      };
    });

    document.querySelectorAll("[data-step-target]").forEach((btn) => {
      btn.onclick = () => setStep(Number(btn.dataset.stepTarget));
    });

    document.querySelectorAll("[data-altview-btn]").forEach((btn) => {
      btn.onclick = () => {
        const nextAlt = Number(btn.dataset.altviewBtn);
        labState.altViewIdx = nextAlt;
        labState.detailIdx = -1;
        updateMountedLabState(false);
      };
    });

    const btnPrev = document.getElementById("lab-btn-prev");
    const btnNext = document.getElementById("lab-btn-next");
    if (btnPrev) btnPrev.onclick = () => setStep(labState.detailIdx - 1);
    if (btnNext) btnNext.onclick = () => setStep(labState.detailIdx + 1);

    const carPrev = document.getElementById("lab-carousel-prev");
    const carNext = document.getElementById("lab-carousel-next");
    if (carPrev) carPrev.onclick = () => setStep(labState.detailIdx - 1);
    if (carNext) carNext.onclick = () => setStep(labState.detailIdx + 1);
  }

  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setStep(labState.detailIdx + 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setStep(labState.detailIdx - 1);
    } else if (e.key === "Escape" || e.key.toLowerCase() === "z") {
      e.preventDefault();
      setStep(-1);
    }
  });

  window.addEventListener("resize", () => syncCarouselTrackPosition(true));

  mountLabShell();
})();
