'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { aboutContent } from '@data/site-config';
import Section from '@layout/section';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function AboutSection() {
  return (
    <Section id="about" background="muted">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
        {/* Left: Text Content */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={containerVariants}>
          <motion.h2 className="text-4xl font-bold md:text-5xl" variants={itemVariants}>
            {aboutContent.headline}
          </motion.h2>

          <motion.p className="mt-6 text-lg text-muted-foreground leading-relaxed" variants={itemVariants}>
            {aboutContent.description}
          </motion.p>

          <motion.div className="mt-8 space-y-4" variants={containerVariants}>
            {aboutContent.highlights.map((highlight) => (
              <motion.div key={highlight} className="flex gap-3" variants={itemVariants}>
                <Check className="mt-1 flex-shrink-0 text-primary" size={20} />
                <span className="text-base font-medium">{highlight}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8"
        >
          <div className="text-center">
            <div className="text-6xl font-bold text-muted-foreground/30">📸</div>
            <p className="mt-4 text-sm text-muted-foreground">Profile Image</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
