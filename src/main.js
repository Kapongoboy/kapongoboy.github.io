/**
 * Swiss x Zero Parades + Unbound P×K×L Stage Controller (2046 Edition)
 * Living Ink Shader, Programmatic P×K×L Venn Collage, Clock & Accessible Nav
 */
(function () {
  "use strict";

  const BG_COLOR = "#0A100F";
  const STOPS_2046 = [
    [0.04, 0.07, 0.06],
    [0.11, 0.36, 0.30],
    [0.84, 0.16, 0.22],
    [0.87, 0.71, 0.35]
  ];

  // Built-in manifest mirror so index.html works identically over file:// or static HTTP
  const FALLBACK_ASSETS = [
    { id: "portrait", label: "Painted Self-Portrait", src: "./assets/portrait.webp", w: 1253, h: 1467, invert: false },
    { id: "eyes", label: "Ink Eyes Sketch", src: "./assets/sitesigh-cropped-old.webp", w: 1803, h: 1236, invert: false },
    { id: "flowers", label: "Flowers — Petals", src: "./assets/manga/flowers-petals.webp", w: 1024, h: 716, invert: true },
    { id: "umbrellas", label: "Punpun — Umbrellas", src: "./assets/manga/punpun-umbrellas.webp", w: 1024, h: 694, invert: true },
    { id: "armor", label: "Berserk — Armor", src: "./assets/manga/berserk-armor.webp", w: 767, h: 1024, invert: true },
    { id: "beach", label: "Berserk — Beach", src: "./assets/manga/berserk-beach.webp", w: 687, h: 1024, invert: true },
    { id: "itsme", label: "Orange Room Portrait", src: "./assets/itsme (2).jpg", w: 778, h: 757, invert: false },
    { id: "stars", label: "Punpun — Stars", src: "./assets/manga/punpun-stars.webp", w: 960, h: 684, invert: false },
    { id: "plamedi", label: "Film Grain Profile", src: "./assets/plamedi.png", w: 576, h: 576, invert: false },
    { id: "bridge", label: "Punpun — Bridge", src: "./assets/manga/punpun-bridge.webp", w: 757, h: 910, invert: true },
    { id: "drama", label: "The Drama (2026)", src: "./assets/the-drama.jpg", w: 196, h: 294, invert: false },
    { id: "moonlight", label: "Moonlight (2016)", src: "./assets/moonlight.jpg", w: 196, h: 294, invert: false }
  ];

  /* =========================================================================
     CLOCK & MOBILE NAVIGATION
     ========================================================================= */

  function initClock() {
    const clockEl = document.getElementById("dynamic-clock");
    if (!clockEl) return;

    function updateClock() {
      const now = new Date();
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
      clockEl.textContent = `${h}:${m} ${ampm}`;
    }

    updateClock();
    setInterval(updateClock, 30000);
  }

  function initMobileNav() {
    const toggleBtn = document.querySelector(".nav-toggle");
    const navLinks = document.getElementById("navlinks");
    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =========================================================================
     UNBOUND P × K × L LIVING INK COLLAGE (HOME PAGE)
     ========================================================================= */

  function initHomeCollage() {
    const host = document.getElementById("poster-stage");
    if (!host) return;

    const PATH_P =
      "M 140 -120 H 760 A 370 370 0 0 1 760 620 H 420 V 1080 H 140 Z " +
      "M 420 120 H 670 A 160 160 0 0 1 670 440 H 420 Z";

    const PATH_K =
      "M 520 -140 H 760 V 400 L 1260 -140 H 1560 L 990 480 L 1560 1100 H 1240 L 820 620 L 760 690 V 1100 H 520 Z";

    const PATH_L =
      "M 860 -120 H 1110 V 660 H 1720 V 1040 H 860 Z";

    // Disjoint Boolean Venn pockets where every image >= clip bounds to prevent internal seams
    const VENN_POCKETS = [
      { id: "000-L", code: "000", name: "OUTER LEFT", masks: ["m-not-P", "m-not-K", "m-not-L"], clip: [0, 0, 160, 960] },
      { id: "000-C", code: "000", name: "P COUNTER (LEFT)", masks: ["m-not-P", "m-not-K", "m-not-L"], clip: [400, 100, 140, 360] },
      { id: "000-B", code: "000", name: "LOWER LEFT", masks: ["m-not-P", "m-not-K", "m-not-L"], clip: [400, 600, 140, 360] },
      { id: "000-MC", code: "000", name: "P COUNTER CRESCENT", masks: ["m-not-P", "m-not-K", "m-not-L"], clip: [740, 100, 140, 360] },
      { id: "000-MB", code: "000", name: "CENTER SLIVER", masks: ["m-not-P", "m-not-K", "m-not-L"], clip: [740, 600, 140, 360] },
      { id: "000-R", code: "000", name: "RIGHT HORIZON", masks: ["m-not-P", "m-not-K", "m-not-L"], clip: [1090, 0, 510, 680] },

      { id: "100-A", code: "100", name: "P STEM & BOWL", masks: ["m-P", "m-not-K", "m-not-L"], clip: [120, 0, 420, 960] },
      { id: "100-B", code: "100", name: "P ARCH BRIDGE", masks: ["m-P", "m-not-K", "m-not-L"], clip: [740, 0, 140, 640] },
      { id: "100-R", code: "100", name: "P BOWL APEX", masks: ["m-P", "m-not-K", "m-not-L"], clip: [1090, 0, 60, 640] },

      { id: "010-C", code: "010", name: "K CORE STEM", masks: ["m-not-P", "m-K", "m-not-L"], clip: [500, 100, 280, 360] },
      { id: "010-B", code: "010", name: "K LOWER LEG", masks: ["m-not-P", "m-K", "m-not-L"], clip: [500, 600, 380, 360] },
      { id: "010-TR", code: "010", name: "K UPPER WING", masks: ["m-not-P", "m-K", "m-not-L"], clip: [1090, 0, 510, 480] },
      { id: "010-BR", code: "010", name: "K LOWER WING", masks: ["m-not-P", "m-K", "m-not-L"], clip: [1090, 480, 510, 200] },

      { id: "001-T", code: "001", name: "L UPPER PILLAR", masks: ["m-not-P", "m-not-K", "m-L"], clip: [840, 0, 290, 300] },
      { id: "001-B", code: "001", name: "L FOOT & WEDGE", masks: ["m-not-P", "m-not-K", "m-L"], clip: [840, 300, 760, 660] },

      { id: "011-T", code: "011", name: "K ∩ L UPPER", masks: ["m-not-P", "m-K", "m-L"], clip: [840, 0, 290, 480] },
      { id: "011-B", code: "011", name: "K ∩ L FOOT", masks: ["m-not-P", "m-K", "m-L"], clip: [840, 480, 760, 480] },

      { id: "110", code: "110", name: "P ∩ K INTERSECTION", masks: ["m-P", "m-K", "m-not-L"], clip: [500, 0, 380, 640] },
      { id: "101", code: "101", name: "P ∩ L INTERSECTION", masks: ["m-P", "m-not-K", "m-L"], clip: [840, 0, 300, 640] },
      { id: "111", code: "111", name: "P ∩ K ∩ L CORE", masks: ["m-P", "m-K", "m-L"], clip: [840, 0, 290, 640] }
    ];

    const DEEP_EMERALD_LUT = [
      { fill: "#0F4D40", op: 0.56 },
      { fill: "#B82231", op: 0.44 },
      { fill: "#C99A44", op: 0.36 },
      { fill: "#163832", op: 0.58 }
    ];

    let seed = 2046;
    let activeAssets = FALLBACK_ASSETS;

    function assignAssetsToPockets(pockets, assets) {
      const s = seed - 2046;
      const rotate = (arr, offset) =>
        arr.length ? arr.slice(offset % arr.length).concat(arr.slice(0, offset % arr.length)) : [];

      function tierPool(list, offset) {
        const sorted = list.slice().sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h));
        const high = sorted.filter((a) => Math.max(a.w, a.h) >= 950);
        const mid = sorted.filter((a) => Math.max(a.w, a.h) >= 480 && Math.max(a.w, a.h) < 950);
        const low = sorted.filter((a) => Math.max(a.w, a.h) < 480);
        return [...rotate(high, offset), ...rotate(mid, offset + 1), ...rotate(low, offset)];
      }

      const vertPockets = pockets
        .filter((p) => p.clip[3] > p.clip[2] * 1.15)
        .sort((a, b) => Math.max(b.clip[2], b.clip[3]) - Math.max(a.clip[2], a.clip[3]));
      const landPockets = pockets
        .filter((p) => p.clip[3] <= p.clip[2] * 1.15)
        .sort((a, b) => Math.max(b.clip[2], b.clip[3]) - Math.max(a.clip[2], a.clip[3]));

      const vertAssetsRaw = assets.filter((a) => a.h >= a.w * 0.92);
      const landAssetsRaw = assets.filter((a) => a.w > a.h * 1.08);

      const vertPool = tierPool(vertAssetsRaw.length ? vertAssetsRaw : assets, s);
      const landPool = tierPool(landAssetsRaw.length ? landAssetsRaw : assets, s);

      const assignment = new Map();
      vertPockets.forEach((p, idx) => assignment.set(p.id, vertPool[idx % vertPool.length]));
      landPockets.forEach((p, idx) => assignment.set(p.id, landPool[idx % landPool.length]));
      return assignment;
    }

    function renderCollage() {
      const assets = activeAssets.length ? activeAssets : FALLBACK_ASSETS;
      // 03 Living Ink Fractures: open double-intersection pockets (110, 011, 101) to live WebGL ink
      const isInkOpen = (code) => code === "110" || code === "011" || code === "101";
      const imagePockets = VENN_POCKETS.filter((p) => !isInkOpen(p.code));
      const assetMap = assignAssetsToPockets(imagePockets, assets);

      const pocketClips = VENN_POCKETS.map((p) => {
        const [cx, cy, cw, ch] = p.clip;
        return `<clipPath id="pc-${p.id}"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" /></clipPath>`;
      }).join("\n");

      const layersHtml = VENN_POCKETS.map((p, idx) => {
        let inner = "";
        if (isInkOpen(p.code)) {
          inner = `
            <g class="venn-slot" data-info="${p.name} // LIVING INK FRACTURE">
              <rect x="0" y="0" width="1600" height="960" fill="rgba(10, 16, 15, 0.12)" />
              <rect class="shard-hover-tint" x="0" y="0" width="1600" height="960" fill="rgba(214, 40, 57, 0.16)" />
            </g>`;
        } else {
          const a = assetMap.get(p.id) || assets[0];
          const [cx, cy, cw, ch] = p.clip;
          const flt = a.invert ? "url(#flt-invert)" : "url(#flt-photo)";
          const tone = DEEP_EMERALD_LUT[idx % DEEP_EMERALD_LUT.length];

          inner = `
            <g class="venn-slot" data-info="${p.name} · ${a.label.toUpperCase()}">
              <rect x="${cx - 4}" y="${cy - 4}" width="${cw + 8}" height="${ch + 8}" fill="#0A100F" />
              <image href="${a.src}" x="${cx - 4}" y="${cy - 4}" width="${cw + 8}" height="${ch + 8}" preserveAspectRatio="xMidYMid slice" filter="${flt}" />
              <rect x="0" y="0" width="1600" height="960" fill="${tone.fill}" style="mix-blend-mode:color;opacity:${a.invert ? 0.88 : tone.op};" />
              <rect x="0" y="0" width="1600" height="960" fill="rgba(8, 16, 14, 0.24)" />
              <rect class="shard-hover-tint" x="0" y="0" width="1600" height="960" fill="rgba(223, 180, 89, 0.12)" />
            </g>`;
        }

        return `
          <g mask="url(#${p.masks[0]})">
            <g mask="url(#${p.masks[1]})">
              <g mask="url(#${p.masks[2]})">
                <g clip-path="url(#pc-${p.id})">
                  ${inner}
                </g>
              </g>
            </g>
          </g>`;
      }).join("\n");

      host.innerHTML = `
        <svg viewBox="0 0 1600 960" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Full-bleed collage carved along hidden P K L intersections">
          <defs>
            <filter id="flt-photo" color-interpolation-filters="sRGB">
              <feColorMatrix type="saturate" values="0.78" />
              <feComponentTransfer>
                <feFuncR type="gamma" amplitude="1.05" exponent="0.95" />
                <feFuncG type="gamma" amplitude="1.03" exponent="0.96" />
                <feFuncB type="gamma" amplitude="0.99" exponent="1.00" />
              </feComponentTransfer>
            </filter>
            <filter id="flt-invert" color-interpolation-filters="sRGB">
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0.94 0.05" />
                <feFuncG type="table" tableValues="0.92 0.08" />
                <feFuncB type="table" tableValues="0.84 0.07" />
              </feComponentTransfer>
            </filter>

            <mask id="m-P" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="960">
              <rect x="0" y="0" width="1600" height="960" fill="#000" />
              <path clip-rule="evenodd" fill-rule="evenodd" d="${PATH_P}" fill="#FFF" />
            </mask>
            <mask id="m-not-P" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="960">
              <rect x="0" y="0" width="1600" height="960" fill="#FFF" />
              <path clip-rule="evenodd" fill-rule="evenodd" d="${PATH_P}" fill="#000" />
            </mask>

            <mask id="m-K" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="960">
              <rect x="0" y="0" width="1600" height="960" fill="#000" />
              <path d="${PATH_K}" fill="#FFF" />
            </mask>
            <mask id="m-not-K" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="960">
              <rect x="0" y="0" width="1600" height="960" fill="#FFF" />
              <path d="${PATH_K}" fill="#000" />
            </mask>

            <mask id="m-L" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="960">
              <rect x="0" y="0" width="1600" height="960" fill="#000" />
              <path d="${PATH_L}" fill="#FFF" />
            </mask>
            <mask id="m-not-L" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="960">
              <rect x="0" y="0" width="1600" height="960" fill="#FFF" />
              <path d="${PATH_L}" fill="#000" />
            </mask>

            ${pocketClips}
          </defs>
          ${layersHtml}
        </svg>`;

      const readout = document.getElementById("frame-readout");
      const defaultMsg = `P × K × L // ${assets.length} FRAMES · RE-CUT ↻`;
      if (readout) {
        readout.textContent = defaultMsg;
        host.querySelectorAll(".venn-slot").forEach((slot) => {
          slot.addEventListener("mouseenter", () => {
            readout.textContent = slot.dataset.info;
          });
          slot.addEventListener("mouseleave", () => {
            readout.textContent = defaultMsg;
          });
        });
      }
    }

    const shuffleBtn = document.getElementById("collage-shuffle");
    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", () => {
        seed += 1;
        renderCollage();
      });
    }

    renderCollage();

    if (typeof fetch === "function") {
      fetch("./assets/collage.json")
        .then((res) => (res.ok ? res.json() : null))
        .then((items) => {
          if (Array.isArray(items) && items.length) {
            activeAssets = items;
            renderCollage();
          }
        })
        .catch(() => {
          // Retain built-in fallback manifest cleanly on file:// origins
        });
    }
  }

  /* =========================================================================
     ADAPTIVE WEBGL1 INK DIFFUSION SHADER + 2D FALLBACK
     ========================================================================= */

  function initLivingStage() {
    const canvas = document.getElementById("living-canvas");
    if (!canvas) return;

    const page = document.body.dataset.page || "home";
    const pageIntensity = page === "home" ? 1.02 : page === "blog" || page === "about" ? 0.78 : 0.85;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const VERT_SRC = [
      "attribute vec2 a_pos;",
      "void main() {",
      "  gl_Position = vec4(a_pos, 0.0, 1.0);",
      "}"
    ].join("\n");

    const FRAG_SRC = [
      "precision mediump float;",
      "uniform vec2 u_resolution;",
      "uniform float u_time;",
      "uniform vec2 u_mouse;",
      "uniform float u_intensity;",
      "uniform vec3 u_c0;",
      "uniform vec3 u_c1;",
      "uniform vec3 u_c2;",
      "uniform vec3 u_c3;",
      "",
      "float hash(vec2 p) {",
      "  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);",
      "}",
      "",
      "float noise(vec2 p) {",
      "  vec2 i = floor(p);",
      "  vec2 f = fract(p);",
      "  vec2 u = f * f * (3.0 - 2.0 * f);",
      "  float a = hash(i);",
      "  float b = hash(i + vec2(1.0, 0.0));",
      "  float c = hash(i + vec2(0.0, 1.0));",
      "  float d = hash(i + vec2(1.0, 1.0));",
      "  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);",
      "}",
      "",
      "float fbm(vec2 p) {",
      "  float v = 0.0;",
      "  float a = 0.5;",
      "  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);",
      "  for (int i = 0; i < 4; i++) {",
      "    v += a * noise(p);",
      "    p = rot * p * 2.02;",
      "    a *= 0.5;",
      "  }",
      "  return v;",
      "}",
      "",
      "float bayer4(vec2 pos) {",
      "  vec2 c = mod(floor(pos), 4.0);",
      "  float idx = c.x + c.y * 4.0;",
      "  if (idx < 0.5) return 0.0 / 16.0;",
      "  if (idx < 1.5) return 8.0 / 16.0;",
      "  if (idx < 2.5) return 2.0 / 16.0;",
      "  if (idx < 3.5) return 10.0 / 16.0;",
      "  if (idx < 4.5) return 12.0 / 16.0;",
      "  if (idx < 5.5) return 4.0 / 16.0;",
      "  if (idx < 6.5) return 14.0 / 16.0;",
      "  if (idx < 7.5) return 6.0 / 16.0;",
      "  if (idx < 8.5) return 3.0 / 16.0;",
      "  if (idx < 9.5) return 11.0 / 16.0;",
      "  if (idx < 10.5) return 1.0 / 16.0;",
      "  if (idx < 11.5) return 9.0 / 16.0;",
      "  if (idx < 12.5) return 15.0 / 16.0;",
      "  if (idx < 13.5) return 7.0 / 16.0;",
      "  if (idx < 14.5) return 13.0 / 16.0;",
      "  return 5.0 / 16.0;",
      "}",
      "",
      "void main() {",
      "  vec2 uv = gl_FragCoord.xy / min(u_resolution.x, u_resolution.y);",
      "  vec2 m = u_mouse * (u_resolution / min(u_resolution.x, u_resolution.y));",
      "  float mDist = length(uv - m);",
      "  vec2 swirl = (uv - m) * exp(-mDist * 2.5) * 0.55;",
      "",
      "  vec2 p = uv * 2.35 + swirl;",
      "  float t = u_time * 0.14;",
      "  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t * 0.8)));",
      "  vec2 r = vec2(fbm(p + 3.4 * q + vec2(1.7, 9.2) + t * 0.6), fbm(p + 3.4 * q + vec2(8.3, 2.8) - t * 0.5));",
      "  float f = fbm(p + 3.2 * r);",
      "",
      "  float val = clamp(f * 1.18 * u_intensity, 0.0, 1.2);",
      "  float b = bayer4(gl_FragCoord.xy) - 0.5;",
      "  float qVal = val + b * 0.14;",
      "",
      "  vec3 col = u_c0;",
      "  col = mix(col, u_c1, smoothstep(0.28, 0.55, qVal));",
      "  col = mix(col, u_c2, smoothstep(0.56, 0.82, qVal));",
      "  col = mix(col, u_c3, smoothstep(0.92, 1.12, qVal) * 0.72);",
      "",
      "  // Subtle 35mm optical gate vignette",
      "  vec2 ndc = (gl_FragCoord.xy / u_resolution.xy) - 0.5;",
      "  float vig = 1.0 - dot(ndc, ndc) * 0.44;",
      "  col = mix(u_c0, col, clamp(vig, 0.68, 1.0));",
      "",
      "  gl_FragColor = vec4(col, 1.0);",
      "}"
    ].join("\n");

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false }) ||
               canvas.getContext("experimental-webgl", { alpha: false, antialias: false });
    let glProg = null;
    let quadBuffer = null;
    let ctx2d = null;
    let use2DFallback = false;

    function compileShader(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    }

    if (gl) {
      const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
      if (vs && fs) {
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          glProg = {
            prog,
            aPos: gl.getAttribLocation(prog, "a_pos"),
            uRes: gl.getUniformLocation(prog, "u_resolution"),
            uTime: gl.getUniformLocation(prog, "u_time"),
            uMouse: gl.getUniformLocation(prog, "u_mouse"),
            uIntensity: gl.getUniformLocation(prog, "u_intensity"),
            uC0: gl.getUniformLocation(prog, "u_c0"),
            uC1: gl.getUniformLocation(prog, "u_c1"),
            uC2: gl.getUniformLocation(prog, "u_c2"),
            uC3: gl.getUniformLocation(prog, "u_c3")
          };
          quadBuffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );
        }
      }
    }

    if (!glProg) {
      use2DFallback = true;
      ctx2d = canvas.getContext("2d");
    }

    let canvasW = 1;
    let canvasH = 1;
    let cssW = window.innerWidth || 1;
    let cssH = window.innerHeight || 1;

    function updateCanvasResolution(w, h) {
      cssW = Math.max(1, w);
      cssH = Math.max(1, h);
      const scale = 0.55;
      const nextW = Math.max(1, Math.round(cssW * scale));
      const nextH = Math.max(1, Math.round(cssH * scale));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      canvasW = nextW;
      canvasH = nextH;
    }

    updateCanvasResolution(window.innerWidth, window.innerHeight);

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        updateCanvasResolution(entry.contentRect.width, entry.contentRect.height);
        if (reducedMotionQuery.matches) drawFrame();
      });
      ro.observe(canvas);
    }

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.tx = Math.min(1, Math.max(0, e.clientX / cssW));
        mouse.ty = Math.min(1, Math.max(0, 1 - e.clientY / cssH));
      },
      { passive: true }
    );

    let animTime = 1.8;
    let lastTick = 0;
    let rafId = null;

    function toRgba(rgb, alpha) {
      return `rgba(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)}, ${alpha})`;
    }

    function drawFrame() {
      if (use2DFallback) {
        if (!ctx2d) return;
        ctx2d.fillStyle = BG_COLOR;
        ctx2d.fillRect(0, 0, canvasW, canvasH);
        const [c0, c1, c2] = STOPS_2046;
        for (let i = 0; i < 5; i++) {
          const cx = canvasW * (0.18 + 0.16 * i + 0.08 * Math.sin(animTime * 0.4 + i));
          const cy = canvasH * (0.5 + 0.25 * Math.cos(animTime * 0.35 + i * 0.9));
          const r = Math.min(canvasW, canvasH) * 0.42;
          const grad = ctx2d.createRadialGradient(cx, cy, 8, cx, cy, r);
          grad.addColorStop(0, toRgba(c2, 0.44 * pageIntensity));
          grad.addColorStop(0.55, toRgba(c1, 0.34));
          grad.addColorStop(1, toRgba(c0, 0));
          ctx2d.fillStyle = grad;
          ctx2d.fillRect(0, 0, canvasW, canvasH);
        }
        return;
      }

      gl.viewport(0, 0, canvasW, canvasH);
      gl.useProgram(glProg.prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.enableVertexAttribArray(glProg.aPos);
      gl.vertexAttribPointer(glProg.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(glProg.uRes, canvasW, canvasH);
      gl.uniform1f(glProg.uTime, animTime);
      gl.uniform2f(glProg.uMouse, mouse.x, mouse.y);
      gl.uniform1f(glProg.uIntensity, pageIntensity);
      gl.uniform3fv(glProg.uC0, STOPS_2046[0]);
      gl.uniform3fv(glProg.uC1, STOPS_2046[1]);
      gl.uniform3fv(glProg.uC2, STOPS_2046[2]);
      gl.uniform3fv(glProg.uC3, STOPS_2046[3]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function tick(ts) {
      if (document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }
      if (!lastTick) lastTick = ts;
      const elapsedMs = ts - lastTick;
      if (elapsedMs >= 33) {
        const dt = Math.min(0.06, elapsedMs / 1000);
        lastTick = ts;
        animTime += dt;
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (reducedMotionQuery.matches) {
        drawFrame();
        return;
      }
      if (!rafId && !document.hidden) {
        lastTick = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startLoop();
    });

    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", () => {
        if (reducedMotionQuery.matches) {
          drawFrame();
        } else {
          startLoop();
        }
      });
    }

    startLoop();
  }

  window.addEventListener("DOMContentLoaded", () => {
    initClock();
    initMobileNav();
    initLivingStage();
    initHomeCollage();
  });
})();
