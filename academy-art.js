// Lumi is drawn with the same shapes at every scale. The poses are also used in the PNG export.
(function(){
  'use strict';
  const ink='#222338', fur='#b39aff', shadow='#876cd7', paper='#fff9eb', gold='#ffbd45', jade='#37c29c';
  const spark=`<path fill="${gold}" stroke-width="2.8" d="M0-15Q3-2 12 0 2 3 0 15-3 3-12 0-3-3 0-15Z"/>`;
  const ear=`<path d="M59 108C48 89 47 39 56 33S101 51 115 73" fill="${fur}"/>
    <path d="M71 88Q60 67 65 51Q77 54 95 78" fill="#ffad9d" stroke-width="3"/>`;
  const eye=`<ellipse cy="2" rx="9" ry="13" fill="${ink}" stroke="none"/>
    <circle cx="-2.5" cy="-3.5" r="3.3" fill="white" stroke="none"/>`;
  const cap=`<g class="cap">
    <path fill="#385264" d="M98 53L96 78Q138 62 180 78V49"/>
    <path fill="#284354" d="M74 44L141 21 211 47 142 66Z"/>
    <path d="M141 42L197 52 198 88" stroke="${gold}" stroke-width="4" fill="none"/>
    <path d="M198 77Q189 81 191 96Q199 100 205 96Q205 81 198 77Z" fill="${gold}" stroke-width="3"/>
    <circle cx="142" cy="43" r="5" fill="${gold}" stroke="none"/>
  </g>`;
  const headset=`<path d="M46 133C40 0 231 3 229 133" fill="none" stroke-width="16"/>
    <path d="M46 133C40 0 231 3 229 133" fill="none" stroke-width="8" stroke="${jade}"/>
    <rect x="36" y="115" width="32" height="51" rx="14" fill="${jade}"/>
    <rect x="210" y="115" width="32" height="51" rx="14" fill="${jade}"/>
    <path d="M226 156Q230 193 175 184" fill="none"/><rect x="165" y="178" rx="7" width="20" height="12" fill="${ink}"/>`;
  function face(pose){
    const happy=pose==='cheer',wink=pose==='hello'||pose==='mail';
    const blink=`<path d="M-11 5Q-1-8 10 5" stroke-width="6.5" fill="none"/>`;
    return `<g transform="rotate(${pose==='read'?4:-6} 138 137)">
      ${ear}<g transform="translate(276 0) scale(-1 1)">${ear}</g>
      <path d="M54 98Q69 61 138 60T223 100L230 134 245 130Q245 144 232 155L242 156Q205 202 139 201Q64 201 36 156L47 155Q29 140 32 130L48 133Z" fill="${fur}"/>
      <path d="M47 140C70 143 73 108 105 109Q124 109 138 129Q158 99 186 113C201 121 213 144 231 140L216 158L226 160Q194 193 138 193Q82 193 51 160L61 158Z" stroke="none" fill="${paper}"/>
      <path d="M87 102Q93 95 104 97M171 97Q182 95 189 102" fill="none" stroke-width="4"/>
      <g transform="translate(99 134)">${happy?blink:eye}</g>
      <g transform="translate(177 134)">${wink||happy?blink:eye}</g>
      <path d="M129 144Q133 140 147 144Q146 150 138 152Q131 150 129 144" fill="${ink}" stroke-width="2"/>
      <path d="M125 158Q138 164 151 158Q147 174 138 174T125 158Z" fill="#ff8c83" stroke-width="3.5"/>
      <path d="M71 151l3-6m5 7 3-5m111 5 3-6m6 5 3-5" stroke-width="4" fill="none" stroke="#f08c83"/>
      <g transform="translate(139 93) scale(.8)">${spark}</g>
      ${pose==='voice'?headset:cap}
    </g>`;
  }
  const paw=`<path d="M0 4Q13-13 30 1Q42 14 29 24Q4 33-1 14Z" fill="${fur}"/>
    <path stroke-width="2.5" d="M10 19l1 5m8-5 1 5"/>`;
  const wave=`<g transform="translate(209 175) rotate(12)"><g class="lumi-wave">
    <path fill="${fur}" d="M-16 32Q-21 6-10-10Q2-20 12-10Q24-16 29-3Q37 1 32 15Q30 34 9 44Q-12 49-16 32Z"/>
    <g fill="#8554af" stroke="none"><ellipse cx="9" cy="18" rx="11" ry="8"/><circle cx="-4" cy="4" r="3.5"/><circle cx="8" cy="1" r="3.5"/><circle cx="21" cy="6" r="3.5"/></g>
  </g></g>`;
  const book=`<g transform="rotate(4 126 222)">
    <path fill="${jade}" d="M45 181L119 195Q130 191 137 196L215 182 203 237 128 252 56 241Z"/>
    <path fill="${paper}" d="M55 175Q91 168 129 191Q168 168 207 174L198 226Q163 225 128 243Q98 229 62 233Z"/>
    <path fill="none" d="M129 192L128 241" stroke-width="3.5"/>
    <path fill="none" d="M78 193q22 0 34 8m-31 6 22 5m46-11q19-9 37-10m-37 23 24-7" stroke-width="4" stroke="#999488"/>
    <path fill="#ff795a" stroke-width="3.5" d="M160 231L176 227 174 250 166 245 158 254Z"/>
    <g transform="translate(40 202) rotate(-16)">${paw}</g>
    <g transform="translate(193 193) rotate(21)">${paw}</g>
  </g>`;
  const letter=`<g transform="rotate(10 125 213)">
    <rect x="60" y="173" width="121" height="74" rx="8" fill="${paper}"/>
    <path d="M65 177L121 220 176 177M65 243L104 209M177 243L140 209" fill="none"/>
    <path d="M121 233Q88 211 110 205Q118 204 121 211Q137 197 141 212Q142 218 121 233Z" fill="#ff8367" stroke-width="3"/>
    <g transform="translate(47 207)">${paw}</g></g>`;
  const pencil=`<g transform="translate(37 150) rotate(-26)">
    <rect x="-10" y="-25" width="24" height="107" rx="4" fill="${gold}"/>
    <path fill="#ff8a75" d="M-10-12V-22Q-10-27-4-27H9Q14-27 14-22V-12Z"/>
    <path fill="${paper}" d="M-10 82L2 107 14 82Z"/><path d="M-3 98L2 107 7 98" fill="${ink}"/>
    <g transform="translate(-12 33) rotate(-11)">${paw}</g>
  </g>`;
  const medal=`<path d="M80 185L118 222H145L183 183" fill="none" stroke="#25866d" stroke-width="14"/>
    <circle cx="134" cy="221" r="33" fill="${gold}"/>
    <path d="M134 201L140 214L155 217 144 227 146 241 134 233 121 240 124 226 113 216 128 214Z" stroke-width="3" fill="${paper}"/>`;
  const coin=`<ellipse cx="0" cy="5" rx="37" ry="14" fill="#e88e38"/><ellipse cx="0" cy="-2" rx="37" ry="14" fill="${gold}"/>`;
  const wallet=`<g transform="translate(207 231)">${coin}<g transform="translate(0 -14)">${coin}</g>
    <g transform="translate(0 -28)">${coin}</g></g>
    <g transform="rotate(-15 180 217)"><circle cx="146" cy="213" r="38" fill="${gold}"/>
      <circle cx="146" cy="213" r="29" fill="none" stroke="#cd741d" stroke-width="3"/>
      <path d="M146 190L153 205 169 209 157 219 160 235 146 227 132 235 135 219 123 208 140 206Z" fill="${paper}" stroke-width="3"/></g>
    <g transform="translate(69 213) rotate(-16)">${paw}</g>`;
  const art=(pose='read')=>`<svg class="lumi-art" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 280 270" width="560" height="540" fill="none" stroke="${ink}" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="139" cy="245" rx="103" ry="11" fill="#4d8678" stroke="none" opacity=".19"/>
    <g transform="translate(24 79)">${spark}</g><g transform="translate(256 105) scale(.83)">${spark}</g>
    <path d="M18 104l9 5M29 94l3 5M253 61l7-10M258 72l11-3" stroke="#43bd9e" stroke-width="6"/>
    <path d="M74 224Q19 210 30 157Q67 163 89 198L144 167Q251 116 251 222Q244 248 193 234" fill="${shadow}"/>
    <path d="M30 157Q52 162 65 175L52 179 56 193 36 190Q25 169 30 157" fill="${paper}" stroke-width="3"/>
    <path fill="${jade}" d="M93 158L181 163Q215 190 204 230Q137 258 72 234Q63 190 93 158Z"/>
    ${face(pose)}
    ${pose==='read'?book:pose==='wallet'?wallet:pose==='mail'?letter+wave:
      pose==='voice'?`<g transform="translate(73 206)">${paw}</g><g transform="translate(165 205)">${paw}</g>`:
      (pose==='cheer'?medal:pencil)+wave}
  </svg>`;
  window.EDU.art=art;
  for(const node of document.querySelectorAll('[data-lumi-art]'))node.innerHTML=art(node.dataset.lumiArt);
})();
