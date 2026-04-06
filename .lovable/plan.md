

## Plan: Home Page & About Page Design Fixes

### 1. Hero Section — Remove App Images (`HeroSection.tsx`)
- Delete the "Two-part app imagery" block (lines 36-44) showing the two splash screen phone mockups
- Remove the `splash1` and `splash3` imports (lines 2-3)
- Hero becomes text-only with background image

### 2. About Page — Reorder Sections (`About.tsx`)
Current order: Hero+Quote → Founder Bio + Video/Connect → Problem → Five Pillars → Vision

New order: Hero+Quote → Founder Bio → Problem → Video/Connect → Five Pillars → Vision

Move the "Video + Connect side by side" grid (lines 94-130) to appear **after** "The Problem" section (after line 158), just before the Five Pillars

### 3. About Page — Right-Align Hero + Background Image (`About.tsx`)
- Change hero text alignment from `text-center` to `text-right`
- Add a full-bleed background image (reuse `hero-bg.jpg`) with a dark gradient overlay, matching the Home page hero style
- Change from plain `bg-forest-dark` to a `relative` section with the background image behind it

### Files Modified
| File | Change |
|---|---|
| `src/components/HeroSection.tsx` | Remove app phone mockups and unused imports |
| `src/pages/About.tsx` | Reorder: move Video/Connect below Problem; right-align hero with background image |

