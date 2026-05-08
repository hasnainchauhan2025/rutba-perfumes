# RUTBA – Design Brief

## Visual Direction
Dark luxury e-commerce platform inspired by premium fragrance houses (Creed, Heeley, Xerjoff). Cinematic, minimal but elegant, with warm gold accents on deep charcoal surfaces. Editorial/magazine layout with large hero sections, smooth micro-interactions, and ambient depth via layered surfaces.

## Color Palette
| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | `0.99 0 0` (off-white) | `0.12 0 0` (charcoal) | Page background |
| Foreground | `0.12 0 0` (near-black) | `0.95 0.01 330` (cream) | Text |
| Primary | `0.70 0.12 67` (warm gold) | `0.70 0.12 67` (warm gold) | Buttons, accents, nav highlights |
| Secondary | `0.35 0.08 32` (burgundy) | `0.55 0.10 45` (warm brown) | Cards, depth, secondary actions |
| Accent | `0.70 0.12 67` (warm gold) | `0.70 0.12 67` (warm gold) | CTAs, highlights |
| Destructive | `0.55 0.22 25` (red) | `0.65 0.19 22` (red) | Warnings, remove buttons |
| Border | `0.92 0.01 330` | `0.28 0.01 330` | Card borders, dividers |
| Muted | `0.88 0.01 330` | `0.25 0.01 330` | Secondary text, disabled |

## Typography
| Role | Font | Usage |
|------|------|-------|
| Display | Fraunces (serif) | Headlines, hero text, product names |
| Body | Lora (serif) | Body copy, descriptions, product details |
| Mono | JetBrains Mono | UI elements, prices, codes |

## Structural Zones
| Zone | Treatment | Note |
|------|-----------|------|
| Header | Dark nav (bg-background), gold accent line bottom, elevated shadow | Premium visual anchor |
| Hero | Full-width dark background, large serif headline, perfume imagery | Cinematic focal point |
| Content | Alternating bg-card / bg-background, border-top/bottom | Editorial rhythm |
| Cards | bg-card with subtle border, shadow-luxury, minimal padding | Glassmorphism lite |
| Footer | bg-secondary with gold accents, lighter text | Warm closure |

## Spacing & Rhythm
- Base: 4px. Use 12px, 16px, 24px, 32px, 48px.
- Hero sections: 56px+ top/bottom.
- Content sections: 40–64px apart.
- Card padding: 20–24px.
- Border-radius: 0–8px.

## Component Patterns
- **Buttons**: bg-primary, dark text, shadow-luxury on hover, 32px min height.
- **Cards**: bg-card, border border-border, rounded-md, shadow-luxury on hover.
- **Input**: bg-input, border-border, focus:ring-primary.
- **Product Cards**: Hero image, serif headline, gold price text, hover scale/shadow.
- **Navigation**: Horizontal links, gold underline on active, smooth transition.

## Motion & Animations
- **Entrance**: fade-in (0.3s) + slide-up (0.4s).
- **Hover**: shadow-luxury, subtle scale (1.02x).
- **Interactions**: scale-in (0.3s ease-out) for modals.
- **Scroll**: Lazy images fade in.
- **Choreography**: Staggered product grids (50ms offset).

## Signature Detail
Warm gold accent line beneath header (1px, bg-primary). Signals luxury throughout platform.

## Constraints
- No bright neons, harsh shadows, or generic blue CTAs.
- Minimal decoration — whitespace is premium.
- All colors from palette.
- Font hierarchy: serif display, serif body, mono pricing.
- Mobile-first; dark mode primary.

## Dark Mode
- Background: 0.12 0 0 (near black).
- Card: 0.18 0.01 330 (elevated depth).
- Foreground: 0.95 0.01 330 (cream).
- Gold accent unchanged (consistency).
