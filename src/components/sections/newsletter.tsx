'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check } from 'lucide-react';
import { newsletterContent } from '@data/site-config';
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

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with Brevo or email service
    console.log('Newsletter signup:', email);
    setIsSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <Section id="newsletter" background="muted">
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2 className="text-4xl font-bold md:text-5xl" variants={itemVariants}>
          {newsletterContent.headline}
        </motion.h2>

        <motion.p className="mt-4 text-lg text-muted-foreground" variants={itemVariants}>
          {newsletterContent.description}
        </motion.p>

        <motion.form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row" variants={itemVariants}>
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-input bg-background py-3 pl-12 pr-4 text-base transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitted}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95 disabled:opacity-50 disabled:hover:bg-primary"
          >
            {isSubmitted ? (
              <>
                <Check size={20} /> Thanks!
              </>
            ) : (
              newsletterContent.cta
            )}
          </button>
        </motion.form>

        {isSubmitted && (
          <motion.p
            className="mt-4 text-sm text-primary font-medium"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            Check your email to confirm your subscription.
          </motion.p>
        )}
      </motion.div>
    </Section>
  );
}
