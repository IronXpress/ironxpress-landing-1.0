# IronXpress landing page (Next.js)

Brand: **Navy · Ocean · Orange** with the new iron.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Needs Node.js 20.9 or newer. Deploys to Vercel as is (import the folder, no settings needed).

## What's where

```
app/
  layout.tsx       fonts (Space Grotesk + Inter via next/font), SEO title/description, favicons, social image
  page.tsx         the page, section by section
  globals.css      all styles: colour tokens at the top, then one block per section
components/
  Nav.tsx          sticky nav, mobile menu, floating "Book a pickup" button on phones
  Hero.tsx         headline, gliding iron, steam, booking bar, garment ticker
  Steam.tsx        the steam particles (canvas; pauses off screen and for reduced motion)
  PressStory.tsx   pinned scroll scene: the iron flattens a wrinkled cloth as you scroll
  HowItWorks.tsx   4 steps with a scroll-driven progress track
  Tracking.tsx     live-tracking phone with a moving rider and changing status
  Pricing.tsx      tabs: Everyday / Express / Delicates
  Why.tsx          bento grid of reasons
  Coverage.tsx     pincode checker and the two-store radar
  AppBand.tsx      orange app section with a booking-screen mock-up
  Faq.tsx          accordion
  Final.tsx        closing call to action and footer
  Effects.tsx      scroll reveal, magnetic buttons, scroll-progress hook
  Logo.tsx         the iron, wordmark and horizontal logo as React components
  Icon.tsx         the line icons
lib/
  brand.ts         logo geometry from the brand kit (don't edit by hand)
  site.ts          WhatsApp number, App Store / Play Store links, email
public/            favicons, web manifest, og.png (link preview image)
```

No UI libraries: just Next.js, React and CSS, so it stays fast.

## Before launch

1. **`lib/site.ts`**: add your WhatsApp Business number and, once the apps are live, the store links
   (the buttons switch from "Coming soon" to "Download" on their own).
2. **Prices** in `components/Pricing.tsx` are sample numbers. Replace them with your real prices.
3. **FAQ answers** in `components/Faq.tsx` are drafts (for example the 24-hour re-press promise). Check each one
   matches how you'll actually run the service.
4. The **booking bar** and **pincode checker** are front-end only. Connect them to your booking API or the
   app's deep link when it's ready (look for `submit` in `Hero.tsx` and `check` in `Coverage.tsx`).
5. Hero chips ("Rider on the way", "14 pieces pressed") and the tracking phone are illustrations, not live data.

Animations respect the visitor's "reduce motion" setting.
