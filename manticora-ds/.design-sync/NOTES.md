# Design Sync Notes — Mantícora Media DS

## Source
Built from scratch based on `MM_Design_System_v1.docx` (v1.0, April 2026), which itself derives from the Manual de Identidad Gráfica (CDMX, July 2019).

## Fonts
- **Knockout (H&FJ)**: Commercial license required — NOT bundled. System fallback is `Impact / Arial Black`. `cfg.runtimeFontPrefixes` suppresses `[FONT_MISSING]` for Knockout and Impact.
- **Calibri**: System font (Windows native; Trebuchet MS / Arial fallback on macOS/Linux).
- To use real Knockout: load via `@font-face` with a valid H&FJ license and override `--mm-font-display`.

## Build
- Tool: Vite library mode (ES + CJS)
- Entry: `src/index.ts`
- Output: `dist/manticora-ds.{js,cjs,css}`
- Declarations: `dist/` (via `tsc -p tsconfig.json`)

## Components (14 exports)
- **Button**: primary (red), secondary (black border), ghost (white border on dark), silver
- **Typography**: 6 levels (display/h1/subheading/body/caption/data) — display/h1/subheading always ALL CAPS in Impact
- **Badge**: default/red/dark/silver/outline
- **Card**: default (light gray), dark, red, silver, bordered
- **Divider**: thin/black/accent, horizontal/vertical
- **Logo**: Placeholder SVG; accepts `src` prop for real PNG from `IDENTIDAD → LOGOS MANTÍCORA`
- **SlideLayout**: SlideCover (red), SlideContent (white+accent bar), SlideStats (gray+red numbers), SlideSectionBreak (black), SlideCTA (black+red footer), SlideTable
- **EmailBlock**: EmailWrapper, EmailHeader (dark/red variant), EmailHero, EmailContent, EmailCTABlock, EmailDivider, EmailFooter
- **SocialFrame**: 6 formats (LinkedIn post/banner, X post, IG square/story, FB post)

## Logo
Real assets in `IDENTIDAD → LOGOS MANTÍCORA → Logo.png / LOGO.ai`. Pass via `src` prop to override placeholder SVG. Placeholder SVG shows a stylized mantícora creature (lion body + bat wings + upward weapon) in brand colors.

## Re-sync risks
- Logo placeholder — once real PNG is available from IDENTIDAD folder, update Logo component or pass `src` prop
- Knockout font not bundled — any design agent using this DS will render in Impact; acceptable per brand guidelines as emergency substitute
- `SlideStats` grid auto-adjusts columns to `min(count, 4)` — verify with 4+ stats
- `SocialFrame` scales down for preview (320px wide); actual format specs are in component props

## Known render notes
- All Slide components use the 16:9 padding-top trick for aspect ratio — preview containers must have `width` set
- `SlideCover` red background may clip at very narrow preview widths
- `EmailDivider` is a 4px red bar — renders blank without context; previewed with surrounding email content, cardMode:column
- `SlideSectionBreak` and other full-width slides: cardMode:column required (wider than grid cells)

## Converter notes (re-sync)
- **ALWAYS use `--entry ./dist/manticora-ds.cjs`** (not `./dist/manticora-ds.js`). Vite 8 uses rolldown which generates a require-shim runtime `t` that esbuild maps to `__require`; in the browser this throws "Dynamic require of 'react' is not supported" and `window.ManticoraDS` never gets assigned. The CJS build doesn't have this runtime.
- Playwright v1.56.0 matches chromium build 1194 at `/opt/pw-browsers/`; run validate with `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers DS_CHROMIUM_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome`
- `tsc -p tsconfig.json` must run before the converter (not just `npm run build` — vite build may not output d.ts). Run explicitly if d.ts are missing from dist/.
- "Trebuchet MS" added to runtimeFontPrefixes (it's Calibri's macOS/Linux system fallback, not a missing font)

## Known render warns (triaged, non-blocking)
- `[GRID_OVERFLOW] EmailDivider` — resolved via cfg.overrides cardMode:column
- `[GRID_OVERFLOW] SlideSectionBreak` — resolved via cfg.overrides cardMode:column
