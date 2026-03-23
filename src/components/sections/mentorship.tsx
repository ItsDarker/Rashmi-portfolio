'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Users, Network, ArrowRight } from 'lucide-react';
import { mentorshipContent } from '@data/site-config';
import Section from '@layout/section';

const iconMap: Record<string, React.ReactNode> = {
  User: <User size={32} />,
  Users: <Users size={32} />,
  Network: <Network size={32} />,
};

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

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function MentorshipSection() {
  return (
    <Section id="mentorship">
      {/* Left-Aligned Header */}
      <motion.div
        className="max-w-xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.span
          className="text-primary text-sm font-semibold uppercase tracking-widest"
          variants={headerVariants}
        >
          Programs
        </motion.span>

        <motion.h2
          className="mt-2 text-4xl font-bold md:text-5xl leading-tight"
          variants={headerVariants}
        >
          {mentorshipContent.headline}
        </motion.h2>

        <motion.p
          className="mt-4 text-lg text-muted-foreground leading-relaxed"
          variants={headerVariants}
        >
          {mentorshipContent.description}
        </motion.p>
      </motion.div>

      {/* Program Cards Grid */}
      <motion.div
        className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {mentorshipContent.programs.map((program) => (
          <motion.div
            key={program.title}
            className="group flex flex-col rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-primary/40 hover:shadow-xl"
            variants={cardVariants}
          >
            {/* Icon */}
            <div className="inline-flex rounded-xl bg-primary/10 p-3 w-fit text-primary">
              {iconMap[program.icon]}
            </div>

            {/* Title */}
            <h3 className="mt-6 text-xl font-semibold">{program.title}</h3>

            {/* Description - flex-1 keeps all cards equal height */}
            <p className="mt-3 flex-1 text-base text-muted-foreground leading-relaxed">
              {program.description}
            </p>

            {/* CTA Link */}
            <Link
              href={program.cta.href}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all"
            >
              {program.cta.label}
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
