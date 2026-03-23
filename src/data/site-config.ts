export const siteConfig = {
  name: 'Rashmi Bharathan',
  description: 'Building futures, not just resumes. Mentorship, career growth, and leadership development.',
  author: 'Rashmi Bharathan',
  email: 'info@rashmibharathan.com',
  logo: '/logos/rashmi-logo.png',
  tagline: 'Career Mentor · Leadership Coach · Community Builder',
  social: {
    twitter: 'https://twitter.com/rashmibharathan',
    linkedin: 'https://linkedin.com/in/rashmi-bharathan/',
    instagram: 'https://instagram.com/rashmibharathan',
    github: 'https://github.com/rashmibharathan',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/#about' },
    { label: 'Mentorship', href: '/#mentorship' },
    { label: 'Events', href: '/#events' },
    { label: 'Community', href: '/#mentorship' },
    { label: 'Connect', href: '/#contact' },
  ],
};

export const heroContent = {
  label: 'Mentorship | Community | Career Growth',
  headline: 'Building Futures, Not Just Resumes',
  subheadline:
    'I help ambitious professionals navigate career transitions, build meaningful networks, and grow into leaders — through mentorship, community, and honest conversation.',
  image: {
    desktop: '/images/rashmi/rashmi-profile-desktop.jpg',
    mobile: '/images/rashmi/rashmi-profile-mobile.jpg',
    alt: 'Rashmi Bharathan - Career Mentor and Leadership Coach',
  },
  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '500+', label: 'Mentees Guided' },
    { value: '3', label: 'Programs Offered' },
  ],
  cta: {
    primary: { label: 'Book a Session', href: '/#contact' },
    secondary: { label: 'Explore Programs', href: '/#mentorship' },
  },
};

export const aboutContent = {
  headline: 'Why I Do This Work',
  paragraphs: [
    'I started mentoring because I remember being at those pivotal moments in my career — unsure which path to take, wondering if I was good enough, feeling isolated in my challenges. I wish I had someone who understood the stakes and could show me the way forward. Now I get to be that person for others.',
    'I work with professionals navigating career transitions, building visibility in their fields, and stepping into leadership roles. Many are part of the ISSA community or come through word of mouth. My approach is honest, practical, and grounded in real experience — not theory.',
  ],
  image: {
    src: '/images/rashmi/rashmi-about-desktop.jpg',
    alt: 'Rashmi Bharathan - Career Mentor and Leadership Coach',
  },
  values: [
    'Mentored through the ISSA community',
    'Guided professionals through high-stakes career transitions',
    'Built spaces for honest leadership conversations',
    'Recognized as Official Mentor – 2021',
  ],
  achievements: [
    {
      badge: '/images/achievements/mentor-2021-badge.png',
      label: 'Official Mentor – 2021',
      alt: 'Official Mentor Badge 2021',
    },
    {
      badge: '/images/achievements/issa-mentor-logo.png',
      label: 'ISSA Certified Mentor',
      alt: 'ISSA Professional Mentor Logo',
    },
    {
      badge: '/images/achievements/student-initiatives.jpg',
      label: 'WiCyS Student Initiative',
      alt: 'Women in Cybersecurity Student Initiative',
    },
  ],
};

export const mentorshipContent = {
  headline: 'How I Can Help You',
  description: 'Three ways to work with me, depending on where you are in your journey.',
  image: '/images/achievements/student-initiatives.jpg',
  programs: [
    {
      title: 'One-on-One Mentorship',
      description:
        'Deep, personalized guidance for your specific career goals — navigating transitions, building visibility, developing leadership presence, and crafting strategy.',
      icon: 'User',
      cta: { label: 'Learn More', href: '/#contact' },
    },
    {
      title: 'Group Workshops',
      description:
        'Interactive sessions on leadership presence, career strategy, and communication. Perfect for teams or small professional cohorts.',
      icon: 'Users',
      cta: { label: 'See Workshops', href: '/#events' },
    },
    {
      title: 'Community & Networking',
      description:
        'Join a curated community of professionals who support, challenge, and grow together. Where peers become your board of advisors.',
      icon: 'Network',
      cta: { label: 'Join the Community', href: 'https://linkedin.com/in/rashmi-bharathan/' },
    },
  ],
};

export const testimonials = [
  {
    name: 'Professional, Tech Industry',
    role: 'Career Transition Mentee',
    quote:
      "Rashmi's mentorship helped me transition from an individual contributor role to leadership. Her practical advice and genuine support made all the difference in how I approach my career.",
    avatar: 'TC',
    isPlaceholder: true,
  },
  {
    name: 'Founder, Scale-Up',
    role: 'Leadership Development Mentee',
    quote:
      'Working with Rashmi transformed how I approach team building, strategic decisions, and my own growth as a leader. Her insights have shaped my vision for the company.',
    avatar: 'FS',
    isPlaceholder: true,
  },
  {
    name: 'Manager, ISSA Community',
    role: 'Community Mentee',
    quote:
      'The guidance I received was invaluable. Rashmi combines strategic thinking with practical, actionable advice. She listens deeply and pushes you to think bigger about yourself.',
    avatar: 'CM',
    isPlaceholder: true,
  },
];

export const eventsContent = {
  headline: 'Events & Workshops',
  description: 'Past highlights and upcoming sessions — in person and online.',
  events: [
    {
      date: 'Mar 15, 2026',
      title: 'Leadership in Tech: Breaking the Glass Ceiling',
      type: 'Workshop',
      location: 'Virtual',
      isPast: false,
    },
    {
      date: 'Apr 22, 2026',
      title: 'Building Your Personal Brand on LinkedIn',
      type: 'Webinar',
      location: 'Online',
      isPast: false,
    },
    {
      date: 'Feb 8, 2026',
      title: 'ISSA Networking & Growth Night',
      type: 'Community Event',
      location: 'Toronto, ON',
      isPast: true,
    },
  ],
};

export const newsletterContent = {
  headline: 'Stay Connected',
  description: 'Get career insights, leadership reflections, and community updates — delivered to your inbox. No noise, just signal.',
  cta: 'Join the List',
  privacy: 'No spam. Unsubscribe anytime.',
};

export const ctaContent = {
  headline: 'Ready to Take the Next Step?',
  description: 'Whether you want one-on-one mentorship, a workshop for your team, or just want to connect — I\'d love to hear from you.',
  ctas: [
    { label: 'Book a Session', href: 'mailto:info@rashmibharathan.com', variant: 'primary' },
    { label: 'Connect on LinkedIn', href: 'https://linkedin.com/in/rashmi-bharathan/', variant: 'outline' },
  ],
};

export const linkedinContent = {
  headline: 'Let\'s Connect on LinkedIn',
  description: 'Follow for weekly reflections on leadership, career transitions, and building a life with purpose.',
  cta: { label: 'Follow Rashmi on LinkedIn', href: 'https://linkedin.com/in/rashmi-bharathan/' },
  posts: [
    { teaser: 'The career advice I wish someone had given me at 25...', date: 'Mar 2026' },
    { teaser: 'Why mentorship is not coaching — and why the difference matters', date: 'Feb 2026' },
    { teaser: 'On building community without burning out', date: 'Jan 2026' },
  ],
};
