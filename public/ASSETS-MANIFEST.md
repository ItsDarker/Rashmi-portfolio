# Asset Manifest

Complete reference of all visual assets extracted from https://rashmibharathan.com/ and organized for the new website.

## Asset Inventory

### Logos & Branding

| Asset | File Path | Original Source | Size | Format | Usage | Notes |
|-------|-----------|-----------------|------|--------|-------|-------|
| Rashmi Logo | `/logos/rashmi-logo.png` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/YD0lw283xjUxb2J8/logo-for-website-mP4Mp1qyx9sVew9B.png | 20 KB | PNG | Navbar header, footer, branding | Main brand logo - use in header and footer |
| ISSA Mentor Logo | `/images/achievements/issa-mentor-logo.png` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=375,fit=crop/YD0lw283xjUxb2J8/a15cd103-c290-47d3-8cc4-54a5a22a557b-YNq2qgonjXfkZGoE.png | 17 KB | PNG | Credentials, about section, social proof | ISSA professional mentor certification |

### Profile & Headshots

| Asset | File Path | Original Source | Dimensions | Size | Format | Usage | Notes |
|-------|-----------|-----------------|-----------|------|--------|-------|-------|
| Profile Photo (Hero) | `/images/rashmi/rashmi-profile-desktop.jpg` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=629,fit=crop,trim=0;0;0;377.5871743486974/YD0lw283xjUxb2J8/bharathan_rashmi_199-0145-A85VkQLN4kc3xLr8.jpg | 768x629 | 50 KB | JPG | Hero section, about preview | Professional headshot for hero section |
| Profile Photo (Mobile) | `/images/rashmi/rashmi-profile-mobile.jpg` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=298,fit=crop,trim=0;0;0;325.57948717948716/YD0lw283xjUxb2J8/bharathan_rashmi_199-0145-A85VkQLN4kc3xLr8.jpg | 375x298 | 13 KB | JPG | Mobile-optimized hero/about | Responsive version for small screens |
| About Section Photo | `/images/rashmi/rashmi-about-desktop.jpg` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=512,fit=crop,trim=21.765375854214124;6.224924012158055;270.5125284738041;429.5197568389058/YD0lw283xjUxb2J8/bharathan_rashmi_199-0145-A85VkQLN4kc3xLr8.jpg | 768x512 | 40 KB | JPG | About section image block | Cropped version - different framing of same photo |

### Achievements & Social Proof

| Asset | File Path | Original Source | Dimensions | Size | Format | Usage | Notes |
|-------|-----------|-----------------|-----------|------|--------|-------|-------|
| Mentor 2021 Badge | `/images/achievements/mentor-2021-badge.png` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=768,fit=crop,trim=0;0;0;0/YD0lw283xjUxb2J8/mentor-2021-badge-mp8J0Oq2NRc8nJXD.png | 768x768 | 93 KB | PNG | Testimonials, social proof section | Official mentor badge - credibility |
| ISSA Certified Mentor | `/images/achievements/issa-mentor-logo.png` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=375,fit=crop/YD0lw283xjUxb2J8/a15cd103-c290-47d3-8cc4-54a5a22a557b-YNq2qgonjXfkZGoE.png | 375x375 | 17 KB | PNG | Testimonials, achievements section | ISSA professional certification |
| WiCyS Student Initiative | `/images/achievements/student-initiatives.jpg` | https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=375,fit=crop/YD0lw283xjUxb2J8/1727735142904-YbNBpn75ewFaJ6NM.jpeg | 375x375 | 24 KB | JPG | Testimonials, achievements section | Women in Cybersecurity student initiative credential |

## Pages Scanned

✅ Homepage: https://rashmibharathan.com/
✅ About Page: https://rashmibharathan.com/about
✅ Blog: https://rashmibharathan.com/blog
✅ Services: https://rashmibharathan.com/services
✅ Mentorship: https://rashmibharathan.com/mentorship
✅ Networking/Volunteering: https://rashmibharathan.com/networkingvolunteering

## Asset Categories

### Original Brand Assets (Extracted & Used)
- **Logo**: Company/personal brand logo - **PRIORITY: Use in navbar and footer**
- **Profile Photos**: Professional headshots of Rashmi Bharathan - **PRIORITY: Use in hero and about sections**
- **Mentor Badge**: Official 2021 mentor achievement badge - **PRIORITY: Use in testimonials/social proof**
- **Student Initiatives Image**: Community/program-related image - **USE: In mentorship programs section**

### External Stock Images (Available but NOT extracted)
The following Unsplash images are used on the current site but are stock/generic:
- Mentorship concept photos (Unsplash)
- Workspace/professional environment photos (Unsplash)
- Networking photos (Unsplash)

**Decision**: Not downloaded to keep design fresh and intentional. The new site will use Rashmi's own assets and minimal placeholders.

## Folder Structure

```
public/
├── logos/
│   └── rashmi-logo.png              # Brand logo
├── images/
│   ├── rashmi/                       # Rashmi's personal images
│   │   ├── rashmi-profile-desktop.jpg
│   │   ├── rashmi-profile-mobile.jpg
│   │   └── rashmi-about-desktop.jpg
│   └── achievements/                 # Badges, credentials, awards
│       ├── mentor-2021-badge.png
│       ├── issa-mentor-logo.png
│       └── student-initiatives.jpg
```

## Asset Usage Plan for New Website

### Hero Section
- **Primary Image**: `rashmi-profile-desktop.jpg` or responsive variant
- **Logo**: Display in navbar with `rashmi-logo.png`
- **Effect**: Pair with compelling headline and CTA buttons

### About Section
- **Image**: `rashmi-about-desktop.jpg` on left/right
- **Content**: Bio text on opposite side
- **Spacing**: Premium padding and clean layout

### Mentorship/Services Section
- **Images**: Could use `student-initiatives.jpg` as section header or background
- **Layout**: Service cards with icons (Lucide icons)
- **Spacing**: Grid layout with hover effects

### Testimonials/Social Proof Section
- **Badge**: Display `mentor-2021-badge.png` prominently
- **Quote Cards**: 3-5 testimonial cards
- **Credibility**: Position badge as social proof

### Footer
- **Logo**: Small version of `rashmi-logo.png`
- **Links**: Navigation and social links
- **Contact**: Email address and social media

## Optimization Notes

### Current Asset Quality
- Logo: Sharp, professional, good branding
- Profile photos: High quality, professional headshots
- Achievement badge: Crisp, recognizable
- Student initiatives image: Good quality, relevant

### Recommended Enhancements
- Consider getting higher resolution profile photo if available
- Option to add event photos when available
- Could add team/testimonial photos if client has them
- Consider professional headshot update for fresh branding

### Performance
- All JPG images optimized for web (40-50 KB)
- PNG logo is reasonable size (20 KB)
- Will use Next.js Image component for auto-optimization
- Responsive images configured for mobile/tablet/desktop

## Asset Manifest File Location

This file: `public/ASSETS-MANIFEST.md`
JSON version (if needed): Create `public/assets/assets-manifest.json`

---

**Last Updated**: March 23, 2026
**Status**: Assets extracted, organized, and ready for implementation
