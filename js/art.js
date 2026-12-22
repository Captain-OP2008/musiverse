/* Bespoke decorative art for each of the 12 worlds.
   Every string is injected inside a [data-world="<id>"] container; CSS in worlds.css + home.css styles it. */
window.MUSIVERSE_ART = {
  blues: `
    <div class="blues-art">
      <svg class="bl-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <pattern id="bl-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#1a120b" stroke-width="1.2"/>
          </pattern>
          <pattern id="bl-hatch-l" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#f3e7cf" stroke-width=".8" opacity=".1"/>
          </pattern>
          <radialGradient id="bl-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#e08a3c" stop-opacity=".5"/>
            <stop offset=".55" stop-color="#e08a3c" stop-opacity=".15"/>
            <stop offset="1" stop-color="#e08a3c" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="bl-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f4aa52"/><stop offset=".55" stop-color="#e08a3c"/><stop offset="1" stop-color="#b85f24"/>
          </linearGradient>
          <clipPath id="bl-sun-clip"><circle cx="384" cy="292" r="126"/></clipPath>
        </defs>

        <rect width="600" height="580" fill="url(#bl-hatch-l)"/>
        <circle cx="384" cy="292" r="370" fill="url(#bl-glow)"/>

        <!-- crossroads: two crossing roads -->
        <g>
          <line x1="150" y1="52" x2="618" y2="532" stroke="#e9d9bb" stroke-width="36" opacity=".9"/>
          <line x1="618" y1="52" x2="150" y2="532" stroke="#e9d9bb" stroke-width="36" opacity=".9"/>
          <line x1="150" y1="52" x2="618" y2="532" stroke="#0f151d" stroke-width="3" stroke-dasharray="16 14" opacity=".75"/>
          <line x1="618" y1="52" x2="150" y2="532" stroke="#0f151d" stroke-width="3" stroke-dasharray="16 14" opacity=".75"/>
          <line x1="150" y1="52" x2="618" y2="532" stroke="#2f8f96" stroke-width="36" opacity=".16"/>
          <line x1="618" y1="52" x2="150" y2="532" stroke="#2f8f96" stroke-width="36" opacity=".16"/>
        </g>

        <!-- engraved rays around the disc -->
        <g stroke="#e08a3c" stroke-width="3.2" stroke-linecap="round" opacity=".85">
          <line x1="546" y1="292" x2="586" y2="292"/><line x1="524" y1="373" x2="558" y2="393"/><line x1="464" y1="432" x2="484" y2="466"/>
          <line x1="384" y1="454" x2="384" y2="494"/><line x1="304" y1="432" x2="284" y2="466"/><line x1="244" y1="373" x2="210" y2="393"/>
          <line x1="222" y1="292" x2="182" y2="292"/><line x1="244" y1="211" x2="210" y2="191"/><line x1="304" y1="152" x2="284" y2="118"/>
          <line x1="384" y1="130" x2="384" y2="90"/><line x1="464" y1="152" x2="484" y2="118"/><line x1="524" y1="211" x2="558" y2="191"/>
        </g>
        <g stroke="#e08a3c" stroke-width="2.2" stroke-linecap="round" opacity=".62">
          <line x1="545" y1="334" x2="566" y2="339"/><line x1="501" y1="412" x2="517" y2="428"/><line x1="426" y1="453" x2="431" y2="474"/>
          <line x1="342" y1="453" x2="337" y2="474"/><line x1="267" y1="412" x2="251" y2="428"/><line x1="223" y1="334" x2="202" y2="339"/>
          <line x1="223" y1="250" x2="202" y2="245"/><line x1="267" y1="172" x2="251" y2="156"/><line x1="342" y1="131" x2="337" y2="110"/>
          <line x1="426" y1="131" x2="431" y2="110"/><line x1="501" y1="172" x2="517" y2="156"/><line x1="545" y1="250" x2="566" y2="245"/>
        </g>

        <!-- woodcut disc: sun / moon / record -->
        <circle cx="384" cy="292" r="152" fill="none" stroke="#e08a3c" stroke-width="1.6" opacity=".55" stroke-dasharray="2 7"/>
        <circle cx="384" cy="292" r="140" fill="none" stroke="#e08a3c" stroke-width="2.4" opacity=".85"/>
        <g clip-path="url(#bl-sun-clip)">
          <circle cx="384" cy="292" r="126" fill="url(#bl-sun)"/>
          <circle cx="384" cy="292" r="126" fill="url(#bl-hatch)" opacity=".42"/>
          <circle cx="384" cy="292" r="126" fill="none" stroke="#1a120b" stroke-width="4" opacity=".5"/>
          <circle cx="384" cy="292" r="98" fill="none" stroke="#1a120b" stroke-width="2.2" opacity=".45"/>
          <circle cx="384" cy="292" r="64" fill="none" stroke="#1a120b" stroke-width="2" opacity=".42"/>
          <circle cx="384" cy="292" r="30" fill="none" stroke="#1a120b" stroke-width="1.8" opacity=".4"/>
          <circle cx="384" cy="292" r="9" fill="#0f151d" opacity=".65"/>
        </g>

        <!-- river waves -->
        <g fill="none" stroke="#2f8f96" stroke-width="3.4" stroke-linecap="round">
          <path d="M-20 486 Q 40 464 100 486 T 220 486 T 340 486 T 460 486 T 580 486 T 700 486" opacity=".92"/>
          <path d="M-20 512 Q 40 490 100 512 T 220 512 T 340 512 T 460 512 T 580 512 T 700 512" opacity=".74"/>
          <path d="M-20 538 Q 40 516 100 538 T 220 538 T 340 538 T 460 538 T 580 538 T 700 538" opacity=".56"/>
          <path d="M-20 562 Q 40 540 100 562 T 220 562 T 340 562 T 460 562 T 580 562 T 700 562" opacity=".4"/>
        </g>
        <g fill="none" stroke="#f3e7cf" stroke-width="1.4" stroke-linecap="round" opacity=".3">
          <path d="M20 480 Q 60 466 100 478"/><path d="M200 478 Q 240 464 280 476"/><path d="M420 506 Q 460 492 500 504"/><path d="M60 534 Q 100 520 140 532"/>
        </g>

        <!-- woodcut stars -->
        <g fill="#f3e7cf">
          <path d="M 120 150 l 3 8 l 8 3 l -8 3 l -3 8 l -3 -8 l -8 -3 l 8 -3 Z" opacity=".8"/>
          <path d="M 524 128 l 2.4 6.4 l 6.4 2.4 l -6.4 2.4 l -2.4 6.4 l -2.4 -6.4 l -6.4 -2.4 l 6.4 -2.4 Z" opacity=".7"/>
          <path d="M 150 350 l 2 5.4 l 5.4 2 l -5.4 2 l -2 5.4 l -2 -5.4 l -5.4 -2 l 5.4 -2 Z" opacity=".6"/>
          <circle cx="70" cy="120" r="1.6" opacity=".6"/><circle cx="180" cy="220" r="1.4" opacity=".55"/>
          <circle cx="560" cy="220" r="1.5" opacity=".6"/><circle cx="470" cy="70" r="1.4" opacity=".55"/>
        </g>
      </svg>
      <div class="blues-stamp">FIELD RECORDING · MISSISSIPPI · 1936</div>
      <div class="blues-label">DELTA · 78 RPM</div>
    </div>`,

  jazz: `
    <div class="jazz-art">
      <div class="jz-vignette"></div>
      <svg class="jz-scene" viewBox="0 0 800 560" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="jz-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fbe8b4"/><stop offset=".48" stop-color="#d9ae58"/><stop offset="1" stop-color="#8a6526"/>
          </linearGradient>
          <linearGradient id="jz-gold-v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f8e2a6"/><stop offset=".5" stop-color="#d4a84f"/><stop offset="1" stop-color="#7a5820"/>
          </linearGradient>
          <radialGradient id="jz-disc" cx="42%" cy="36%" r="74%">
            <stop offset="0" stop-color="#fff2cc"/><stop offset=".4" stop-color="#e9bd62"/><stop offset=".8" stop-color="#c08f3c"/><stop offset="1" stop-color="#8a6224"/>
          </radialGradient>
          <radialGradient id="jz-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#e9bd62" stop-opacity=".42"/><stop offset=".55" stop-color="#e9bd62" stop-opacity=".12"/><stop offset="1" stop-color="#e9bd62" stop-opacity="0"/>
          </radialGradient>
          <pattern id="jz-pin" width="16" height="16" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="16" stroke="#d4a84f" stroke-width=".7" opacity=".1"/>
          </pattern>
          <pattern id="jz-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1.1" fill="#d4a84f" opacity=".55"/>
          </pattern>
          <clipPath id="jz-disc-clip"><circle cx="540" cy="430" r="112"/></clipPath>
          <path id="jz-ray" d="M540 560 L532 -80 L548 -80 Z" fill="url(#jz-gold)"/>
          <path id="jz-ray-thin" d="M540 560 L537.5 -60 L542.5 -60 Z" fill="url(#jz-gold)"/>
        </defs>

        <rect width="800" height="560" fill="url(#jz-pin)"/>
        <circle cx="540" cy="440" r="430" fill="url(#jz-glow)"/>

        <!-- fluted edge strips -->
        <g stroke="#d4a84f" stroke-width="1" opacity=".22">
          <line x1="18" y1="0" x2="18" y2="560"/><line x1="26" y1="0" x2="26" y2="560"/><line x1="34" y1="0" x2="34" y2="560"/><line x1="42" y1="0" x2="42" y2="560"/>
          <line x1="758" y1="0" x2="758" y2="560"/><line x1="766" y1="0" x2="766" y2="560"/><line x1="774" y1="0" x2="774" y2="560"/><line x1="782" y1="0" x2="782" y2="560"/>
        </g>

        <!-- art deco fan of rays -->
        <g opacity=".92">
          <use href="#jz-ray" transform="rotate(-105 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(-97.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(-90 540 560)" opacity=".85"/>
          <use href="#jz-ray-thin" transform="rotate(-82.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(-75 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(-67.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(-60 540 560)" opacity=".85"/>
          <use href="#jz-ray-thin" transform="rotate(-52.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(-45 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(-37.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(-30 540 560)" opacity=".88"/>
          <use href="#jz-ray-thin" transform="rotate(-22.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(-15 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(-7.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(0 540 560)" opacity=".9"/>
          <use href="#jz-ray-thin" transform="rotate(7.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(15 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(22.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(30 540 560)" opacity=".88"/>
          <use href="#jz-ray-thin" transform="rotate(37.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(45 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(52.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(60 540 560)" opacity=".85"/>
          <use href="#jz-ray-thin" transform="rotate(67.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(75 540 560)" opacity=".55"/>
          <use href="#jz-ray-thin" transform="rotate(82.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(90 540 560)" opacity=".85"/>
          <use href="#jz-ray-thin" transform="rotate(97.5 540 560)" opacity=".5"/>
          <use href="#jz-ray" transform="rotate(105 540 560)" opacity=".55"/>
        </g>

        <!-- concentric deco arcs -->
        <g fill="none" stroke="url(#jz-gold)">
          <circle cx="540" cy="560" r="186" stroke-width="2.6" opacity=".9"/>
          <circle cx="540" cy="560" r="250" stroke-width="1.8" opacity=".65"/>
          <circle cx="540" cy="560" r="322" stroke-width="1.6" opacity=".55" stroke-dasharray="2 7"/>
          <circle cx="540" cy="560" r="404" stroke-width="1.4" opacity=".4"/>
          <circle cx="540" cy="560" r="496" stroke-width="1.2" opacity=".3" stroke-dasharray="1 9"/>
        </g>

        <!-- rising deco sun -->
        <circle cx="540" cy="430" r="138" fill="none" stroke="url(#jz-gold)" stroke-width="1.2" opacity=".55" stroke-dasharray="2 6"/>
        <circle cx="540" cy="430" r="124" fill="none" stroke="url(#jz-gold)" stroke-width="2.2" opacity=".85"/>
        <g clip-path="url(#jz-disc-clip)">
          <circle cx="540" cy="430" r="112" fill="url(#jz-disc)"/>
          <circle cx="540" cy="430" r="112" fill="url(#jz-dots)" opacity=".35"/>
          <g fill="#091222">
            <rect x="410" y="448" width="260" height="4"/><rect x="410" y="464" width="260" height="6"/>
            <rect x="410" y="482" width="260" height="8"/><rect x="410" y="502" width="260" height="11"/>
            <rect x="410" y="524" width="260" height="15"/><rect x="410" y="548" width="260" height="22"/>
          </g>
          <circle cx="540" cy="430" r="112" fill="none" stroke="#091222" stroke-width="2.6" opacity=".4"/>
          <circle cx="540" cy="430" r="86" fill="none" stroke="#091222" stroke-width="1.2" opacity=".3"/>
        </g>

        <!-- stepped deco cornice -->
        <g fill="url(#jz-gold)" opacity=".22">
          <rect x="0" y="552" width="800" height="8"/>
          <rect x="0" y="540" width="800" height="6" opacity=".7"/>
          <g>
            <rect x="24" y="528" width="22" height="12"/><rect x="24" y="518" width="12" height="10"/>
            <rect x="90" y="528" width="22" height="12"/><rect x="90" y="518" width="12" height="10"/>
            <rect x="156" y="528" width="22" height="12"/><rect x="156" y="518" width="12" height="10"/>
            <rect x="222" y="528" width="22" height="12"/><rect x="222" y="518" width="12" height="10"/>
            <rect x="288" y="528" width="22" height="12"/><rect x="288" y="518" width="12" height="10"/>
            <rect x="354" y="528" width="22" height="12"/><rect x="354" y="518" width="12" height="10"/>
            <rect x="420" y="528" width="22" height="12"/><rect x="420" y="518" width="12" height="10"/>
            <rect x="486" y="528" width="22" height="12"/><rect x="486" y="518" width="12" height="10"/>
            <rect x="552" y="528" width="22" height="12"/><rect x="552" y="518" width="12" height="10"/>
            <rect x="618" y="528" width="22" height="12"/><rect x="618" y="518" width="12" height="10"/>
            <rect x="684" y="528" width="22" height="12"/><rect x="684" y="518" width="12" height="10"/>
            <rect x="750" y="528" width="22" height="12"/><rect x="750" y="518" width="12" height="10"/>
          </g>
        </g>

        <!-- nested diamonds & deco sparkles -->
        <g fill="none" stroke="url(#jz-gold)" opacity=".8">
          <path d="M 318 126 l 22 26 l -22 26 l -22 -26 Z" stroke-width="1.6"/>
          <path d="M 318 138 l 12 14 l -12 14 l -12 -14 Z" stroke-width="1.2" opacity=".7"/>
          <path d="M 696 208 l 16 19 l -16 19 l -16 -19 Z" stroke-width="1.4"/>
          <path d="M 696 217 l 8 10 l -8 10 l -8 -10 Z" stroke-width="1" opacity=".7"/>
          <path d="M 148 268 l 14 17 l -14 17 l -14 -17 Z" stroke-width="1.4"/>
        </g>
        <g fill="#f3d48c">
          <path d="M 236 128 l 2.8 7.4 l 7.4 2.8 l -7.4 2.8 l -2.8 7.4 l -2.8 -7.4 l -7.4 -2.8 l 7.4 -2.8 Z" opacity=".85"/>
          <path d="M 744 122 l 2.2 6 l 6 2.2 l -6 2.2 l -2.2 6 l -2.2 -6 l -6 -2.2 l 6 -2.2 Z" opacity=".75"/>
          <path d="M 108 176 l 2 5.4 l 5.4 2 l -5.4 2 l -2 5.4 l -2 -5.4 l -5.4 -2 l 5.4 -2 Z" opacity=".7"/>
          <path d="M 402 76 l 2 5.4 l 5.4 2 l -5.4 2 l -2 5.4 l -2 -5.4 l -5.4 -2 l 5.4 -2 Z" opacity=".65"/>
          <circle cx="70" cy="98" r="1.6" opacity=".7"/><circle cx="184" cy="88" r="1.3" opacity=".6"/>
          <circle cx="452" cy="140" r="1.4" opacity=".6"/><circle cx="612" cy="90" r="1.5" opacity=".65"/>
          <circle cx="762" cy="70" r="1.4" opacity=".6"/><circle cx="70" cy="338" r="1.4" opacity=".55"/>
        </g>
      </svg>
      <div class="jz-label">JAZZ AGE · 1927 · STEREO</div>
      <div class="jazz-ornament o1">◆</div>
      <div class="jazz-ornament o2">◆</div>
    </div>`,

  soul: `
    <div class="soul-art">
      <div class="soul-rays"></div>
      <div class="soul-orb"><i></i></div>
      <svg class="soul-waves" viewBox="0 0 700 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 C 90 0, 180 120, 280 60 S 460 0, 560 60 S 660 100, 700 60 V220 H0Z" fill="var(--w-secondary)"/>
        <path d="M0 104 C 90 44, 180 164, 280 104 S 460 44, 560 104 S 660 144, 700 104 V220 H0Z" fill="var(--w-accent)"/>
        <path d="M0 148 C 90 88, 180 208, 280 148 S 460 88, 560 148 S 660 188, 700 148 V220 H0Z" fill="var(--w-primary)"/>
      </svg>
      <div class="soul-sparkles"><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div>
      <div class="soul-badge">SOLID GOLD · STEREO</div>
    </div>`,

  rock: `
    <div class="rock-art">
      <div class="rock-halftone"></div>
      <svg class="rk-scene" viewBox="0 0 600 580" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="rk-dots-k" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.5" fill="#111"/></pattern>
          <pattern id="rk-check" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="13" height="13" fill="#111"/><rect x="13" y="13" width="13" height="13" fill="#111"/></pattern>
        </defs>
        <!-- black halftone field -->
        <circle cx="82" cy="132" r="92" fill="url(#rk-dots-k)" opacity=".48"/>
        <!-- torn black paper cutout -->
        <g transform="rotate(-3 470 140)">
          <path d="M 332 78 L 392 52 L 452 66 L 522 44 L 588 74 L 572 150 L 592 208 L 512 226 L 446 212 L 378 226 L 352 168 Z" fill="#f1ede4" stroke="#111" stroke-width="3" transform="translate(8 8)"/>
          <path d="M 332 78 L 392 52 L 452 66 L 522 44 L 588 74 L 572 150 L 592 208 L 512 226 L 446 212 L 378 226 L 352 168 Z" fill="#111"/>
          <path d="M 356 96 L 420 78 L 470 90 L 548 72" fill="none" stroke="#f1ede4" stroke-width="2" opacity=".32" stroke-dasharray="6 6"/>
        </g>
        <!-- lightning bolt -->
        <g transform="translate(398 18) rotate(9 60 100) scale(1.04)">
          <polygon points="78,10 24,118 60,118 44,202 114,82 74,82" fill="#111" transform="translate(7 7)"/>
          <polygon points="72,4 18,112 54,112 38,196 108,76 68,76" fill="#f7c948" stroke="#111" stroke-width="7" stroke-linejoin="round"/>
          <polygon points="72,4 18,112 54,112 38,196 108,76 68,76" fill="url(#rk-dots-k)" opacity=".22"/>
        </g>
        <!-- starburst sticker -->
        <g class="rk-burst" transform="translate(250 196) rotate(-8)">
          <polygon points="0,-64 14,-40 40,-54 32,-26 62,-22 42,-2 64,16 36,20 42,48 16,34 2,60 -10,34 -38,46 -30,18 -60,10 -40,-10 -62,-32 -32,-32 -36,-58 -14,-42" fill="#ef3e2f" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="0,-44 10,-27 28,-37 22,-17 43,-14 29,-1 44,11 25,14 29,33 11,23 2,41 -7,23 -26,32 -21,12 -42,7 -28,-7 -43,-22 -22,-22 -25,-40 -10,-29" fill="#f7c948" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="0" y="10" text-anchor="middle" font-family="'Anton', Impact, sans-serif" font-size="30" fill="#111" transform="rotate(-4)">LOUD!</text>
        </g>
        <!-- print registration mark + colour bars -->
        <g fill="none" stroke="#111" stroke-width="2.6">
          <circle cx="506" cy="316" r="24"/><circle cx="506" cy="316" r="9"/>
          <line x1="506" y1="276" x2="506" y2="356"/><line x1="466" y1="316" x2="546" y2="316"/>
        </g>
        <circle cx="506" cy="316" r="4" fill="#ef3e2f"/>
        <g>
          <rect x="468" y="366" width="17" height="17" fill="#111"/>
          <rect x="489" y="366" width="17" height="17" fill="#ef3e2f"/>
          <rect x="510" y="366" width="17" height="17" fill="#f7c948"/>
          <rect x="531" y="366" width="17" height="17" fill="#f1ede4" stroke="#111" stroke-width="1.6"/>
        </g>
        <!-- checkerboard strip -->
        <rect x="0" y="548" width="600" height="32" fill="url(#rk-check)" opacity=".92"/>
        <line x1="0" y1="548" x2="600" y2="548" stroke="#111" stroke-width="3"/>
        <!-- scattered X marks -->
        <g stroke="#111" stroke-width="3" stroke-linecap="round" opacity=".82">
          <path d="M 56 252 l 16 16 M 72 252 l -16 16"/>
          <path d="M 322 56 l 14 14 M 336 56 l -14 14"/>
          <path d="M 560 260 l 14 14 M 574 260 l -14 14"/>
          <path d="M 402 430 l 14 14 M 416 430 l -14 14"/>
        </g>
      </svg>
      <div class="rock-streaks"></div>
      <svg class="rock-scribble" viewBox="0 0 300 120" aria-hidden="true">
        <path d="M8 70 C 40 10, 80 110, 112 50 S 170 100, 196 44 S 250 90, 292 30" fill="none" stroke="var(--w-primary)" stroke-width="10" stroke-linecap="round"/>
        <path d="M8 88 C 40 28, 80 128, 112 68 S 170 118, 196 62 S 250 108, 292 48" fill="none" stroke="var(--w-primary)" stroke-width="4" stroke-linecap="round" opacity=".55"/>
      </svg>
      <span class="rock-tape rock-tape-a">TURN IT UP</span>
      <span class="rock-tape rock-tape-b">ISSUE #04</span>
      <div class="rock-barcode"></div>
      <div class="rock-copy">XEROX · 100% DIY · NO GODS NO MASTERS</div>
    </div>`,

  hiphop: `
    <div class="hh-art">
      <div class="hh-bricks"></div>
      <svg class="hh-spray hh-spray-a" viewBox="0 0 300 300" aria-hidden="true">
        <path d="M30 190 C 20 120, 80 70, 150 84 C 220 98, 270 60, 280 130 C 290 200, 230 240, 160 230 C 100 222, 40 250, 30 190Z" fill="var(--w-accent)" opacity=".88"/>
        <path d="M48 66 C 78 22, 158 30, 178 72 C 128 84, 78 92, 48 66Z" fill="var(--w-secondary)"/>
        <circle cx="40" cy="110" r="8" fill="var(--w-accent)"/><circle cx="24" cy="128" r="5" fill="var(--w-accent)"/>
      </svg>
      <svg class="hh-boombox" viewBox="0 0 320 190" aria-hidden="true">
        <rect x="18" y="42" width="284" height="128" rx="10" fill="#17181b" stroke="var(--w-primary)" stroke-width="5"/>
        <rect x="92" y="16" width="136" height="30" rx="8" fill="none" stroke="var(--w-primary)" stroke-width="5"/>
        <circle cx="86" cy="108" r="42" fill="#0d0e10" stroke="var(--w-primary)" stroke-width="5"/>
        <circle cx="86" cy="108" r="24" fill="none" stroke="var(--w-accent)" stroke-width="3.5"/>
        <circle cx="86" cy="108" r="7" fill="var(--w-accent)"/>
        <circle cx="234" cy="108" r="42" fill="#0d0e10" stroke="var(--w-primary)" stroke-width="5"/>
        <circle cx="234" cy="108" r="24" fill="none" stroke="var(--w-accent)" stroke-width="3.5"/>
        <circle cx="234" cy="108" r="7" fill="var(--w-accent)"/>
        <rect x="136" y="70" width="48" height="20" rx="3" fill="var(--w-secondary)"/>
        <circle cx="150" cy="130" r="6" fill="var(--w-primary)"/><circle cx="170" cy="130" r="6" fill="var(--w-primary)"/>
        <rect x="134" y="146" width="52" height="8" rx="4" fill="var(--w-accent)"/>
      </svg>
      <div class="hh-tag">BRONX · 1973</div>
      <div class="hh-cassette"><span>MIXTAPE</span><div><i></i><i></i></div><em>SIDE A</em></div>
      <div class="hh-chain" aria-hidden="true"></div>
    </div>`,

  electronic: `
    <div class="el-art">
      <svg class="el-grid" viewBox="0 0 700 500" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="el-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--w-accent)" stop-opacity="0"/>
            <stop offset="1" stop-color="var(--w-accent)" stop-opacity="1"/>
          </linearGradient>
        </defs>
        <g stroke="url(#el-fade)" stroke-width="1.6">
          <line x1="350" y1="200" x2="-260" y2="500"/><line x1="350" y1="200" x2="-100" y2="500"/>
          <line x1="350" y1="200" x2="50" y2="500"/><line x1="350" y1="200" x2="180" y2="500"/>
          <line x1="350" y1="200" x2="290" y2="500"/><line x1="350" y1="200" x2="410" y2="500"/>
          <line x1="350" y1="200" x2="520" y2="500"/><line x1="350" y1="200" x2="650" y2="500"/>
          <line x1="350" y1="200" x2="800" y2="500"/><line x1="350" y1="200" x2="960" y2="500"/>
        </g>
        <g stroke="var(--w-accent)" opacity=".55">
          <line x1="0" y1="214" x2="700" y2="214" stroke-width="2"/>
          <line x1="0" y1="236" x2="700" y2="236"/><line x1="0" y1="266" x2="700" y2="266"/>
          <line x1="0" y1="306" x2="700" y2="306"/><line x1="0" y1="358" x2="700" y2="358"/>
          <line x1="0" y1="424" x2="700" y2="424"/><line x1="0" y1="500" x2="700" y2="500"/>
        </g>
      </svg>
      <div class="el-orb"></div>
      <div class="el-scan"></div>
      <svg class="el-wave" viewBox="0 0 420 80" aria-hidden="true">
        <path d="M0 40 L40 40 L52 12 L64 68 L76 40 L120 40 L130 26 L140 54 L150 40 L210 40 L220 4 L232 76 L244 40 L300 40 L312 22 L324 58 L336 40 L420 40" fill="none" stroke="var(--w-primary)" stroke-width="3"/>
      </svg>
      <div class="el-hud el-hud-a">SYS//128.0 BPM</div>
      <div class="el-hud el-hud-b">RAVE SIGNAL ▮▮▮▯</div>
      <span class="el-glitch-bar g1"></span><span class="el-glitch-bar g2"></span>
      <div class="el-corner el-corner-a"></div><div class="el-corner el-corner-b"></div>
    </div>`,

  metal: `
    <div class="mt-art">
      <div class="mt-engrave"></div>
      <svg class="mt-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="mt-eclipse" cx="40%" cy="36%" r="72%">
            <stop offset="0" stop-color="#d63838"/><stop offset=".45" stop-color="#8a1616"/><stop offset=".85" stop-color="#3c0808"/><stop offset="1" stop-color="#1c0303"/>
          </radialGradient>
          <linearGradient id="mt-steel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#6f717c"/><stop offset=".45" stop-color="#ece8de"/><stop offset=".6" stop-color="#c9cbd4"/><stop offset="1" stop-color="#4c4e58"/>
          </linearGradient>
          <pattern id="mt-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#07070a" stroke-width="1.2" opacity=".55"/>
          </pattern>
          <pattern id="mt-lattice" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M11 0 L22 11 L11 22 L0 11 Z" fill="none" stroke="#c9cbd4" stroke-width="1" opacity=".35"/>
          </pattern>
          <clipPath id="mt-eclipse-clip"><circle cx="448" cy="140" r="108"/></clipPath>
          <path id="mt-spike" d="M450 330 L447 0 L453 0 Z" fill="#c9cbd4"/>
        </defs>

        <!-- dark halo rays -->
        <g opacity=".15">
          <use href="#mt-spike" transform="rotate(-90 450 330)"/><use href="#mt-spike" transform="rotate(-67.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(-45 450 330)"/><use href="#mt-spike" transform="rotate(-22.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(0 450 330)"/><use href="#mt-spike" transform="rotate(22.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(45 450 330)"/><use href="#mt-spike" transform="rotate(67.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(90 450 330)"/><use href="#mt-spike" transform="rotate(112.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(135 450 330)"/><use href="#mt-spike" transform="rotate(157.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(180 450 330)"/><use href="#mt-spike" transform="rotate(202.5 450 330)"/>
          <use href="#mt-spike" transform="rotate(225 450 330)"/><use href="#mt-spike" transform="rotate(247.5 450 330)"/>
        </g>

        <!-- blood eclipse -->
        <circle cx="448" cy="140" r="136" fill="none" stroke="#c9cbd4" stroke-width="1" opacity=".25" stroke-dasharray="2 9"/>
        <circle cx="448" cy="140" r="122" fill="none" stroke="#c9cbd4" stroke-width="1.2" opacity=".35"/>
        <circle cx="448" cy="140" r="108" fill="url(#mt-eclipse)"/>
        <g clip-path="url(#mt-eclipse-clip)">
          <circle cx="448" cy="140" r="108" fill="url(#mt-hatch)" opacity=".5"/>
          <g fill="#2a0606" opacity=".45"><circle cx="410" cy="112" r="16"/><circle cx="474" cy="176" r="22"/><circle cx="490" cy="108" r="11"/></g>
          <circle cx="492" cy="104" r="102" fill="#07070a"/>
        </g>
        <circle cx="492" cy="104" r="102" fill="none" stroke="#b32626" stroke-width="1.6" opacity=".55"/>
        <circle cx="448" cy="140" r="108" fill="none" stroke="#e6e2d8" stroke-width="1.2" opacity=".28"/>

        <!-- runic sigil -->
        <g fill="none" stroke="#c9cbd4" opacity=".55">
          <circle cx="450" cy="330" r="208" stroke-width="1.8"/>
          <circle cx="450" cy="330" r="194" stroke-width="1" stroke-dasharray="3 9"/>
          <circle cx="450" cy="330" r="224" stroke-width="1" stroke-dasharray="2 14" opacity=".7"/>
          <polygon points="450,518 339,178 629,388 271,388 560,178" stroke-width="1.9"/>
          <circle cx="450" cy="330" r="108" stroke-width="1" opacity=".6"/>
        </g>
        <g fill="#b32626">
          <circle cx="450" cy="518" r="4"/><circle cx="339" cy="178" r="4"/><circle cx="629" cy="388" r="4"/><circle cx="271" cy="388" r="4"/><circle cx="560" cy="178" r="4"/>
        </g>

        <!-- steel sword emblem -->
        <g class="mt-sword">
          <g fill="none" stroke="#c9cbd4" stroke-width="1.8" opacity=".72" stroke-linecap="round">
            <path d="M 394 414 C 360 396 328 376 300 344"/><path d="M 392 424 C 356 420 322 410 290 392"/><path d="M 394 434 C 362 444 332 458 306 478"/>
            <path d="M 506 414 C 540 396 572 376 600 344"/><path d="M 508 424 C 544 420 578 410 610 392"/><path d="M 506 434 C 538 444 568 458 594 478"/>
          </g>
          <path d="M450 92 L464 152 L460 420 L440 420 L436 152 Z" fill="url(#mt-steel)" stroke="#07070a" stroke-width="1.8" stroke-linejoin="round"/>
          <line x1="450" y1="112" x2="450" y2="414" stroke="#3a3c46" stroke-width="2" opacity=".7"/>
          <rect x="390" y="416" width="120" height="12" rx="3" fill="#0c0c10" stroke="#c9cbd4" stroke-width="2"/>
          <rect x="442" y="428" width="16" height="84" fill="#0c0c10" stroke="#c9cbd4" stroke-width="1.8"/>
          <g stroke="#c9cbd4" stroke-width="1.2" opacity=".6"><line x1="442" y1="444" x2="458" y2="452"/><line x1="442" y1="460" x2="458" y2="468"/><line x1="442" y1="476" x2="458" y2="484"/><line x1="442" y1="492" x2="458" y2="500"/></g>
          <circle cx="450" cy="526" r="15" fill="#0c0c10" stroke="#c9cbd4" stroke-width="2.2"/>
          <circle cx="450" cy="526" r="5" fill="#b32626"/>
        </g>

        <!-- diamond lattice corner -->
        <rect x="36" y="88" width="140" height="140" fill="url(#mt-lattice)" opacity=".5"/>
      </svg>
      <div class="mt-rune-line">OBSIDIAN ARCHIVE · VOL. VII</div>
      <div class="mt-thorns mt-thorns-a"></div><div class="mt-thorns mt-thorns-b"></div>
    </div>`,

  folk: `
    <div class="fk-art">
      <div class="fk-grid-lines"></div>
      <svg class="fk-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <pattern id="fk-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#2a241c" stroke-width="1" opacity=".45"/>
          </pattern>
          <pattern id="fk-hatch2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
            <line x1="0" y1="0" x2="0" y2="5" stroke="#2a241c" stroke-width=".8" opacity=".32"/>
          </pattern>
          <linearGradient id="fk-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ecb95e"/><stop offset="1" stop-color="#c8693a"/>
          </linearGradient>
          <clipPath id="fk-sun-clip"><circle cx="436" cy="152" r="62"/></clipPath>
        </defs>

        <!-- engraved sun & rays -->
        <g stroke="#c8693a" stroke-width="2.4" stroke-linecap="round" opacity=".75">
          <line x1="436" y1="74" x2="436" y2="56"/><line x1="467" y1="84" x2="479" y2="69"/><line x1="489" y1="108" x2="505" y2="99"/>
          <line x1="499" y1="139" x2="517" y2="137"/><line x1="497" y1="170" x2="514" y2="177"/><line x1="482" y1="198" x2="494" y2="213"/>
          <line x1="405" y1="84" x2="393" y2="69"/><line x1="383" y1="108" x2="367" y2="99"/><line x1="373" y1="139" x2="355" y2="137"/>
          <line x1="375" y1="170" x2="358" y2="177"/><line x1="390" y1="198" x2="378" y2="213"/><line x1="436" y1="204" x2="436" y2="222"/>
        </g>
        <circle cx="436" cy="152" r="62" fill="url(#fk-sun)" stroke="#2a241c" stroke-width="2.5"/>
        <g clip-path="url(#fk-sun-clip)">
          <circle cx="436" cy="152" r="62" fill="url(#fk-hatch)" opacity=".55"/>
          <circle cx="436" cy="152" r="44" fill="none" stroke="#2a241c" stroke-width="1.4" stroke-dasharray="3 5" opacity=".6"/>
          <circle cx="436" cy="152" r="24" fill="none" stroke="#2a241c" stroke-width="1.2" opacity=".4"/>
        </g>

        <!-- birds -->
        <g fill="none" stroke="#2a241c" stroke-width="2.4" stroke-linecap="round" opacity=".75">
          <path d="M 268 120 q 9 -11 18 0 q 9 -11 18 0"/>
          <path d="M 314 98 q 7 -9 14 0 q 7 -9 14 0"/>
          <path d="M 236 96 q 6 -8 12 0 q 6 -8 12 0"/>
        </g>

        <!-- woodcut mountain bands -->
        <path d="M -20 352 L 64 236 L 124 288 L 204 178 L 286 280 L 346 226 L 420 304 L 494 238 L 558 300 L 620 252 L 620 580 L -20 580 Z" fill="#aab18e" stroke="#2a241c" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M -20 352 L 64 236 L 124 288 L 204 178 L 286 280 L 346 226 L 420 304 L 494 238 L 558 300 L 620 252 L 620 580 L -20 580 Z" fill="url(#fk-hatch2)"/>
        <g fill="none" stroke="#f6efdd" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".85">
          <path d="M 204 178 L 192 198 L 202 194 L 208 204 L 216 196"/>
          <path d="M 346 226 L 336 242 L 344 240 L 350 248 L 356 240"/>
          <path d="M 494 238 L 486 252 L 492 250 L 498 256 L 504 250"/>
          <path d="M 64 236 L 56 250 L 62 248 L 66 254 L 72 248"/>
        </g>

        <path d="M -20 414 L 84 316 L 158 370 L 244 286 L 328 366 L 398 320 L 478 390 L 548 340 L 620 404 L 620 580 L -20 580 Z" fill="#7c9273" stroke="#2a241c" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M -20 414 L 84 316 L 158 370 L 244 286 L 328 366 L 398 320 L 478 390 L 548 340 L 620 404 L 620 580 L -20 580 Z" fill="url(#fk-hatch)" opacity=".45"/>
        <g fill="none" stroke="#2a241c" stroke-width="1.4" opacity=".42">
          <path d="M 84 316 L 116 378 L 136 424"/><path d="M 244 286 L 268 342 L 284 392"/><path d="M 478 390 L 500 432"/>
        </g>

        <!-- front fields -->
        <path d="M -20 478 C 100 438 222 452 334 468 C 446 484 534 458 620 442 L 620 580 L -20 580 Z" fill="#d9b36b" stroke="#2a241c" stroke-width="2.4"/>
        <path d="M -20 522 C 110 492 240 514 364 526 C 468 536 548 520 620 506 L 620 580 L -20 580 Z" fill="#c98d4f" stroke="#2a241c" stroke-width="2.4"/>
        <g fill="none" stroke="#2a241c" stroke-width="1.6" opacity=".45">
          <path d="M 20 500 C 120 472 230 486 330 500"/><path d="M 60 548 C 180 522 300 540 430 546"/>
        </g>

        <!-- wheat sprigs -->
        <g class="fk-wheat" fill="none" stroke="#8a5a2a" stroke-width="2.4" stroke-linecap="round">
          <path d="M 506 342 C 500 292 502 242 518 192"/>
          <path d="M 524 348 C 526 300 540 254 566 214"/>
          <path d="M 490 338 C 480 300 470 268 454 238"/>
          <g fill="#d9a441" stroke="#2a241c" stroke-width="1.6">
            <ellipse cx="520" cy="204" rx="6" ry="12" transform="rotate(18 520 204)"/><ellipse cx="507" cy="218" rx="6" ry="12" transform="rotate(-46 507 218)"/>
            <ellipse cx="521" cy="230" rx="6" ry="12" transform="rotate(14 521 230)"/><ellipse cx="508" cy="244" rx="6" ry="12" transform="rotate(-46 508 244)"/>
            <ellipse cx="521" cy="258" rx="6" ry="12" transform="rotate(12 521 258)"/><ellipse cx="508" cy="272" rx="6" ry="12" transform="rotate(-46 508 272)"/>
            <ellipse cx="562" cy="226" rx="6" ry="12" transform="rotate(34 562 226)"/><ellipse cx="546" cy="238" rx="6" ry="12" transform="rotate(-24 546 238)"/>
            <ellipse cx="554" cy="256" rx="6" ry="12" transform="rotate(34 554 256)"/><ellipse cx="538" cy="268" rx="6" ry="12" transform="rotate(-24 538 268)"/>
            <ellipse cx="545" cy="288" rx="6" ry="12" transform="rotate(32 545 288)"/><ellipse cx="529" cy="298" rx="6" ry="12" transform="rotate(-24 529 298)"/>
            <ellipse cx="452" cy="244" rx="5.5" ry="11" transform="rotate(-34 452 244)"/><ellipse cx="466" cy="256" rx="5.5" ry="11" transform="rotate(26 466 256)"/>
            <ellipse cx="460" cy="272" rx="5.5" ry="11" transform="rotate(-34 460 272)"/><ellipse cx="474" cy="284" rx="5.5" ry="11" transform="rotate(26 474 284)"/>
            <ellipse cx="468" cy="300" rx="5.5" ry="11" transform="rotate(-34 468 300)"/>
          </g>
          <path d="M 498 322 C 506 318 520 320 528 326" stroke="#a84f2f" stroke-width="5" stroke-linecap="round"/>
        </g>

        <!-- seed marks -->
        <g fill="#2a241c" opacity=".55">
          <circle cx="86" cy="128" r="2"/><circle cx="128" cy="108" r="1.6"/><circle cx="160" cy="150" r="1.8"/>
          <circle cx="560" cy="118" r="1.8"/><circle cx="110" cy="182" r="1.6"/>
        </g>
      </svg>
      <div class="fk-postage"><span>FIELD POST</span><svg viewBox="0 0 40 24" aria-hidden="true"><circle cx="29" cy="7" r="4" fill="#c8693a"/><path d="M2 22 L14 8 L21 16 L27 10 L38 22 Z" fill="#4f6b52"/></svg><b>8¢</b><em>PLATE 08</em></div>
      <div class="fk-stamp">ROOTS · FIELD NOTES</div>
      <div class="fk-stitch"></div>
    </div>`,

  latin: `
    <div class="lt-art">
      <div class="lt-tile"></div>
      <svg class="lt-sun" viewBox="0 0 260 260" aria-hidden="true">
        <defs><path id="lt-ray" d="M130 24 L143 74 L117 74Z"/></defs>
        <g fill="var(--w-primary)">
          <use href="#lt-ray"/><use href="#lt-ray" transform="rotate(30 130 130)"/><use href="#lt-ray" transform="rotate(60 130 130)"/>
          <use href="#lt-ray" transform="rotate(90 130 130)"/><use href="#lt-ray" transform="rotate(120 130 130)"/><use href="#lt-ray" transform="rotate(150 130 130)"/>
          <use href="#lt-ray" transform="rotate(180 130 130)"/><use href="#lt-ray" transform="rotate(210 130 130)"/><use href="#lt-ray" transform="rotate(240 130 130)"/>
          <use href="#lt-ray" transform="rotate(270 130 130)"/><use href="#lt-ray" transform="rotate(300 130 130)"/><use href="#lt-ray" transform="rotate(330 130 130)"/>
          <circle cx="130" cy="130" r="64"/>
        </g>
        <circle cx="130" cy="130" r="44" fill="var(--w-secondary)"/>
        <circle cx="130" cy="130" r="26" fill="var(--w-ink)"/>
      </svg>
      <svg class="lt-palm lt-palm-a" viewBox="0 0 260 320" aria-hidden="true">
        <path d="M138 320 C 128 240 150 160 188 86" fill="none" stroke="var(--w-ink)" stroke-width="12" stroke-linecap="round"/>
        <g fill="var(--w-accent)">
          <path d="M188 86 C 140 70 96 90 66 128 C 110 112 148 108 188 86Z"/>
          <path d="M188 86 C 164 40 120 22 76 28 C 118 44 150 64 188 86Z"/>
          <path d="M188 86 C 210 46 246 40 278 56 C 244 66 216 76 188 86Z"/>
          <path d="M188 86 C 224 96 246 126 256 160 C 228 134 208 114 188 86Z"/>
          <path d="M188 86 C 150 104 128 132 118 166 C 142 138 164 112 188 86Z"/>
        </g>
      </svg>
      <svg class="lt-palm lt-palm-b" viewBox="0 0 260 320" aria-hidden="true">
        <path d="M100 320 C 110 250 92 180 64 116" fill="none" stroke="var(--w-ink)" stroke-width="10" stroke-linecap="round"/>
        <g fill="var(--w-accent)">
          <path d="M64 116 C 104 96 144 104 176 132 C 134 124 100 126 64 116Z"/>
          <path d="M64 116 C 80 70 116 48 158 48 C 120 66 92 88 64 116Z"/>
          <path d="M64 116 C 40 78 8 62 -22 68 C 8 80 38 98 64 116Z"/>
          <path d="M64 116 C 30 126 4 152 -10 184 C 20 160 44 138 64 116Z"/>
        </g>
      </svg>
      <svg class="lt-waves" viewBox="0 0 700 180" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 66 Q 60 16 120 66 T 240 66 T 360 66 T 480 66 T 600 66 T 720 66 V180 H0Z" fill="var(--w-accent)"/>
        <path d="M0 108 Q 60 58 120 108 T 240 108 T 360 108 T 480 108 T 600 108 T 720 108 V180 H0Z" fill="var(--w-ink)" opacity=".94"/>
        <path d="M0 146 Q 60 100 120 146 T 240 146 T 360 146 T 480 146 T 600 146 T 720 146 V180 H0Z" fill="var(--w-primary)"/>
      </svg>
      <div class="lt-birds"><i></i><i></i><i></i></div>
      <div class="lt-badge">CARIBE · RITMO · SOL</div>
    </div>`,

  classical: `
    <div class="cl-art">
      <div class="cl-marble"></div>
      <svg class="cl-scene" viewBox="0 0 600 560" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cl-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f8e8bc"/><stop offset=".48" stop-color="#cfa65e"/><stop offset="1" stop-color="#7e5c25"/>
          </linearGradient>
          <linearGradient id="cl-gold-v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f8e8bc"/><stop offset=".5" stop-color="#c9a45c"/><stop offset="1" stop-color="#6f5120"/>
          </linearGradient>
          <radialGradient id="cl-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#d9b46a" stop-opacity=".36"/><stop offset=".58" stop-color="#d9b46a" stop-opacity=".1"/><stop offset="1" stop-color="#d9b46a" stop-opacity="0"/>
          </radialGradient>
          <path id="cl-leaf" d="M0 0 C 12 -10 30 -8 40 0 C 30 8 12 10 0 0 Z"/>
        </defs>

        <!-- light rays from upper right -->
        <g opacity=".5">
          <line x1="560" y1="-30" x2="150" y2="560" stroke="#c9a45c" stroke-width="1" opacity=".32"/>
          <line x1="560" y1="-30" x2="270" y2="560" stroke="#c9a45c" stroke-width="1" opacity=".26"/>
          <line x1="560" y1="-30" x2="390" y2="560" stroke="#c9a45c" stroke-width="1" opacity=".2"/>
          <line x1="560" y1="-30" x2="510" y2="560" stroke="#c9a45c" stroke-width="1" opacity=".18"/>
          <line x1="560" y1="-30" x2="40" y2="420" stroke="#c9a45c" stroke-width="1" opacity=".22"/>
          <line x1="560" y1="-30" x2="20" y2="250" stroke="#c9a45c" stroke-width="1" opacity=".18"/>
        </g>
        <circle cx="404" cy="296" r="310" fill="url(#cl-glow)"/>

        <!-- concert hall arcade -->
        <g fill="none" stroke="#c9a45c" stroke-width="1.4" opacity=".22">
          <path d="M 24 560 L 24 350 A 56 56 0 0 1 136 350 L 136 560"/>
          <path d="M 150 560 L 150 350 A 56 56 0 0 1 262 350 L 262 560"/>
          <path d="M 18 350 L 142 350 M 144 350 L 268 350"/>
          <line x1="0" y1="376" x2="290" y2="376"/>
          <line x1="80" y1="294" x2="80" y2="350"/><line x1="206" y1="294" x2="206" y2="350"/>
        </g>

        <!-- flowing staff ribbon -->
        <g class="cl-ribbon" fill="none" stroke="#c9a45c" opacity=".8">
          <path d="M -20 142 C 110 88 214 182 348 136 C 462 96 540 136 620 104" stroke-width="1.2"/>
          <path d="M -20 149 C 110 95 214 189 348 143 C 462 103 540 143 620 111" stroke-width="1.2"/>
          <path d="M -20 156 C 110 102 214 196 348 150 C 462 110 540 150 620 118" stroke-width="1.2"/>
          <path d="M -20 163 C 110 109 214 203 348 157 C 462 117 540 157 620 125" stroke-width="1.2"/>
          <path d="M -20 170 C 110 116 214 210 348 164 C 462 124 540 164 620 132" stroke-width="1.2"/>
        </g>
        <g class="cl-notes" fill="url(#cl-gold)">
          <ellipse cx="118" cy="118" rx="10" ry="7" transform="rotate(-22 118 118)"/><path d="M127 116 V80" stroke="#d9b46a" stroke-width="2.6"/>
          <ellipse cx="182" cy="142" rx="10" ry="7" transform="rotate(-22 182 142)"/><path d="M191 140 V104" stroke="#d9b46a" stroke-width="2.6"/>
          <path d="M127 80 L191 104 L191 112 L127 88 Z"/>
          <ellipse cx="286" cy="162" rx="10" ry="7" transform="rotate(-22 286 162)"/><path d="M295 160 V124" stroke="#d9b46a" stroke-width="2.6"/>
          <ellipse cx="438" cy="118" rx="10" ry="7" transform="rotate(-22 438 118)"/><path d="M447 116 V80" stroke="#d9b46a" stroke-width="2.6"/>
          <ellipse cx="502" cy="130" rx="10" ry="7" transform="rotate(-22 502 130)"/><path d="M511 128 V92" stroke="#d9b46a" stroke-width="2.6"/>
          <path d="M447 80 L511 92 L511 100 L447 88 Z"/>
          <ellipse cx="566" cy="112" rx="9" ry="6.5" transform="rotate(-22 566 112)"/><path d="M574 110 V78" stroke="#d9b46a" stroke-width="2.4"/>
        </g>

        <!-- laurel wreath -->
        <g class="cl-wreath" transform="translate(466 244) scale(0.84)">
          <g fill="none" stroke="url(#cl-gold-v)" stroke-width="2.4" opacity=".85">
            <path d="M 0 150 C -92 124 -128 26 -62 -78"/>
            <path d="M 0 150 C 92 124 128 26 62 -78"/>
          </g>
          <g fill="url(#cl-gold-v)" opacity=".92">
            <use href="#cl-leaf" transform="translate(-28 128) rotate(152)"/>
            <use href="#cl-leaf" transform="translate(-62 98) rotate(132)"/>
            <use href="#cl-leaf" transform="translate(-86 58) rotate(112)"/>
            <use href="#cl-leaf" transform="translate(-98 12) rotate(92)"/>
            <use href="#cl-leaf" transform="translate(-92 -34) rotate(70)"/>
            <use href="#cl-leaf" transform="translate(-76 -72) rotate(48)"/>
            <use href="#cl-leaf" transform="translate(28 128) rotate(28) scale(-1 1)"/>
            <use href="#cl-leaf" transform="translate(62 98) rotate(48) scale(-1 1)"/>
            <use href="#cl-leaf" transform="translate(86 58) rotate(68) scale(-1 1)"/>
            <use href="#cl-leaf" transform="translate(98 12) rotate(88) scale(-1 1)"/>
            <use href="#cl-leaf" transform="translate(92 -34) rotate(110) scale(-1 1)"/>
            <use href="#cl-leaf" transform="translate(76 -72) rotate(132) scale(-1 1)"/>
          </g>
          <g fill="#f3d992" opacity=".9">
            <circle cx="-48" cy="116" r="3.4"/><circle cx="-78" cy="78" r="3.2"/><circle cx="-98" cy="34" r="3"/>
            <circle cx="-96" cy="-12" r="2.8"/><circle cx="-82" cy="-54" r="2.6"/>
            <circle cx="48" cy="116" r="3.4"/><circle cx="78" cy="78" r="3.2"/><circle cx="98" cy="34" r="3"/>
            <circle cx="96" cy="-12" r="2.8"/><circle cx="82" cy="-54" r="2.6"/>
          </g>
          <path d="M -14 148 L 14 148 L 8 170 L -8 170 Z" fill="url(#cl-gold-v)"/>
        </g>

        <!-- gilded lyre emblem -->
        <g class="cl-lyre" transform="translate(466 248) scale(0.88)">
          <g fill="none" stroke="#3a2412" stroke-width="1.2" opacity=".5">
            <path d="M -22 58 C -60 32 -62 -22 -34 -54 C -28 -60 -18 -56 -20 -46 C -36 -22 -34 18 -10 44" stroke="none"/>
          </g>
          <!-- arms -->
          <g fill="none" stroke="url(#cl-gold-v)" stroke-width="7" stroke-linecap="round">
            <path d="M -20 54 C -56 28 -58 -22 -32 -52 C -26 -58 -18 -54 -20 -44 C -34 -22 -32 18 -8 42"/>
            <path d="M 20 54 C 56 28 58 -22 32 -52 C 26 -58 18 -54 20 -44 C 34 -22 32 18 8 42"/>
          </g>
          <!-- scrolls -->
          <g fill="none" stroke="url(#cl-gold-v)" stroke-width="4" stroke-linecap="round">
            <path d="M -32 -52 C -42 -62 -28 -70 -22 -60"/>
            <path d="M 32 -52 C 42 -62 28 -70 22 -60"/>
          </g>
          <!-- crossbar -->
          <rect x="-38" y="-36" width="76" height="8" rx="4" fill="url(#cl-gold-v)" stroke="#3a2412" stroke-width="1.4"/>
          <circle cx="-42" cy="-32" r="5" fill="url(#cl-gold-v)"/><circle cx="42" cy="-32" r="5" fill="url(#cl-gold-v)"/>
          <!-- strings -->
          <g stroke="#f8e8bc" stroke-width="1.6" opacity=".92">
            <line x1="-18" y1="-28" x2="-18" y2="54"/><line x1="-9" y1="-28" x2="-9" y2="54"/><line x1="0" y1="-28" x2="0" y2="54"/>
            <line x1="9" y1="-28" x2="9" y2="54"/><line x1="18" y1="-28" x2="18" y2="54"/>
          </g>
          <!-- base -->
          <rect x="-32" y="54" width="64" height="9" rx="3" fill="url(#cl-gold-v)" stroke="#3a2412" stroke-width="1.4"/>
          <path d="M -36 80 L 36 80 L 27 63 L -27 63 Z" fill="url(#cl-gold-v)" stroke="#3a2412" stroke-width="1.6"/>
          <line x1="-22" y1="72" x2="22" y2="72" stroke="#3a2412" stroke-width="1.2" opacity=".55"/>
          <!-- finial diamond -->
          <path d="M 0 -92 L 11 -76 L 0 -60 L -11 -76 Z" fill="url(#cl-gold-v)" stroke="#3a2412" stroke-width="1.2"/>
          <path d="M 0 -86 L 5 -76 L 0 -66 L -5 -76 Z" fill="#f8e8bc" opacity=".7"/>
        </g>

        <!-- corner flourishes -->
        <g fill="none" stroke="url(#cl-gold-v)" stroke-width="1.6" opacity=".8">
          <path d="M 26 66 C 26 44 44 26 66 26 M 26 52 C 32 42 42 32 52 26 M 34 66 C 34 50 50 34 66 34"/>
          <path d="M 574 66 C 574 44 556 26 534 26 M 574 52 C 568 42 558 32 548 26"/>
          <path d="M 26 494 C 26 516 44 534 66 534 M 26 508 C 32 518 42 528 52 534"/>
          <path d="M 574 494 C 574 516 556 534 534 534 M 574 508 C 568 518 558 528 548 534"/>
        </g>
        <g fill="#f3d992" opacity=".7">
          <circle cx="196" cy="212" r="1.6"/><circle cx="248" cy="330" r="1.8"/><circle cx="536" cy="210" r="1.6"/>
          <circle cx="486" cy="446" r="1.8"/><circle cx="308" cy="486" r="1.5"/><circle cx="60" cy="220" r="1.5"/>
        </g>
      </svg>
      <div class="cl-seal">ARCHIVE<br><b>No. 10</b></div>
      <div class="cl-caption">OPUS · 1600 — PRESENT</div>
      <div class="cl-corners"><i></i><i></i><i></i><i></i></div>
    </div>`,

  pop: `
    <div class="pp-art">
      <div class="pp-blob pp-blob-a"></div>
      <div class="pp-blob pp-blob-b"></div>
      <div class="pp-blob pp-blob-c"></div>
      <div class="pp-grid"></div>
      <svg class="pp-cd" viewBox="0 0 220 220" aria-hidden="true">
        <defs>
          <linearGradient id="pp-chrome" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#9fe8ff"/>
            <stop offset=".5" stop-color="#ffb3e6"/><stop offset=".75" stop-color="#d4ff7a"/><stop offset="1" stop-color="#ffffff"/>
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r="96" fill="url(#pp-chrome)" stroke="#2a1238" stroke-width="5"/>
        <circle cx="110" cy="110" r="74" fill="none" stroke="#2a1238" stroke-width="2" opacity=".35"/>
        <circle cx="110" cy="110" r="36" fill="#ff3d8b" stroke="#2a1238" stroke-width="4"/>
        <circle cx="110" cy="110" r="11" fill="#fff8f2" stroke="#2a1238" stroke-width="4"/>
        <path d="M110 14 A96 96 0 0 1 206 110" fill="none" stroke="#ffffff" stroke-width="10" opacity=".7"/>
      </svg>
      <svg class="pp-star pp-star-a" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z" fill="#fff8f2" stroke="#2a1238" stroke-width="4"/></svg>
      <svg class="pp-star pp-star-b" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z" fill="#d8ff4f" stroke="#2a1238" stroke-width="4"/></svg>
      <svg class="pp-heart" viewBox="0 0 120 110" aria-hidden="true"><path d="M60 102 C 12 68 4 38 24 20 C 40 6 56 16 60 30 C 64 16 80 6 96 20 C 116 38 108 68 60 102Z" fill="#ff3d8b" stroke="#2a1238" stroke-width="5"/></svg>
      <div class="pp-sticker pp-sticker-a">100% HITS!</div>
      <div class="pp-sticker pp-sticker-b">★ Y2K ★</div>
      <div class="pp-bubble pp-bubble-a"></div>
      <div class="pp-bubble pp-bubble-b"></div>
      <div class="pp-bubble pp-bubble-c"></div>
    </div>`,

  eastasia: `
    <div class="ea-art">
      <div class="ea-sky"></div>
      <svg class="ea-scene" viewBox="0 0 800 560" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="ea-sun-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffe9a6"/><stop offset=".36" stop-color="#ffb35c"/><stop offset=".68" stop-color="#ff5b8a"/><stop offset="1" stop-color="#e23f9a"/>
          </linearGradient>
          <linearGradient id="ea-sil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#22124e"/><stop offset="1" stop-color="#120a2e"/>
          </linearGradient>
          <linearGradient id="ea-cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffa9bd" stop-opacity=".85"/><stop offset="1" stop-color="#7a3a8f" stop-opacity=".12"/>
          </linearGradient>
          <radialGradient id="ea-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#ffb35c" stop-opacity=".5"/><stop offset=".55" stop-color="#ff5b8a" stop-opacity=".16"/><stop offset="1" stop-color="#ff5b8a" stop-opacity="0"/>
          </radialGradient>
          <pattern id="ea-stars-p" width="120" height="90" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="18" r="1.2" fill="#fff3e0" opacity=".8"/><circle cx="62" cy="42" r="1" fill="#fff3e0" opacity=".6"/>
            <circle cx="96" cy="14" r="1.4" fill="#fff3e0" opacity=".75"/><circle cx="38" cy="74" r="1" fill="#fff3e0" opacity=".5"/>
            <circle cx="108" cy="66" r="1.1" fill="#fff3e0" opacity=".6"/>
          </pattern>
          <pattern id="ea-wins" width="10" height="13" patternUnits="userSpaceOnUse">
            <rect x="2.5" y="3.5" width="4.5" height="5.5" fill="#ffcf7a" opacity=".75"/>
          </pattern>
          <mask id="ea-sun-mask">
            <rect x="150" y="120" width="380" height="320" fill="#fff"/>
            <g fill="#000">
              <rect x="150" y="304" width="380" height="5"/><rect x="150" y="320" width="380" height="7"/>
              <rect x="150" y="338" width="380" height="9"/><rect x="150" y="358" width="380" height="12"/>
              <rect x="150" y="380" width="380" height="16"/><rect x="150" y="404" width="380" height="22"/>
            </g>
          </mask>
          <clipPath id="ea-sun-clip"><circle cx="330" cy="292" r="128"/></clipPath>
        </defs>

        <!-- stars & sparkles -->
        <rect x="0" y="0" width="800" height="310" fill="url(#ea-stars-p)"/>
        <g fill="#fff3e0">
          <path d="M 96 58 l 2.6 7 l 7 2.6 l -7 2.6 l -2.6 7 l -2.6 -7 l -7 -2.6 l 7 -2.6 Z" opacity=".9"/>
          <path d="M 596 60 l 2.2 6 l 6 2.2 l -6 2.2 l -2.2 6 l -2.2 -6 l -6 -2.2 l 6 -2.2 Z" opacity=".8"/>
          <path d="M 724 112 l 2 5.4 l 5.4 2 l -5.4 2 l -2 5.4 l -2 -5.4 l -5.4 -2 l 5.4 -2 Z" opacity=".7"/>
        </g>

        <!-- retro clouds -->
        <g class="ea-clouds">
          <path d="M 40 190 C 110 172 200 176 300 186 C 250 198 130 202 40 190 Z" fill="url(#ea-cloud)" opacity=".72"/>
          <path d="M 470 164 C 550 146 680 150 792 162 C 712 180 580 182 470 164 Z" fill="url(#ea-cloud)" opacity=".68"/>
          <path d="M 380 238 C 450 224 540 228 620 238 C 560 252 460 254 380 238 Z" fill="url(#ea-cloud)" opacity=".5"/>
          <path d="M 20 262 C 80 250 160 252 230 260 C 180 272 90 274 20 262 Z" fill="url(#ea-cloud)" opacity=".42"/>
          <path d="M 560 272 C 620 260 700 262 780 272 C 720 284 640 286 560 272 Z" fill="url(#ea-cloud)" opacity=".46"/>
        </g>

        <!-- striped sun with neon rings -->
        <circle cx="330" cy="292" r="260" fill="url(#ea-glow)"/>
        <circle cx="330" cy="292" r="190" fill="none" stroke="#4fe3d0" stroke-width="1.2" opacity=".35" stroke-dasharray="3 9"/>
        <circle cx="330" cy="292" r="168" fill="none" stroke="#ff9ab0" stroke-width="1.4" opacity=".4"/>
        <circle cx="330" cy="292" r="146" fill="none" stroke="#ffe1a0" stroke-width="1.8" opacity=".65"/>
        <g clip-path="url(#ea-sun-clip)" mask="url(#ea-sun-mask)">
          <circle cx="330" cy="292" r="128" fill="url(#ea-sun-g)"/>
          <rect x="190" y="248" width="280" height="2.4" fill="#ffe9a6" opacity=".45"/>
          <rect x="190" y="270" width="280" height="3" fill="#ff9ab0" opacity=".3"/>
        </g>

        <!-- horizon glow line -->
        <line x1="0" y1="420" x2="800" y2="420" stroke="#ffb347" stroke-width="2" opacity=".7"/>
        <line x1="0" y1="424" x2="800" y2="424" stroke="#ff4fa3" stroke-width="1.4" opacity=".45"/>

        <!-- perspective neon grid -->
        <g stroke="#4fe3d0" stroke-width="1.3" opacity=".42">
          <line x1="330" y1="420" x2="-260" y2="560"/><line x1="330" y1="420" x2="-60" y2="560"/><line x1="330" y1="420" x2="110" y2="560"/>
          <line x1="330" y1="420" x2="240" y2="560"/><line x1="330" y1="420" x2="330" y2="560"/><line x1="330" y1="420" x2="420" y2="560"/>
          <line x1="330" y1="420" x2="550" y2="560"/><line x1="330" y1="420" x2="720" y2="560"/><line x1="330" y1="420" x2="920" y2="560"/><line x1="330" y1="420" x2="1100" y2="560"/>
          <line x1="0" y1="438" x2="800" y2="438"/><line x1="0" y1="458" x2="800" y2="458"/><line x1="0" y1="484" x2="800" y2="484"/>
          <line x1="0" y1="516" x2="800" y2="516"/><line x1="0" y1="554" x2="800" y2="554"/>
        </g>
        <g stroke="#ff4fa3" stroke-width="1.2" opacity=".3">
          <line x1="330" y1="420" x2="180" y2="560"/><line x1="330" y1="420" x2="480" y2="560"/>
        </g>

        <!-- flat skyline silhouette -->
        <path d="M 0 420 L 0 392 L 30 392 L 30 368 L 58 368 L 58 398 L 86 398 L 86 356 L 110 356 L 110 384 L 136 384 L 136 344 L 164 344 L 164 372 L 192 372 L 192 398 L 222 398 L 222 374 L 254 374 L 254 350 L 278 350 L 278 388 L 310 388 L 310 402 L 342 402 L 342 378 L 374 378 L 374 360 L 398 360 L 398 394 L 430 394 L 430 406 L 462 406 L 462 380 L 492 380 L 492 352 L 516 352 L 516 386 L 548 386 L 548 398 L 578 398 L 578 368 L 606 368 L 606 344 L 630 344 L 630 376 L 662 376 L 662 400 L 696 400 L 696 362 L 724 362 L 724 386 L 758 386 L 758 402 L 788 402 L 788 384 L 800 384 L 800 420 Z" fill="url(#ea-sil)"/>
        <path d="M 0 420 L 0 392 L 30 392 L 30 368 L 58 368 L 58 398 L 86 398 L 86 356 L 110 356 L 110 384 L 136 384 L 136 344 L 164 344 L 164 372 L 192 372 L 192 398 L 222 398 L 222 374 L 254 374 L 254 350 L 278 350 L 278 388 L 310 388 L 310 402 L 342 402 L 342 378 L 374 378 L 374 360 L 398 360 L 398 394 L 430 394 L 430 406 L 462 406 L 462 380 L 492 380 L 492 352 L 516 352 L 516 386 L 548 386 L 548 398 L 578 398 L 578 368 L 606 368 L 606 344 L 630 344 L 630 376 L 662 376 L 662 400 L 696 400 L 696 362 L 724 362 L 724 386 L 758 386 L 758 402 L 788 402 L 788 384 L 800 384 L 800 420 Z" fill="url(#ea-wins)" opacity=".8"/>
        <!-- radio tower -->
        <g stroke="#1b0f3f" stroke-width="3" fill="none" stroke-linecap="round">
          <line x1="446" y1="420" x2="446" y2="318"/><line x1="446" y1="420" x2="432" y2="382"/><line x1="446" y1="420" x2="460" y2="382"/>
          <line x1="438" y1="376" x2="454" y2="376"/><line x1="441" y1="354" x2="451" y2="354"/><line x1="443" y1="336" x2="449" y2="336"/>
        </g>
        <circle cx="446" cy="312" r="3.6" fill="#ff4fa3"/><circle cx="446" cy="312" r="10" fill="#ff4fa3" opacity=".25"/>

        <!-- sun glints on the grid -->
        <g fill="#ffd27a">
          <rect x="292" y="434" width="76" height="4" rx="2" opacity=".8"/>
          <rect x="274" y="448" width="112" height="4.5" rx="2.2" opacity=".62"/>
          <rect x="252" y="466" width="156" height="5" rx="2.5" opacity=".46"/>
          <rect x="228" y="490" width="204" height="5.5" rx="2.7" opacity=".32"/>
        </g>

        <!-- flat cut-paper palms -->
        <g transform="translate(632 220) scale(0.94)">
          <path d="M128 300 C 118 230 140 160 168 100" fill="none" stroke="#120b2b" stroke-width="11" stroke-linecap="round"/>
          <g fill="#120b2b">
            <path d="M168 100 C 126 76 84 80 48 108 C 92 102 130 106 168 100Z"/>
            <path d="M168 100 C 150 54 112 30 68 30 C 108 48 140 70 168 100Z"/>
            <path d="M168 100 C 194 58 230 40 266 44 C 232 58 202 76 168 100Z"/>
            <path d="M168 100 C 204 104 236 128 254 164 C 220 140 194 118 168 100Z"/>
            <path d="M168 100 C 128 112 100 138 86 172 C 118 146 144 122 168 100Z"/>
            <path d="M168 100 C 176 132 172 164 156 194 C 160 162 162 130 168 100Z"/>
          </g>
        </g>
        <g transform="translate(0 268) scale(0.62)">
          <path d="M92 300 C 100 240 86 180 60 128" fill="none" stroke="#120b2b" stroke-width="10" stroke-linecap="round"/>
          <g fill="#120b2b">
            <path d="M60 128 C 96 108 132 112 164 134 C 126 128 94 132 60 128Z"/>
            <path d="M60 128 C 74 88 104 66 142 64 C 108 82 84 104 60 128Z"/>
            <path d="M60 128 C 36 94 8 80 -20 86 C 8 98 36 114 60 128Z"/>
            <path d="M60 128 C 30 140 8 166 -4 198 C 22 172 44 148 60 128Z"/>
          </g>
        </g>

        <!-- retro glitch bars -->
        <rect x="60" y="330" width="86" height="4" fill="#4fe3d0" opacity=".5"/>
        <rect x="84" y="340" width="44" height="3" fill="#ff4fa3" opacity=".5"/>
        <rect x="706" y="262" width="64" height="4" fill="#ff4fa3" opacity=".45"/>
      </svg>
      <div class="ea-cassette">
        <span class="ea-cassette-top">CITY POP · 1984</span>
        <div class="ea-cassette-window"><i></i><i></i></div>
        <span class="ea-cassette-bottom">SIDE A · TOKYO NIGHT</span>
      </div>
      <div class="ea-vertical">都市流行 · 夜のドライブ</div>
    </div>`,

  reggae: `
    <div class="rg-art">
      <svg class="rg-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="rg-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#ffc72c"/><stop offset="1" stop-color="#d99a12"/>
          </linearGradient>
          <radialGradient id="rg-disc" cx="42%" cy="36%" r="74%">
            <stop offset="0" stop-color="#1d3a2c"/><stop offset=".55" stop-color="#12261d"/><stop offset="1" stop-color="#0a1711"/>
          </radialGradient>
          <pattern id="rg-check" width="26" height="26" patternUnits="userSpaceOnUse">
            <rect width="13" height="13" fill="#f4ecd8"/><rect x="13" y="13" width="13" height="13" fill="#f4ecd8"/>
          </pattern>
          <clipPath id="rg-disc-clip"><circle cx="392" cy="292" r="152"/></clipPath>
        </defs>

        <!-- bass ripple rings -->
        <g fill="none" stroke="#1faa59">
          <circle cx="392" cy="292" r="196" stroke-width="2.2" opacity=".6" stroke-dasharray="4 9"/>
          <circle cx="392" cy="292" r="234" stroke-width="1.6" opacity=".42"/>
          <circle cx="392" cy="292" r="276" stroke-width="1.2" opacity=".28" stroke-dasharray="2 10"/>
        </g>

        <!-- tricolor diagonal bands -->
        <g transform="rotate(-24 300 300)" opacity=".92">
          <rect x="-160" y="474" width="920" height="22" fill="#1faa59"/>
          <rect x="-160" y="500" width="920" height="22" fill="#ffc72c"/>
          <rect x="-160" y="526" width="920" height="22" fill="#e63946"/>
        </g>

        <!-- big speaker / vinyl disc -->
        <circle cx="392" cy="292" r="172" fill="#0c1c15" stroke="#ffc72c" stroke-width="2.6"/>
        <g clip-path="url(#rg-disc-clip)">
          <circle cx="392" cy="292" r="152" fill="url(#rg-disc)"/>
          <g fill="none" stroke="#ffc72c" opacity=".5">
            <circle cx="392" cy="292" r="140" stroke-width="1.4"/><circle cx="392" cy="292" r="126" stroke-width="1.2"/>
            <circle cx="392" cy="292" r="112" stroke-width="1.4"/><circle cx="392" cy="292" r="98" stroke-width="1.2"/>
            <circle cx="392" cy="292" r="84" stroke-width="1.4"/><circle cx="392" cy="292" r="72" stroke-width="1.2"/>
          </g>
          <circle cx="392" cy="292" r="62" fill="url(#rg-gold)"/>
          <circle cx="392" cy="292" r="62" fill="none" stroke="#07130f" stroke-width="2.4"/>
          <circle cx="392" cy="292" r="44" fill="none" stroke="#07130f" stroke-width="2" opacity=".55"/>
          <circle cx="392" cy="292" r="14" fill="#07130f"/>
          <path d="M 392 238 A 54 54 0 0 1 446 292" fill="none" stroke="#fff3cf" stroke-width="3" opacity=".55"/>
        </g>
        <g fill="#07130f" stroke="#ffc72c" stroke-width="1.6">
          <circle cx="392" cy="132" r="6"/><circle cx="392" cy="452" r="6"/><circle cx="232" cy="292" r="6"/><circle cx="552" cy="292" r="6"/>
        </g>

        <!-- equalizer bars -->
        <g fill="#ffc72c">
          <rect x="46" y="182" width="11" height="22" rx="2"/><rect x="63" y="166" width="11" height="38" rx="2"/>
          <rect x="80" y="146" width="11" height="58" rx="2"/><rect x="97" y="160" width="11" height="44" rx="2"/>
          <rect x="114" y="132" width="11" height="72" rx="2" fill="#1faa59"/><rect x="131" y="150" width="11" height="54" rx="2" fill="#1faa59"/>
          <rect x="148" y="172" width="11" height="32" rx="2" fill="#e63946"/><rect x="165" y="156" width="11" height="48" rx="2" fill="#e63946"/>
          <rect x="182" y="174" width="11" height="30" rx="2"/><rect x="199" y="162" width="11" height="42" rx="2"/>
        </g>
        <line x1="40" y1="204" x2="218" y2="204" stroke="#f4ecd8" stroke-width="1.4" opacity=".35"/>

        <!-- stars / dots -->
        <g fill="#f4ecd8">
          <path d="M 90 96 l 2.6 7 l 7 2.6 l -7 2.6 l -2.6 7 l -2.6 -7 l -7 -2.6 l 7 -2.6 Z" opacity=".85"/>
          <path d="M 540 92 l 2.2 6 l 6 2.2 l -6 2.2 l -2.2 6 l -2.2 -6 l -6 -2.2 l 6 -2.2 Z" opacity=".7"/>
          <circle cx="200" cy="100" r="1.8" opacity=".6"/><circle cx="262" cy="140" r="1.5" opacity=".5"/>
        </g>

        <!-- checker strip -->
        <rect x="0" y="548" width="600" height="32" fill="url(#rg-check)" opacity=".92"/>
        <line x1="0" y1="548" x2="600" y2="548" stroke="#07130f" stroke-width="3"/>
      </svg>
      <div class="rg-label">SOUND SYSTEM · KINGSTON</div>
      <div class="rg-tag">SELECTA!</div>
    </div>`,

  african: `
    <div class="af-art">
      <svg class="af-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <pattern id="af-weave" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="7" height="14" fill="#f2b134" opacity=".1"/>
            <rect x="7" width="7" height="7" fill="#1e8a5a" opacity=".12"/>
          </pattern>
          <clipPath id="af-sun-clip"><circle cx="392" cy="286" r="128"/></clipPath>
          <path id="af-tri" d="M 392 150 L 380 110 L 404 110 Z" fill="#f2b134"/>
        </defs>
        <rect width="600" height="580" fill="url(#af-weave)"/>

        <!-- kente woven strip block -->
        <g class="af-kente">
          <rect x="40" y="96" width="30" height="228" fill="#f2b134"/>
          <rect x="70" y="96" width="16" height="228" fill="#1e8a5a"/>
          <rect x="86" y="96" width="16" height="228" fill="#d9622b"/>
          <rect x="102" y="96" width="30" height="228" fill="#f2b134"/>
          <rect x="132" y="96" width="16" height="228" fill="#10160f"/>
          <rect x="148" y="96" width="16" height="228" fill="#1e8a5a"/>
          <rect x="164" y="96" width="30" height="228" fill="#d9622b"/>
          <g fill="#10160f" opacity=".82">
            <rect x="46" y="120" width="18" height="10"/><rect x="46" y="170" width="18" height="10"/><rect x="46" y="220" width="18" height="10"/><rect x="46" y="270" width="18" height="10"/>
            <rect x="108" y="120" width="18" height="10"/><rect x="108" y="170" width="18" height="10"/><rect x="108" y="220" width="18" height="10"/><rect x="108" y="270" width="18" height="10"/>
          </g>
          <g fill="#f8ecd4" opacity=".85">
            <rect x="70" y="140" width="16" height="8"/><rect x="70" y="190" width="16" height="8"/><rect x="70" y="240" width="16" height="8"/>
            <rect x="148" y="140" width="16" height="8"/><rect x="148" y="190" width="16" height="8"/><rect x="148" y="240" width="16" height="8"/>
          </g>
          <rect x="34" y="96" width="166" height="228" fill="none" stroke="#f8ecd4" stroke-width="2.4" opacity=".8"/>
        </g>

        <!-- triangular rays around sun -->
        <g opacity=".9">
          <use href="#af-tri"/><use href="#af-tri" transform="rotate(30 392 286)"/><use href="#af-tri" transform="rotate(60 392 286)"/>
          <use href="#af-tri" transform="rotate(90 392 286)"/><use href="#af-tri" transform="rotate(120 392 286)"/><use href="#af-tri" transform="rotate(150 392 286)"/>
          <use href="#af-tri" transform="rotate(180 392 286)"/><use href="#af-tri" transform="rotate(210 392 286)"/><use href="#af-tri" transform="rotate(240 392 286)"/>
          <use href="#af-tri" transform="rotate(270 392 286)"/><use href="#af-tri" transform="rotate(300 392 286)"/><use href="#af-tri" transform="rotate(330 392 286)"/>
        </g>

        <!-- big woven sun -->
        <circle cx="392" cy="286" r="142" fill="none" stroke="#f2b134" stroke-width="1.8" opacity=".6" stroke-dasharray="2 8"/>
        <circle cx="392" cy="286" r="128" fill="#d9622b" stroke="#f8ecd4" stroke-width="3"/>
        <g clip-path="url(#af-sun-clip)">
          <circle cx="392" cy="286" r="128" fill="url(#af-weave)"/>
          <circle cx="392" cy="286" r="100" fill="none" stroke="#f8ecd4" stroke-width="2.4" opacity=".75"/>
          <circle cx="392" cy="286" r="72" fill="none" stroke="#f8ecd4" stroke-width="2" opacity=".65"/>
          <circle cx="392" cy="286" r="42" fill="#f2b134" stroke="#10160f" stroke-width="2.4"/>
          <path d="M 392 262 L 406 286 L 392 310 L 378 286 Z" fill="#10160f"/>
        </g>

        <!-- adinkra-like symbols -->
        <g fill="none" stroke="#f8ecd4" stroke-width="3" opacity=".85" stroke-linecap="round">
          <circle cx="512" cy="440" r="24"/><circle cx="512" cy="440" r="8" fill="#f2b134" stroke="none"/>
          <path d="M 470 490 h 84 M 482 478 v 24 M 494 478 v 24 M 506 478 v 24 M 518 478 v 24 M 530 478 v 24 M 542 478 v 24"/>
          <path d="M 300 478 C 318 458 342 462 350 484 C 358 506 334 520 318 506 C 306 496 314 478 330 482"/>
        </g>
        <g stroke="#1e8a5a" stroke-width="3" opacity=".8"><line x1="250" y1="452" x2="250" y2="506"/><line x1="264" y1="442" x2="264" y2="516"/></g>
        <g fill="#f8ecd4"><circle cx="548" cy="110" r="2.4"/><circle cx="570" cy="140" r="1.8"/><circle cx="520" cy="84" r="1.6"/></g>
      </svg>
      <div class="af-label">KENTE · ADINKRA · HIGH LIFE</div>
    </div>`,

  southasia: `
    <div class="sa-art">
      <svg class="sa-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="sa-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#ff9f1c" stop-opacity=".35"/><stop offset=".6" stop-color="#e6397a" stop-opacity=".1"/><stop offset="1" stop-color="#e6397a" stop-opacity="0"/>
          </radialGradient>
          <path id="sa-petal" d="M 0 -196 C 30 -160 30 -124 0 -104 C -30 -124 -30 -160 0 -196 Z"/>
          <path id="sa-petal-mid" d="M 0 -152 C 24 -124 24 -96 0 -80 C -24 -96 -24 -124 0 -152 Z"/>
          <path id="sa-petal-in" d="M 0 -110 C 18 -90 18 -70 0 -58 C -18 -70 -18 -90 0 -110 Z"/>
        </defs>
        <circle cx="400" cy="290" r="320" fill="url(#sa-glow)"/>

        <!-- mandala -->
        <g transform="translate(400 290)">
          <circle r="206" fill="none" stroke="#ff9f1c" stroke-width="2" opacity=".7"/>
          <circle r="218" fill="none" stroke="#e6397a" stroke-width="1.4" opacity=".6" stroke-dasharray="2 9"/>
          <g fill="#e6397a" opacity=".92">
            <use href="#sa-petal"/><use href="#sa-petal" transform="rotate(22.5)"/><use href="#sa-petal" transform="rotate(45)"/>
            <use href="#sa-petal" transform="rotate(67.5)"/><use href="#sa-petal" transform="rotate(90)"/><use href="#sa-petal" transform="rotate(112.5)"/>
            <use href="#sa-petal" transform="rotate(135)"/><use href="#sa-petal" transform="rotate(157.5)"/><use href="#sa-petal" transform="rotate(180)"/>
            <use href="#sa-petal" transform="rotate(202.5)"/><use href="#sa-petal" transform="rotate(225)"/><use href="#sa-petal" transform="rotate(247.5)"/>
            <use href="#sa-petal" transform="rotate(270)"/><use href="#sa-petal" transform="rotate(292.5)"/><use href="#sa-petal" transform="rotate(315)"/>
            <use href="#sa-petal" transform="rotate(337.5)"/>
          </g>
          <g fill="#ff9f1c">
            <use href="#sa-petal-mid"/><use href="#sa-petal-mid" transform="rotate(30)"/><use href="#sa-petal-mid" transform="rotate(60)"/>
            <use href="#sa-petal-mid" transform="rotate(90)"/><use href="#sa-petal-mid" transform="rotate(120)"/><use href="#sa-petal-mid" transform="rotate(150)"/>
            <use href="#sa-petal-mid" transform="rotate(180)"/><use href="#sa-petal-mid" transform="rotate(210)"/><use href="#sa-petal-mid" transform="rotate(240)"/>
            <use href="#sa-petal-mid" transform="rotate(270)"/><use href="#sa-petal-mid" transform="rotate(300)"/><use href="#sa-petal-mid" transform="rotate(330)"/>
          </g>
          <g fill="#19a7a0">
            <use href="#sa-petal-in"/><use href="#sa-petal-in" transform="rotate(45)"/><use href="#sa-petal-in" transform="rotate(90)"/>
            <use href="#sa-petal-in" transform="rotate(135)"/><use href="#sa-petal-in" transform="rotate(180)"/><use href="#sa-petal-in" transform="rotate(225)"/>
            <use href="#sa-petal-in" transform="rotate(270)"/><use href="#sa-petal-in" transform="rotate(315)"/>
          </g>
          <circle r="52" fill="#ff9f1c" stroke="#1c0f2e" stroke-width="3"/>
          <circle r="34" fill="#e6397a"/>
          <circle r="16" fill="#fff2df"/>
          <circle r="6" fill="#1c0f2e"/>
        </g>

        <!-- paisley -->
        <g transform="translate(96 190) rotate(-24)">
          <path d="M 0 40 C -46 24 -58 -26 -22 -54 C 8 -76 48 -54 46 -16 C 44 10 22 22 6 10 C -6 0 2 -18 18 -16 C 26 -14 28 -4 22 4" fill="none" stroke="#19a7a0" stroke-width="4" stroke-linecap="round"/>
          <path d="M -8 26 C -34 10 -38 -22 -14 -40 C 4 -54 28 -44 30 -22" fill="none" stroke="#e6397a" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
          <g fill="#ff9f1c"><circle cx="-2" cy="-18" r="4"/><circle cx="12" cy="-30" r="3"/><circle cx="-16" cy="-4" r="3"/></g>
        </g>
        <g transform="translate(84 372) rotate(150) scale(0.72)">
          <path d="M 0 40 C -46 24 -58 -26 -22 -54 C 8 -76 48 -54 46 -16 C 44 10 22 22 6 10 C -6 0 2 -18 18 -16 C 26 -14 28 -4 22 4" fill="none" stroke="#ff9f1c" stroke-width="4" stroke-linecap="round"/>
          <path d="M -8 26 C -34 10 -38 -22 -14 -40 C 4 -54 28 -44 30 -22" fill="none" stroke="#e6397a" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
        </g>

        <!-- marigold garland -->
        <g fill="#ff9f1c">
          <circle cx="52" cy="84" r="7"/><circle cx="76" cy="92" r="7"/><circle cx="98" cy="104" r="7"/><circle cx="118" cy="120" r="7"/><circle cx="134" cy="140" r="7"/><circle cx="146" cy="162" r="7"/>
        </g>
        <g fill="#fff2df"><circle cx="64" cy="80" r="2.4"/><circle cx="108" cy="104" r="2.4"/><circle cx="140" cy="142" r="2.4"/></g>
        <g fill="#fff2df">
          <path d="M 548 96 l 2.6 7 l 7 2.6 l -7 2.6 l -2.6 7 l -2.6 -7 l -7 -2.6 l 7 -2.6 Z" opacity=".8"/>
          <circle cx="526" cy="142" r="2" opacity=".6"/><circle cx="566" cy="150" r="1.8" opacity=".55"/><circle cx="250" cy="480" r="2" opacity=".6"/>
        </g>
      </svg>
      <div class="sa-label">RAGA · TALA · RANGOLI</div>
    </div>`,

  mena: `
    <div class="mn-art">
      <svg class="mn-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="mn-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f6d58c"/><stop offset=".5" stop-color="#e0b25a"/><stop offset="1" stop-color="#9a6f2a"/>
          </linearGradient>
          <g id="mn-star8">
            <rect x="-104" y="-104" width="208" height="208" fill="none" stroke="#e0b25a" stroke-width="2.4"/>
            <rect x="-104" y="-104" width="208" height="208" fill="none" stroke="#e0b25a" stroke-width="2.4" transform="rotate(45)"/>
            <polygon points="0,-146 30,-104 82,-104 60,-60 104,-38 60,-8 82,38 30,38 0,76 -30,38 -82,38 -60,-8 -104,-38 -60,-60 -82,-104 -30,-104" fill="none" stroke="#2a9d8f" stroke-width="2"/>
          </g>
        </defs>

        <!-- pointed arch -->
        <path d="M 236 540 L 236 262 C 236 168 320 96 404 44 C 488 96 572 168 572 262 L 572 540" fill="none" stroke="#e0b25a" stroke-width="2.4" opacity=".55"/>
        <path d="M 256 540 L 256 266 C 256 180 330 112 404 68 C 478 112 552 180 552 266 L 552 540" fill="none" stroke="#2a9d8f" stroke-width="1.4" opacity=".5" stroke-dasharray="3 8"/>

        <!-- girih star rosette -->
        <g transform="translate(404 300)">
          <circle r="196" fill="none" stroke="#e0b25a" stroke-width="1.8" opacity=".7"/>
          <circle r="182" fill="none" stroke="#e0b25a" stroke-width="1.2" opacity=".55" stroke-dasharray="2 8"/>
          <use href="#mn-star8"/>
          <use href="#mn-star8" transform="rotate(22.5) scale(0.82)" opacity=".8"/>
          <circle r="118" fill="#0b1f2a" fill-opacity=".55" stroke="#e0b25a" stroke-width="2"/>
          <use href="#mn-star8" transform="rotate(0) scale(0.55)"/>
          <circle r="46" fill="#c8553d" stroke="#f6ead2" stroke-width="2"/>
          <circle r="22" fill="#e0b25a"/>
          <circle r="8" fill="#0b1f2a"/>
        </g>

        <!-- crescent & stars -->
        <g transform="translate(112 112)">
          <path d="M 26 -44 A 46 46 0 1 0 46 38 A 36 36 0 1 1 26 -44 Z" fill="url(#mn-gold)"/>
          <path d="M 30 -22 l 3.4 9 l 9 3.4 l -9 3.4 l -3.4 9 l -3.4 -9 l -9 -3.4 l 9 -3.4 Z" fill="#f6ead2" transform="translate(52 -10)"/>
        </g>
        <g fill="#f6ead2"><circle cx="70" cy="210" r="2.2" opacity=".7"/><circle cx="190" cy="86" r="2" opacity=".6"/><circle cx="536" cy="120" r="2.2" opacity=".65"/><circle cx="560" cy="200" r="1.8" opacity=".55"/></g>

        <!-- hanging lantern -->
        <g transform="translate(120 300)">
          <line x1="0" y1="-96" x2="0" y2="-50" stroke="#e0b25a" stroke-width="2.4"/>
          <circle cx="0" cy="-20" r="44" fill="#e0b25a" opacity=".12"/>
          <path d="M 0 -52 L 22 -26 L 22 14 L 0 38 L -22 14 L -22 -26 Z" fill="#0b1f2a" stroke="#e0b25a" stroke-width="2.6"/>
          <path d="M 0 -34 L 12 -20 L 12 6 L 0 22 L -12 6 L -12 -20 Z" fill="#e0b25a" opacity=".85"/>
          <line x1="0" y1="38" x2="0" y2="58" stroke="#e0b25a" stroke-width="2.4"/>
          <circle cx="0" cy="62" r="5" fill="#c8553d"/>
        </g>

        <!-- arabesque scrolls -->
        <g fill="none" stroke="#e0b25a" stroke-width="2.6" stroke-linecap="round" opacity=".8">
          <path d="M 40 520 C 70 492 110 498 120 524 C 128 546 100 558 86 542 C 76 530 88 516 102 522"/>
          <path d="M 156 540 C 180 514 214 518 224 542"/>
        </g>
        <!-- zigzag strip -->
        <g fill="none" stroke="#2a9d8f" stroke-width="2" opacity=".7">
          <path d="M 0 558 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14 l 20 -14 l 20 14"/>
        </g>
      </svg>
      <div class="mn-label">MAQAM · TARAB · ARABESQUE</div>
    </div>`,

  seasia: `
    <div class="se-art">
      <svg class="se-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="se-gong" cx="40%" cy="34%" r="74%">
            <stop offset="0" stop-color="#ffe29a"/><stop offset=".45" stop-color="#e8b54a"/><stop offset=".85" stop-color="#a8762a"/><stop offset="1" stop-color="#6e4a18"/>
          </radialGradient>
          <linearGradient id="se-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#c8922f"/>
          </linearGradient>
        </defs>
        <circle cx="404" cy="286" r="330" fill="#17a589" opacity=".08"/>

        <!-- lotus petal fan behind gong -->
        <g transform="translate(404 286)" fill="#0f4a40" stroke="#e8b54a" stroke-width="1.6" opacity=".75">
          <path d="M 0 0 C -60 -70 -70 -150 0 -230 C 70 -150 60 -70 0 0 Z" transform="rotate(-48)"/>
          <path d="M 0 0 C -60 -70 -70 -150 0 -230 C 70 -150 60 -70 0 0 Z" transform="rotate(-24)"/>
          <path d="M 0 0 C -60 -70 -70 -150 0 -230 C 70 -150 60 -70 0 0 Z"/>
          <path d="M 0 0 C -60 -70 -70 -150 0 -230 C 70 -150 60 -70 0 0 Z" transform="rotate(24)"/>
          <path d="M 0 0 C -60 -70 -70 -150 0 -230 C 70 -150 60 -70 0 0 Z" transform="rotate(48)"/>
        </g>

        <!-- gamelan gong -->
        <circle cx="404" cy="286" r="176" fill="none" stroke="#e8b54a" stroke-width="1.8" opacity=".55" stroke-dasharray="3 9"/>
        <circle cx="404" cy="286" r="158" fill="url(#se-gong)" stroke="#06231f" stroke-width="3"/>
        <circle cx="404" cy="286" r="132" fill="none" stroke="#06231f" stroke-width="2.4" opacity=".55"/>
        <circle cx="404" cy="286" r="108" fill="none" stroke="#06231f" stroke-width="2" opacity=".45"/>
        <circle cx="404" cy="286" r="72" fill="#c8922f" stroke="#06231f" stroke-width="2.6"/>
        <circle cx="404" cy="286" r="44" fill="url(#se-gong)" stroke="#06231f" stroke-width="2.6"/>
        <circle cx="404" cy="286" r="16" fill="#06231f"/>
        <path d="M 404 150 A 136 136 0 0 1 540 286" fill="none" stroke="#fff3d0" stroke-width="4" opacity=".4" stroke-linecap="round"/>

        <!-- angklung / bamboo bars -->
        <g class="se-bars">
          <rect x="56" y="222" width="20" height="210" rx="10" fill="url(#se-bar)"/>
          <rect x="86" y="180" width="20" height="252" rx="10" fill="#17a589"/>
          <rect x="116" y="244" width="20" height="188" rx="10" fill="url(#se-bar)"/>
          <rect x="146" y="150" width="20" height="282" rx="10" fill="#ff6f61"/>
          <rect x="176" y="204" width="20" height="228" rx="10" fill="url(#se-bar)"/>
          <rect x="206" y="256" width="20" height="176" rx="10" fill="#17a589"/>
          <g stroke="#06231f" stroke-width="3" opacity=".55"><line x1="48" y1="300" x2="234" y2="300"/><line x1="48" y1="386" x2="234" y2="386"/></g>
        </g>

        <!-- water ripple waves -->
        <g fill="none" stroke="#17a589" stroke-width="3" stroke-linecap="round">
          <path d="M-20 510 Q 40 490 100 510 T 220 510 T 340 510 T 460 510 T 580 510 T 700 510" opacity=".85"/>
          <path d="M-20 534 Q 40 514 100 534 T 220 534 T 340 534 T 460 534 T 580 534 T 700 534" opacity=".6"/>
          <path d="M-20 558 Q 40 538 100 558 T 220 558 T 340 558 T 460 558 T 580 558 T 700 558" opacity=".4"/>
        </g>
        <g fill="#e8b54a"><circle cx="300" cy="120" r="2.4" opacity=".8"/><circle cx="512" cy="90" r="2" opacity=".7"/><circle cx="544" cy="180" r="1.8" opacity=".6"/><circle cx="262" cy="196" r="1.8" opacity=".6"/></g>
      </svg>
      <div class="se-label">GAMELAN · ANGKLUNG · TROPIC</div>
    </div>`,

  gospel: `
    <div class="gs-art">
      <svg class="gs-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="gs-ray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffe6a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="gs-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#f2c14e" stop-opacity=".4"/><stop offset=".6" stop-color="#c9184a" stop-opacity=".12"/><stop offset="1" stop-color="#c9184a" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="410" cy="260" r="330" fill="url(#gs-glow)"/>

        <!-- light rays from top -->
        <g opacity=".8">
          <polygon points="360,0 420,0 250,580 120,580" fill="url(#gs-ray)"/>
          <polygon points="430,0 500,0 540,580 400,580" fill="url(#gs-ray)" opacity=".7"/>
          <polygon points="520,0 560,0 640,420 580,480" fill="url(#gs-ray)" opacity=".55"/>
        </g>

        <!-- gothic pointed arch window -->
        <path d="M 250 544 L 250 260 C 250 160 330 92 410 44 C 490 92 570 160 570 260 L 570 544 Z" fill="#0e0922" stroke="#f2c14e" stroke-width="3.4"/>
        <path d="M 266 544 L 266 264 C 266 172 338 108 410 64 C 482 108 554 172 554 264 L 554 544" fill="none" stroke="#f2c14e" stroke-width="1.4" opacity=".6"/>

        <!-- rose window -->
        <g transform="translate(410 252)">
          <circle r="120" fill="#150e2e" stroke="#f2c14e" stroke-width="3"/>
          <g>
            <path d="M 0 0 L 0 -116 A 116 116 0 0 1 58 -100 Z" fill="#c9184a" opacity=".9"/>
            <path d="M 0 0 L 58 -100 A 116 116 0 0 1 100 -58 Z" fill="#f2c14e" opacity=".9"/>
            <path d="M 0 0 L 100 -58 A 116 116 0 0 1 116 0 Z" fill="#3a86ff" opacity=".85"/>
            <path d="M 0 0 L 116 0 A 116 116 0 0 1 100 58 Z" fill="#8b5cf6" opacity=".9"/>
            <path d="M 0 0 L 100 58 A 116 116 0 0 1 58 100 Z" fill="#f2c14e" opacity=".9"/>
            <path d="M 0 0 L 58 100 A 116 116 0 0 1 0 116 Z" fill="#c9184a" opacity=".9"/>
            <path d="M 0 0 L 0 116 A 116 116 0 0 1 -58 100 Z" fill="#3a86ff" opacity=".85"/>
            <path d="M 0 0 L -58 100 A 116 116 0 0 1 -100 58 Z" fill="#f2c14e" opacity=".9"/>
            <path d="M 0 0 L -100 58 A 116 116 0 0 1 -116 0 Z" fill="#8b5cf6" opacity=".9"/>
            <path d="M 0 0 L -116 0 A 116 116 0 0 1 -100 -58 Z" fill="#c9184a" opacity=".9"/>
            <path d="M 0 0 L -100 -58 A 116 116 0 0 1 -58 -100 Z" fill="#3a86ff" opacity=".85"/>
            <path d="M 0 0 L -58 -100 A 116 116 0 0 1 0 -116 Z" fill="#f2c14e" opacity=".9"/>
          </g>
          <g fill="none" stroke="#150e2e" stroke-width="4">
            <circle r="116"/><circle r="58"/>
            <line x1="0" y1="0" x2="0" y2="-116"/><line x1="0" y1="0" x2="58" y2="-100"/><line x1="0" y1="0" x2="100" y2="-58"/>
            <line x1="0" y1="0" x2="116" y2="0"/><line x1="0" y1="0" x2="100" y2="58"/><line x1="0" y1="0" x2="58" y2="100"/>
            <line x1="0" y1="0" x2="0" y2="116"/><line x1="0" y1="0" x2="-58" y2="100"/><line x1="0" y1="0" x2="-100" y2="58"/>
            <line x1="0" y1="0" x2="-116" y2="0"/><line x1="0" y1="0" x2="-100" y2="-58"/><line x1="0" y1="0" x2="-58" y2="-100"/>
          </g>
          <circle r="34" fill="#f2c14e" stroke="#150e2e" stroke-width="4"/>
          <circle r="14" fill="#c9184a"/>
        </g>

        <!-- lancet panels -->
        <g>
          <path d="M 300 540 L 300 408 C 300 388 314 372 332 366 C 350 372 364 388 364 408 L 364 540 Z" fill="#3a86ff" opacity=".55" stroke="#f2c14e" stroke-width="2"/>
          <path d="M 382 540 L 382 398 C 382 376 396 360 410 352 C 424 360 438 376 438 398 L 438 540 Z" fill="#c9184a" opacity=".7" stroke="#f2c14e" stroke-width="2"/>
          <path d="M 456 540 L 456 408 C 456 388 470 372 488 366 C 506 372 520 388 520 408 L 520 540 Z" fill="#f2c14e" opacity=".6" stroke="#f2c14e" stroke-width="2"/>
          <g stroke="#f2c14e" stroke-width="1.4" opacity=".6"><line x1="300" y1="450" x2="364" y2="450"/><line x1="382" y1="440" x2="438" y2="440"/><line x1="456" y1="450" x2="520" y2="450"/><line x1="300" y1="498" x2="364" y2="498"/><line x1="382" y1="492" x2="438" y2="492"/><line x1="456" y1="498" x2="520" y2="498"/></g>
        </g>

        <!-- sparkles -->
        <g fill="#ffe6a3">
          <path d="M 120 140 l 3 8.4 l 8.4 3 l -8.4 3 l -3 8.4 l -3 -8.4 l -8.4 -3 l 8.4 -3 Z" opacity=".85"/>
          <path d="M 190 320 l 2.4 6.6 l 6.6 2.4 l -6.6 2.4 l -2.4 6.6 l -2.4 -6.6 l -6.6 -2.4 l 6.6 -2.4 Z" opacity=".7"/>
          <path d="M 90 420 l 2 5.6 l 5.6 2 l -5.6 2 l -2 5.6 l -2 -5.6 l -5.6 -2 l 5.6 -2 Z" opacity=".6"/>
          <circle cx="160" cy="90" r="2" opacity=".7"/><circle cx="230" cy="230" r="1.8" opacity=".6"/>
        </g>
      </svg>
      <div class="gs-label">GOSPEL · HALLELUJAH · LIGHT</div>
    </div>`,

  europe: `
    <div class="eu-art">
      <svg class="eu-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <defs>
          <pattern id="eu-stitch-r" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 4 4 L 22 22 M 22 4 L 4 22" stroke="#c8553d" stroke-width="3.2" stroke-linecap="round"/>
          </pattern>
          <pattern id="eu-stitch-b" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M 4 4 L 22 22 M 22 4 L 4 22" stroke="#1f4e8c" stroke-width="3.2" stroke-linecap="round"/>
          </pattern>
        </defs>

        <!-- big azulejo tile -->
        <g transform="rotate(3 486 184)">
          <rect x="398" y="96" width="176" height="176" rx="4" fill="#f8f1df" stroke="#1b2a41" stroke-width="2.6"/>
          <rect x="408" y="106" width="156" height="156" fill="none" stroke="#1f4e8c" stroke-width="2"/>
          <path d="M 486 122 C 520 152 520 176 486 194 C 452 176 452 152 486 122 Z M 486 246 C 520 216 520 192 486 174 C 452 192 452 216 486 246 Z M 420 184 C 450 150 472 150 486 184 C 472 218 450 218 420 184 Z M 552 184 C 522 150 500 150 486 184 C 500 218 522 218 552 184 Z" fill="#1f4e8c"/>
          <circle cx="486" cy="184" r="20" fill="#e3b23c" stroke="#1b2a41" stroke-width="2"/>
          <circle cx="486" cy="184" r="8" fill="#c8553d"/>
          <g fill="#e3b23c"><path d="M 404 102 l 22 0 l -22 22 Z"/><path d="M 568 102 l -22 0 l 22 22 Z"/><path d="M 404 266 l 22 0 l -22 -22 Z"/><path d="M 568 266 l -22 0 l 22 -22 Z"/></g>
        </g>

        <!-- small tile strip -->
        <g transform="translate(36 150) rotate(-3 36 36)">
          <rect x="0" y="0" width="72" height="72" rx="3" fill="#f8f1df" stroke="#1b2a41" stroke-width="2.2"/>
          <rect x="5" y="5" width="62" height="62" fill="none" stroke="#1f4e8c" stroke-width="1.6"/>
          <path d="M 36 14 L 48 36 L 36 58 L 24 36 Z" fill="#1f4e8c"/><circle cx="36" cy="36" r="6" fill="#e3b23c"/>
        </g>

        <!-- olive branch -->
        <g class="eu-olive">
          <path d="M 50 470 C 110 420 180 392 270 380 C 330 372 380 372 430 384" fill="none" stroke="#6b8f3a" stroke-width="4.4" stroke-linecap="round"/>
          <g fill="#6b8f3a">
            <ellipse cx="98" cy="414" rx="22" ry="8" transform="rotate(-42 98 414)"/>
            <ellipse cx="132" cy="428" rx="22" ry="8" transform="rotate(18 132 428)"/>
            <ellipse cx="162" cy="386" rx="22" ry="8" transform="rotate(-40 162 386)"/>
            <ellipse cx="198" cy="404" rx="22" ry="8" transform="rotate(16 198 404)"/>
            <ellipse cx="230" cy="362" rx="22" ry="8" transform="rotate(-36 230 362)"/>
            <ellipse cx="266" cy="380" rx="22" ry="8" transform="rotate(14 266 380)"/>
            <ellipse cx="300" cy="346" rx="22" ry="8" transform="rotate(-32 300 346)"/>
            <ellipse cx="336" cy="364" rx="22" ry="8" transform="rotate(12 336 364)"/>
            <ellipse cx="372" cy="340" rx="20" ry="7.5" transform="rotate(-26 372 340)"/>
          </g>
          <g fill="#1b2a41"><ellipse cx="116" cy="448" rx="10" ry="8" transform="rotate(-20 116 448)"/><ellipse cx="182" cy="440" rx="10" ry="8" transform="rotate(10 182 440)"/><ellipse cx="286" cy="410" rx="10" ry="8" transform="rotate(-14 286 410)"/></g>
          <g fill="#c8553d"><circle cx="116" cy="448" r="2.4"/><circle cx="182" cy="440" r="2.4"/><circle cx="286" cy="410" r="2.4"/></g>
        </g>

        <!-- compass rose -->
        <g transform="translate(210 200)">
          <circle r="58" fill="#f8f1df" stroke="#1b2a41" stroke-width="2.4"/>
          <path d="M 0 -50 L 12 -12 L 50 0 L 12 12 L 0 50 L -12 12 L -50 0 L -12 -12 Z" fill="#1f4e8c"/>
          <path d="M 0 -50 L 0 50 M -50 0 L 50 0" stroke="#f8f1df" stroke-width="1.6" opacity=".5"/>
          <circle r="9" fill="#e3b23c" stroke="#1b2a41" stroke-width="2"/>
        </g>

        <!-- cross-stitch bands -->
        <g>
          <rect x="0" y="494" width="600" height="28" fill="#f8f1df"/>
          <rect x="0" y="494" width="600" height="28" fill="url(#eu-stitch-r)"/>
          <line x1="0" y1="494" x2="600" y2="494" stroke="#1f4e8c" stroke-width="3"/>
          <line x1="0" y1="522" x2="600" y2="522" stroke="#1f4e8c" stroke-width="3"/>
          <rect x="0" y="532" width="600" height="28" fill="#f8f1df"/>
          <rect x="0" y="532" width="600" height="28" fill="url(#eu-stitch-b)"/>
          <line x1="0" y1="532" x2="600" y2="532" stroke="#c8553d" stroke-width="3"/>
          <line x1="0" y1="560" x2="600" y2="560" stroke="#c8553d" stroke-width="3"/>
        </g>
        <g fill="#1b2a41" opacity=".6"><circle cx="360" cy="120" r="2"/><circle cx="330" cy="300" r="1.8"/><circle cx="140" cy="120" r="1.8"/></g>
      </svg>
      <div class="eu-label">AZULEJO · OLIVE · FADO</div>
    </div>`,

  experimental: `
    <div class="ex-art">
      <svg class="ex-scene" viewBox="0 0 600 580" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <!-- staff segments -->
        <g stroke="#efede6" stroke-width="1.4" opacity=".55">
          <line x1="30" y1="92" x2="300" y2="92"/><line x1="30" y1="104" x2="300" y2="104"/><line x1="30" y1="116" x2="300" y2="116"/><line x1="30" y1="128" x2="300" y2="128"/><line x1="30" y1="140" x2="300" y2="140"/>
          <line x1="380" y1="92" x2="590" y2="92"/><line x1="380" y1="104" x2="590" y2="104"/><line x1="380" y1="116" x2="590" y2="116"/><line x1="380" y1="128" x2="590" y2="128"/><line x1="380" y1="140" x2="590" y2="140"/>
        </g>
        <!-- blocks on staff -->
        <rect x="300" y="84" width="72" height="64" fill="#ff5a36"/>
        <rect x="380" y="84" width="36" height="64" fill="#e8e4d8"/>
        <rect x="424" y="84" width="90" height="64" fill="#4d7cff"/>
        <g fill="#0b0b0d"><circle cx="128" cy="122" r="9"/><rect x="136" y="88" width="4" height="36"/><circle cx="214" cy="112" r="9"/><rect x="222" y="78" width="4" height="36"/><rect x="136" y="86" width="90" height="7"/></g>
        <g fill="#e8e4d8"><circle cx="520" cy="112" r="9"/><rect x="528" y="78" width="4" height="36"/></g>

        <!-- sine waves -->
        <g fill="none" stroke-linecap="round">
          <path d="M 20 220 C 60 180 100 180 140 220 S 220 260 260 220 S 340 180 380 220 S 460 260 500 220 S 560 190 590 210" stroke="#ff5a36" stroke-width="3.4"/>
          <path d="M 20 252 C 60 212 100 212 140 252 S 220 292 260 252 S 340 212 380 252 S 460 292 500 252 S 560 222 590 242" stroke="#4d7cff" stroke-width="2.4" opacity=".85"/>
          <path d="M 20 282 C 60 242 100 242 140 282 S 220 322 260 282 S 340 242 380 282 S 460 322 500 282 S 560 252 590 272" stroke="#e8e4d8" stroke-width="1.6" opacity=".55"/>
        </g>

        <!-- concentric signal rings -->
        <g transform="translate(430 420)" fill="none" stroke="#efede6">
          <circle r="36" stroke-width="2" opacity=".7"/><circle r="72" stroke-width="1.6" opacity=".5"/><circle r="110" stroke-width="1.4" opacity=".36"/><circle r="150" stroke-width="1.2" opacity=".25" stroke-dasharray="3 8"/>
          <line x1="-166" y1="0" x2="166" y2="0" stroke-width="1.2" opacity=".4"/><line x1="0" y1="-166" x2="0" y2="166" stroke-width="1.2" opacity=".4"/>
          <circle r="9" fill="#ff5a36" stroke="none"/><circle r="20" fill="none" stroke="#ff5a36" stroke-width="1.6" opacity=".7"/>
        </g>

        <!-- waveform bars bottom-left -->
        <g fill="#e8e4d8">
          <rect x="34" y="474" width="6" height="16"/><rect x="44" y="464" width="6" height="36"/><rect x="54" y="452" width="6" height="60"/><rect x="64" y="468" width="6" height="28"/>
          <rect x="74" y="442" width="6" height="80" fill="#ff5a36"/><rect x="84" y="458" width="6" height="48"/><rect x="94" y="430" width="6" height="104" fill="#4d7cff"/><rect x="104" y="466" width="6" height="32"/>
          <rect x="114" y="448" width="6" height="68"/><rect x="124" y="474" width="6" height="16"/>
        </g>
        <line x1="28" y1="522" x2="136" y2="522" stroke="#efede6" stroke-width="1.4" opacity=".4"/>

        <!-- glitch bars / marks -->
        <rect x="510" y="320" width="70" height="8" fill="#ff5a36" opacity=".9"/>
        <rect x="540" y="336" width="44" height="6" fill="#4d7cff" opacity=".9"/>
        <rect x="480" y="350" width="90" height="5" fill="#e8e4d8" opacity=".6"/>
        <g stroke="#efede6" stroke-width="2.4" stroke-linecap="round" opacity=".8">
          <path d="M 52 340 l 20 20 M 72 340 l -20 20"/><path d="M 160 380 l 16 16 M 176 380 l -16 16"/>
        </g>
        <g fill="none" stroke="#efede6" stroke-width="2" opacity=".65">
          <path d="M 180 180 l -14 0 l 0 -14 M 300 166 l 14 0 l 0 14"/>
          <path d="M 560 250 l 0 18 M 552 258 l 16 0"/>
        </g>
        <g fill="#efede6"><circle cx="24" cy="28" r="3"/><circle cx="150" cy="360" r="2.4" opacity=".7"/><circle cx="330" cy="470" r="2.2" opacity=".6"/><circle cx="570" cy="400" r="2" opacity=".6"/></g>
      </svg>
      <div class="ex-label">SCORE 001 · 4′33″ · SIGNAL / NOISE</div>
      <div class="ex-rec"><i></i>REC</div>
    </div>`,
};
