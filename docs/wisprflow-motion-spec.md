# Wispr Flow — motion, type & color spec

Source: `https://wisprflow.ai/` (home), captured read-only in headless Chromium.
Reference viewport: 1440 × 900 (desktop), 390 × 844 (mobile). All values are computed styles / DOM attributes unless marked `(estimated)`.
Stack observed: Webflow + GSAP 3.15 (ScrollTrigger, MotionPath, DrawSVG) + Lottie (SVG renderer) + SMIL `<animate>`.

---

## 1. Background / base colors

- body background: `#FFFFEB` (rgb 255,255,235) — cream, exact
- hero section background: transparent (shows body cream)
- ink / primary text: `#1A1A1A`
- dark green section fill (Flow demo, toast): `#034F46` (`--base-color--fathom`)
- cream dark (cards / muted fills): `#E4E4D0`
- lavender accent (primary CTA button bg): `#F0D7FF` (`--base-color--dawn`)
- orange accent: `#FFA946` (`--base-color--glow`)
- coral accent: `#FF6C4C` (`--base-color--flare`)
- pink accent: `#FFBCF2` (`--base-color--signal`)
- success green: `#CEF5CA`; success green dark: `#114E0B`
- wine: `#7F1C34` (`--base-color--pulse`)
- border primary: `#1A1A1A4D` (ink at 30%)
- border secondary: `#1A1A1A`
- hero pill fill: `#FEFEE9` (Lottie vector fill, rgb 254,254,233)

## 2. Typography

- display font: `"Eb garamond", Arial, sans-serif` (weight 400; `<em>` uses the italic cut)
- body/UI font: `Figtree, Arial, sans-serif`
- h1 (`.heading-style-h1.is-small.ls-3`, "Don't type, just speak."): 96px / line-height 91.2px (0.95) / letter-spacing −2.88px (−0.03em) / weight 400
- h1 mobile (≤767px): 48px / 45.6px / −1.44px (−0.03em)
- h1 breakpoint: exactly 767px — 768px+ = 96px, 767px and below = 48px (no `clamp()`, two fixed steps)
- h2 large ("4x faster than typing"): 96px / 91.2px / −2.88px
- h2 medium ("Speak at the speed you think…"): 64px / 60.8px (0.95) / −1.92px (−0.03em)
- h2 mobile: 48px / 45.6px / −1.44px
- h3: 48px / 52.8px (1.1) / letter-spacing normal / weight 400
- h3 mobile: 32px / 30.4px / −0.96px
- body: Figtree 16px / 20.8px (1.3) / weight 400–500
- lead paragraph (hero subhead): 20px / 26px (1.3) / weight 500
- paragraph mobile: 18px / 23.4px

## 3. Hero text arcs (the "circular ring")

Important: there is **no rotating circle**. Two SVG `<textPath>` marquees travel along fixed bezier paths. There is no `rotate()` transform anywhere in the hero.

- element: `svg#hero-svg` in `.hero_animation.is-left` (gray) and `.hero_animation.is-right` (black band)
- text font: Figtree, 18px, weight 600, letter-spacing normal
- gray arc fill: `#1A1A1A` at `opacity: 0.25`, `baseline-shift: -20%`
- gray arc path length: 1955.7 user units; path bbox 1046 × 514 units
- gray arc motion: `<animate attributeName="x" values="-2947; 0" dur="35s" repeatCount="indefinite">` — linear, no easing; full sentence crosses in 35s
- gray arc geometry: displayed 1080 × 667px, left −360px (75vw wide, starts at −25vw), top 248px
- black band path: `#curve2`, stroke `#1A1A1A`, stroke-width 30 (user units), path length 1031.3 units, bbox 1020 × 118 units
- black band text: 18px / weight 600 / fill `#FFFFEB` / `baseline-shift: -30%`
- black band motion: `<animate attributeName="x" values="-4018; 0" dur="50s" repeatCount="indefinite">` — linear
- black band geometry: displayed 1080 × 654px, left 720px (50vw), top 262px
- wrapper scale: `.hero_animation-wrapper-v2 { transform: scale(1.5) }` (already baked into the measured sizes)
- effective horizontal travel speed: ≈84 px/s (left) and ≈80 px/s (right), measured as x-distance ÷ duration

## 4. Waveform pill (hero)

- type: Lottie vector (not HTML/CSS), `Flow header animation loop fix trimmed`, 30fps, 1388 frames = 46.27s master loop, 269 × 161 canvas rendered at 238 × 151
- position: bottom center — left 649.6px, top 819.7px, 137.5 × 68.7px (≈12px above viewport bottom)
- fill: `#FEFEE9`; stroke: `#1A1A1A`, 2.5 Lottie units ≈ 2.2px on screen
- border-radius: fully rounded, 34.35px (= height / 2)
- padding: bars run edge to edge; ≈2px between bar ends and the inner stroke
- bar count: 20
- bar width: 2.9px; pitch 7.1px (gap ≈4.2px); rounded caps
- bar color: `#1A1A1A`
- bar heights: animated between 6.4px and 41.2px (sampled over 6s)
- bar animation: Lottie-driven traveling wave, no CSS animation/timing-function; internal easing not readable without the asset `(estimated: eased sine, one wave crosses the pill in roughly 1.2–1.6s)`
- green slash: **not present** in the hero pill at capture time. The only green elements nearby are the "✓ Grammar corrected" toast (`#034F46`) and the success tokens. The pill is cream + ink only.

## 5. Raw → clean text section (pinned Flow demo)

- container: `.section_fl-wrap`, ScrollTrigger pin
- pin start: 1291px scroll; pin end: 7302px scroll → 6011px of scroll ≈ 6.68 × 900px viewport
- scroll snapping: three snap points at scrollY 4872 / 5772 / 6762 (exactly 900px apart); scroll settles onto them after ~0.6–0.9s
- chapters (3): "Speak naturally" → "Edits as you speak" → "Use it anywhere" (left-side list with an orange active bar)
- trigger type: ScrollTrigger pin + onUpdate (not IntersectionObserver); text states do not change while scroll is fixed (verified 5.6s static)
- raw transcript: `.flow_transcript` — Figtree 0.75rem (12px) / line-height 1.5 / letter-spacing 0.02em / weight 600 / color `#FFFDF9`
- highlight classes: `.flow_type-correction` → `#FF6C4C`, `.flow_type-filler` → `#FFA946`, `.flow_type-repetition` → `#FFBCF2`
- dictation word-in: `.flow_w { transition: opacity 0.12s linear }` (no transform)
- polishing color shift: `[data-type="raw"].is-polishing .flow_w { transition: color 350ms }`
- clean text per-character reveal:
  - translateY: 12px → 0 (measured `matrix(1,0,0,1,0,12)` → `none`)
  - opacity: 0 → 1
  - stagger: 30ms per character (`transition-delay` 0.03s steps)
  - durations: opacity 0.2s `ease`; transform 0.32s `cubic-bezier(0.34, 1.56, 0.64, 1)` (spring overshoot)
  - no blur, no strike-through (`text-decoration: none`, `filter: none`)
- "Cleaning up…" pill:
  - per-character stagger: 18ms, first delay 0.16s
  - opacity 0.2s `ease`; transform 0.28s `cubic-bezier(0.34, 1.56, 0.64, 1)`
  - conic-gradient border rotation: `--flowang` 0→360deg over 2.2s `linear infinite` (`flowBorder` keyframes)
  - pill dots: 3px wide, gap 3px, height 0→`var(--h)` 0.45s spring, opacity 0.22s, transform 0.38s spring

## 6. Section reveals

- ordinary sections (headings, cards, paragraphs): **no entry animation** — verified h2 at `opacity: 1`, `transform: none` both before and after entering the viewport; no translate/fade/stagger
- language section (`.section_lang-wrap`) is a focus list, not an entry reveal:
  - 4 text blocks stacked ~303px apart
  - the block nearest the viewport middle gets `opacity: 1`; all others sit at `opacity: 0.35`
  - applied per scroll frame with no CSS transition on opacity; no translate on the blocks
  - the track itself (`.lang_text-anim-wrap`) is offset by `translateY(-648px)` and stays fixed while the blocks scroll past
- no generic "reveal" system (no Webflow IX2 fade-up on this page); motion budget lives in the hero marquees, the pinned demo, the logo ticker and the language focus list

## 7. Logo marquee

- element: `.clients_cms-wrapper.marquee-scroll` ×2 (duplicated track)
- keyframes: `logoTicker1` — `translateX(0%) → translateX(-100%)`
- duration: 40s, `linear`, `infinite`
- track width: 1724px → speed ≈43.1 px/s
- direction: left
- content: 8 client logos per track, row height 85px; on ≤480px logo max-width 6rem

## 8. Footer

- height: 1207px; background: transparent over the cream body
- structure: "PRODUCTS" label + 2 product cards (card bg `#E4E4D0`, 150×150 icon tile `#F0D7FF`) → 4 link columns: GET STARTED, PROFESSIONALS, RESOURCES, COMPANY → giant "Flow" wordmark
- unique motion: the wordmark is the Lottie `Flow - Footer icon` — 30fps, 68 frames = 2.27s loop, 344 × 343px (desktop) / 96 × 100px (mobile); it is the only animated footer element
- no marquee or hover motion in the footer

## 9. Page scale

- total scroll height: 18674px at 1440 × 900 (≈20.7 viewports); 13614px at 390 × 844
- fixed nav: 160px tall, stays fixed over all sections
- sections (top / height, desktop):
  1. hero — 0 / 782
  2. client logos — 995 / 375
  3. pinned Flow demo — 1291 / 902 (extends to 7302 with the pin spacer)
  4. languages — 8204 / 1880
  5. switch — 9949 / 408
  6. canto intro — 10357 / 670
  7. testimonials — 11026 / 4712
  8. FAQ — 15739 / 865
  9. start-flowing CTA — 16604 / 864
  10. footer — 17468 / 1207

## 10. Not measured / open

- Lottie internal keyframes and easing for the waveform bars and the footer icon (asset not downloaded per the read-only rule) — only the master durations above are exact.
- exact scroll-progress thresholds inside the pinned Flow chapter transition (snapping quantizes scroll; states were sampled, not the raw progress curve).
- hover / mobile-menu motion (not triggered during capture).
- the "green slash" in the brief: not found on the home hero; confirm whether it is from another page.
