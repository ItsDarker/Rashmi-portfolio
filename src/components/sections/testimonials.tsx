'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { aboutContent, testimonials } from '@data/site-config';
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

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function TestimonialsSection() {
  const hasPlaceholders = testimonials.some((t) => t.isPlaceholder);

  return (
    <Section id="testimonials" background="muted">
      {/* Section Header */}
      <motion.div
        className="text-center max-w-2xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2
          className="text-4xl font-bold md:text-5xl"
          variants={cardVariants}
        >
          What Mentees Say
        </motion.h2>

        <motion.p
          className="mt-4 text-lg text-muted-foreground"
          variants={cardVariants}
        >
          Voices from people I&apos;ve had the privilege of working with.
        </motion.p>
      </motion.div>

      {/* Achievement Badges - Centered, Prominent */}
      <motion.div
        className="flex justify-center gap-8 mt-12 flex-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {aboutContent.achievements.map((achievement, index) => (
          <motion.div
            key={index}
            className="relative"
            variants={badgeVariants}
          >
            <Image
              src={achievement.badge}
              alt={achievement.alt}
              width={140}
              height={140}
              className="rounded-lg"
            />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-lg">
              {achievement.label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Testimonial Cards */}
      <motion.div
        className="mt-16 grid gap-8 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {testimonials.map((testimonial) => (
          <motion.div
            key={testimonial.name}
            className="rounded-xl bg-card border border-border/40 p-6"
            variants={cardVariants}
          >
            {/* Large Opening Quote Mark */}
            <span className="text-4xl text-primary/20 font-serif leading-none">&ldquo;</span>

            {/* Quote Text */}
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {testimonial.quote}
            </p>

            {/* Author Info */}
            <div className="mt-6 pt-4 border-t border-border/40">
              <p className="font-semibold text-sm">{testimonial.name}</p>
              <p className="text-xs text-muted-foreground">{testimonial.role}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Placeholder Disclaimer */}
      {hasPlaceholders && (
        <motion.p
          className="mt-8 text-center text-xs text-muted-foreground italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Testimonials are representative. Real names withheld for privacy — updated as consent is gathered.
        </motion.p>
      )}
    </Section>
  );
}
