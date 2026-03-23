# Deployment Guide

This guide covers deploying the Rashmi Bharathan website to production.

## Recommended: Vercel (Zero Config)

Vercel is the creator of Next.js and provides the best experience for deploying Next.js apps.

### Steps:
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and connect your GitHub repo
4. Select the repo and click "Import"
5. Vercel auto-detects Next.js settings
6. Add environment variables in "Environment Variables"
7. Click "Deploy"

Your site will be live at `yourname.vercel.app` or on your custom domain.

### Custom Domain on Vercel
1. Go to project settings
2. Click "Domains"
3. Add your domain (e.g., rashmibharathan.com)
4. Follow DNS setup instructions from your registrar

## Alternative: Traditional Hosting

### Build the app:
```bash
npm run build
```

This creates an `.next/` directory with the production build.

### Requirements:
- Node.js 18+ installed on server
- npm or yarn

### Deploy to server:
```bash
# 1. Copy project files to server
scp -r . user@server:/path/to/app

# 2. SSH into server
ssh user@server

# 3. Install dependencies
cd /path/to/app
npm install --production

# 4. Start server
npm start
```

Your app runs on `http://localhost:3000` by default. Use a reverse proxy (nginx, Apache) to expose it on port 80/443.

## Environment Variables

Copy `.env.example` to production as `.env.local`:

```bash
NEXT_PUBLIC_API_URL=https://your-api.com
EMAIL_SERVICE_KEY=xxx
```

**IMPORTANT**:
- Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Sensitive keys stay server-only
- Vercel's dashboard handles env vars securely

## Pre-Deployment Checklist

- [ ] All content in `src/data/site-config.ts` is updated
- [ ] Social links are correct
- [ ] Booking service is integrated (Calendly/Cal.com link)
- [ ] Newsletter service is integrated (Brevo/ConvertKit)
- [ ] All images are optimized and in `public/`
- [ ] Domain is registered and DNS is configured
- [ ] Email configuration works
- [ ] Build completes without errors: `npm run build`

## Monitoring

### Vercel Dashboard
- View logs in Vercel dashboard
- Monitor performance metrics
- Set up alerts

### Local Testing
Before deploying:
```bash
npm run build
npm start
```

Test at http://localhost:3000 to match production behavior.

## Updates & Rollbacks

### Deploy Updates
```bash
git push origin main  # Auto-deploys on Vercel
```

### Rollback
In Vercel dashboard: Go to "Deployments" and click the previous version to redeploy.

## Analytics & Monitoring

Add Google Analytics or similar:
1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID
3. Install package: `npm install @vercel/analytics`
4. Add to `src/app/layout.tsx`:
   ```tsx
   import { Analytics } from '@vercel/analytics/react';
   // ...
   export default function RootLayout() {
     return (
       <html>
         <body>
           {/* ... */}
           <Analytics />
         </body>
       </html>
     );
   }
   ```

## Performance

### Lighthouse Scores
Next.js optimizes:
- Static site generation for fast loads
- Image optimization
- Code splitting

Run local audit:
```bash
npm run build  # Creates optimized build
npm start
# Open Chrome DevTools → Lighthouse → Generate report
```

### Caching
- Static content cached for 1 year
- Dynamic content cached intelligently
- Configure in `next.config.js` if needed

## Troubleshooting

### Build fails with TypeScript errors
```bash
npx tsc --noEmit  # Check all errors
```

### Images not loading
- Ensure files are in `public/` folder
- Use relative paths: `/images/photo.jpg`
- Images in markdown need absolute paths

### Slow performance
- Use Next.js Image component for images
- Check analytics for slow pages
- Review database queries (if applicable)

## Production Checklist

```
[ ] Domain purchased
[ ] DNS configured
[ ] SSL certificate (auto with Vercel/Netlify)
[ ] Environment variables set
[ ] Email service configured
[ ] Booking service integrated
[ ] Newsletter service integrated
[ ] Analytics installed
[ ] Error monitoring set up
[ ] Backup strategy planned
[ ] SEO checked with Google Search Console
```

---

**Need help?** Check the main [README.md](README.md)
