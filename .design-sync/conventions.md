# Fantastic Pavilion Design System — Conventions

## Setup: No provider needed
Components import CSS tokens via `import '../../tokens/tokens.css'` internally. No ThemeProvider or context wrapper is required — every component is self-contained.

```jsx
import { Button, Typography, Card } from 'fantastic-pavilion-ds';
import 'fantastic-pavilion-ds/styles';
// Ready to use. No wrapping needed.
```

## Styling idiom: CSS custom properties (tokens only)

FP uses **CSS custom properties**, not utility classes. Never add Tailwind, Bootstrap, or arbitrary inline colors. All values come from the token set:

| Token | Value | Use |
|---|---|---|
| `--fp-black` | `#0A0A0A` | Dominant background, text on light |
| `--fp-white` | `#FFFFFF` | Text on dark, logo on dark |
| `--fp-red` | `#C8191A` | CTAs, accents, year labels |
| `--fp-cream` | `#F0EDE8` | Content slide backgrounds, cards |
| `--fp-gray` | `#6B6B6B` | Captions, secondary text |
| `--fp-light-gray` | `#D9D9D9` | Table borders, subtle dividers |
| `--fp-font-serif` | Georgia | Display, H1, H2 — UPPERCASE headings |
| `--fp-font-sans` | Calibri | Body, subheadings, data, captions |
| `--fp-space-md` | `16px` | Card padding, cell padding |
| `--fp-space-lg` | `24px` | Section gaps |
| `--fp-space-xl` | `48px` | Page margins |

## Where to look
- Token source: `src/tokens/tokens.css` (also shipped as `dist/fantastic-pavilion-ds.css`)
- Component props: `dist/` `.d.ts` files per component
- Usage examples: each component's `.stories.tsx`

## Idiomatic usage example

```jsx
import { SlideCover, SlideContent, SlideStats, SlideCTA, Typography, Button, Card } from 'fantastic-pavilion-ds';
import 'fantastic-pavilion-ds/styles';

// A complete deck: dark cover → cream content → dark close
function PitchDeck() {
  return (
    <>
      <SlideCover title="GENRE FILM AT CANNES 2026" year={2026} />
      <SlideContent title="WHO WE ARE" year={2026}>
        <Typography level="body">
          Fantastic Pavilion is the first dedicated genre film space at the Marché du Film.
        </Typography>
      </SlideContent>
      <SlideStats
        title="BY THE NUMBERS"
        stats={[
          { value: '400+', label: 'Professionals' },
          { value: '40+', label: 'Countries' },
        ]}
      />
      <SlideCTA url="fantasticpavilion.com" email="info@fantasticpavilion.com" />
    </>
  );
}
```

## Key rules from the brand guidelines
- **No gradients** — FP does not use gradients
- **No border-radius** — all buttons and cards are square (`border-radius: 0`)
- **ALL CAPS** only for Display and H1 headings, never body text
- **Color sandwich**: dark cover → cream content slides → dark close
- **FP Red** (`#C8191A`) for CTAs, year labels, accent bars — use sparingly
- **Never mix** FP identity with Mantícora branding in the same component
