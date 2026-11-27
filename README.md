# Primevo Solutions — Website

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + lucide-react.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to edit content (currently DUMMY data)

| What | File |
|---|---|
| Phone, email, address, hours, social links, domain, stats | `src/data/site.ts` |
| Services (features, prices, documents, FAQs) | `src/data/services.ts` |
| Testimonials, tax packages, general FAQs, blog posts | `src/data/content.ts` |
| Team members, trust badges | `src/data/content.ts` |
| Logo files (extracted from flyer) | `public/brand/` |
| Photos (Unsplash, free license) | `public/images/` |

## TODO before launch

- [ ] Replace all dummy data with real client info
- [ ] Get high-res logo files from client (current ones are cut from the flyer) + favicon (`src/app/icon.png`)
- [ ] Connect form emails in `src/app/api/contact/route.ts` (e.g. Resend)
- [ ] Optional: Cal.com / Calendly embed on `/book`
- [ ] Legal pages reviewed by owner/attorney
- [ ] Google Analytics, deploy to Vercel, connect domain
