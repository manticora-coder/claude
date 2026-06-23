# Mantícora Distribución Design System — Conventions

## Setup: No provider needed
All CSS tokens are self-contained. No ThemeProvider required.

```jsx
import { Button, Typography, SlideCover } from 'manticora-ds';
import 'manticora-ds/styles';
// Ready. No wrapping needed.
```

## Styling idiom: CSS custom properties (tokens only)

Mantícora uses **CSS custom properties** exclusively. No gradients. No border-radius. No decorative effects.

| Token | Value | Use |
|---|---|---|
| `--mm-red` | `#E02826` | Bloody Red — covers, CTAs, accent bars, KPI numbers |
| `--mm-black` | `#2D2D2D` | Black as Night — text, dark slides, table headers |
| `--mm-silver` | `#A7A9AC` | Silver Bullet — secondary text, print materials |
| `--mm-white` | `#FFFFFF` | Text on dark/red, document backgrounds |
| `--mm-dark-red` | `#9E0E0D` | Hover states (digital only) |
| `--mm-light-gray` | `#F2F2F2` | Content section backgrounds (digital only) |
| `--mm-font-display` | Impact / Arial Black | ALL CAPS display — Knockout substitute |
| `--mm-font-body` | Calibri / Arial | Body, data, captions |
| `--mm-space-lg` | `24px` | Between content blocks |
| `--mm-space-xl` | `48px` | Page margins |
| `--mm-border-accent` | `4px solid #E02826` | Left accent bar on content slides |

## Font note
**Knockout (H&FJ)** is the official display font but requires a commercial license from typography.com. This library uses **Impact** as the system fallback. To use Knockout, load it via your own license and override `--mm-font-display` in your CSS.

## Slide color logic
Mantícora decks follow a red/white/black structure — the opposite of FP:
- **Cover**: Bloody Red (`#E02826`) background, white logo + white text
- **Content slides**: White or Light Gray background, left red accent bar
- **Stats slides**: Light Gray, large red numbers
- **Section breaks**: Black as Night, large red section number
- **CTA/Close**: Black as Night, white logo, red footer bar

**Never use FP's Cream (`#F0EDE8`) in Mantícora materials.**

## Where to look
- Tokens: `src/tokens/tokens.css` → `dist/manticora-ds.css`
- Per-component API: `dist/` `.d.ts` files
- Logo assets (real files): `IDENTIDAD → LOGOS MANTÍCORA → Logo.png / LOGO.ai`

## Idiomatic usage example

```jsx
import { SlideCover, SlideContent, SlideStats, SlideCTA, Typography, Button } from 'manticora-ds';
import 'manticora-ds/styles';

function CompanyDeck() {
  return (
    <>
      {/* Red cover */}
      <SlideCover title="INTERNATIONAL FILM MARKET 2026" subtitle="Mantícora Distribución" year={2026} />

      {/* White content with left red accent bar */}
      <SlideContent title="WHO WE ARE" year={2026}>
        <Typography level="body">
          Mantícora Distribución specializes in genre film production, distribution,
          and international market operations across Cannes, Berlin, TIFF, AFM, and MIFC.
        </Typography>
      </SlideContent>

      {/* Gray stats with big red numbers */}
      <SlideStats title="OUR REACH" stats={[
        { value: '5+', label: 'Markets', source: 'Annual' },
        { value: '40+', label: 'Countries', source: '2025' },
      ]} />

      {/* Black CTA with red footer bar */}
      <SlideCTA url="manticora.com.mx" email="info@manticora.com.mx" />
    </>
  );
}
```

## Key rules
- **ALL CAPS always** for display and H1 — Knockout was designed for uppercase
- **No gradients** — not in the brand system
- **No border-radius** — all elements are square
- **Never mix** Mantícora and FP visual elements in the same piece
- **Bloody Red** (`#E02826`) is the primary brand accent — use it for covers, CTAs, and accent bars
- **"INEVITABLE FATVM"** is the internal philosophical tagline — use sparingly in external comms
