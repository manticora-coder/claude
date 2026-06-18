# Design Sync Notes — Fantastic Pavilion DS

## Source
Built from scratch based on `FP_Design_System_v1.docx` (brand guidelines doc). No pre-existing React codebase existed — this repo IS the design system.

## Fonts
Georgia and Calibri are system fonts — no `@font-face` files to ship. `cfg.runtimeFontPrefixes` suppresses `[FONT_MISSING]` for both. Windows users get Calibri natively; macOS/Linux fall back to Trebuchet MS / Arial. Acceptable per brand guidelines.

## Build
- Tool: Vite library mode (ES + CJS)
- Entry: `src/index.ts`
- Output: `dist/fantastic-pavilion-ds.{js,cjs,css}`
- TypeScript declarations: `dist/` (via `tsc -p tsconfig.app.json`)

## Components
14 exported components across 7 groups:
- **Button**: CTA (red, no border-radius), Secondary (black border), Ghost (white border on dark)
- **Typography**: All 7 levels (display/h1/h2/subheading/body/caption/data) via single component
- **Badge**: 4 variants (default/accent/dark/outline)
- **Card**: 4 variants (default/dark/bordered/accented)
- **Divider**: Thin/medium/accent, horizontal/vertical
- **Logo**: Placeholder SVG (real PNGs in Google Drive — see §5.3 of brand doc); accepts `src` prop for actual asset
- **SlideLayout**: SlideCover, SlideContent, SlideStats, SlideSectionBreak, SlideCTA, SlideTable
- **EmailBlock**: EmailWrapper, EmailHeader, EmailHero, EmailContent, EmailCTABlock, EmailDivider, EmailFooter
- **SocialFrame**: 6 platform formats (IG square/portrait/story, FB, LinkedIn, X)

## Logo
The real FP logo assets live in Google Drive (per brand guidelines §5.3). The `Logo` component ships a functional SVG placeholder; pass `src` prop to override with the actual PNG file. The placeholder shows the key icon + FP wordmark in SVG form.

## Known limitations / Re-sync risks
- Logo SVG is a placeholder — real asset not available in this build. Once logo PNGs are accessible, pass them via `src` prop or update the Logo component.
- SlideLayout components use 16:9 aspect ratio via percentage padding trick — may render differently in narrow preview containers.
- Georgia/Calibri fallbacks on non-Windows systems may shift spacing slightly.
- `SocialFrame` preview dimensions are scaled to 320px wide for preview; actual formats documented in component props.
