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

## Design

### Colors
- **Background:** `#0D0D0D`
- **Text:** `#F3F2EE`
- **Gold Accent:** `#C8A86B`
- **Gray:** `#A9A9A9`

### Elements
- **Kim (金):** Pearl White - Clarity, Focus
- **Moc (木):** Emerald Forest - Growth, Nature
- **Thuy (水):** Midnight Ocean - Peace, Flow
- **Hoa (火):** Ruby Wine - Passion, Energy
- **Tho (土):** Amber Honey - Balance, Comfort

## Installation

```bash
npm install
# or
yarn install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the website.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
/app
  /page.tsx              # Homepage
  /(elements)/           # Element pages (kim, moc, thuy, hoa, tho)
  /globals.css           # Global styles
  /layout.tsx            # Root layout

/components
  Hero.tsx               # Homepage hero section
  Navbar.tsx             # Navigation bar
  Footer.tsx             # Footer
  Collection.tsx         # Five elements grid
  CrystalCard.tsx        # Individual element card
  Button.tsx             # Reusable button component
  FloatingLight.tsx      # Floating light animation
  About.tsx              # About section
  Story.tsx              # Element story section (TBD)
  Mood.tsx               # Element mood display (TBD)
  Fragrance.tsx          # Element fragrance notes (TBD)
  Journal.tsx            # Journal section (TBD)
  Playlist.tsx           # Spotify playlist embed (TBD)

/lib
  /data
    elements.ts          # Element data structure

/public
  /images                # Image assets
  /fonts                 # Custom fonts

tailwind.config.ts       # TailwindCSS config
next.config.ts           # Next.js config
```

## Features

- ✨ Smooth scroll with Lenis
- 🎬 GSAP ScrollTrigger animations
- 💫 Framer Motion transitions
- 🖼️ Art gallery-inspired design
- 📱 Fully responsive
- ♿ Accessibility-focused
- 🚀 Performance optimized
- 🌙 Dark mode (default)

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
- Image optimization with next/image
- Lazy loading
- Code splitting
- SEO ready

## Next Steps

- [ ] Create individual element pages
- [ ] Implement Story component
- [ ] Implement Mood display
- [ ] Implement Fragrance notes
- [ ] Add Journal functionality with local storage
- [ ] Spotify playlist embed
- [ ] Image assets and crystal candle visuals
- [ ] Contact page
- [ ] SEO optimization

---

**Made with ✨ for Amber Lounge**
