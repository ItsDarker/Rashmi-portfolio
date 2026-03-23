import { Metadata } from 'next';
import { siteConfig, heroContent } from '@data/site-config';
import HeroSection from '@sections/hero';
import AboutSection from '@sections/about';
import MentorshipSection from '@sections/mentorship';
import TestimonialsSection from '@sections/testimonials';
import EventsSection from '@sections/events';
import NewsletterSection from '@sections/newsletter';
import LinkedInSection from '@sections/linkedin';
import CTASection from '@sections/cta';

export const metadata: Metadata = {
  title: siteConfig.name,
  description: heroContent.subheadline,
  openGraph: {
    title: siteConfig.name,
    description: heroContent.subheadline,
    url: 'https://rashmibharathan.com',
    type: 'website',
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MentorshipSection />
      <TestimonialsSection />
      <EventsSection />
      <NewsletterSection />
      <LinkedInSection />
      <CTASection />
    </>
  );
}
