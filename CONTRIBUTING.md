# Contributing Guide

This guide is for developers working on the Rashmi Bharathan website.

## Getting Started

### Local Setup
```bash
npm install
npm run dev
```

Open http://localhost:3000

### Useful Commands
```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run lint      # Check code quality
npm run format    # Auto-format code
npm start         # Run production server
```

## Code Organization

### Adding a New Page
```
1. Create file in src/app/[page]/page.tsx
2. Add metadata in page file
3. Import and add sections
4. Add navigation link in src/data/site-config.ts
```

Example: `src/app/blog/page.tsx`
```tsx
import { Metadata } from 'next';
import Section from '@layout/section';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles and insights',
};

export default function BlogPage() {
  return (
    <Section id="blog">
      {/* Content */}
    </Section>
  );
}
```

### Adding a New Section
```
1. Create component in src/components/sections/[name].tsx
2. Use Section wrapper for spacing
3. Add Framer Motion animations
4. Import content from src/data/site-config.ts or create data file
5. Import section in page.tsx
```

Example: `src/components/sections/features.tsx`
```tsx
'use client';

import { motion } from 'framer-motion';
import Section from '@layout/section';

export default function FeaturesSection() {
  return (
    <Section id="features">
      <motion.h2>Features</motion.h2>
      {/* Content */}
    </Section>
  );
}
```

### Styling with Tailwind

All styling uses Tailwind CSS. No CSS files needed.

```tsx
// Good - Use Tailwind classes
<button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">
  Click me
</button>

// Bad - Don't create CSS files for single components
<button className={styles.button}>Click me</button>
```

**Common patterns:**
- Spacing: `p-4`, `m-2`, `gap-6`
- Colors: `bg-primary`, `text-muted-foreground`
- Responsive: `md:grid-cols-2`, `lg:text-lg`
- States: `hover:bg-primary/90`, `active:scale-95`, `disabled:opacity-50`

### Animations with Framer Motion

Keep animations subtle and performant.

**Pattern:**
```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Component() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants}>Item 1</motion.div>
    </motion.div>
  );
}
```

**Key points:**
- Use `whileInView` + `viewport={{ once: true }}` for scroll animations
- Use `initial="hidden"` + `animate="visible"` for entrance animations
- Keep durations under 1s (typically 0.5-0.8s)
- Use `ease: 'easeOut'` for natural motion

## TypeScript Best Practices

### Component Props
```tsx
// Good - explicit types
interface HeroProps {
  headline: string;
  description: string;
  cta: { label: string; href: string };
}

export default function Hero({ headline, description, cta }: HeroProps) {
  // ...
}

// Okay for simple components
export default function Button({ children }: { children: React.ReactNode }) {
  // ...
}
```

### No `any` types
```tsx
// Bad
function handleClick(e: any) {}

// Good
function handleClick(e: React.MouseEvent<HTMLButtonElement>) {}
```

## Content Management

### Editing Content
All content lives in `src/data/site-config.ts`. No need to touch component code.

```ts
// Change copy here
export const heroContent = {
  headline: 'Building Futures',
  subheadline: '...',
};
```

### Adding Images
1. Place image in `public/` folder
2. Use it in components:
```tsx
import Image from 'next/image';

<Image src="/images/photo.jpg" alt="Description" width={600} height={400} />
```

### Adding New Data
For blog posts, testimonials, or similar:
```ts
// src/data/blog.ts
export const posts = [
  {
    id: 'slug',
    title: 'Post Title',
    date: '2024-03-23',
    content: '...',
  },
];
```

## Testing

### Manual Testing
```bash
npm run build  # Check for build errors
npm run lint   # Check code quality
npm start      # Test production build locally
```

### Browser Testing
Test on:
- Chrome/Edge (Desktop)
- Firefox (Desktop)
- Safari (Desktop)
- Chrome Mobile
- Safari iOS

## Git Workflow

### Commits
```bash
git add .
git commit -m "Add new section: features overview"
git push origin main
```

**Commit message format:**
- Use clear, descriptive messages
- Start with action: "Add", "Fix", "Update", "Refactor"
- Example: "Add testimonials section with animations"

### Branches (for large changes)
```bash
git checkout -b feature/blog-functionality
# Make changes
git push origin feature/blog-functionality
# Create PR on GitHub
```

## Common Tasks

### Update Site Name/Branding
Edit `src/data/site-config.ts`:
```ts
export const siteConfig = {
  name: 'Rashmi Bharathan',
  description: '...',
  // ...
};
```

### Change Colors
Edit `src/styles/globals.css`:
```css
:root {
  --primary: 212 100% 50%;  /* Blue */
  --accent: 300 85% 50%;    /* Purple */
  // ...
}
```

### Add Newsletter Integration
In `src/components/sections/newsletter.tsx`:
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // Call Brevo/email service API
  const response = await fetch('/api/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
  // ...
};
```

### Add Booking Integration
Update booking links in `src/data/site-config.ts`:
```ts
cta: {
  primary: {
    label: 'Book a Session',
    href: 'https://calendly.com/rashmi'
  },
},
```

## Performance Tips

- **Images**: Use Next.js Image component
- **Code splitting**: Automatic with Next.js
- **Animations**: Use `transform` and `opacity` (GPU accelerated)
- **Avoid**: `width`/`height` changes, `left`/`right` positioning

## Accessibility

Always consider:
- Semantic HTML (`<button>` not `<div>` for buttons)
- ARIA labels: `aria-label="Close menu"`
- Color contrast (Tailwind defaults are good)
- Keyboard navigation (buttons and links must be focusable)

Example:
```tsx
<button aria-label="Toggle menu" onClick={toggle}>
  {isOpen ? <X /> : <Menu />}
</button>
```

## Deployment

### Before Deploying
```bash
npm run build  # Must pass
npm run lint   # Must pass
git push origin main  # Vercel deploys automatically
```

### Check Deployment
Visit your Vercel dashboard to monitor deployment status.

## Debugging

### Type Errors
```bash
npx tsc --noEmit
```

### Runtime Errors
- Check browser console
- Check terminal for Next.js warnings
- Use `console.log()` for debugging

### Build Issues
```bash
npm run build
npm start
# Test at http://localhost:3000
```

## Adding Dependencies

Before installing a package, consider:
1. Is it necessary?
2. How large is the bundle impact?
3. Is it well-maintained?

```bash
npm install package-name
```

**Avoid adding:**
- Multiple icon libraries (we use Lucide)
- Multiple animation libraries (we use Framer Motion)
- Large utility libraries when Tailwind/utils.ts cover it

## Code Review Checklist

Before committing, ensure:
- [ ] No TypeScript errors
- [ ] Code is formatted (`npm run format`)
- [ ] No console errors/warnings
- [ ] Responsive design tested (mobile, tablet, desktop)
- [ ] Images optimized
- [ ] Content is accurate
- [ ] No hardcoded values (use config files)
- [ ] Component is reusable or in correct location

## Questions?

Refer to:
- [README.md](README.md) - Project overview
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- Next.js Docs: https://nextjs.org/docs
- Tailwind Docs: https://tailwindcss.com/docs

---

Happy coding! 🚀
