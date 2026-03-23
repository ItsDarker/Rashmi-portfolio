'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ctaContent } from '@data/site-config';
import Section from '@layout/section';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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
    <Section id="contact" background="gradient">
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2 className="text-4xl font-bold md:text-5xl" variants={itemVariants}>
          {ctaContent.headline}
        </motion.h2>

        <motion.p className="mt-4 text-lg text-muted-foreground" variants={itemVariants}>
          {ctaContent.description}
        </motion.p>

        <motion.div className="mt-8" variants={itemVariants}>
          <Link
            href={ctaContent.cta.href}
            className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
          >
            {ctaContent.cta.label}
          </Link>
        </motion.div>
      </motion.div>
    </Section>
  );
}
