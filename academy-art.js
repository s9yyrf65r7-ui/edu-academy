// Static renders of the same model, built with scripts/render-lumi.py.
// Keep the full resolution only for sharing. No WebGL needed in Telegram.
(function(){
  'use strict';
  const poses=new Set(['read','hello','cheer','wallet','mail','voice']);
  const src=pose=>'lumi-'+(poses.has(pose)?pose:'read')+'.webp';
  function art(pose,priority=false){
    return `<img class="lumi-art" alt="" aria-hidden="true" width="480" height="480"
      src="${src(pose)}" decoding="async" draggable="false" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
  }
  // The skyline on the horizon is specific to the selected language.
  const places={
    en:'M47 98V43h3V29l5-15 2-13 2 13 5 15v14h3v55zm-3-57h26v5H44zm-9 57V67l3-10 4 10v31zm35 0V67l4-10 4 10v31zM25 98V75h65v23z',
    fr:'M20 98Q50 64 53 24l2-23 2 23q4 40 33 74H72q-17-35-34 0zm26-61h18v4H46zm-9 28h36v5H37z',
    de:'M10 98V47h90v51H10zm10-5h7V58h-7zm13 0h8V58h-8zm14 0h8V58h-8zm14 0h8V58h-8zm14 0h8V58h-8zm14 0h5V58h-5zM5 45l50-16 50 16zm34-13-5-14 10 5 4-5 7 6 6-7 6 6 10-5-6 14z',
    es:'M5 98V62l10-12v48zm14 0V38l4-14 4 14v60zm12 0V27l5-21 5 21v71zm13 0V53l11-19 11 19v45zm25 0V27l5-21 5 21v71zm14 0V38l4-14 4 14v60zm11 0V51l10 11v36z',
    zh:'M26 98V82L4 73q33 0 51-20 18 20 51 20l-22 9v16zM33 63V52l-20-8q30-2 42-19 12 17 42 19l-20 8v11zm5-29V25l-16-5Q50 18 55 0q5 18 33 20l-16 5v9z'
  };
  function horizon(lang){
    const place=places[lang];
    return `<div class="lesson-sky" aria-hidden="true">
      <svg class="route-lines" viewBox="0 0 400 170" preserveAspectRatio="none" fill="none">
        <path stroke="white" opacity=".58" stroke-dasharray="3 5" stroke-linecap="round"
          d="${lang?'M-10 14Q50 -2 115 10T208 18':'M116 -6Q144 7 208 18'}M350 128Q380 146 411 97"/>
        <path fill="#90caff" opacity=".26" d="M0 167Q72 109 155 145T329 129T400 110V170H0Z"/>
        <path fill="#12399c" opacity=".46" d="M0 132Q64 164 160 148T285 149T400 121V170H0Z"/>
      </svg>
      ${place?`<svg class="horizon-city" viewBox="0 0 110 100"><path fill-rule="evenodd" d="${place}"/></svg>`:''}
      <svg class="paper-plane" viewBox="0 0 52 45">
        <path fill="#b9ddff" d="M5 16 49 2 23 37 19 24Z"/>
        <path fill="#fff" d="M1 14 49 2 17 22Z"/>
        <path fill="#639df7" d="M17 22 49 2 22 28 20 39Z"/>
        <path fill="#e1efff" d="M20 39 22 28 32 30Z"/>
        <path fill="white" d="M22 28 49 2 37 39Z"/>
      </svg></div>`;
  }
  window.EDU.art=art;
  window.EDU.artSrc=src;
  window.EDU.horizon=horizon;
  for(const node of document.querySelectorAll('[data-lumi-art]'))node.innerHTML=art(node.dataset.lumiArt);
})();
