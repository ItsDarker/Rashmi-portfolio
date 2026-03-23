'use client';

import { motion } from 'framer-motion';
import { testimonials } from '@data/site-config';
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

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function TestimonialsSection() {
  return (
    <Section id="testimonials" background="muted">
      <motion.div
        className="text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2 className="text-4xl font-bold md:text-5xl" variants={cardVariants}>
          What Others Say
        </motion.h2>

        <motion.p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground" variants={cardVariants}>
          Hear from mentees and clients about their experiences working with Rashmi.
        </motion.p>
      </motion.div>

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
            className="rounded-xl border border-border/50 bg-card p-6"
            variants={cardVariants}
          >
            {/* Rating Stars */}
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-lg">
                  ⭐
                </span>
              ))}
            </div>

            {/* Quote */}
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              &ldquo;{testimonial.quote}&rdquo;
            </p>

            {/* Author */}
            <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                {testimonial.avatar}
              </div>
              <div>
                <p className="font-semibold text-sm">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
