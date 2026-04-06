

## Plan: Home Page, About Page, Navbar & Footer Updates

### 1. Hero Section (`HeroSection.tsx`)
- Change headline to: **"Governance systems built for the people, by the people."**
- Change sub-headline to: **"Modernizing how citizens and government connect, communicate, and collaborate."**
- Remove the "For decades..." paragraph (current line 23-24)

### 2. About Section (`AboutSection.tsx`)
- Update tag line to **"Your Catalyst for Change"** (already present)
- Replace heading + body copy with the new text: *"Nigeria's governance was built on frameworks inherited over 80 years ago — pre and post colonialism systems that most leaders were born into. Tarié — Development Reimagined aims to reimagine these systems and build governance infrastructure that fosters uncompromising civic engagement and promotes direct communication."*
- **Remove** the single image (the `citizensImg` in the 2-column grid, lines 27-29)
- **Remove** the 3-part imagery strip (lines 32-43) — the extra app images before "built for everyone"
- Convert to single-column text-only layout

### 3. Waitlist Section (`WaitlistSection.tsx`)
- Improve mobile spacing: add more padding on small screens (`px-6`, `gap-8` adjustments) so the form and app carousel breathe better on mobile

### 4. About Us Page (`About.tsx`)
- **Merge hero + quote** into one section: headline *"Modernizing how citizens and government connect, communicate, and collaborate"* with the quote below it in the same block
- **Side-by-side layout** for "Hear From the Founder" video and "Connect With the Founder" links — move them into a single 2-column grid instead of stacked vertically

### 5. Navbar (`Navbar.tsx`)
- Reorder links to: **Home** (href `/#citizens`), **Our Services** (`/services`), **About** (`/about`)
- Rename labels accordingly: "Home" replaces "Who It's For", "Our Services" replaces "Services"

### 6. Footer (`Footer.tsx`)
- Add **"Development Reimagined"** directly under the Tarié logo (before the taglines)
- Replace current taglines with: *"Tarié bridges the gap between citizens and government — giving every voice a direct path to the leaders who serve them."*
- Bottom line: `© 2026 Tarié. All rights reserved. 🇳🇬 Built and deployed by Nigerians, for Nigerians.`
- Remove the second bottom-line text ("Building a better Nigeria...")

### Files Modified
| File | Change |
|---|---|
| `src/components/HeroSection.tsx` | New headline/sub-headline, remove paragraph |
| `src/components/AboutSection.tsx` | New copy, remove image + 3-part strip |
| `src/components/WaitlistSection.tsx` | Mobile spacing improvements |
| `src/pages/About.tsx` | Merge hero+quote, side-by-side video+connect |
| `src/components/Navbar.tsx` | Reorder: Home, Our Services, About |
| `src/components/Footer.tsx` | "Development Reimagined" tagline, mission statement, simplified bottom line |

