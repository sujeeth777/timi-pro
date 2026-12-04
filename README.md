# Caroline’s Bakehouse — Motion Store

A responsive, motion-first storefront for **Caroline’s Bakehouse**, designed around the existing Instagram brand and a DM-first ordering flow.

## Design

Figma: https://www.figma.com/design/y81NVgqrEclAtj1L3rG3jV

The design uses:
- Burgundy / cream editorial palette
- Cormorant Garamond + Inter typography
- Local cake artwork from `imgs/`
- Scroll reveals
- Gentle 2D floating and hover motion
- Marquee ticker
- Responsive product cards
- Reduced-motion accessibility support

## Ordering

Every primary CTA opens:

https://www.instagram.com/carolinesbakehouse/

The site intentionally does not add a cart or checkout because the current business workflow is Instagram DMs.

## Run

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Stack

- React
- Vite
- CSS
- Browser-native IntersectionObserver
- CSS keyframe motion

## Images

The cake artwork is bundled from `imgs/`, so it works in local development and production builds without temporary external image URLs.
