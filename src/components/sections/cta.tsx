'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ctaContent } from '@data/site-config';
import Section from '@layout/section';
import { cn } from '@lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function CTASection() {
  return (
    <Section
      id="contact"
      background="default"
      className="bg-gradient-to-br from-primary/5 to-background"
    >
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2
          className="text-4xl font-bold md:text-5xl leading-tight"
          variants={itemVariants}
        >
          {ctaContent.headline}
        </motion.h2>

        <motion.p
          className="mt-6 text-lg text-muted-foreground leading-relaxed"
          variants={itemVariants}
        >
          {ctaContent.description}
        </motion.p>

        {/* Dual Buttons */}
        <motion.div
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center sm:items-center sm:gap-4"
          variants={itemVariants}
        >
          {ctaContent.ctas.map((cta, index) => (
            <Link
              key={index}
              href={cta.href}
              target={cta.href.startsWith('http') ? '_blank' : undefined}
              rel={cta.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={cn(
                'inline-flex h-12 items-center justify-center rounded-lg px-8 font-semibold transition-all active:scale-95',
                cta.variant === 'primary'
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
              )}
            >
              {cta.label}
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
