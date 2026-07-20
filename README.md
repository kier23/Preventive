# Preventive PH — Website

A Vite + React + TypeScript rebuild of the Preventive PH landing page, styled with Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Where to add real photos

Every spot that needs a real photo is currently a dashed-border `ImagePlaceholder`
(`src/components/ImagePlaceholder.tsx`), labeled with what should go there:

- Hero background (tropical leaves)
- Mission section (herbal remedies photo + doctor/phone mockup)
- Vision section (community workshop photo)
- Accreditation logos/seals (3)
- Team portraits (5)

To swap one in, replace the `<ImagePlaceholder ... />` usage with a normal
`<img src="/images/whatever.jpg" alt="..." className="..." />`, reusing the
same className for sizing so the layout doesn't shift. Put image files in
`public/images/` and reference them as `/images/whatever.jpg`.

## Structure

```
src/
  components/
    Navbar.tsx
    Hero.tsx
    AboutUs.tsx
    Mission.tsx
    Vision.tsx
    CoreGoals.tsx
    StrategicObjectives.tsx
    Accreditation.tsx
    Team.tsx
    Contact.tsx
    Footer.tsx
    ImagePlaceholder.tsx
  App.tsx
  main.tsx
  index.css
```
