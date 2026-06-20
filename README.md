# Harbor & Oak Barber Co.

Modern premium website for a Brooklyn barbershop brand.

## Tech Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- lucide-react icons
- Frontend only, no backend and no payment system

## Folder Structure

```text
src/
  App.tsx                     Main page section order
  main.tsx                    Vite React entry point
  index.css                   Global Tailwind and base styles
  components/
    layout/                   Header and footer
    sections/                 Website sections: hero, about, pricing, booking, contact
    ui/                       Reusable Button, Container, SectionHeading, Reveal
  data/                       Easy-to-edit services, prices, team, gallery, reviews
  lib/
    constants.ts              Business details, navigation, hours, social links
```

## Run Locally

```bash
pnpm install
pnpm run dev
```

Open the local URL Vite prints in the terminal, usually `http://localhost:5173/`.

Production build:

```bash
pnpm run build
```

Preview the production build:

```bash
pnpm run preview
```

## Where to Customize

- Text, address, phone, email, hours, and social links: `src/lib/constants.ts`
- Service names, prices, durations, and descriptions: `src/data/services.ts`
- Barber/team cards: `src/data/barbers.ts`
- Gallery images: `src/data/gallery.ts`
- Reviews/testimonials: `src/data/testimonials.ts`
- Section order: `src/App.tsx`
- Colors and font families: `tailwind.config.ts`
- Global CSS and imported fonts: `src/index.css`

Images currently use high-quality Unsplash URLs. Replace the `src` values in the data files with your own local images or hosted image URLs when ready.

## Deploy to Vercel

1. Push the project to GitHub.
2. In Vercel, choose `Add New Project`.
3. Import the repository.
4. Use these settings:
   - Framework Preset: `Vite`
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
5. Click `Deploy`.

The booking form is frontend-only. To make it real later, connect the submit handler in `src/components/sections/BookingForm.tsx` to a service such as Formspree, EmailJS, a CRM, or your own API.
