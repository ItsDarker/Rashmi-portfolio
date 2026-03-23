# Rashmi Bharathan - Personal Brand Website

A modern, production-ready personal brand website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Code Quality**: ESLint + Prettier

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Homepage with all sections
├── components/
│   ├── layout/            # Layout components
│   │   ├── navbar.tsx     # Navigation header
│   │   ├── footer.tsx     # Footer with links
│   │   ├── container.tsx  # Max-width wrapper
│   │   └── section.tsx    # Section wrapper with spacing
│   ├── sections/          # Page sections (reusable)
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── mentorship.tsx
│   │   ├── testimonials.tsx
│   │   ├── events.tsx
│   │   ├── newsletter.tsx
│   │   └── cta.tsx
│   └── ui/                # Basic UI components (expand with shadcn/ui)
├── data/
│   └── site-config.ts     # All editable content (hero, about, services, etc)
├── lib/
│   └── utils.ts           # Utility functions (cn for classname merging)
├── styles/
│   └── globals.css        # Global styles & CSS variables
└── types/
    └── index.ts           # TypeScript types & interfaces

public/                     # Static assets
```

## 🛠 Setup & Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Format Code

```bash
npm run format
```

## ✏️ Where to Edit Content

### **Main Content (Most Common)**
Edit `src/data/site-config.ts` to update:
- Site name, description, author
- Navigation links
- Social media links
- All section content (hero, about, mentorship, etc)
- Testimonials
- Events
- Newsletter messaging

### **Styling & Theme**
- **Colors & CSS Variables**: `src/styles/globals.css` (`:root` section)
- **Tailwind Config**: `tailwind.config.ts` (fonts, spacing, animations)
- **Component Styles**: Each component uses Tailwind classes directly

### **Adding New Pages**
1. Create a new file in `src/app/` (e.g., `blog/page.tsx`)
2. Add metadata and content
3. Add navigation link in `site-config.ts`

### **Adding New Sections**
1. Create component in `src/components/sections/`
2. Use the `Section` wrapper for consistent spacing
3. Import and add to `page.tsx`
4. Add content to `site-config.ts` if needed

## 🎨 Design Decisions

### Color Scheme
The design uses CSS variables for themability:
- Primary: Blue (for CTAs and highlights)
- Secondary: Light gray (backgrounds)
- Accents: Used for emphasis and interactions

Customize in `globals.css` `:root` section.

### Animations
Subtle, performance-optimized animations using Framer Motion:
- Fade-in on scroll
- Staggered children animations
- Micro-interactions on buttons

All animations use `whileInView` to trigger on scroll and `once: true` to prevent replay.

### Responsive Design
Mobile-first approach:
- Base styles are mobile
- `md:` breakpoint ~768px
- `lg:` breakpoint ~1024px

## 🔗 Integration Points (TODO)

These are ready for implementation:

### Newsletter
- Currently shows success feedback
- **To integrate**: Add email service in `src/components/sections/newsletter.tsx`
- Recommended: Brevo, ConvertKit, or Mailchimp API

### Booking
- "Book a Session" links point to `#` (placeholder)
- **To integrate**: Replace with Calendly, Cal.com, or similar
- Update all instances: `src/data/site-config.ts` and `src/components/layout/navbar.tsx`

### Blog
- Blog link exists but page doesn't
- **To create**: `src/app/blog/page.tsx` with blog posts
- Consider: Static posts in `src/data/blog.ts` or headless CMS

## 📦 Adding Dependencies

If you need new packages:

```bash
npm install package-name
```

To add shadcn/ui components:
```bash
npx shadcn-ui@latest add button
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repo to Vercel
3. Deploy automatically on push

### Environment Variables
Create `.env.local` for any sensitive data:
```
NEXT_PUBLIC_API_URL=https://api.example.com
EMAIL_SERVICE_KEY=xxx
```

## 📝 Code Style

This project uses:
- **Prettier**: Auto-formatting on save
- **ESLint**: Linting rules
- **TypeScript**: Strict type checking

All components are functional with hooks, no class components.

## 🎯 Next Steps

1. **Update Content**: Edit `src/data/site-config.ts` with real content
2. **Add Images**: Place in `public/` and import in components
3. **Integrate Booking**: Replace Calendly link in `site-config.ts`
4. **Integrate Newsletter**: Add email service in `newsletter.tsx`
5. **Create Blog**: Add `src/app/blog/` with post templates
6. **Add Analytics**: Install analytics package (e.g., `next-plausible`)
7. **Deploy**: Push to GitHub and connect to Vercel

## 🔧 Troubleshooting

### Port already in use
```bash
npm run dev -- -p 3001
```

### TypeScript errors
Run type check:
```bash
npx tsc --noEmit
```

### Tailwind classes not applying
Ensure component is in `tailwind.config.ts` content paths.

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

## 📄 License

Private project. All rights reserved.

---

**Last Updated**: March 2026
