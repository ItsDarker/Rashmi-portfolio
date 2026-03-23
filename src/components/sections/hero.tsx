'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { heroContent } from '@data/site-config';
import Section from '@layout/section';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.3,
    },
  },
};

export default function HeroSection() {
  return (
    <Section className="min-h-[calc(100vh-4rem)] flex items-center">
      <div className="grid gap-12 lg:gap-16 md:grid-cols-[1fr_0.85fr] lg:grid-cols-[1fr_0.9fr] items-center">
        {/* Left Column: Text */}
        <motion.div
          className="flex flex-col"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow Label */}
          <motion.span
            className="text-primary text-sm font-semibold uppercase tracking-widest mb-4"
            variants={itemVariants}
          >
            {heroContent.label}
          </motion.span>

          {/* Headline */}
          <motion.h1
            className="text-4xl font-bold md:text-6xl lg:text-7xl leading-tight"
            variants={itemVariants}
          >
            {heroContent.headline}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="mt-6 text-lg text-muted-foreground md:text-xl leading-relaxed max-w-xl"
            variants={itemVariants}
          >
            {heroContent.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
            variants={itemVariants}
          >
            <Link
              href={heroContent.cta.primary.href}
              className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95 gap-2"
            >
              {heroContent.cta.primary.label}
              <ArrowRight size={16} />
            </Link>
            <Link
              href={heroContent.cta.secondary.href}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-input bg-background px-8 font-semibold transition-all hover:bg-muted active:scale-95"
            >
              {heroContent.cta.secondary.label}
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            className="mt-12 flex gap-8 divide-x divide-border"
            variants={itemVariants}
          >
            {heroContent.stats.map((stat, index) => (
              <div key={index} className={index > 0 ? 'pl-8' : ''}>
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Image */}
        <motion.div
          className="hidden md:flex"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden w-full">
            <Image
              src={heroContent.image.desktop}
              alt={heroContent.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              priority
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Mobile Image */}
        <motion.div
          className="flex md:hidden"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative aspect-[4/3.2] rounded-2xl overflow-hidden w-full max-w-sm mx-auto">
            <Image
              src={heroContent.image.mobile}
              alt={heroContent.image.alt}
              fill
              sizes="100vw"
              priority
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
