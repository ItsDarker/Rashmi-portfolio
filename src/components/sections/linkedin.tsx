'use client';

import { motion } from 'framer-motion';
import { Linkedin, MessageSquare, ArrowRight } from 'lucide-react';
import { linkedinContent } from '@data/site-config';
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

export default function LinkedInSection() {
  return (
    <Section id="linkedin" background="default">
      <div className="grid gap-12 lg:gap-20 md:grid-cols-2 items-center">
        {/* Left: Content + CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.span
            className="text-primary text-sm font-semibold uppercase tracking-widest"
            variants={headerVariants}
          >
            On LinkedIn
          </motion.span>

          <motion.h2
            className="mt-2 text-4xl font-bold md:text-5xl leading-tight"
            variants={headerVariants}
          >
            {linkedinContent.headline}
          </motion.h2>

          <motion.p
            className="mt-4 text-lg text-muted-foreground leading-relaxed"
            variants={itemVariants}
          >
            {linkedinContent.description}
          </motion.p>

          <motion.a
            href={linkedinContent.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#0A66C2] px-6 py-3 font-semibold text-white hover:bg-[#0A66C2]/90 transition-colors"
            variants={itemVariants}
          >
            <Linkedin size={20} />
            {linkedinContent.cta.label}
          </motion.a>
        </motion.div>

        {/* Right: Post Teasers */}
        <motion.div
          className="space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {linkedinContent.posts.map((post, index) => (
            <motion.a
              key={index}
              href={linkedinContent.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-xl border border-border/50 bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all"
              variants={itemVariants}
            >
              {/* Quote Icon */}
              <div className="flex-shrink-0 rounded-lg bg-primary/10 p-2 text-primary">
                <MessageSquare size={18} />
              </div>

              {/* Post Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-snug group-hover:text-primary transition-colors">
                  &ldquo;{post.teaser}&rdquo;
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{post.date}</p>
              </div>

              {/* Arrow */}
              <ArrowRight
                size={16}
                className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors mt-1"
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
