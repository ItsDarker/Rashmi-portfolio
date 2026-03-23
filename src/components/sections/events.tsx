'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { eventsContent, siteConfig } from '@data/site-config';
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

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function parseDate(dateStr: string) {
  const [month, day, year] = dateStr.match(/(\w+)\s+(\d+),\s+(\d+)/)?.slice(1) || ['', '', ''];
  return { month, day, year };
}

export default function EventsSection() {
  const upcomingEvents = eventsContent.events.filter((e) => !e.isPast);
  const pastEvents = eventsContent.events.filter((e) => e.isPast);

  return (
    <Section id="events" background="gradient">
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
          Events & Workshops
        </motion.span>

        <motion.h2
          className="mt-2 text-4xl font-bold md:text-5xl leading-tight"
          variants={headerVariants}
        >
          {eventsContent.headline}
        </motion.h2>

        <motion.p
          className="mt-4 text-lg text-muted-foreground leading-relaxed"
          variants={headerVariants}
        >
          {eventsContent.description}
        </motion.p>
      </motion.div>

      {/* Upcoming Events Grid */}
      {upcomingEvents.length > 0 && (
        <motion.div
          className="mt-16 grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {upcomingEvents.map((event, index) => {
            const { month, day, year } = parseDate(event.date);
            return (
              <motion.div
                key={index}
                className="rounded-2xl bg-card border border-border/50 p-6 hover:shadow-lg hover:border-primary/40 transition-all"
                variants={cardVariants}
              >
                {/* Date Block */}
                <div className="inline-flex flex-col items-center rounded-xl bg-primary/10 px-4 py-2 text-primary">
                  <span className="text-2xl font-bold leading-none">{day}</span>
                  <span className="text-xs uppercase tracking-widest mt-1">{month.slice(0, 3)} {year}</span>
                </div>

                {/* Event Type Badge */}
                <div className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary ml-3 mb-4">
                  {event.type}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-lg font-semibold">{event.title}</h3>

                {/* Location */}
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} />
                  {event.location}
                </div>

                {/* Register Button */}
                <a
                  href={`mailto:${siteConfig.email}?subject=Interest in ${event.title}`}
                  className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
                >
                  Register Interest
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Past Events Section */}
      {pastEvents.length > 0 && (
        <motion.div
          className="mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">
            Past Highlights
          </h3>

          <div className="space-y-3">
            {pastEvents.map((event, index) => (
              <motion.div
                key={index}
                className="flex flex-col md:flex-row md:items-center gap-3 py-3 border-b border-border/40 last:border-0"
                variants={cardVariants}
              >
                <span className="text-sm text-muted-foreground w-full md:w-24 flex-shrink-0">
                  {event.date}
                </span>
                <span className="font-medium flex-1">{event.title}</span>
                <span className="text-xs text-muted-foreground ml-0 md:ml-auto">{event.location}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </Section>
  );
}
