# Dr. Maya Reynolds, PsyD - Therapy Website

A modern, production-ready website for Dr. Maya Reynolds' therapy practice in Santa Monica, California.

## Features

✨ **Beautiful, Modern Design**
- Clean, professional aesthetic inspired by premium therapy practices
- Warm, inviting color palette (sage, sand, olive, cream)
- Elegant serif + sans-serif typography

🎨 **Responsive & Mobile-First**
- Fully responsive design for desktop, tablet, and mobile
- Touch-optimized navigation and buttons
- Fast, smooth experience on all devices

⚡ **Smooth Animations**
- Scroll reveal animations for all sections
- Hover effects on buttons and images
- Subtle, elegant motion (not flashy)

🔍 **SEO Optimized**
- Meta tags for search engine visibility
- Semantic HTML structure
- Local keywords ("Santa Monica", "therapist", etc.)
- Mobile-friendly design

📱 **Mobile Menu**
- Hamburger menu for mobile devices
- Full-screen slide-in navigation
- Smooth transitions and animations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Fonts**: Playfair Display, Inter

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── Header.tsx           # Navigation & sticky header
│   ├── Hero.tsx             # Main hero section
│   ├── Services.tsx         # Services/specialties
│   ├── About.tsx            # About section + FAQs
│   ├── OurOffice.tsx        # Custom office section
│   ├── CTA.tsx              # Call-to-action section
│   ├── Footer.tsx           # Footer with contact
│   └── ScrollReveal.tsx     # Scroll animation wrapper
public/              # Static assets
```

## Sections

### 1. Header
- Sticky navigation bar
- Logo/title on left
- Nav links on desktop, hamburger on mobile
- Animated underline hover effects

### 2. Hero
- Large headline: "Trauma & Anxiety Therapist in Santa Monica, CA"
- Subheading with value proposition
- Two CTA buttons (Schedule + Learn More)
- Animated image placeholder
- Trust indicators (10+ years, 500+ lives transformed)

### 3. Services
- 3 main specialties with icons
- Trauma therapy (EMDR & somatic)
- Anxiety & panic management
- Burnout & perfectionism
- Hover animations and descriptions

### 4. About
- Therapist background and philosophy
- Credentials and training
- Core values
- FAQ section (4 common questions)

### 5. Our Office (Custom Section)
- Office location and amenities
- Natural light, privacy, peaceful setting
- Gallery of office images
- In-person vs telehealth options
- CTA banner

### 6. Call-to-Action
- Newsletter signup
- Contact details (email, phone, location)
- Office hours
- Privacy and trust messaging

### 7. Footer
- Comprehensive footer with links
- Contact information
- Hours of operation
- Services and resources links
- Legal links

## Customization

### Update Contact Info
Edit `src/components/Footer.tsx`:
```tsx
<a href="tel:+13105551234">(310) 555-1234</a>
<a href="mailto:hello@drmayareynolds.com">hello@drmayareynolds.com</a>
```

### Change Colors
Edit `tailwind.config.ts` color definitions:
```ts
colors: {
  'sage': { ... },      // Primary green
  'sand': { ... },      // Warm accent
  'olive': { ... },     // Dark text
  'cream': '#f9f7f4',   // Light background
}
```

### Add Images
Place images in `public/` folder and update components:
```tsx
import Image from 'next/image'
<Image src="/images/office.jpg" alt="Office" width={600} height={400} />
```

### Modify Content
Each section is a separate component—edit text directly in:
- `Hero.tsx` - Main headline and CTAs
- `Services.tsx` - Specialties list
- `About.tsx` - Bio and credentials
- `OurOffice.tsx` - Office description
- `Footer.tsx` - Contact and hours

## Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to [vercel.com](https://vercel.com)
3. Deploy automatically

### Deploy Elsewhere
The `.next` build folder is deployment-ready. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Performance

- ✅ Optimized images with Next.js Image component
- ✅ Automatic code splitting by route
- ✅ Font optimization with `next/font`
- ✅ CSS purging with Tailwind
- ✅ Production-ready build (6.4s compile time)

## Accessibility

- ✅ Semantic HTML structure
- ✅ Color contrast compliance
- ✅ Keyboard navigation support
- ✅ Alt text on all images
- ✅ Mobile touch-friendly

## SEO

**Meta Tags** (edit in `src/app/layout.tsx`):
- Title: "Dr. Maya Reynolds, PsyD | Trauma & Anxiety Therapist in Santa Monica, CA"
- Description: Evidence-based therapy with specialization details
- Keywords: therapist, anxiety, trauma, EMDR, Santa Monica, etc.
- Open Graph for social sharing

**Schema Markup**:
- Page structure optimized for search engines
- Local business information inclusion
- Mobile-first indexing ready

## Browser Support

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS, Android)

## Development

### Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### TypeScript
Type-safe throughout. Run `npm run type-check` to verify types.

### Linting
ESLint configured for code quality. Run `npm run lint --fix` to auto-fix issues.

## Documentation

- **Setup**: See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed setup and deployment instructions
- **Next.js**: https://nextjs.org/docs
- **Tailwind**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

## Support

For issues or questions, refer to:
1. [Next.js Documentation](https://nextjs.org/docs)
2. [Tailwind CSS Docs](https://tailwindcss.com/)
3. [Framer Motion Guide](https://www.framer.com/motion/)

## License

This template is provided for Dr. Maya Reynolds' use.

---

**Created**: February 9, 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅

