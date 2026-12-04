# Caroline’s Bakehouse — Motion Store

A premium, responsive storefront for **Caroline’s Bakehouse**, built around the brand’s burgundy/cream identity and Instagram-first ordering flow.

## Experience

The current design is intentionally editorial rather than a generic bakery template:

- Large cinematic product photography
- Burgundy, wine and warm cream palette
- Cormorant Garamond editorial typography
- Inter + DM Mono utility typography
- Scroll-triggered entrance animations
- Animated festive ticker
- Floating hero artwork
- Pointer-reactive product showcase
- Product selector tabs
- Micro-interactions on CTAs and navigation
- Scroll progress indicator
- Desktop custom cursor interaction
- Reduced-motion accessibility support
- Responsive mobile/tablet layouts
- Instagram-first ordering with no unnecessary checkout

## Products

### Rich Plum Cake
- With or without rum
- Egg / eggless
- 300g / 500g

### Walnut Cake
- Egg only
- 300g / 500g
- Kova + walnuts

## Ordering

The website intentionally keeps the conversion path simple.

Every primary order CTA opens:

https://www.instagram.com/carolinesbakehouse/

Customers can ask about the current batch, size, availability and pickup/delivery details through Instagram DMs.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Stack

- React 19
- Vite
- CSS
- Browser-native IntersectionObserver
- CSS keyframe animation
- Local product imagery from `imgs/`

## Main files

```text
src/
├── main.jsx       # page structure, interactions and content
└── styles.css     # complete visual system, responsive layout and motion
```

## Brand direction

The visual language follows the supplied Caroline’s Bakehouse references: dark festive burgundy, warm cream, elegant serif typography, handwritten/editorial accents and product photography as the hero.

