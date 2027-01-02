(function () {
  const DECK = window.SAHISA_DECK;
  const params = new URLSearchParams(window.location.search);
  const mode = params.get("mode") || "presenter"; // presenter | stage | solo

  const toFa = (n) => Number(n).toLocaleString("fa-IR");
  const stripHtmlTags = (str) =>
    String(str || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();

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

  const SAHISA_FULL_LOGO_SVG = `
    <svg class="cover-full-logo-svg" viewBox="0 0 118.54 112.43" role="img" aria-label="سهی‌سا؛ تنها یک لباس نیست">
      <g>
        <path class="logo-sub" d="M32.98,105.6c.07.06.15.1.23.14.08.04.15.05.21.05.04,0,.09-.02.13-.06.04-.04.08-.09.12-.14s.07-.12.11-.19c.03-.07.06-.13.08-.19.02.05.05.11.11.17.05.06.12.12.19.17.07.05.14.1.21.13.07.03.14.05.2.04.05,0,.11-.03.16-.08.05-.06.1-.12.14-.2s.08-.16.11-.24c.03-.08.05-.15.05-.2,0-.05-.03-.11-.08-.18-.05-.07-.12-.13-.19-.2s-.15-.12-.23-.16-.14-.07-.19-.07c-.03,0-.06.03-.11.07-.04.04-.09.09-.13.15s-.09.12-.13.19c-.04.07-.07.14-.1.2-.02-.05-.06-.11-.11-.18-.06-.06-.12-.12-.2-.18-.07-.05-.14-.1-.21-.14-.07-.04-.12-.05-.15-.05-.03,0-.08.04-.14.1-.06.06-.11.13-.17.21-.05.08-.1.16-.14.25-.04.08-.05.16-.05.22,0,.05.02.11.08.18s.11.13.19.19Z"/>
        <path class="logo-sub" d="M46.23,110.02c-.07-.06-.15-.12-.23-.16-.08-.04-.14-.07-.19-.07-.03,0-.06.03-.11.07s-.09.09-.13.15c-.04.06-.09.12-.13.19-.04.07-.07.14-.1.2-.02-.05-.06-.11-.11-.18-.06-.06-.12-.12-.2-.18s-.14-.1-.21-.14c-.07-.04-.12-.05-.15-.05-.03,0-.08.04-.14.1s-.11.13-.17.21c-.05.08-.1.16-.14.25-.04.08-.05.16-.05.22,0,.05.03.11.08.18.05.07.11.13.19.19.07.06.15.1.23.14.08.04.15.05.21.05.04,0,.09-.02.13-.06s.08-.09.12-.14c.04-.06.07-.12.11-.19.03-.07.06-.13.08-.19.02.05.05.11.11.17s.12.12.19.17c.07.05.14.1.21.13.07.03.14.05.2.04.05,0,.11-.03.16-.08.05-.06.1-.12.14-.2.04-.08.08-.16.11-.24.03-.08.05-.15.05-.2,0-.05-.03-.11-.08-.18-.05-.07-.12-.14-.19-.2Z"/>
        <path class="logo-sub" d="M47.84,106.41c-.03-.11-.06-.21-.11-.3s-.1-.15-.16-.18c-.03,0-.06.02-.1.05-.04.03-.07.08-.11.13-.03.05-.07.11-.1.18-.03.07-.06.13-.09.2-.02.06-.04.12-.06.18s-.02.1-.02.12c.01.03.04.08.08.15.04.07.07.14.11.22.03.08.06.15.08.22s.01.12-.01.16c-.02.03-.05.06-.09.08s-.09.05-.17.06c-.07.02-.16.03-.27.04-.11.01-.25.02-.41.02-.29,0-.5-.05-.65-.16-.15-.11-.23-.3-.25-.57,0-.1-.03-.17-.07-.19s-.09-.01-.15.03-.12.12-.19.23c-.06.11-.12.25-.17.42-.07.09-.19.15-.34.19-.16.03-.33.05-.53.05-.16,0-.3-.03-.4-.08s-.18-.11-.24-.18c-.06-.07-.1-.15-.13-.23-.03-.08-.05-.16-.06-.23-.02-.08-.05-.12-.1-.12-.05,0-.1.03-.15.09-.05.06-.1.14-.15.24s-.08.21-.09.34c-.15.08-.3.13-.43.13-.13,0-.25-.02-.35-.08-.1-.05-.17-.14-.22-.24-.05-.11-.07-.23-.06-.38,0-.04-.02-.07-.06-.07-.04,0-.09.02-.15.07-.06.05-.12.12-.18.23-.06.1-.11.24-.16.4-.19.09-.36.14-.49.13-.13,0-.23-.04-.31-.11-.08-.07-.13-.16-.16-.28-.03-.11-.04-.23-.03-.36-.03-.07-.06-.1-.11-.09s-.1.05-.16.12-.12.15-.18.25c-.06.1-.12.2-.17.3-.07.05-.19.09-.37.12-.17.03-.39.04-.65.04,0,0,0,0,0,0,0,0,0,0,0,0-.17,0-.31-.02-.41-.05s-.19-.08-.25-.14c-.06-.06-.1-.12-.13-.2-.02-.07-.04-.15-.05-.23,0-.05-.02-.1-.05-.14-.02-.04-.05-.05-.09-.04-.04.01-.09.06-.15.15-.06.09-.14.23-.23.44-.03.06-.11.12-.24.17-.13.05-.29.1-.48.15-.19.05-.4.09-.63.13s-.46.07-.7.1c-.24.03-.46.05-.68.06-.22.01-.42.02-.59.02-.33,0-.64,0-.95-.02-.3-.01-.59-.04-.84-.09-.26-.05-.49-.11-.69-.2-.2-.09-.37-.2-.5-.35s-.21-.33-.24-.54c-.03-.21-.01-.47.06-.77,0-.07-.01-.11-.06-.11-.05,0-.1.03-.15.09-.08.12-.16.28-.22.47-.07.2-.11.4-.12.63-.01.27.03.51.12.71.09.2.21.37.37.51.16.14.34.25.56.33.21.08.44.15.68.19.24.04.48.07.73.08.25.01.49.01.71,0,.26,0,.52-.02.78-.04.26-.02.51-.05.75-.08s.47-.07.68-.11c.21-.04.41-.08.58-.12.17-.04.32-.08.45-.12.13-.04.22-.08.29-.11.05-.02.1-.06.14-.1s.08-.08.11-.13c.03-.04.06-.09.09-.13.03-.04.05-.08.07-.1.03.06.07.13.12.2.05.07.12.14.22.21.09.06.22.12.37.16s.34.06.57.05c0,0,0,0,0,0,0,0,0,0,0,0,.14,0,.29-.02.43-.05.14-.03.26-.08.35-.14.07-.06.13-.12.18-.19.04-.07.08-.13.11-.19.02.14.07.26.16.36.09.1.21.17.35.19s.31,0,.5-.07c.19-.07.4-.21.62-.41.02.11.06.21.12.28.06.07.14.12.23.15.09.03.2.04.31.03.11-.01.23-.04.35-.08.12-.04.23-.11.35-.19.11-.08.22-.17.31-.28.07.12.14.22.23.29.09.08.19.14.29.19.1.05.21.08.32.09.11.02.22.03.33.03.08,0,.17-.01.27-.04s.19-.07.29-.12.18-.12.27-.19c.08-.07.15-.16.21-.25.06.13.14.23.23.31.09.08.2.14.32.19.12.05.24.08.37.09.13.02.27.02.4.02.27,0,.5-.04.69-.13s.34-.21.46-.36c.12-.15.21-.33.27-.54.06-.21.09-.44.09-.68,0-.05,0-.13-.02-.24-.01-.1-.03-.21-.06-.32Z"/>
        <path class="logo-sub" d="M46.91,104.9c.07.06.15.1.23.14.08.04.15.05.21.05.05,0,.1-.03.15-.08s.1-.12.15-.2c.05-.08.08-.15.12-.23.03-.08.05-.15.06-.2,0-.05-.03-.11-.08-.18-.05-.07-.12-.14-.19-.2-.07-.06-.15-.12-.23-.16-.08-.04-.14-.07-.19-.07-.03,0-.08.04-.14.1s-.11.13-.17.21c-.05.08-.1.16-.14.25-.04.08-.05.16-.05.22,0,.05.03.11.08.18.05.07.11.13.19.19Z"/>
        <path class="logo-sub" d="M57.71,106.69c0-.07-.02-.14-.03-.2-.01-.06-.02-.1-.04-.12-.01-.02-.03-.03-.07-.03-.03,0-.08.02-.12.06s-.1.1-.16.19c-.06.08-.12.2-.19.35,0,.02,0,.06,0,.1,0,.04.02.09.03.14.01.05.03.11.04.18.02.06.03.13.04.19-.05.04-.13.07-.22.09s-.19,0-.29-.02c-.1-.03-.19-.09-.27-.17-.08-.08-.14-.21-.17-.37-.02-.05-.04-.08-.08-.09-.04,0-.08.01-.12.05-.04.04-.09.11-.14.2s-.09.2-.13.34c-.07.03-.14.06-.22.08s-.17.03-.25.04c-.08,0-.17,0-.25-.02-.08-.02-.15-.04-.21-.09-.04-.02-.09-.05-.13-.09-.04-.04-.09-.08-.13-.13-.04-.04-.08-.09-.11-.13-.03-.04-.06-.07-.09-.1-.03-.02-.06-.01-.1.01-.04.02-.07.06-.11.12-.04.05-.08.11-.11.18-.04.07-.07.14-.1.21-.03.07-.05.14-.07.2-.02.06-.03.11-.03.15.01.03.03.07.06.12.03.05.06.1.09.15s.07.11.09.17.05.11.06.15c.02.1.05.21.07.32.02.11.05.23.06.34.02.11.03.23.04.34,0,.11.01.22,0,.31-.02.17-.09.33-.19.48s-.24.28-.4.4c-.16.12-.34.22-.54.32-.2.09-.41.17-.62.23-.21.06-.42.1-.64.13-.21.02-.41.03-.59.02-.35-.03-.64-.12-.87-.25-.23-.13-.4-.29-.53-.48s-.21-.4-.25-.62c-.04-.23-.04-.46-.02-.68.03-.23.08-.45.16-.65s.17-.39.27-.54c.02-.04.02-.07.02-.11,0-.04-.01-.07-.03-.09-.02-.02-.05-.03-.08-.02-.04,0-.08.03-.13.08-.12.12-.23.26-.34.44s-.19.37-.26.59c-.07.22-.12.44-.16.68-.03.24-.04.48-.02.71s.08.46.16.68c.08.22.21.41.37.58s.37.31.62.42c.25.11.55.18.9.2.36,0,.73-.03,1.09-.11.37-.08.72-.21,1.04-.39s.62-.41.88-.7c.26-.29.45-.64.59-1.05.03-.11.06-.23.09-.36.02-.13.04-.27.06-.4.02-.14.03-.28.04-.42.01-.14.02-.28.04-.42.1,0,.19-.01.28-.04s.18-.06.27-.09.17-.08.25-.13c.08-.05.15-.1.22-.14.11.09.23.15.36.19.13.03.25.04.37.03.12-.01.24-.05.35-.12.11-.06.21-.15.3-.27.09-.11.16-.25.21-.41.05-.16.08-.34.09-.54,0-.03,0-.08,0-.15,0-.07-.01-.14-.02-.21Z"/>
        <path class="logo-sub" d="M61.56,109.45c-.07-.06-.15-.12-.23-.16-.08-.04-.14-.07-.19-.07-.03,0-.08.04-.14.1-.06.06-.11.13-.17.21-.05.08-.1.16-.14.25-.04.08-.05.16-.05.22,0,.05.02.11.08.18s.11.13.19.19c.07.06.15.1.23.14.08.04.15.05.21.05.05,0,.1-.03.15-.08.05-.06.1-.12.15-.2s.08-.15.12-.23c.03-.08.05-.15.06-.2,0-.05-.03-.11-.08-.18-.05-.07-.12-.14-.19-.2Z"/>
        <path class="logo-sub" d="M63.48,103.51c-.02-.39-.03-.76-.05-1.09s-.02-.64-.03-.91c0-.27,0-.48.01-.65,0-.09-.03-.14-.08-.15s-.11.02-.18.08c-.07.06-.16.14-.25.25-.09.11-.19.23-.28.36-.09.13-.19.27-.28.42-.09.14-.17.28-.24.41s-.13.24-.17.34-.06.17-.06.22c.01.07.04.1.08.1.04,0,.08-.02.14-.05.05-.04.11-.08.17-.14s.12-.1.18-.15c.06-.04.11-.07.16-.09.05-.02.08,0,.1.04.03.21.06.46.09.73.03.27.07.56.1.86.03.3.06.6.1.91s.06.6.08.87c.02.28.04.53.06.76.01.23.02.42.02.58-.02.09-.05.17-.09.23-.05.06-.1.12-.17.16-.06.04-.14.07-.22.09s-.16.03-.25.03c-.29,0-.5-.05-.65-.16-.15-.11-.23-.3-.25-.57,0-.1-.03-.17-.07-.19s-.09-.01-.15.03-.12.12-.19.23c-.06.11-.12.25-.17.42-.07.09-.19.15-.34.19-.16.03-.33.05-.53.05-.17,0-.3-.03-.4-.09s-.18-.14-.24-.25c-.06-.11-.09-.23-.11-.38-.02-.15-.03-.31-.03-.5,0-.18,0-.38.01-.59,0-.21.01-.43.01-.66,0-.31,0-.6,0-.87,0-.27-.01-.52-.02-.76,0-.24-.02-.47-.03-.7-.01-.23-.03-.46-.05-.7-.02-.24-.04-.49-.06-.75-.02-.26-.04-.54-.07-.85-.03-.06-.08-.07-.14-.02-.06.05-.12.13-.18.25-.06.12-.1.26-.14.42-.04.16-.05.32-.03.48.03.31.06.62.09.94s.05.65.07.99.03.7.04,1.07,0,.77,0,1.2c0,.22,0,.44,0,.65s0,.42.01.62c.01.2.04.39.08.56.04.17.11.32.2.45.09.13.22.23.38.3.16.07.37.11.62.11.08,0,.17-.01.27-.04s.19-.07.29-.12.18-.12.27-.19c.08-.07.15-.16.21-.25.06.13.14.23.23.31.09.08.2.14.32.19.12.05.24.08.37.09.13.02.27.02.4.02.19,0,.36-.04.49-.13.14-.09.25-.2.34-.34.09-.14.16-.3.2-.47.04-.17.07-.35.08-.52.01-.4.02-.81.01-1.23s-.01-.84-.03-1.26c-.01-.41-.03-.82-.04-1.21Z"/>
        <path class="logo-sub" d="M78.09,99.75c-.19.08-.41.17-.68.27-.26.1-.54.22-.85.34-.3.12-.62.25-.96.38l-1,.4c-.33.13-.66.26-.98.39-.32.13-.62.25-.9.37s-.53.22-.75.31-.4.17-.53.24c-.12.05-.24.13-.35.25-.11.12-.21.26-.3.42-.08.16-.15.32-.19.5-.04.17-.05.34-.03.5.02.1.07.22.14.34s.16.26.26.4.21.28.34.43.24.3.37.44c.12.15.24.29.36.44.12.14.22.28.31.41.09.13.17.25.23.37.06.11.09.21.1.3-.03.11-.11.21-.23.3-.12.09-.28.18-.47.26s-.4.15-.64.21c-.24.06-.49.11-.74.16-.26.04-.51.08-.77.1-.26.02-.5.04-.73.04-.34,0-.68,0-1-.02-.33-.02-.64-.06-.92-.12-.29-.06-.55-.14-.78-.24-.23-.1-.42-.23-.57-.39-.15-.16-.24-.35-.29-.57s-.03-.48.05-.78c0-.03,0-.06-.03-.08s-.04-.03-.06-.03c-.03,0-.05,0-.08.02s-.06.04-.08.07c-.04.06-.08.13-.12.21-.04.08-.08.17-.11.27-.03.1-.06.2-.09.31-.02.11-.04.22-.05.33-.01.27.03.51.12.72s.22.39.39.54c.17.15.37.28.6.39s.48.19.76.25c.27.06.56.11.85.13.3.02.6.03.9.03.18,0,.4-.01.66-.03.25-.02.52-.05.81-.09.28-.04.57-.09.86-.15.29-.06.56-.13.81-.2.25-.08.47-.16.66-.26s.33-.2.42-.31c.06-.08.11-.18.16-.29s.09-.23.13-.34c.04-.11.07-.22.09-.32.03-.1.04-.18.06-.23.11.15.21.3.3.43.09.14.18.26.26.38.09.11.18.22.28.31.1.09.21.17.35.24.13.06.29.11.47.15s.4.05.65.05c0,0,0-.01,0-.02,0,0,0,.01,0,.02.27,0,.5-.04.69-.13.19-.09.34-.21.46-.36.12-.15.21-.33.26-.54.06-.21.09-.44.09-.68,0-.05,0-.13-.02-.24-.01-.1-.03-.21-.06-.32-.03-.11-.06-.21-.1-.3s-.1-.15-.16-.18c-.03,0-.06.02-.1.05-.04.03-.07.08-.1.13-.03.05-.07.11-.1.18-.03.07-.06.13-.09.2-.02.06-.04.12-.06.18s-.02.1-.02.12c.01.03.04.08.08.15.04.07.07.14.11.22.03.08.06.15.08.22.02.07.01.12-.01.16-.02.03-.05.06-.09.08-.04.02-.09.05-.17.06-.07.02-.16.03-.27.04-.11.01-.25.02-.41.02,0,0,0,0,0,.01,0,0,0,0,0-.01h-.19c-.16-.01-.31-.04-.44-.1-.14-.06-.26-.13-.38-.22-.12-.09-.22-.19-.32-.31s-.18-.24-.26-.37c-.14-.23-.3-.45-.46-.66-.17-.21-.34-.41-.51-.59s-.34-.36-.5-.52c-.17-.16-.32-.31-.46-.44-.14-.13-.26-.25-.37-.36-.1-.11-.18-.2-.23-.28-.03-.04-.05-.1-.05-.18,0-.07,0-.15.03-.23.02-.08.06-.15.11-.21s.1-.11.17-.14c.12-.06.28-.13.47-.22s.41-.18.66-.29.51-.22.79-.34c.28-.12.56-.24.85-.36.29-.12.58-.24.87-.36.29-.12.57-.23.83-.34.26-.11.51-.21.73-.29.23-.09.42-.16.58-.22.13-.09.26-.19.38-.31.12-.12.22-.22.29-.32.07-.1.11-.18.11-.25s-.05-.09-.15-.07Z"/>
        <path class="logo-sub" d="M77.69,109.44c-.07-.06-.15-.12-.23-.16-.08-.04-.14-.07-.19-.07-.03,0-.06.03-.11.07s-.09.09-.13.15c-.04.06-.09.12-.13.19-.04.07-.07.14-.1.2-.02-.05-.06-.11-.11-.18-.06-.06-.12-.12-.2-.18s-.14-.1-.21-.14-.12-.05-.15-.05c-.03,0-.08.04-.14.1-.06.06-.11.13-.17.21s-.1.16-.14.25c-.04.08-.05.16-.05.22,0,.05.02.11.08.18.05.07.11.13.19.19.07.06.15.1.23.14s.15.05.21.05c.04,0,.09-.02.13-.06s.08-.09.12-.14c.04-.06.07-.12.11-.19.03-.07.06-.13.08-.19.02.05.05.11.11.17s.12.12.19.17c.07.05.14.1.21.13.07.03.14.05.2.04.05,0,.11-.03.16-.08.05-.06.1-.12.14-.2.04-.08.08-.16.11-.24.03-.08.05-.15.05-.2,0-.05-.03-.11-.08-.18-.05-.07-.12-.13-.19-.2Z"/>
        <path class="logo-sub" d="M84.79,105.25c.07.06.15.1.23.14.08.04.15.05.21.05.05,0,.1-.03.15-.08.05-.06.1-.12.15-.2.05-.08.08-.15.12-.23.03-.08.05-.15.06-.2,0-.05-.03-.11-.08-.18-.05-.07-.12-.14-.19-.2-.07-.06-.15-.12-.23-.16-.08-.04-.14-.07-.19-.07-.03,0-.08.04-.14.1-.06.06-.11.13-.17.21-.05.08-.1.16-.14.25-.04.08-.05.16-.05.22,0,.05.02.11.08.18.05.07.11.13.19.19Z"/>
        <path class="logo-sub" d="M87.77,106.41c-.03-.11-.06-.21-.1-.3s-.1-.15-.16-.18c-.03,0-.06.02-.1.05-.04.03-.07.08-.1.13-.03.05-.07.11-.1.18-.03.07-.06.13-.09.2-.02.06-.04.12-.06.18s-.02.1-.02.12c.01.03.04.08.08.15.04.07.07.14.11.22.03.08.06.15.08.22.02.07.01.12-.01.16-.02.03-.05.06-.09.08-.04.02-.09.05-.17.06-.07.02-.16.03-.27.04-.11.01-.25.02-.41.02,0,0,0,.01-.01.02,0,0,0-.01,0-.02-.29,0-.5-.05-.65-.16-.15-.11-.23-.3-.25-.57,0-.1-.03-.17-.07-.19s-.09-.01-.15.03-.12.12-.19.23c-.06.11-.12.25-.17.42-.07.09-.19.15-.34.19-.16.03-.33.05-.53.05h-.6c-.19,0-.38-.02-.58-.05.18-.23.32-.42.43-.59.11-.16.17-.3.19-.4.01-.04.03-.1.05-.19s.04-.19.05-.31c.01-.11.02-.23.03-.35,0-.12,0-.23,0-.33,0-.1-.02-.18-.05-.23-.03-.06-.07-.08-.12-.07-.21.07-.42.18-.63.35s-.42.36-.62.59c-.2.23-.39.47-.58.74-.18.27-.35.53-.49.8-.11.02-.21.03-.3.04-.09,0-.2.01-.33.01,0,0,0,0,0,0t0,0c-.17,0-.3-.03-.4-.09s-.18-.14-.24-.25c-.06-.11-.09-.23-.11-.38-.02-.15-.03-.31-.03-.5,0-.18,0-.38.01-.59,0-.21.01-.43.01-.66,0-.31,0-.6,0-.87,0-.27-.01-.52-.02-.76,0-.24-.02-.47-.03-.7-.01-.23-.03-.46-.05-.7-.02-.24-.04-.49-.06-.75-.02-.26-.04-.54-.07-.85-.03-.06-.08-.07-.14-.02-.06.05-.12.13-.18.25-.06.12-.1.26-.14.42-.04.16-.05.32-.03.48.03.31.06.62.09.94s.05.65.07.99.03.7.04,1.07,0,.77,0,1.2c0,.22,0,.44,0,.65s0,.42.01.62c.01.2.04.39.08.56.04.17.11.32.2.45.09.13.22.23.38.3.16.07.37.11.62.11,0,0,0,0,0,0,0,0,0,0,0,0,.05,0,.1,0,.14,0,.04,0,.08,0,.12,0s.08,0,.12-.01c.04,0,.09,0,.14-.02.03.34.09.61.19.83.1.22.22.39.37.53s.31.23.48.29c.18.06.35.1.53.12.16.03.33.03.5,0,.17-.03.33-.09.47-.19.14-.1.26-.23.34-.4.09-.17.13-.38.13-.63,0-.07-.02-.13-.06-.19-.04-.05-.08-.1-.14-.15-.05-.04-.11-.08-.16-.12-.06-.04-.1-.07-.14-.1,0,0,.03.01.06.02s.08,0,.13,0c.05,0,.1,0,.16,0h.17s0,0,0,0c.08,0,.16-.01.26-.04.1-.03.19-.07.29-.12s.18-.12.27-.19c.08-.07.15-.16.21-.25.06.13.14.23.23.31.09.08.2.14.32.19.12.05.24.08.37.09.13.02.27.02.4.02,0,0,0-.01,0-.02,0,0,0,.01.01.02.27,0,.5-.04.69-.13.19-.09.34-.21.46-.36.12-.15.21-.33.26-.54.06-.21.09-.44.09-.68,0-.05,0-.13-.02-.24-.01-.1-.03-.21-.06-.32ZM81.46,107.64c.07-.13.14-.25.23-.39.09-.13.18-.26.27-.37s.19-.23.29-.33c.1-.1.19-.18.27-.23.08-.06.16-.1.23-.11.07-.01.12,0,.15.06.03.09.06.2.06.33s0,.26-.01.39c-.03.11-.11.2-.23.28-.12.08-.25.14-.4.19-.15.05-.3.09-.46.12-.16.03-.29.05-.4.07ZM83.51,109.47c-.06.07-.14.13-.26.16-.12.03-.25.04-.39.03-.14-.01-.29-.04-.44-.09s-.29-.12-.42-.2c-.13-.08-.24-.19-.33-.31s-.14-.25-.16-.4c.1,0,.22,0,.36.03.14.02.28.04.43.08.15.03.29.07.44.12s.27.1.39.16.21.12.28.2c.07.07.11.15.12.23Z"/>
        <path class="logo-sub" d="M88.34,103.86c-.05-.07-.12-.13-.19-.2s-.15-.12-.23-.16c-.08-.04-.14-.07-.19-.07-.03,0-.06.03-.11.07s-.09.09-.13.15c-.04.06-.09.12-.13.19-.04.07-.07.14-.1.2-.02-.05-.06-.11-.11-.18-.06-.06-.12-.12-.2-.18-.07-.05-.14-.1-.21-.14s-.12-.05-.15-.05c-.03,0-.08.04-.14.1-.06.06-.11.13-.17.21-.05.08-.1.16-.14.25-.04.08-.05.16-.05.22,0,.05.02.11.08.18.05.07.11.13.19.19.07.06.15.1.23.14.08.04.15.05.21.05.04,0,.09-.02.13-.06.04-.04.08-.09.12-.14.04-.06.07-.12.11-.19.03-.07.06-.13.08-.19.02.05.05.11.11.17s.12.12.19.17c.07.05.14.1.21.13.07.03.14.05.2.04.05,0,.11-.03.16-.08.05-.06.1-.12.14-.2.04-.08.08-.16.11-.24.03-.08.05-.15.05-.2,0-.05-.03-.11-.08-.18Z"/>
      </g>
      <g>
        <path class="logo-word" d="M36.73,75.07c.74,1.74,1.23,3.43,1.46,5.07-.15.13-.38.23-.69.31-.31.08-.61.12-.92.12-.62,0-1.29-.18-2.04-.54-.74-.36-1.26-.81-1.54-1.34l1.08-3.96h-3.27c-.26,1.23-.67,2.29-1.23,3.17-.56.88-1.28,1.59-2.15,2.11-.87.53-1.88.79-3.04.79-.26,0-.6-.04-1.04-.13-.44-.09-.81-.23-1.13-.42-.32-.19-.48-.42-.48-.67,0-.36.18-.99.54-1.9.36-.91.65-1.66.88-2.25l.15-.46h-3c-1.02,2.64-2.32,4.25-3.88,4.84-1.08.36-2.24.54-3.5.54h-3.96c-.74-.03-1.47-.1-2.19-.23-.72-.13-1.31-.33-1.79-.6-.47-.27-.71-.65-.71-1.13.08-4.58.12-9.21.12-13.87,0-1.2-.15-2.51-.46-3.92l-3.96,1.88c.28,1.05.46,2.08.54,3.09.08,1.01.12,2.02.12,3.02v8.76c0,.56.01,1.14.04,1.73.38,4.71,2.89,7.07,7.53,7.07h2.8c.9,0,1.81-.04,2.75-.12.93-.08,1.86-.28,2.77-.6.91-.32,1.59-.71,2.06-1.17.15.64.68,1.19,1.58,1.65.9.46,1.75.69,2.57.69,1.43,0,2.85-.27,4.25-.81,1.4-.54,2.56-1.27,3.48-2.19.67.61,1.7,1.22,3.11,1.83,1.41.6,2.6.9,3.57.9.84,0,1.54-.28,2.09-.83.55-.55.99-1.22,1.33-2,.33-.78.57-1.58.71-2.4.14-.82.21-1.54.21-2.15,0-2.05-.51-4.33-1.54-6.84l-3.23,2.96Z"/>
        <polygon class="logo-word" points="112.74 64.7 104.21 68.81 103.94 70.96 112.43 66.85 112.74 64.7"/>
        <path class="logo-word" d="M117,72.11l-3.23,2.96c.74,1.74,1.23,3.43,1.46,5.07-.15.13-.39.23-.69.31-.31.07-.61.11-.92.11-.62,0-1.29-.18-2.04-.54-.74-.36-1.25-.81-1.53-1.35l1.07-3.95h-3.27c-.26,1.23-.67,2.28-1.23,3.17-.56.88-1.28,1.59-2.15,2.11-.87.53-1.88.79-3.04.79-.25,0-.6-.05-1.03-.14-.44-.09-.82-.23-1.14-.43-.32-.19-.48-.41-.48-.67,0-.36.18-.99.54-1.9.36-.91.65-1.66.89-2.25l.15-.46h-3c-1.03,2.64-2.32,4.25-3.88,4.84-1.08.36-3.65.84-4.91.84.02-.24.04-.62.04-.88,0-1.85-.55-3.51-1.65-5-1.1-1.48-2.43-2.77-4-3.86-1.56-1.09-3.1-2-4.63-2.73-1.52-.73-2.85-1.32-3.98-1.78l-2.31,5.42,1.81.73c-.79.59-1.58,1.54-2.36,2.84-.78,1.31-1.17,2.61-1.17,3.92,0,.46.06,1.2.11,1.43l-15.04-.39-1.65,5.46c1.49.11,3.26.38,5.3.83.21.05.42.1.62.14,1.69.42,2.77.91,3.23,1.49-1.05.79-2.44,1.45-4.17,1.96-1.73.51-3.33.77-4.79.77-1.77,0-3.21-.41-4.32-1.23-1.11-.82-1.67-2.17-1.67-4.03,0-1.41.25-2.81.77-4.21.51-1.4,1.17-2.85,1.96-4.36l-3.11-.39c-.89,1.79-1.64,3.61-2.24,5.46-.6,1.85-.9,3.73-.9,5.65,0,2.87.86,5.08,2.59,6.65,1.73,1.56,3.99,2.34,6.78,2.34,1.97,0,3.96-.4,5.96-1.21,2-.81,3.67-1.96,5.03-3.48.36-.43.78-1.04,1.25-1.81s.71-1.41.71-1.92c0-.59-.19-1.07-.57-1.44-.39-.37-.92-.66-1.61-.86h5.85c2.35,0,4.4-.17,6.03-.88.97.36,2.05.49,3.21.66,3.68.53,8.42.22,8.42.22.89,0,1.81-.04,2.75-.11.93-.08,1.85-.28,2.77-.6.91-.32,1.59-.71,2.06-1.17.15.64.68,1.19,1.57,1.65.9.46,1.75.69,2.57.69,1.43,0,2.85-.27,4.25-.81,1.39-.54,2.56-1.27,3.48-2.19.67.62,1.71,1.23,3.11,1.83,1.41.6,2.6.9,3.57.9.85,0,1.54-.28,2.1-.83.55-.55.99-1.21,1.32-1.99.33-.78.57-1.58.71-2.4.14-.82.21-1.54.21-2.15,0-2.05-.51-4.33-1.54-6.84ZM74.48,76.07c.64-.84,1.24-1.27,1.81-1.27.62,0,1.19.32,1.71.96.53.64.79,1.27.79,1.88,0,.36-.26.82-.79,1.4-.52.57-.98.86-1.36.86-.43,0-1.06-.18-1.88-.56s-1.23-.76-1.23-1.17c0-.57.32-1.27.96-2.12ZM81.4,75.76c.1.08.53.42,1.29,1.02.75.6,1.42,1.25,2,1.96.53.64.82,1.24.85,1.77-.73.13-1.62.23-2.64.22-.84-.01-1.59-.1-2.22-.22.34-.62.87-1.71.87-3.13,0-.77-.05-1.31-.15-1.62Z"/>
      </g>
      <path class="logo-leaf" d="M73.96,1.77c.24-.54.25-1.16-.13-1.77-28.2,0-45.11,47.69-21.92,54.82,1.73.53,3.64.78,5.49.86v5.1h3.49v-5.11c2.18-.12,4.17-.42,5.5-.84,12.31-3.9,11.1-18.84,11.1-21.4,0-10.13-11.14-14.87-3.53-31.65Z"/>
      <path class="logo-leaf" d="M79.44,1.41h-.2V.19h-.45v-.19h1.11v.19h-.45v1.22ZM80.94,1.1h-.03l-.5-.77v1.08h-.2V0h.22l.51.78.5-.78h.21v1.41h-.2V.33l-.51.77Z"/>
    </svg>
  `;

  function preloadAllImages() {
    const priorityUrls = new Set();
    const firstSlide = DECK.slides[0];
    if (firstSlide && firstSlide.heroImage) priorityUrls.add(firstSlide.heroImage);
    (firstSlide?.collageImages || []).forEach((item) => {
      if (item && item.image) priorityUrls.add(item.image);
    });
    priorityUrls.forEach((url) => {
      const img = new Image();
      img.fetchPriority = "high";
      img.src = url;
    });

    setTimeout(() => {
      const urls = new Set();
      DECK.slides.forEach((s) => {
        [s.heroImage, s.image, s.mainImage].forEach((u) => u && urls.add(u));
        (s.collageImages || []).forEach((ci) => ci && ci.image && urls.add(ci.image));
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
        label: stripHtmlTags(slide.title || slide.chapter),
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

  try {
    const resumeRaw = sessionStorage.getItem("sahisa-resume-step");
    if (resumeRaw !== null) {
      sessionStorage.removeItem("sahisa-resume-step");
      const resumeIdx = Number(resumeRaw);
      if (Number.isInteger(resumeIdx) && resumeIdx >= 0 && resumeIdx < timeline.length) {
        const resumeItem = timeline[resumeIdx];
        state.stepIdx = resumeIdx;
        state.slideIdx = resumeItem.slideIdx;
        state.detailIdx = resumeItem.detailIdx;
        state.altViewIdx = resumeItem.altViewIdx;
        state.phase = resumeItem.phase;
      }
    }
  } catch (_) {}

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
  let stepSwapTimer = null;
  let hintDismissed = false;
  let hintAutoHideTimer = null;
  let coverCollageTimer = null;
  let lastHandledVideoCmdId = "";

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
    if (mode === "solo" || mode === "stage") {
      executeVideoCommand(cmd);
      return;
    }
    const cmdId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const payload = { type: "VIDEO_CMD", cmd, cmdId, ts: Date.now() };
    postMessageDual(null, payload);
    try {
      localStorage.setItem(LS_SYNC_KEY + "-vcmd", JSON.stringify(payload));
    } catch (_) {}
  }

  function isSameSyncState(a, b) {
    return Boolean(
      a &&
        b &&
        a.stepIdx === b.stepIdx &&
        a.slideIdx === b.slideIdx &&
        a.detailIdx === b.detailIdx &&
        a.altViewIdx === b.altViewIdx &&
        a.phase === b.phase &&
        a.blankStage === b.blankStage
    );
  }

  function applyState(nextState, shouldBroadcast = true) {
    const prevSlideIdx = state.slideIdx;
    state = { ...state, ...nextState };
    if (prevSlideIdx !== state.slideIdx) {
      lastCalibration = null;
      stageVideoStatus = "آماده پخش";
    }
    render();
    if (shouldBroadcast) {
      if (mode === "presenter") {
        broadcastState();
      } else if (mode === "stage") {
        const payload = { type: "STAGE_STATE_SYNC", state, ts: Date.now() };
        postMessageDual(null, payload);
        try {
          localStorage.setItem(LS_SYNC_KEY + "-stage", JSON.stringify(payload));
        } catch (_) {}
      }
    }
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
    if (
      currentSlide &&
      currentSlide.type === "garment" &&
      (state.detailIdx >= 0 || state.altViewIdx >= 0)
    ) {
      jumpToSlide(state.slideIdx, -1, -1);
      return true;
    }
    return false;
  }

  function toggleBlankStage() {
    applyState({ blankStage: !state.blankStage });
  }

  function switchViewMode(nextMode) {
    try {
      sessionStorage.setItem("sahisa-resume-step", String(state.stepIdx));
    } catch (_) {}
    window.location.search = `?mode=${nextMode}`;
  }

  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        return document.exitFullscreen?.().catch(() => {});
      }
      return document.documentElement.requestFullscreen?.().catch(() => {});
    } catch (_) {}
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
      if (isSameSyncState(msg.state, state)) return;
      applyState(msg.state, false);
    } else if (msg.type === "STAGE_STATE_SYNC" && mode === "presenter") {
      if (isSameSyncState(msg.state, state)) return;
      applyState(msg.state, false);
    } else if (msg.type === "STAGE_JUMP" && mode === "presenter") {
      jumpToSlide(msg.slideIdx, msg.detailIdx, -1);
    } else if (msg.type === "VIDEO_CMD" && mode === "stage") {
      if (msg.cmdId && msg.cmdId === lastHandledVideoCmdId) return;
      if (msg.cmdId) lastHandledVideoCmdId = msg.cmdId;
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
        if (parsed.type === "STATE_SYNC" && !isSameSyncState(parsed.state, state)) {
          applyState(parsed.state, false);
        }
      } catch (_) {}
    } else if (ev.key === LS_SYNC_KEY + "-stage" && ev.newValue && mode === "presenter") {
      try {
        const parsed = JSON.parse(ev.newValue);
        if (parsed.type === "STAGE_STATE_SYNC" && !isSameSyncState(parsed.state, state)) {
          applyState(parsed.state, false);
        }
      } catch (_) {}
    } else if (ev.key === LS_SYNC_KEY + "-vcmd" && ev.newValue && mode === "stage") {
      try {
        const parsed = JSON.parse(ev.newValue);
        if (parsed.type === "VIDEO_CMD") handleIncomingSync(parsed, null);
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

  window.addEventListener(
    "keydown",
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const targetEl = e.target;
      const inEditable =
        targetEl && targetEl.closest && targetEl.closest("input, textarea, select, [contenteditable]");
      if (inEditable) return;
      const onActionControl = targetEl && targetEl.closest && targetEl.closest("button, a");
      if ((e.key === " " || e.key === "Enter") && onActionControl) return;

      const keyLower = (e.key || "").toLowerCase();
      const code = e.code || "";
      const curSlide = DECK.slides[state.slideIdx];
      const canStageArrowVertical =
        (mode === "stage" || mode === "solo") &&
        document.documentElement.scrollHeight <= window.innerHeight + 4;

      if (
        ["ArrowLeft", "PageDown", " ", "Enter"].includes(e.key) ||
        (canStageArrowVertical && e.key === "ArrowDown")
      ) {
        e.preventDefault();
        nextStep();
      } else if (
        ["ArrowRight", "PageUp"].includes(e.key) ||
        (canStageArrowVertical && e.key === "ArrowUp")
      ) {
        e.preventDefault();
        prevStep();
      } else if (e.key === "Escape" || code === "KeyZ" || keyLower === "z") {
        if (zoomOutCurrent() || code === "KeyZ" || keyLower === "z") {
          e.preventDefault();
        }
      } else if (code === "KeyB" || keyLower === "b") {
        e.preventDefault();
        toggleBlankStage();
      } else if ((mode === "stage" || mode === "solo") && (code === "KeyF" || keyLower === "f")) {
        e.preventDefault();
        toggleFullscreen();
      } else if (curSlide && curSlide.type === "video" && (code === "KeyP" || keyLower === "p")) {
        e.preventDefault();
        sendVideoCommand("toggle");
      } else if (curSlide && curSlide.type === "video" && (code === "KeyR" || keyLower === "r")) {
        e.preventDefault();
        sendVideoCommand("restart");
      } else if (curSlide && curSlide.type === "video" && (code === "KeyM" || keyLower === "m")) {
        e.preventDefault();
        sendVideoCommand("mute");
      }
    },
    true
  );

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

  function getGarmentSteps(slide) {
    return [
      {
        detailIdx: -1,
        numLabel: "کل",
        fullTitle: "نمای کامل مدل",
      },
      ...(slide.details || []).map((d, idx) => ({
        detailIdx: idx,
        numLabel: toFa(idx + 1),
        fullTitle: d.title,
      })),
    ];
  }

  function buildGarmentCarouselHtml(steps, activeDetailIdx) {
    return `
      <div class="garment-carousel-shell" role="region" aria-label="کاروسل گام‌های مدل">
        <button type="button" id="stage-carousel-prev" class="garment-carousel-arrow" aria-label="گام قبلی" ${
          activeDetailIdx <= -1 ? "disabled" : ""
        }>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div id="stage-carousel-viewport" class="garment-carousel-viewport">
          <div id="stage-carousel-track" class="garment-carousel-track">
            ${steps
              .map(
                (st) => `
              <button
                type="button"
                class="garment-carousel-item ${st.detailIdx === activeDetailIdx ? "is-active" : ""}"
                data-step-target="${st.detailIdx}"
                aria-current="${st.detailIdx === activeDetailIdx ? "step" : "false"}"
              >
                <span class="editorial-index-num is-circle">${st.numLabel}</span>
                <span class="garment-carousel-title">${st.fullTitle}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
        <button type="button" id="stage-carousel-next" class="garment-carousel-arrow" aria-label="گام بعدی" ${
          activeDetailIdx >= steps.length - 2 ? "disabled" : ""
        }>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    `;
  }

  function buildGarmentMetaRowHtml(slide, activeAlt) {
    return `
      <span>${slide.roleTag}</span>
      ${slide.code ? `<span class="meta-sep">·</span><span>${slide.code}</span>` : ""}
      ${activeAlt ? `<span class="meta-sep">·</span><span>${activeAlt.label}</span>` : ""}
    `;
  }

  function buildGarmentStepBodyHtml(slide, activeDetail, activeAlt) {
    if (!activeDetail) {
      return `<p class="garment-step-desc">${activeAlt ? activeAlt.note : slide.summary}</p>`;
    }
    const bullets = activeDetail.bullets || [];
    return `
      <p class="garment-step-desc">${activeDetail.description}</p>
      ${
        bullets.length
          ? `
        <div class="garment-editorial-bullets">
          ${bullets
            .map(
              (b, idx) => `
            <div class="garment-editorial-bullet-row">
              <span class="garment-editorial-bullet-num">${toFa(idx + 1)}</span>
              <span class="garment-editorial-bullet-text">${b}</span>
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

  function buildGarmentSpecGridHtml(slide, activeDetail) {
    const items = activeDetail ? activeDetail.specs || [] : slide.overviewTags || [];
    return items
      .map(
        (sp) => `
      <div class="spec-ledger-row">
        <div class="spec-label">${sp.label}</div>
        <div class="spec-value">${sp.value}</div>
      </div>
    `
      )
      .join("");
  }

  function buildGarmentPaletteHtml(slide) {
    const palette = slide.palette || [];
    const renderSwatch = (p) => `
      <span class="swatch-item">
        <span class="swatch-dot" style="background:${p.hex};"></span>
        <span>${p.name}</span>
      </span>
    `;
    const rowCounts = Array.isArray(slide.paletteRows) ? slide.paletteRows : null;
    if (
      rowCounts &&
      rowCounts.length &&
      rowCounts.reduce((acc, n) => acc + n, 0) === palette.length
    ) {
      let cursor = 0;
      const rowsHtml = rowCounts
        .map((count) => {
          const slice = palette.slice(cursor, cursor + count);
          cursor += count;
          return `<div class="garment-palette-row">${slice.map(renderSwatch).join("")}</div>`;
        })
        .join("");
      return `<div class="garment-palette-strip has-explicit-rows">${rowsHtml}</div>`;
    }
    return `<div class="garment-palette-strip">${palette.map(renderSwatch).join("")}</div>`;
  }

  function buildGarmentInfoHtml(slide, activeDetail, activeAlt) {
    const steps = getGarmentSteps(slide);
    return `
      <div class="garment-info-header">
        <div id="stage-garment-meta-row" class="garment-meta-row">
          ${buildGarmentMetaRowHtml(slide, activeAlt)}
        </div>
        <div class="garment-title-palette-row">
          <h1 class="garment-title">${slide.name}</h1>
          ${buildGarmentPaletteHtml(slide)}
        </div>
      </div>

      <div class="garment-step-zone">
        ${buildGarmentCarouselHtml(steps, activeDetail ? state.detailIdx : -1)}
        <div id="stage-step-body-content" class="garment-step-body-content">
          ${buildGarmentStepBodyHtml(slide, activeDetail, activeAlt)}
        </div>
      </div>

      <div class="garment-spec-card">
        <div id="stage-spec-grid" class="spec-ledger">
          ${buildGarmentSpecGridHtml(slide, activeDetail)}
        </div>
      </div>
    `;
  }

  function syncGarmentCarouselPosition(immediate) {
    const viewport = document.getElementById("stage-carousel-viewport");
    const track = document.getElementById("stage-carousel-track");
    if (!viewport || !track) return;

    viewport.scrollLeft = 0;
    const items = Array.from(track.querySelectorAll(".garment-carousel-item"));
    const targetDetailIdx = state.detailIdx >= 0 ? state.detailIdx : -1;
    const activeIdx = items.findIndex((el) => Number(el.dataset.stepTarget) === targetDetailIdx);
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

  function buildEditorialListHtml(slide, animateMorph) {
    const parentHtml = slide.parentContext
      ? `
        <div class="editorial-promoted-parent" data-morph-key="basis-2">
          <span class="editorial-index-num is-circle" data-morph-part="badge">${slide.parentContext.num}</span>
          <span class="editorial-promoted-title" data-morph-part="title">${slide.parentContext.title}</span>
        </div>
      `
      : "";

    if (slide.layout === "inspiration-chart") {
      const cards = slide.cards || [];
      const topCard = cards[0];
      const subCards = cards.slice(1, 4);
      return `
        ${parentHtml}
        <div class="inspiration-chart-wrap">
          ${
            slide.chartLead
              ? `<div class="inspiration-chart-caption reveal-stagger" style="--stagger-idx: 0;">${slide.chartLead}</div>`
              : ""
          }
          ${
            topCard
              ? `
            <div class="inspiration-umbrella-box reveal-stagger" style="--stagger-idx: 0;">
              <h2>${topCard.title}</h2>
            </div>
          `
              : ""
          }
          <div class="inspiration-sub-grid">
            ${subCards
              .map(
                (c, idx) => `
              <div class="inspiration-sub-box reveal-stagger" style="--stagger-idx: ${idx + 1};">
                <h2>${c.title}</h2>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    if (slide.layout === "flow") {
      const flowArrowSvg = `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      `;
      const cards = slide.cards || [];
      return `
        ${parentHtml}
        <div class="editorial-flow-track">
          ${cards
            .map(
              (c, idx) => `
              <div class="editorial-flow-step reveal-stagger" style="--stagger-idx: ${idx};">
                <span class="editorial-index-num is-circle">${c.num}</span>
                <h2>${c.title}</h2>
              </div>
              ${
                idx < cards.length - 1
                  ? `<div class="editorial-flow-arrow reveal-stagger" style="--stagger-idx: ${idx};">${flowArrowSvg}</div>`
                  : ""
              }
            `
            )
            .join("")}
        </div>
      `;
    }

    const hasHighlight = typeof slide.activeCardIdx === "number";
    const delayBase = slide.parentContext && animateMorph ? "0.38s" : "0.14s";
    return `
      ${parentHtml}
      <div class="editorial-index-list ${slide.titleOnlyCards ? "is-title-only" : ""}">
        ${(slide.cards || [])
          .map((c, idx) => {
            const hlCls = hasHighlight
              ? idx === slide.activeCardIdx
                ? "is-highlighted"
                : "is-dimmed"
              : "";
            const morphKey = slide.continuityGroup && !slide.parentContext ? `basis-${idx + 1}` : "";
            const skipStaggerForMorph = animateMorph && morphKey === "basis-2";
            return `
            <div class="editorial-index-item ${skipStaggerForMorph ? "" : "reveal-stagger"} ${hlCls}" ${
              morphKey ? `data-morph-key="${morphKey}"` : ""
            } style="--stagger-idx: ${idx}; --stagger-delay-base: ${delayBase};">
              <span class="editorial-index-num ${slide.circleSteps ? "is-circle" : ""}" data-morph-part="badge">${c.num}</span>
              <div>
                <h2 data-morph-part="title">${c.title}</h2>
                ${!slide.titleOnlyCards && c.desc ? `<p>${c.desc}</p>` : ""}
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  function renderStageMarkup(isSolo) {
    const slide = DECK.slides[state.slideIdx];
    const progressPct = ((state.stepIdx + 1) / timeline.length) * 100;

    let bodyHtml = "";

    if (slide.type === "hero") {
      const heroSubBreakCls = /<br/i.test(slide.subtitle || "") ? "has-manual-break" : "";
      bodyHtml = `
        <div class="hero-editorial">
          <div class="hero-copy-col">
            ${slide.quote ? `<div class="hero-quote">${slide.quote}</div>` : ""}
            <h1 class="hero-title">${slide.title}</h1>
            ${slide.subtitle ? `<p class="hero-subtitle ${heroSubBreakCls}">${slide.subtitle}</p>` : ""}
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
            ${
              slide.collageImages && slide.collageImages.length
                ? `
              <div class="hero-portrait-frame is-cover-collage" aria-label="کلاژ مدل‌های سهی‌سا">
                ${slide.collageImages
                  .slice(0, 6)
                  .map(
                    (ci, idx) => {
                      const initialIndices = [0, 2, 4, 6, 8, 10];
                      const modelItem = slide.collageImages[initialIndices[idx] % slide.collageImages.length] || ci;
                      return `
                  <figure class="collage-photo-card collage-slot-${idx + 1}" data-collage-slot="${idx}">
                    <div class="collage-photo-inner">
                      <img class="collage-layer-img is-active" src="${modelItem.image}" alt="${modelItem.name}" />
                      <img class="collage-layer-img" alt="" />
                    </div>
                  </figure>
                `;
                    }
                  )
                  .join("")}
                <div class="cover-emblem-card">
                  ${SAHISA_FULL_LOGO_SVG}
                </div>
              </div>
            `
                : `
              <div class="hero-portrait-frame">
                <img src="${slide.heroImage}" alt="${stripHtmlTags(slide.title)}" />
              </div>
            `
            }
          </div>
        </div>
      `;
    } else if (slide.type === "science") {
      const h1BreakCls = /<br/i.test(slide.title || "") ? "has-manual-break" : "";
      const leadBreakCls = /<br/i.test(slide.lead || "") ? "has-manual-break" : "";
      bodyHtml = `
        <div id="stage-editorial-spread" class="editorial-spread">
          <div id="stage-editorial-lead-col" class="editorial-lead-col">
            <h1 class="stage-h1 ${slide.strongTitle ? "is-strong-title" : ""} ${h1BreakCls}">${slide.title}</h1>
            ${slide.lead ? `<p class="stage-lead ${leadBreakCls}">${slide.lead}</p>` : ""}
          </div>
          <div id="stage-editorial-list-col" class="editorial-list-col">
            ${buildEditorialListHtml(slide, false)}
          </div>
        </div>
      `;
    } else if (slide.type === "roles" || slide.type === "section-roles") {
      bodyHtml = `
        <div class="roles-spread">
          <div id="stage-roles-copy" class="roles-copy-col">
            <div class="roles-copy-header">
              <h1 class="stage-h1">${slide.title}</h1>
              <p class="stage-lead">${slide.lead}</p>
            </div>
            <div class="roles-list">
              ${(slide.cards || [])
                .map(
                  (c, idx) => `
                <div class="roles-item reveal-stagger ${slide.inlineNums ? "has-inline-num" : ""}" style="--stagger-idx: ${idx};">
                  ${slide.inlineNums ? "" : `<span class="roles-item-tag">${c.num}</span>`}
                  <h2>${slide.inlineNums ? `<span class="roles-inline-num">${c.num}.</span> <span>${c.title}</span>` : c.title}</h2>
                  <p>${c.desc}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div class="roles-media-col">
            <div id="stage-roles-frame" class="roles-portrait-frame">
              <img src="${slide.image}" alt="${stripHtmlTags(slide.title)}" />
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

          <div id="stage-garment-info" class="garment-info-column ${activeDetail ? "is-detail-step" : ""}">
            ${buildGarmentInfoHtml(slide, activeDetail, activeAlt)}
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
          <div id="stage-video-info" class="video-info-col">
            <div class="video-info-header">
              <h1 id="stage-video-title" class="stage-h1">${slide.title}</h1>
              ${slide.subtitle ? `<p id="stage-video-subtitle" class="stage-lead">${slide.subtitle}</p>` : ""}
            </div>
            <div class="video-bullets-list">
              ${(slide.bullets || [])
                .map(
                  (b, idx) => `
                <div class="video-bullet-row reveal-stagger" style="--stagger-idx: ${idx};">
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
          <div id="stage-chapter-label" class="stage-chapter-label">${toFa(state.slideIdx + 1)} از ${toFa(DECK.slides.length)}</div>
        </header>

        <main class="stage-main">${bodyHtml}</main>

        <footer class="stage-footer">
          <span class="stage-brand-footer">سهی‌سا</span>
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

  function updateMountedGarmentStage(isSolo, immediate = false) {
    const slide = DECK.slides[state.slideIdx];
    if (!slide || slide.type !== "garment") return;

    const details = slide.details || [];
    const hasDetail = state.detailIdx >= 0 && details[state.detailIdx];
    const activeDetail = hasDetail ? details[state.detailIdx] : null;
    const activeDetailIdx = activeDetail ? state.detailIdx : -1;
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
    const metaRow = document.getElementById("stage-garment-meta-row");
    const bodyEl = document.getElementById("stage-step-body-content");
    const specGrid = document.getElementById("stage-spec-grid");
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

    if (immediate) {
      zoomLayer.style.transform = nextTransform;
    } else {
      requestAnimationFrame(() => {
        zoomLayer.style.transform = nextTransform;
      });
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

    if (metaRow) {
      metaRow.innerHTML = buildGarmentMetaRowHtml(slide, activeAlt);
    }

    // Update mounted carousel active state & smooth translateX without destroying DOM
    document.querySelectorAll(".garment-carousel-item[data-step-target]").forEach((btn) => {
      const targetIdx = Number(btn.dataset.stepTarget);
      const isAct = targetIdx === activeDetailIdx;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-current", isAct ? "step" : "false");
    });

    const prevArrow = document.getElementById("stage-carousel-prev");
    const nextArrow = document.getElementById("stage-carousel-next");
    if (prevArrow) prevArrow.disabled = activeDetailIdx <= -1;
    if (nextArrow) nextArrow.disabled = activeDetailIdx >= details.length - 1;
    syncGarmentCarouselPosition(immediate);

    if (stepSwapTimer) {
      clearTimeout(stepSwapTimer);
      stepSwapTimer = null;
    }

    if (immediate || reducedMotion) {
      if (bodyEl) bodyEl.innerHTML = buildGarmentStepBodyHtml(slide, activeDetail, activeAlt);
      if (specGrid) specGrid.innerHTML = buildGarmentSpecGridHtml(slide, activeDetail);
      syncMediaHarmonyHeight();
    } else {
      if (bodyEl) bodyEl.classList.add("is-updating");
      stepSwapTimer = setTimeout(() => {
        if (bodyEl) {
          bodyEl.innerHTML = buildGarmentStepBodyHtml(slide, activeDetail, activeAlt);
          bodyEl.classList.remove("is-updating");
        }
        if (specGrid) {
          specGrid.innerHTML = buildGarmentSpecGridHtml(slide, activeDetail);
        }
        syncMediaHarmonyHeight();
      }, 110);
    }

    if (progressFill) {
      const progressPct = ((state.stepIdx + 1) / timeline.length) * 100;
      progressFill.style.width = `${progressPct.toFixed(1)}%`;
    }
  }

  function triggerGarmentDetailStep(targetDetailIdx) {
    const slide = DECK.slides[state.slideIdx];
    if (!slide || slide.type !== "garment") return;
    const maxIdx = (slide.details || []).length - 1;
    const clamped = Math.max(-1, Math.min(maxIdx, targetDetailIdx));
    jumpToSlide(state.slideIdx, clamped);
    if (mode === "stage") {
      postMessageDual(null, {
        type: "STAGE_JUMP",
        slideIdx: state.slideIdx,
        detailIdx: clamped,
      });
    }
  }

  function wireGarmentCarouselEvents() {
    document.querySelectorAll(".garment-carousel-item[data-step-target]").forEach((btn) => {
      btn.onclick = (ev) => {
        if (ev && ev.detail > 0) btn.blur();
        triggerGarmentDetailStep(Number(btn.dataset.stepTarget));
      };
    });
    const carPrev = document.getElementById("stage-carousel-prev");
    const carNext = document.getElementById("stage-carousel-next");
    if (carPrev) {
      carPrev.onclick = (ev) => {
        if (ev && ev.detail > 0) carPrev.blur();
        triggerGarmentDetailStep((state.detailIdx >= 0 ? state.detailIdx : -1) - 1);
      };
    }
    if (carNext) {
      carNext.onclick = (ev) => {
        if (ev && ev.detail > 0) carNext.blur();
        triggerGarmentDetailStep((state.detailIdx >= 0 ? state.detailIdx : -1) + 1);
      };
    }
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
            <strong style="color:var(--sahisa-peach);font-size:1.02rem;">کنسول سخنران سهی‌سا</strong>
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
            <button id="btn-stage-tab" type="button" class="p-btn">استیج همین تب (تک‌مانیتور)</button>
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
    document.getElementById("btn-solo").onclick = () => switchViewMode("solo");
    document.getElementById("btn-stage-tab").onclick = () => switchViewMode("stage");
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
      const ctxRow = slide.parentContext
        ? `<div class="presenter-qa-row"><strong>${slide.parentContext.num} · ${slide.parentContext.title}</strong></div>`
        : "";
      return (
        ctxRow +
        (slide.cards || [])
          .map((c) => `<div class="presenter-qa-row"><strong>${c.num} · ${c.title}${c.desc ? ":" : ""}</strong> ${c.desc || ""}</div>`)
          .join("")
      );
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
          <div class="presenter-qa-heading">${stripHtmlTags(slide.title)}</div>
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

  function syncMediaHarmonyHeight() {
    if (state.blankStage) return;
    const isDesktop = window.innerWidth > 980;
    const slide = DECK.slides[state.slideIdx];
    if (!slide) return;

    if (slide.type === "science" && slide.layout === "inspiration-chart") {
      const leadCol = document.getElementById("stage-editorial-lead-col");
      const listCol = document.getElementById("stage-editorial-list-col");
      if (!leadCol || !listCol) return;
      leadCol.style.minHeight = "";
      if (!isDesktop) {
        leadCol.classList.remove("has-chart-harmony");
        return;
      }
      const h = Math.round(listCol.getBoundingClientRect().height);
      leadCol.style.minHeight = h > 0 ? `${h}px` : "";
      leadCol.classList.toggle("has-chart-harmony", h > 0);
      return;
    }

    if (slide.type === "roles" || slide.type === "section-roles") {
      const frame = document.getElementById("stage-roles-frame");
      const col = document.getElementById("stage-roles-copy");
      if (!frame || !col) return;
      col.style.minHeight = "";
      if (!isDesktop) {
        col.classList.remove("has-media-harmony");
        return;
      }
      const h = Math.round(frame.getBoundingClientRect().height);
      col.style.minHeight = h > 0 ? `${h}px` : "";
      col.classList.toggle("has-media-harmony", h > 0);
      return;
    }

    if (slide.type === "video") {
      const frame = document.getElementById("stage-video-frame");
      const col = document.getElementById("stage-video-info");
      if (!frame || !col) return;
      col.style.minHeight = "";
      if (!isDesktop || slide.seamlessGroup === "honarestan") {
        col.classList.remove("has-media-harmony");
        return;
      }
      const h = Math.round(frame.getBoundingClientRect().height);
      col.style.minHeight = h > 0 ? `${h}px` : "";
      col.classList.toggle("has-media-harmony", h > 0);
      return;
    }

    if (slide.type === "garment") {
      const frame = document.getElementById("stage-garment-frame");
      const col = document.getElementById("stage-garment-info");
      if (!frame || !col) return;
      col.style.minHeight = "";
      col.classList.remove("is-detail-step", "is-overview-step");
      const isDetail = state.detailIdx >= 0 && Boolean(slide.details && slide.details[state.detailIdx]);
      if (!isDesktop) return;
      const frameH = Math.round(frame.getBoundingClientRect().height);
      if (isDetail) {
        col.style.minHeight = frameH > 0 ? `${frameH}px` : "";
        col.classList.toggle("is-detail-step", frameH > 0);
      } else {
        const naturalH = Math.round(col.getBoundingClientRect().height);
        const expandedH = Math.round(naturalH * 1.1);
        const targetH = frameH > 0 ? Math.min(frameH, expandedH) : expandedH;
        col.style.minHeight = targetH > 0 ? `${targetH}px` : "";
        col.classList.toggle("is-overview-step", targetH > 0);
      }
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
        requestAnimationFrame(() => syncMediaHarmonyHeight());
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

  function stopCoverCollageCycle() {
    if (coverCollageTimer) {
      clearInterval(coverCollageTimer);
      coverCollageTimer = null;
    }
  }

  function startCoverCollageCycle(images) {
    stopCoverCollageCycle();
    if (!images || images.length <= 6) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slotCount = 6;
    const slotModelIdx = [0, 2, 4, 6, 8, 10].map((i) => i % images.length);
    const turnOrder = [0, 3, 1, 4, 2, 5];
    let turnStep = 0;
    let nextCandidate = 1;

    coverCollageTimer = setInterval(() => {
      const slotIdx = turnOrder[turnStep % slotCount];
      turnStep += 1;

      const card = document.querySelector(`.collage-photo-card[data-collage-slot="${slotIdx}"]`);
      if (!card) return;
      const imgs = card.querySelectorAll(".collage-layer-img");
      if (imgs.length < 2) return;

      let tries = 0;
      while (slotModelIdx.includes(nextCandidate) && tries < images.length) {
        nextCandidate = (nextCandidate + 1) % images.length;
        tries += 1;
      }
      const chosenIdx = nextCandidate;
      nextCandidate = (nextCandidate + 1) % images.length;
      const item = images[chosenIdx];
      slotModelIdx[slotIdx] = chosenIdx;

      const curActive = imgs[0].classList.contains("is-active") ? imgs[0] : imgs[1];
      const incoming = curActive === imgs[0] ? imgs[1] : imgs[0];

      const swapLayers = () => {
        if (!document.body.contains(incoming)) return;
        incoming.classList.add("is-active");
        curActive.classList.remove("is-active");
      };

      incoming.setAttribute("src", item.image);
      incoming.setAttribute("alt", item.name);
      if (typeof incoming.decode === "function") {
        incoming.decode().then(swapLayers).catch(swapLayers);
      } else if (incoming.complete) {
        swapLayers();
      } else {
        incoming.onload = swapLayers;
      }
    }, 2600);
  }

  function updateStageMetaIndicators() {
    const labelEl = document.getElementById("stage-chapter-label");
    if (labelEl) {
      labelEl.textContent = `${toFa(state.slideIdx + 1)} از ${toFa(DECK.slides.length)}`;
    }
    const progressFill = document.getElementById("stage-progress-fill");
    if (progressFill) {
      const progressPct = ((state.stepIdx + 1) / timeline.length) * 100;
      progressFill.style.width = `${progressPct.toFixed(1)}%`;
    }
  }

  function renderStageView(isSolo) {
    const slide = DECK.slides[state.slideIdx];
    const prevRenderedSlide =
      renderedStageSlideIdx >= 0 ? DECK.slides[renderedStageSlideIdx] : null;

    const canReuseGarmentDom =
      slide.type === "garment" &&
      renderedStageSlideIdx === state.slideIdx &&
      !state.blankStage &&
      !document.querySelector(".stage-blank-overlay") &&
      document.getElementById("stage-zoom-layer");

    if (canReuseGarmentDom) {
      updateMountedGarmentStage(isSolo, false);
      return;
    }

    const canReuseSeamlessVideo =
      slide.type === "video" &&
      prevRenderedSlide &&
      prevRenderedSlide.type === "video" &&
      slide.seamlessGroup &&
      prevRenderedSlide.seamlessGroup === slide.seamlessGroup &&
      !state.blankStage &&
      !document.querySelector(".stage-blank-overlay") &&
      document.getElementById("stage-video-player");

    if (canReuseSeamlessVideo) {
      const vid = document.getElementById("stage-video-player");
      const titleEl = document.getElementById("stage-video-title");
      const subEl = document.getElementById("stage-video-subtitle");
      if (titleEl) titleEl.innerHTML = slide.title;
      if (subEl && slide.subtitle) subEl.innerHTML = slide.subtitle;
      if (vid && vid.getAttribute("src") !== slide.video) {
        vid.setAttribute("src", slide.video);
        vid.load();
        wireStageVideoElement();
      }
      updateStageMetaIndicators();
      syncMediaHarmonyHeight();
      renderedStageSlideIdx = state.slideIdx;
      return;
    }

    const canReuseEditorialContinuity =
      slide.type === "science" &&
      prevRenderedSlide &&
      prevRenderedSlide.type === "science" &&
      slide.continuityGroup &&
      prevRenderedSlide.continuityGroup === slide.continuityGroup &&
      !state.blankStage &&
      !document.querySelector(".stage-blank-overlay") &&
      document.getElementById("stage-editorial-list-col");

    if (canReuseEditorialContinuity) {
      const spreadEl = document.getElementById("stage-editorial-spread");
      const listCol = document.getElementById("stage-editorial-list-col");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let oldSnap = null;
      if (!reducedMotion && listCol) {
        const oldAnchor = listCol.querySelector('[data-morph-key="basis-2"]');
        const oldBadge = oldAnchor?.querySelector('[data-morph-part="badge"]');
        const oldTitle = oldAnchor?.querySelector('[data-morph-part="title"]');
        if (oldBadge && oldTitle) {
          oldSnap = {
            badgeRect: oldBadge.getBoundingClientRect(),
            titleRect: oldTitle.getBoundingClientRect(),
            titleFontSize: parseFloat(getComputedStyle(oldTitle).fontSize) || 24,
          };
        }
      }
      if (spreadEl) spreadEl.classList.add("is-continuing");
      if (listCol) {
        listCol.innerHTML = buildEditorialListHtml(slide, true);
        if (oldSnap) {
          const newAnchor = listCol.querySelector('[data-morph-key="basis-2"]');
          const newBadge = newAnchor?.querySelector('[data-morph-part="badge"]');
          const newTitle = newAnchor?.querySelector('[data-morph-part="title"]');
          if (newBadge && newTitle) {
            const newBadgeRect = newBadge.getBoundingClientRect();
            const newTitleRect = newTitle.getBoundingClientRect();
            const newTitleFontSize = parseFloat(getComputedStyle(newTitle).fontSize) || 24;
            const bDx =
              oldSnap.badgeRect.left + oldSnap.badgeRect.width / 2 - (newBadgeRect.left + newBadgeRect.width / 2);
            const bDy =
              oldSnap.badgeRect.top + oldSnap.badgeRect.height / 2 - (newBadgeRect.top + newBadgeRect.height / 2);
            const bScale = newBadgeRect.width ? oldSnap.badgeRect.width / newBadgeRect.width : 1;
            const tDx = oldSnap.titleRect.right - newTitleRect.right;
            const tDy =
              oldSnap.titleRect.top + oldSnap.titleRect.height / 2 - (newTitleRect.top + newTitleRect.height / 2);
            const tScale = newTitleFontSize ? oldSnap.titleFontSize / newTitleFontSize : 1;

            newBadge.style.transition = "none";
            newBadge.style.transform = `translate3d(${bDx.toFixed(2)}px, ${bDy.toFixed(2)}px, 0) scale(${bScale.toFixed(3)})`;
            newTitle.style.transition = "none";
            newTitle.style.transformOrigin = "right center";
            newTitle.style.transform = `translate3d(${tDx.toFixed(2)}px, ${tDy.toFixed(2)}px, 0) scale(${tScale.toFixed(3)})`;
            void listCol.offsetWidth;
            requestAnimationFrame(() => {
              const easing = "transform 0.68s cubic-bezier(0.22, 1, 0.36, 1)";
              newBadge.style.transition = easing;
              newBadge.style.transform = "translate3d(0, 0, 0) scale(1)";
              newTitle.style.transition = easing;
              newTitle.style.transform = "translate3d(0, 0, 0) scale(1)";
            });
          }
        }
      }
      updateStageMetaIndicators();
      syncMediaHarmonyHeight();
      renderedStageSlideIdx = state.slideIdx;
      return;
    }

    stopCoverCollageCycle();
    if (stepSwapTimer) {
      clearTimeout(stepSwapTimer);
      stepSwapTimer = null;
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
          ${
            window.opener
              ? `
            <span>پنجره را به تی‌وی وال ببرید و</span>
            <button id="btn-stage-fs" type="button">تمام‌صفحه کنید (F / F11)</button>
          `
              : `
            <span>کنترل با کیبورد (← →) ·</span>
            <button id="btn-stage-fs" type="button">تمام‌صفحه (F)</button>
            <button id="btn-stage-back-presenter" type="button">بازگشت به کنسول</button>
          `
          }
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
          <button id="solo-stage" type="button">حالت استیج (تمام‌صفحه)</button>
          <button id="solo-presenter" type="button">کنسول دوصفحه‌ای</button>
        </div>
      `
          : ""
      }
    `;

    renderedStageSlideIdx = state.slideIdx;
    if (slide.type === "hero" && !state.blankStage && slide.collageImages && slide.collageImages.length) {
      startCoverCollageCycle(slide.collageImages);
    }
    if (slide.type === "garment" && !state.blankStage) {
      wireGarmentCarouselEvents();
      updateMountedGarmentStage(isSolo, true);
      document.fonts?.ready?.then(() => syncGarmentCarouselPosition(true));
    }
    if (slide.type === "video" && !state.blankStage) {
      wireStageVideoElement();
    }
    syncMediaHarmonyHeight();
    document.fonts?.ready?.then(() => syncMediaHarmonyHeight());

    if (isSolo) {
      const sPrev = document.getElementById("solo-prev");
      const sNext = document.getElementById("solo-next");
      sPrev.onclick = (ev) => {
        if (ev && ev.detail > 0) sPrev.blur();
        prevStep();
      };
      sNext.onclick = (ev) => {
        if (ev && ev.detail > 0) sNext.blur();
        nextStep();
      };
      const zBtn = document.getElementById("solo-zoomout");
      if (zBtn) {
        zBtn.onclick = (ev) => {
          if (ev && ev.detail > 0) zBtn.blur();
          zoomOutCurrent();
        };
      }
      const soloStageBtn = document.getElementById("solo-stage");
      if (soloStageBtn) {
        soloStageBtn.onclick = () => switchViewMode("stage");
      }
      document.getElementById("solo-presenter").onclick = () => switchViewMode("presenter");
    } else {
      const fsBtn = document.getElementById("btn-stage-fs");
      const backPresenterBtn = document.getElementById("btn-stage-back-presenter");
      const fsClose = document.getElementById("btn-stage-fs-close");
      if (fsBtn) {
        fsBtn.onclick = (ev) => {
          if (ev && ev.detail > 0) fsBtn.blur();
          toggleFullscreen();
        };
      }
      if (backPresenterBtn) {
        backPresenterBtn.onclick = () => switchViewMode("presenter");
      }
      if (fsClose) {
        fsClose.onclick = (ev) => {
          if (ev && ev.detail > 0) fsClose.blur();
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

  if (mode === "stage" || mode === "solo") {
    window.addEventListener("resize", () => {
      const cur = DECK.slides[state.slideIdx];
      if (cur && cur.type === "garment") syncGarmentCarouselPosition(true);
      syncMediaHarmonyHeight();
      requestAnimationFrame(() => syncMediaHarmonyHeight());
    });
  }

  render();
})();
