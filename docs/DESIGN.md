---
id: protree
name: Protree
country: KR
category: dev-tool
homepage: ""
primary_color: "#222222"
logo:
  type: none
verified: "2026-06-12"
omd: "0.1"
runtime_deps:
  icons: lucide-react                          # npm package (React)
  fonts: ["Pretendard Variable", "Pretendard"] # already covers KR + Latin; no substitution needed
tokens:
  source: reference-derived (KREAM visual tokens kept verbatim; meta/voice rewritten for Protree)
  extracted: "2026-06-09"
  colors:
    primary: "#222222"
    foreground: "#000000"
    canvas: "#ffffff"
    surface: "#f5f5f5"
    muted: "#787878"
    hairline: "#ebebeb"
    on-primary: "#ffffff"
  typography:
    family: { sans: "Pretendard Variable", mono: "Pretendard Variable" }
    display:    { size: 32, weight: 700, lineHeight: 1.2, use: "Page title / H1" }
    search:     { size: 24, weight: 700, lineHeight: 1.2, use: "Search query input — typed keyword as headline" }
    tab-active: { size: 16, weight: 700, lineHeight: 1.4, use: "Active tab label" }
    body:       { size: 16, weight: 400, lineHeight: 1.4, use: "Default copy, inactive tab, card title" }
    chip:       { size: 13, weight: 400, lineHeight: 1.4, use: "Filter chip, category pill" }
    ghost:      { size: 13, weight: 300, lineHeight: 1.4, use: "Ghost button label" }
  spacing: { xs: 4, sm: 8, md: 12, base: 16, lg: 24, xl: 32, xxl: 48 }
  rounded: { sm: 6, md: 8, lg: 16, full: 9999 }
  shadow:
    none: "none"
  components_harvested: true
  components:
    chip-filter: { type: badge, bg: "#f4f4f4", fg: "#222222", radius: "30px", height: "30px", padding: "0 12px", font: "13px / 400", use: "Filter row chip (폴더/분기/메모/날짜/즐겨찾기)" }
    pill-category: { type: badge, bg: "#ffffff", fg: "#222222", border: "1px solid #ebebeb", radius: "6px", height: "30px", font: "13px / 400", use: "Secondary category quick-row" }
    shortcut-keyword: { type: listItem, bg: "#fafafa", fg: "#222222", radius: "6px", height: "48px", font: "16px / 400", use: "Popular keyword shortcut anchor" }
    card-banner: { type: card, bg: "#f5f5f5", fg: "#222222", radius: "16px", padding: "0", font: "16px / 700", use: "Hero / merchandising banner tile (1188x475)" }
    input-search: { type: input, bg: "transparent", fg: "#222222", radius: "0", font: "24px / 700", use: "Homepage hero search — typed keyword as headline" }
    button-ghost: { type: button, bg: "transparent", fg: "#000000", border: "1px solid rgba(0,0,0,0.6)", radius: "8px", height: "36px", font: "13px / 300", use: "Fallback / secondary recovery action (홈으로 가기)" }
    tab-strip: { type: tab, bg: "transparent", fg: "#222222", font: "16px / 700", active: "2px bottom border #222222", use: "Tab strip 트리/비교/메모 — weight + underline signals selection" }
---

## 1. Visual Theme & Atmosphere

Protree (프로트리) is a calm workbench for makers drowning in prototype versions — a place where hundreds of scattered HTML iterations get lined up into one readable tree, branch by branch. Its chrome is, deliberately, almost without color. The surface reads like a quiet catalog rendered in software: a stack of 1188×475 cards on `#f5f5f5`, each with a 16px corner radius, no shadows, no gradients, no chrome decoration. The page lets the user's own versions — and the diffs between them — do all the talking; the system itself stays mute, like a colleague who organizes without interrupting. Where a raw git client is dense and intimidating, Protree is the workbench: quiet, legible, and ordered at a glance.

The defining typographic move is **Pretendard Variable** running the whole stack — body at 16px/400 on `#222`, display H1 at 32px/700, the search/filter input itself at 24px/700 as if the user's query were the headline. Chrome controls drop down to 13px (chips, ghost buttons), and outside that single jump from 32px → 24px → 16px → 13px there is no other scale. The hierarchy is intentionally flat: header → tab strip → filter chips → the version tree / grid.

Color is reduced to a grayscale ramp formalized as ~50 CSS custom properties (`--greyscale-dark-*` and `--greyscale-white-alpha-*`, observed at runtime on `:root`): a few inks (`#000`, `#222`, `#404040`, `#4e4e4e`, `#616161`, `#787878`, `#909090`, `#a7a7a7`, `#bbb`, `#d3d3d3`, `#e6e6e6`, `#ebebeb`, `#f0f0f0`, `#f4f4f4`, `#fafafa`), their alpha-overlay siblings on white and on black, and white. There is **no brand red, no brand blue, no accent yellow** in the chrome. A single teal — `rgb(17, 161, 151)` — surfaces sparingly as a quiet accent. The Swiper carousel library leaves `#007aff` as a CSS theme variable but it is not used in product chrome. The brand color is the grayscale system itself, indexed against pure white. For Protree this restraint is the point: with hundreds of versions on screen, color is kept deliberately scarce so that when it does appear, it means something.

Radius is a four-step scale and each step has a job: 16px = card (overview / preview tile), 30px = pill chip (filter toggle), 8px = pill input or ghost button (secondary / fallback chrome), 6px = list-row card and quick-row button. State chrome inherits the base radius and changes only ink and fill — never radius — so the system reads as one shape language at every density.

**Key Characteristics:**
- Pretendard Variable across all surfaces — one font, four weights observed (300 / 400 / 700, with system-ui fallback chain)
- Pure `#ffffff` page background, `#222` as primary ink (not `#000` — `#000` is reserved for display heads and the H1 token)
- Four-step radius scale: 16px banner / 30px chip / 8px ghost button / 6px row card — never blended
- ~50 CSS custom properties exposed at `:root` under `--greyscale-dark-*` and `--greyscale-white-alpha-*` — a formal grayscale token system
- Single accent: `rgb(17, 161, 151)` teal, used sparingly as a quiet signal — never as a general fill
- 30px-tall filter chips on `#f4f4f4` — the workhorse navigation primitive
- Search query rendered at 24px/700 in the input itself — the user's keyword becomes the page headline
- No shadows. No gradients. No decorative iconography in the chrome
- Card height is variable on overview (475px tile) and fixed in lists (238px row card) — the system encodes "preview" vs "version row" as distinct card heights
- Tab strip uses 700 weight for active, 400 for inactive — color stays `#222` either way (weight, not hue, signals selection)

## 2. Color Palette & Roles

### Primary
- **Ink** `#222222` — body text, card titles, default control color (observed 4,763 times on home — by far the dominant chroma)
- **Ink Strong / Display** `#000000` — H1 display only, never on body
- **Page Background** `#ffffff` — global canvas

### Surface neutrals
- **Preview card** `#f5f5f5` — overview / preview tile (`rgb(245, 245, 245)`)
- **Fill light grey** `#f4f4f4` — filter chip default, "chip-fill" CSS var token `--greyscale-dark-4`
- **Surface extra light** `#fafafa` — sub-card / quickrow row (`--greyscale-dark-2`)
- **Border extra light** `#f0f0f0` — divider (`--greyscale-dark-6`)
- **Border light** `#ebebeb` — card outline (`--greyscale-dark-8`)
- **Border medium** `#d3d3d3` — input border, separator (`--greyscale-dark-20`)

### Greyscale ramp (CSS var names — captured live from `:root`)
| Token name | Hex |
| --- | --- |
| `--Greyscale-Dark-100` | `#000` |
| `--greyscale-dark-90-dark` | `#222` |
| `--Greyscale-Dark-75` | `#404040` |
| `--greyscale-dark-80-grey-dark` | `#333` |
| `--greyscale-dark-70-dark-80` | `#4e4e4e` |
| `--Greyscale-Dark-60` | `#616161` |
| `--Greyscale-Dark-50` | `#787878` |
| `--greyscale-dark-40-dark-50` | `#909090` |
| `--greyscale-dark-35-dark-40` | `#a7a7a7` |
| `--greyscale-dark-30-dark-30-grey-medium` | `#bbb` |
| `--greyscale-dark-20-border-medium-grey` | `#d3d3d3` |
| `--Greyscale-Dark-10` | `#e6e6e6` |
| `--greyscale-dark-8-border-light-grey` | `#ebebeb` |
| `--greyscale-dark-6-border-extra-light-grey` | `#f0f0f0` |
| `--greyscale-dark-4-dark-5-fill-light-grey-grey-light-brand-ect` | `#f4f4f4` |
| `--greyscale-dark-2-grey-extra-light` | `#fafafa` |
| `--greyscale-dark-0-white` | `#fff` |

Alpha siblings on black (`--greyscale-dark-alpha-*`) at 6/8/10/20/30/35/40/50/60/70/75/80/90 and on white (`--greyscale-white-alpha-*`) at 2/4/6/8/10/20/30/35/40/50/60/70/75/80/90 are also exposed — used for overlays and disabled states.

### Accent (rare)
- **Accent teal** `rgb(17, 161, 151)` — rare; reserved as a quiet emphasis / signal, never a general fill
- **Swiper system** `#007aff` — exposed as `--swiper-theme-color` but not used in product chrome (carousel library default; informational only)

### Muted ink overlays (observed)
- `rgba(0, 0, 0, 0.533)` — caption ink (#1)
- `rgba(0, 0, 0, 0.44)` — secondary caption
- `rgba(0, 0, 0, 0.345)` — disabled-leaning ink
- `rgba(34, 34, 34, 0.5)` — subtitle ink on grayscale fill
- `rgba(255, 255, 255, 0.804)` — overlay-on-image label

## 3. Typography

### Family
**Pretendard Variable** (primary) with system fallback stack:
```
"Pretendard Variable", Pretendard, -apple-system, system-ui,
Roboto, "Helvetica Neue", "Segoe UI",
"Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic",
"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif
```

### Scale (observed live)
| Role | Size | Weight | Color | Use |
| --- | --- | --- | --- | --- |
| Display / H1 | 32px | 700 | `#000` | Page title |
| Search query (input) | 24px | 700 | `#222` | The keyword the user typed |
| Tab label (active) | 16px | 700 | `#222` | 트리 / 비교 / 메모 |
| Tab label (default) | 16px | 400 | `#222` | Inactive tab |
| Body | 16px | 400 | `#222` | Default copy |
| Card title | 16px | 700 | `#222` | Banner card heading |
| Shortcut row | 16px | 400 | `#222` | Popular keyword shortcut on `#fafafa` |
| Chip | 13px | 400 | `#222` | Filter chip on `#f4f4f4` |
| Ghost button | 13px | 300 | `#000` | 404 fallback "홈으로 가기" |

### Hierarchy rule
The system uses **weight, not size**, to signal active state across tabs and toggle controls. Body and active-tab share 16px; only weight changes (400 → 700). This is the same pattern Apple uses on iOS tab bars — applied consistently across search, tree, and overview tab strips.

## 4. Components

### Filter chip

**Default**
- Background: `#f4f4f4`
- Text: `#222`
- Border: none
- Radius: `30px`
- Padding: ~`0 12px` (text-only chip, 30px height)
- Font: `13px / 400 / Pretendard Variable`
- Height: `30px`
- Use: version filter row (폴더 / 분기 / 메모 / 날짜 / 즐겨찾기) — quantitative counter (e.g. "분기3") shown trailing

**Active (selected count > 0)**
- Same chrome; counter number renders inline (`분기3`)
- No background change observed (relies on count text to signal)

### Category pill (quick-row)

**Default**
- Background: `#ffffff`
- Text: `#222`
- Border: `1px solid` (observed light grey, ~`#ebebeb`)
- Radius: `6px`
- Height: `30px`
- Font: `13px / 400`
- Use: secondary quick-row below filter chips (v200 / v176 / v154 / main 갈래 / 메모한 버전 …)

### Popular keyword shortcut

**Default**
- Background: `#fafafa`
- Text: `#222`
- Border: none
- Radius: `6px`
- Height: `48px`
- Font: `16px / 400`
- Use: recent / quick-access list anchors (최근 연결한 폴더 · 자주 본 버전 · 메모 단 버전)

### Overview / preview card

**Default**
- Background: `#f5f5f5`
- Text: `#222` (overlay caption)
- Border: none
- Radius: `16px`
- Padding: `0` (image-led, copy positioned absolutely)
- Width × Height: `1188 × 475` (desktop)
- Use: overview carousel tiles, version-preview hero

### Search input (homepage hero)

**Default**
- Background: `transparent`
- Text: `#222`
- Border: none (parent container has 1px bottom border, observed)
- Radius: `0`
- Font: `24px / 700` — the typed keyword is rendered as if it were the page headline
- Placeholder: "버전, 메모, 폴더 등"
- Use: global search at the top of `/search`

### Ghost button (fallback / secondary)

**Default**
- Background: `transparent`
- Text: `#000`
- Border: `1px solid rgba(0, 0, 0, 0.6)`
- Radius: `8px`
- Padding: text-padded, no fixed inset observed
- Font: `13px / 300`
- Height: `36px`
- Use: "홈으로 가기" on 404 and other recovery surfaces — lightweight, non-promoted action

### Tab strip

**Active tab**
- Background: `transparent`
- Text: `#222`
- Border: bottom `2px solid #222` (observed pattern on `트리 / 비교 / 메모`)
- Radius: `0`
- Font: `16px / 700`
- Height: `44px`

**Default tab**
- Background: `transparent`
- Text: `#222`
- Border: bottom `2px solid transparent`
- Font: `16px / 400`

Weight, not color, signals selection.

### Global header

**Default**
- Background: `#ffffff`
- Height: `130px` (CSS var `--global-header-height`)
- Primary nav: `HOME / TREE / COMPARE` rendered as 16px text links in `#222`
- Search affordance: a separate `/search` route (no inline search input in the page header on the home view)

---
> **Provenance note:** the visual tokens below (colors, type scale, spacing, radii, components) were captured from KREAM and are kept **verbatim** as Protree's visual foundation. Only meta, naming, and voice were rewritten for Protree (see brandfit footer). The KREAM URLs are cited as the *source of the visual tokens*, not as Protree's own site.

**Visual-token capture source (KREAM):** 2026-05-14
**Tier 1 sources:**
- `https://kream.co.kr/` — live CDP `Runtime.evaluate` + `getComputedStyle` at 2026-05-14T10:55:53Z; 40 raw component samples, 50+ `--greyscale-*` CSS custom properties extracted from `:root`
- `https://kream.co.kr/search?keyword=nike` — live CDP capture; 43 raw component samples covering filter chips, category pills, shortcut rows, search input, tab strip
- `https://kream.co.kr/shop` (404 fallback) — captured ghost-button chrome
- See `references/kream/assets/_reference/tokens.json`, `structure.json`, `fonts.json`, `.live-inspect-proof.json`

**Tier 2 sources:**
- `getdesign.md/kream` — **no record** (verified 2026-05-14)
- `styles.refero.design/?q=kream` — **no record** (verified 2026-05-14)

**Conflicts unresolved:** none — Tier 1 live inspection is sole source; Tier 2 directories have no KREAM coverage (consistent with the KR-10 batch finding that 3rd-party EN-tooling indexes systematically miss Korean brands).

## 5. Spacing & Layout

- **Global header**: 130px (CSS var)
- **Home grid**: full-width banner stack centered on a content column ~1188px wide
- **Banner card**: 1188×475 with 16px radius — single column on desktop
- **Filter chip row**: 30px-tall chips, spaced in a horizontal row, single-line on desktop
- **Category pill row**: 30px-tall pills, horizontal-scroll-overflow capable
- **Product card**: 238px height (observed in search), grid layout
- **Shortcut row**: 48px row height, stacked vertically as a `/fafafa` list

The system reserves **height** as the signal of card-class importance: 475 = overview / preview hero, 238 = version row card, 48 = navigational shortcut, 30 = filter primitive.

## 6. Iconography & Imagery

- **Icon style**: minimal monoline icons in `#222` (Lucide React) — search, folder, branch/tree, compare, note
- **Imagery**: full-bleed prototype previews on the `#f5f5f5` tile background — the user's own work, neutral framing, no editorial overlay
- **Brand mark**: wordmark "Protree" in display weight (32px/700)

## 7. Motion

- **Swiper carousel** library loaded on home — default `swiperjs` ease curves
- **Tab swap**: instant (no observed cross-fade in raw sample)
- **No long parallax, no scroll-driven hero animation** observed in viewport (1280×713)

## 8. Tone & Voice

Protree speaks like **a calm colleague who already knows your context** (내 작업 맥락을 다 아는 차분한 동료). It lines up hundreds of scattered prototype versions into a clean tree, looks after things a step ahead of being asked, and refuses to make the call for you — instead it shows the difference sharply so you feel which way is better yourself. The chrome is quiet by default: short sentences, polite `~해요` endings, almost no exclamation marks, no emoji.

Three things define the voice:

- **Intuitive (직관적인).** It makes the flow and lineage legible at a glance — structure does the explaining. It never hides depth behind "we simplified everything so don't worry."
- **Trustworthy (신뢰할 수 있는).** Your versions are kept safely in place. It earns trust without going heavy — no git jargon, no scary irreversible warnings.
- **Perceptive (눈치 빠른).** It reads intent and quietly hands you exactly what's needed before you ask — without lecturing or showing off.

> **Stance on comparison:** Protree never decides for you ("v154가 더 낫습니다" ✕). It shows the difference clearly and lets you feel which is better. "두 버전을 나란히 놓았어요. 차이가 보이시나요?"

What Protree **does not** do: it does not fuss or over-celebrate, does not borrow the giddy marketing tone of AI tools, does not stop a fast user with sluggish re-confirmations, does not expose raw git terminology, and does not frighten with irreversible-loss warnings. Korean UI copy uses everyday words for git structure — `갈라지다` (branch), `이어주다` (link), not `브랜치`/`머지`.

## 9. Implementation Notes

- **Font loading**: Pretendard Variable served self-hosted (observed in computed style) with full Korean + Latin range — fallback chain prioritizes Apple SD Gothic Neo on iOS and Noto Sans KR on Android.
- **Token system**: ~50 CSS custom properties on `:root`, namespaced `--greyscale-dark-*` (solid greys) and `--greyscale-dark-alpha-*` / `--greyscale-white-alpha-*` (alpha overlays). The naming convention encodes both numeric scale (`-0` / `-2` / `-4` / `-6` / `-8` / `-10` / `-20` / `-30` / `-40` …) and semantic role (`-fill-light-grey-grey-light-brand-ect`, `-border-extra-light-grey`) — the system was clearly designed for both designer and developer consumption.
- **Icons**: Lucide React (`lucide-react`) — monoline 2px outline, `currentColor`, sized on the type scale (16 / 18 / 24px). One library, no mixing.
- **Bundle**: a Swiper.js-class carousel leaves `--swiper-theme-color: #007aff` as a library default — not a usable brand color.
- **Visual tokens are reused, brand assets are not.** The color / radius / type / spacing tokens here come from the KREAM reference and are kept verbatim. The KREAM logo and photography are **not** used — Protree supplies its own mark and lets the user's prototype previews fill the imagery role.

## 10. Voice & Tone

Three voice adjectives, fixed across every surface (tone balance flexes by context; personality does not):

- **Intuitive (직관적인).** Makes flow and lineage readable at a glance — the screen itself explains. Never over-simplifies away the depth.
- **Trustworthy (신뢰할 수 있는).** Keeps every version safely in place; reassures without going heavy or scary.
- **Perceptive (눈치 빠른).** Reads intent, hands over exactly what's needed a step early, quietly — without lecturing.

### Do / Don't

| Do | Don't |
| --- | --- |
| Show the difference, leave the judgment to the user (`나란히 놓았어요. 차이가 보이시나요?`) | Decide for the user (`v154가 더 낫습니다`) |
| Use everyday words for git structure (`갈라지다`, `이어주다`, `세 갈래로 나뉘었네요`) | Expose raw git terms (`브랜치`, `머지`, `리포지토리`) |
| Announce completion plainly (`메모, 저장해뒀어요`) | Fuss or over-celebrate (`🎉 축하합니다!`, `대단해요 👏`) |
| Confirm irreversible actions once, briefly (`되돌리긴 어려워요`) | Stall a fast user with sluggish re-checks (`정말로 한 번 더 확인하세요`) |
| Keep the calm: `~해요`, near-zero exclamation marks, no emoji | Borrow the giddy AI-tool marketing tone (`혁신을 발견하세요!`) |
| Point at the branch point and let the flow read (`여기서 세 갈래로 나뉘었네요`) | Lecture the obvious (`브랜치란 ...을 의미합니다`) |

### Voice samples (planning copy for a new service — not yet validated in product)

> "두 버전을 나란히 놓았어요. 차이가 보이시나요?" — *comparison view; shows the diff, returns the judgment to the user*

> "v154에서 분기 3개, 이어졌어요." — *success feedback; quiet and matter-of-fact, no celebration*

> "아직 연결한 폴더가 없어요. HTML이 담긴 폴더를 골라볼까요?" — *empty state; one calm next step, no nagging*

> "이 버전을 지울게요. 되돌리긴 어려워요." — *irreversible action; confirmed once, briefly, without a scary warning*

## 12. Principles

1. **Show the difference; don't decide.**
   *UI implication:* Comparison surfaces put the diff itself front and center. Never add a "winner" badge or rank a version higher — the chrome stays neutral and lets the user feel which is better.

2. **Lineage reads at a glance.**
   *UI implication:* The tree / branch structure is always legible — where a version branched and what links to what. Build a reusable "branch-point marker" pattern; it's the recurring chrome element across the tree.

3. **Weight signals state; hue stays grayscale.**
   *UI implication:* Active tab = `700`, default = `400`, both on `#222`. Selected chip = counter trailing the label, no fill change. Don't introduce a "selected color" — the system is designed to never need one.

4. **Radius encodes card class.**
   *UI implication:* 16px = overview / preview tile, 6px = version row, 30px = filter primitive, 8px = secondary / fallback. Never blend; never use a radius unmapped to a class.

5. **The user's content carries color.**
   *UI implication:* Chrome stays grayscale; the prototype previews against `#f5f5f5` provide all chromatic information. Don't introduce branded accent fills — they will fight the user's own work.

## 14. States

| State | Treatment |
| --- | --- |
| **Empty (no folder connected)** | `#222` ink message centered; one calm next step. Ghost button `8px` radius `13px/300`. Copy: "아직 연결한 폴더가 없어요. HTML이 담긴 폴더를 골라볼까요?" |
| **Loading (initial)** | `#fafafa` block placeholders matching final card height (475 / 238 / 48) |
| **Loading (subsequent / scroll)** | Tree / grid paginates inline via intersection observer; no spinner over the whole view |
| **Error (file unreadable)** | Ghost button — `36px` height, `8px` radius, `1px solid rgba(0,0,0,0.6)`, `13px/300` — small and plain, no scare. Copy: "이 파일은 열어볼 수 없었어요. 다른 버전을 골라볼까요?" |
| **Error (network)** | Same ghost button pattern with route-specific copy; never an irreversible-loss warning |
| **Success (save / link)** | Centered, quiet, matter-of-fact — no celebration. Copy: "메모, 저장해뒀어요." / "v154에서 분기 3개, 이어졌어요." |
| **Skeleton** | `#fafafa` fill on the card-class-shaped rectangle, no shimmer |
| **Disabled** | Text on `--greyscale-dark-alpha-30` (`#00000045`), control fill keeps `#f4f4f4`, no opacity change on the chip itself |

States lean on the grayscale ramp, not on color. There is no "error red" or "success green" in the chrome — those signals come from calm copy, not alarming fills. Confirmation copy for irreversible actions stays brief and once-only ("이 버전을 지울게요. 되돌리긴 어려워요.").

## 15. Motion & Easing

**Duration scale (inferred from Swiper defaults + observed carousel behavior)**
- `fast`: 150-200ms — chip selection counter update
- `base`: 300ms — Swiper slide (default)
- `slow`: 500-600ms — banner card cross-fade on auto-rotate

**Easing**
- `ease-out` for entering elements (banner card swap)
- `ease-in-out` for Swiper slide (library default)
- No spring physics observed

**Motion rules**
- **Carousel auto-rotates** but pauses on hover (Swiper default behavior).
- **Tab switch is instant** — no slide-in for content beneath; only the bottom border on the active label changes.
- **No reveal-on-scroll animation** on the home page in the captured viewport.
- **Counter changes (chip badge)** update without animation — the count just appears.
- **No motion is used to soften error states.** The 404 ghost button appears without entrance animation; the chrome treats errors as factual, not embarrassed.

The brand's motion logic mirrors its voice: minimal, calm, unintrusive. Movement happens because something genuinely changed, not because the chrome wants to perform — it never interrupts the user's focus.

---

**Visual-token sources (reference — kept verbatim, not Protree's own site):**
- KREAM home — `https://kream.co.kr/` (live CDP capture, 2026-05-14)
- KREAM search — `https://kream.co.kr/search?keyword=nike` (live CDP capture, 2026-05-14)
- KREAM 404 — `https://kream.co.kr/shop` (ghost-button chrome)
- `references/kream/assets/_reference/tokens.json` — distilled token map
- `references/kream/assets/_reference/structure.json` — surface IA observation
- `references/kream/assets/_reference/fonts.json` — type stack & scale
- `references/kream/assets/_reference/.live-inspect-proof.json` — 13 raw_samples + method log

**Tier 2 (verified empty 2026-05-14):**
- `getdesign.md/kream` — no record
- `styles.refero.design/?q=kream` — no match

## 16. Do's and Don'ts

### Do
- Keep the chrome on the grayscale ramp, using `#222` as primary ink and reserving `#000` for the H1 display token only
- Signal active state by weight, not hue — active tab and selected control go to `700` while inactive stays `400`, both on `#222`
- Map every corner radius to its card class: 16px overview/preview tile, 30px filter chip, 8px ghost button, 6px version-row card
- Let the user's own prototype previews on the `#f5f5f5` tile carry all the color, keeping all surrounding chrome neutral
- Write copy as a calm peer (`~해요`): show the difference and leave the call to the user (`차이가 보이시나요?`), use everyday words for git structure (`갈라지다`, `이어주다`)
- Run Pretendard Variable across the whole stack on the documented scale — 32px/700 display, 24px/700 search query, 16px body, 13px chips

### Don't
- Introduce a branded accent fill or selected-state color — the system is designed to never need one, and color would fight the user's own work
- Spread the lone `rgb(17, 161, 151)` accent teal beyond rare quiet signaling, or treat the Swiper `#007aff` library default as a usable brand color
- Blend radii or use a corner radius unmapped to a card class (e.g. a banner that is not 16px or a filter chip that is not 30px)
- Add shadows, gradients, or decorative chrome iconography — the surface deliberately has none
- Use size to signal active state where weight should — body and active tab both sit at 16px, so only the 400→700 weight jump should change
- Decide for the user (`v154가 더 낫습니다`), expose raw git terms (`브랜치`, `머지`), over-celebrate (`🎉 축하합니다!`), or stop a fast user with sluggish re-confirmations


---

## Included Components

The following components are part of this design system:

- Button
- Input
- Table
- Card
- Badge
- Tabs
- Dialog


---

## Iconography & SVG Guidelines

### Icon Library

**Chosen library: Lucide React (`lucide-react`).** Its uniform 2px outline, neutral and clean style maps exactly onto the monoline icon spec below, and it carries Protree's calm, trustworthy tone without decoration. Recorded in frontmatter `runtime_deps.icons`. 1,400+ icons, tree-shakeable, consistent 24×24 grid.

Use this one library everywhere. Do not mix in other icon sets. (Alternatives considered: Radix Icons `@radix-ui/react-icons` — denser/geometric; Heroicons `@heroicons/react` — Tailwind-stack outline/solid. Both fit the monoline style but Lucide is the closest match and the default.)

### SVG Usage Rules

- All icons must be inline SVG components (not `<img>` tags) for color and size control.
- Icon size follows the type scale: 16px (inline), 20px (buttons), 24px (standalone).
- Icon color inherits from `currentColor` -- never hard-code fill/stroke colors.
- For custom/brand icons, export as SVG components with `currentColor` fills.
- Stroke width: 1.5px-2px for outline icons. Keep consistent across the project.

### Icon Sizing Scale

| Context | Size | Usage |
|---------|------|-------|
| Inline text | 16px (1rem) | Badges, labels, breadcrumbs |
| Button icon | 18px (1.125rem) | Icon buttons, CTA icons |
| Standalone | 24px (1.5rem) | Navigation, card icons |
| Feature | 32-48px | Hero sections, empty states |

### SVG Optimization

- Run all custom SVGs through SVGO before committing.
- Remove unnecessary attributes: `xmlns`, `xml:space`, editor metadata.
- Use `viewBox` instead of fixed `width`/`height` for scalability.


---

## Document Policies

### No Emojis

This design system must not use emojis in any UI element, component, label, status indicator, or documentation.
Use SVG icons from the chosen icon library instead. Emojis render inconsistently across platforms and break visual coherence.

- Status indicators: use colored dots or icon components, not emoji.
- Section markers: use text prefixes ("DO:" / "DON'T:") or icons, not checkmark/cross emojis.
- Navigation: use icon components, not emoji.

### Format Compliance

This document follows the Google Stitch DESIGN.md 9-section format:
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules
4. Component Stylings
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

Extended with:
- Iconography & SVG Guidelines
- Document Policies

Total target length: 250-400 lines. Keep sections concise and actionable.

---

## Brandfit Conversion Note

This DESIGN.md was adapted for **Protree (프로트리)** from a KREAM reference document.

- **Visual tokens kept verbatim from the reference:** all color values and the `--greyscale-*` ramp, the type scale (sizes / weights / line-heights), the 4px spacing system, the four-step radius scale, component dimensions, motion durations/easing, and the icon *style* rules. These are a validated foundation and were not touched.
- **Font:** no substitution. The reference already runs **Pretendard Variable**, which covers Korean + Latin — exactly what Protree needs. Scale and weights stay as documented.
- **Icons:** **Lucide React (`lucide-react`)** chosen and recorded in frontmatter `runtime_deps` — its uniform 2px monoline outline matches the reference icon spec and Protree's calm tone.
- **Rewritten for Protree from `docs/brandvoice.md`:** frontmatter, the *rationale* in §1, color *names*, §8 / §10 Voice & Tone (full replacement — calm peer, `~해요`, shows the difference and leaves the judgment to the user), §12 Principles rationale, and §14 States copy.
- **Removed:** Brand Narrative and Personas — strategy/narrative sections already covered by brandvoice and the PRD, not part of a design-system doc.
- **Color decision:** values were kept as-is. Protree's calm, subtle tone already aligns with the grayscale-with-rare-accent system, so no color change was needed; the rare teal is managed as a deliberately scarce signal.
- **Korean copy preserved as-is** (it is the brand's actual voice): Voice samples, States copy, CTA labels, and `~해요` endings. **Voice samples are unvalidated planning copy** for a new service.
