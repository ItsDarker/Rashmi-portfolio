'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { heroContent } from '@data/site-config';
import Section from '@layout/section';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function HeroSection() {
  return (
    <Section className="min-h-[calc(100vh-4rem)] flex items-center">
      <motion.div
        className="mx-auto max-w-3xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl font-bold md:text-6xl lg:text-7xl"
          variants={itemVariants}
        >
          {heroContent.headline}
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-muted-foreground md:text-xl"
          variants={itemVariants}
        >
          {heroContent.subheadline}
        </motion.p>

        <motion.div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center" variants={itemVariants}>
          <Link
            href={heroContent.cta.primary.href}
            className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
          >
            {heroContent.cta.primary.label}
          </Link>
          <Link
            href={heroContent.cta.secondary.href}
            className="inline-flex h-12 items-center justify-center rounded-lg border border-input bg-background px-8 font-semibold transition-all hover:bg-muted active:scale-95"
          >
            {heroContent.cta.secondary.label}
          </Link>
        </motion.div>
      </motion.div>
    </Section>
  );
}
