# Caroline’s Bakehouse — Motion Store

A responsive, motion-first storefront for **Caroline’s Bakehouse**, designed around the existing Instagram brand and a DM-first ordering flow.

## Design

Figma: https://www.figma.com/design/y81NVgqrEclAtj1L3rG3jV

The design uses:
- Burgundy / cream editorial palette
- Cormorant Garamond + Inter typography
- Large product photography
- Scroll reveals
- Floating product motion
- Marquee ticker
- Pointer-reactive product cards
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

## Asset note

The first implementation uses the image assets exported by the Figma design context. Those Figma MCP asset URLs are temporary. For a permanent production build, replace them with local files in `public/assets/` once the binary image files are added to the repository.
