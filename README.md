# Amber Lounge

> Premium crystal candles for the modern luxury lifestyle.

## Overview

Amber Lounge is a modern luxury lifestyle website for a Vietnamese premium crystal candle brand. The website is designed as an art gallery experience rather than an e-commerce platform, focusing on storytelling, branding, and emotional connection.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **Animations:** Framer Motion, GSAP with ScrollTrigger
- **Smooth Scroll:** Lenis
- **Fonts:** Cormorant Garamond (heading), Inter (body)
- **Icons:** React Icons
- **Image Optimization:** next/image

## Features Implemented

✅ **Homepage**
- Full-screen hero with animated floating lights
- About section with editorial layout
- Collection grid with five crystal elements
- Smooth scroll experience

✅ **Element Pages** (Kim, Moc, Thuy, Hoa, Tho)
- Custom hero for each element
- Story section with element narrative
- Mood display (4 moods per element)
- Fragrance notes with visual indicators
- Daily reminder quote
- Interactive journal with local storage
- Spotify playlist embed
- Related collection links

✅ **Components**
- Navbar with blur effect on scroll
- Footer with social links
- CrystalCard with hover animations
- FloatingLight background effect
- Button (solid & outline variants)
- Story, Mood, Fragrance, Reminder, Journal, Playlist

✅ **Pages**
- About page with mission and values
- Contact page with contact form

## Design

### Colors
- **Background:** `#0D0D0D`
- **Text:** `#F3F2EE`
- **Gold Accent:** `#C8A86B`
- **Gray:** `#A9A9A9`

### Elements
- **Kim (金):** Pearl White `#F5F5F0` - Clarity, Focus
- **Moc (木):** Emerald Forest `#2D5A4A` - Growth, Nature
- **Thuy (水):** Midnight Ocean `#1A3A52` - Peace, Flow
- **Hoa (火):** Ruby Wine `#A83860` - Passion, Energy
- **Tho (土):** Amber Honey `#B8860B` - Balance, Comfort

## Folder Structure

```
/app
  /page.tsx                    # Homepage
  /(elements)/[element]/       # Dynamic element pages
    /page.tsx                  # Element page layout
    /Hero.tsx                  # Element-specific hero
  /about/                      # About page
  /contact/                    # Contact page
  /globals.css                 # Global styles
  /layout.tsx                  # Root layout

/components
  Hero.tsx                     # Homepage hero
  Navbar.tsx                   # Navigation
  Footer.tsx                   # Footer
  Story.tsx                    # Story section
  Mood.tsx                     # Mood display
  Fragrance.tsx                # Fragrance notes
  Reminder.tsx                 # Daily reminder
  Journal.tsx                  # Interactive journal
  Playlist.tsx                 # Spotify embed
  CrystalCard.tsx              # Collection card
  RelatedCollection.tsx        # Related elements
  Button.tsx                   # Reusable button
  FloatingLight.tsx            # Background effect
  Collection.tsx               # Elements grid
  About.tsx                    # About section

/lib
  /data
    elements.ts                # Element data

/public
  /images
  /fonts

next.config.ts                 # Next.js config
tailwind.config.ts             # Tailwind config
postcss.config.js              # PostCSS config
tsconfig.json                  # TypeScript config
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
npm run build
npm start
```

## Pages

- `/` - Homepage
- `/kim` - Kim element page
- `/moc` - Moc element page
- `/thuy` - Thuy element page
- `/hoa` - Hoa element page
- `/tho` - Tho element page
- `/about` - About page
- `/contact` - Contact page
- `/journal` - Journal page (TBD)

## Animations

- **GSAP ScrollTrigger** - Scroll-based animations
- **Framer Motion** - Component transitions & hover effects
- **Lenis** - Smooth scroll
- **CSS Keyframes** - Float and glow effects

## Inspiration

- Apple
- Aesop
- Byredo
- Loewe
- Gentle Monster
- COS
- Muji

## Performance Goals

- Lighthouse Score: >95
- Image optimization
- Lazy loading
- Code splitting
- SEO ready
- Accessibility optimized

## Future Enhancements

- [ ] Image assets for crystal candles
- [ ] E-commerce integration (optional)
- [ ] Newsletter signup
- [ ] Blog/Editorial section
- [ ] Multi-language support (Vietnamese/English)
- [ ] Analytics
- [ ] Progressive Web App (PWA)

---

**Made with ✨ for Amber Lounge**
