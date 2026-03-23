'use client';

import { motion } from 'framer-motion';
import { User, Users, Briefcase, Network } from 'lucide-react';
import { mentorshipContent } from '@data/site-config';
import Section from '@layout/section';

const iconMap: Record<string, React.ReactNode> = {
  User: <User size={32} />,
  Users: <Users size={32} />,
  Briefcase: <Briefcase size={32} />,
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

export default function MentorshipSection() {
  return (
    <Section id="mentorship">
      <motion.div
        className="text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2 className="text-4xl font-bold md:text-5xl" variants={cardVariants}>
          {mentorshipContent.headline}
        </motion.h2>

        <motion.p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground" variants={cardVariants}>
          {mentorshipContent.description}
        </motion.p>
      </motion.div>

      <motion.div
        className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {mentorshipContent.programs.map((program) => (
          <motion.div
            key={program.title}
            className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg"
            variants={cardVariants}
          >
            <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
              {iconMap[program.icon]}
            </div>

            <h3 className="font-semibold text-lg">{program.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{program.description}</p>

            {/* Decorative gradient */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-500 group-hover:from-primary/5 group-hover:to-primary/10" />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
