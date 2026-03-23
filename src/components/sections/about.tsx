'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { aboutContent } from '@data/site-config';
import Section from '@layout/section';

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
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut', delay: 0.3 },
  },
};

export default function AboutSection() {
  return (
    <Section id="about" background="muted">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-20 items-center">
        {/* Left: Image with Badge Overlay */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={imageVariants}
          className="relative"
        >
          {/* Main Photo */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src={aboutContent.image.src}
              alt={aboutContent.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>

          {/* Badge Overlay */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={badgeVariants}
            className="absolute -bottom-4 -right-4 rounded-xl bg-white shadow-lg p-3 border border-border/30"
          >
            <Image
              src={aboutContent.achievements[0].badge}
              alt={aboutContent.achievements[0].alt}
              width={80}
              height={80}
            />
          </motion.div>
        </motion.div>

        {/* Right: Text Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2
            className="text-4xl font-bold md:text-5xl leading-tight"
            variants={itemVariants}
          >
            {aboutContent.headline}
          </motion.h2>

          {/* Two Paragraphs */}
          {aboutContent.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              className="mt-6 text-lg text-muted-foreground leading-relaxed"
              variants={itemVariants}
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Values List */}
          <motion.div className="mt-8 space-y-4" variants={containerVariants}>
            {aboutContent.values.map((value) => (
              <motion.div key={value} className="flex gap-3 items-start" variants={itemVariants}>
                <Check className="mt-1 flex-shrink-0 text-primary" size={20} />
                <span className="text-base font-medium">{value}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
