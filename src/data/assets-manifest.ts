// Asset manifest for all visual assets extracted from the original website
// Source: https://rashmibharathan.com/
// Extraction Date: March 23, 2026

export interface Asset {
  id: string;
  name: string;
  path: string;
  originalUrl: string;
  dimensions?: {
    width: number;
    height: number;
  };
  size: string;
  format: 'png' | 'jpg' | 'jpeg' | 'svg' | 'webp';
  category: 'logo' | 'profile' | 'achievement' | 'event' | 'testimonial' | 'blog' | 'social' | 'other';
  usage: string[];
  notes: string;
  extracted: boolean;
  status: 'ready' | 'placeholder' | 'pending' | 'archived';
}

export const assetsManifest: Asset[] = [
  // Logos & Branding
  {
    id: 'logo-rashmi-main',
    name: 'Rashmi Logo',
    path: '/logos/rashmi-logo.png',
    originalUrl:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/YD0lw283xjUxb2J8/logo-for-website-mP4Mp1qyx9sVew9B.png',
    dimensions: { width: 375, height: 75 },
    size: '20 KB',
    format: 'png',
    category: 'logo',
    usage: ['navbar', 'footer', 'branding', 'social-share'],
    notes: 'Primary brand logo. Use in header and footer. Professional and clean.',
    extracted: true,
    status: 'ready',
  },

  // Profile & Headshots
  {
    id: 'profile-rashmi-hero-desktop',
    name: 'Rashmi Profile - Hero (Desktop)',
    path: '/images/rashmi/rashmi-profile-desktop.jpg',
    originalUrl:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=629,fit=crop,trim=0;0;0;377.5871743486974/YD0lw283xjUxb2J8/bharathan_rashmi_199-0145-A85VkQLN4kc3xLr8.jpg',
    dimensions: { width: 768, height: 629 },
    size: '50 KB',
    format: 'jpg',
    category: 'profile',
    usage: ['hero', 'about', 'social-proof'],
    notes: 'Professional headshot. Main profile image for hero section. High quality.',
    extracted: true,
    status: 'ready',
  },

  {
    id: 'profile-rashmi-hero-mobile',
    name: 'Rashmi Profile - Hero (Mobile)',
    path: '/images/rashmi/rashmi-profile-mobile.jpg',
    originalUrl:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=298,fit=crop,trim=0;0;0;325.57948717948716/YD0lw283xjUxb2J8/bharathan_rashmi_199-0145-A85VkQLN4kc3xLr8.jpg',
    dimensions: { width: 375, height: 298 },
    size: '13 KB',
    format: 'jpg',
    category: 'profile',
    usage: ['hero-mobile', 'about-mobile'],
    notes: 'Mobile-optimized version of hero profile. Responsive design.',
    extracted: true,
    status: 'ready',
  },

  {
    id: 'profile-rashmi-about',
    name: 'Rashmi Profile - About Section',
    path: '/images/rashmi/rashmi-about-desktop.jpg',
    originalUrl:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=512,fit=crop,trim=21.765375854214124;6.224924012158055;270.5125284738041;429.5197568389058/YD0lw283xjUxb2J8/bharathan_rashmi_199-0145-A85VkQLN4kc3xLr8.jpg',
    dimensions: { width: 768, height: 512 },
    size: '40 KB',
    format: 'jpg',
    category: 'profile',
    usage: ['about'],
    notes: 'Different crop/framing of the same professional photo. For about section.',
    extracted: true,
    status: 'ready',
  },

  // Achievements & Social Proof
  {
    id: 'badge-mentor-2021',
    name: 'Mentor 2021 Badge',
    path: '/images/achievements/mentor-2021-badge.png',
    originalUrl:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=768,fit=crop,trim=0;0;0;0/YD0lw283xjUxb2J8/mentor-2021-badge-mp8J0Oq2NRc8nJXD.png',
    dimensions: { width: 768, height: 768 },
    size: '93 KB',
    format: 'png',
    category: 'achievement',
    usage: ['testimonials', 'social-proof', 'about'],
    notes: 'Official mentor achievement badge from 2021. Great for credibility and social proof.',
    extracted: true,
    status: 'ready',
  },

  {
    id: 'image-student-initiatives',
    name: 'Student Initiatives Image',
    path: '/images/achievements/student-initiatives.jpg',
    originalUrl:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=375,fit=crop/YD0lw283xjUxb2J8/1727735142904-YbNBpn75ewFaJ6NM.jpeg',
    dimensions: { width: 375, height: 375 },
    size: '24 KB',
    format: 'jpg',
    category: 'other',
    usage: ['programs', 'community', 'mentorship'],
    notes: 'Image related to student initiatives and community involvement. Good for programs section.',
    extracted: true,
    status: 'ready',
  },

  // Placeholders for future assets
  {
    id: 'placeholder-testimonial-1',
    name: 'Testimonial Avatar 1',
    path: '/images/testimonials/avatar-placeholder.jpg',
    originalUrl: 'placeholder',
    dimensions: { width: 80, height: 80 },
    size: 'N/A',
    format: 'jpg',
    category: 'testimonial',
    usage: ['testimonials'],
    notes: 'Placeholder for testimonial avatar. Add when testimonial avatars available.',
    extracted: false,
    status: 'placeholder',
  },

  {
    id: 'placeholder-event-1',
    name: 'Event Image 1',
    path: '/images/events/event-placeholder.jpg',
    originalUrl: 'placeholder',
    dimensions: { width: 600, height: 400 },
    size: 'N/A',
    format: 'jpg',
    category: 'event',
    usage: ['events', 'community'],
    notes: 'Placeholder for event image. Add event photos when available.',
    extracted: false,
    status: 'placeholder',
  },

  {
    id: 'placeholder-blog-hero',
    name: 'Blog Hero Image',
    path: '/images/blog/hero-placeholder.jpg',
    originalUrl: 'placeholder',
    dimensions: { width: 1200, height: 600 },
    size: 'N/A',
    format: 'jpg',
    category: 'blog',
    usage: ['blog'],
    notes: 'Placeholder for blog hero images. Add when blog content created.',
    extracted: false,
    status: 'placeholder',
  },
];

// Helper functions for asset management
export function getAssetByCategory(category: Asset['category']): Asset[] {
  return assetsManifest.filter((asset) => asset.category === category && asset.extracted);
}

export function getAssetByUsage(usage: string): Asset[] {
  return assetsManifest.filter((asset) => asset.usage.includes(usage) && asset.extracted);
}

export function getAssetById(id: string): Asset | undefined {
  return assetsManifest.find((asset) => asset.id === id);
}

export function getReadyAssets(): Asset[] {
  return assetsManifest.filter((asset) => asset.status === 'ready');
}

export function getPlaceholders(): Asset[] {
  return assetsManifest.filter((asset) => asset.status === 'placeholder');
}

// Asset summary
export const assetSummary = {
  total: assetsManifest.length,
  extracted: assetsManifest.filter((a) => a.extracted).length,
  ready: assetsManifest.filter((a) => a.status === 'ready').length,
  placeholders: assetsManifest.filter((a) => a.status === 'placeholder').length,
  categories: Array.from(new Set(assetsManifest.map((a) => a.category))),
};
