'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { eventsContent } from '@data/site-config';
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

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function EventsSection() {
  return (
    <Section id="events" background="gradient">
      <motion.div
        className="text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <motion.h2 className="text-4xl font-bold md:text-5xl" variants={cardVariants}>
          {eventsContent.headline}
        </motion.h2>

        <motion.p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground" variants={cardVariants}>
          {eventsContent.description}
        </motion.p>
      </motion.div>

      <motion.div
        className="mt-16 space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {eventsContent.events.map((event, index) => (
          <motion.div
            key={index}
            className="group rounded-lg border border-border/50 bg-card p-6 transition-all hover:border-primary/50 hover:shadow-md"
            variants={cardVariants}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex-1">
                <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {event.type}
                </div>

                <h3 className="mt-3 text-xl font-semibold">{event.title}</h3>

                <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground md:flex-row md:items-center">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {event.date}
                  </div>
                  <div className="hidden md:block text-muted-foreground/40">•</div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {event.location}
                  </div>
                </div>
              </div>

              <button className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95 md:mt-0">
                Learn More
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
