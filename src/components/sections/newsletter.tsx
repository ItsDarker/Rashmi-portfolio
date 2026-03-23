'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { newsletterContent } from '@data/site-config';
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
      <div className="grid gap-12 md:grid-cols-2 items-center">
        {/* Left: Content */}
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
            {newsletterContent.headline}
          </motion.h2>

          <motion.p
            className="mt-4 text-lg text-muted-foreground leading-relaxed"
            variants={itemVariants}
          >
            {newsletterContent.description}
          </motion.p>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.form onSubmit={handleSubmit} className="flex flex-col gap-4" variants={itemVariants}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-lg border border-input bg-background px-4 py-3 text-base transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />

            <button
              type="submit"
              disabled={isSubmitted}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95 disabled:opacity-50 disabled:hover:bg-primary"
            >
              {isSubmitted ? (
                <>
                  <Check size={20} /> Subscribed!
                </>
              ) : (
                newsletterContent.cta
              )}
            </button>

            {/* Privacy Text */}
            <motion.p
              className="text-xs text-muted-foreground text-center"
              variants={itemVariants}
            >
              {newsletterContent.privacy}
            </motion.p>
          </motion.form>

          {/* Success Message with AnimatePresence */}
          <AnimatePresence>
            {isSubmitted && (
              <motion.p
                className="mt-4 text-sm text-primary font-medium text-center"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                Check your email to confirm your subscription.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}
