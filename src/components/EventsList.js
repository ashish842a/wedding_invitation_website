"use client";

import { motion } from "framer-motion";
import EventCard from "./EventCard";
import styles from "./EventsList.module.css";

const events = [
  {
    title: "Haldi Ceremony",
    date: "Friday, Apr 24, 2026",
    time: "10:00 AM Onwards",
    venue: "Rose Garden Resort",
    address: "Bypass Road, Phalia",
  },
  {
    title: "Wedding & Reception",
    date: "Saturday, Apr 25, 2026",
    time: "7:00 PM Onwards",
    venue: "The Imperial Ballroom",
    address: "Grand Palace Hotel, Gujrat Road",
  }
];

export default function EventsList() {
  return (
    <section id="events" className={styles.eventsSection}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.sectionTitle}>Wedding Events</h2>
          <p className={styles.sectionSubtitle}>Join us for these beautiful celebrations</p>
        </motion.div>
        
        <div className={styles.grid}>
          {events.map((event, index) => (
            <EventCard key={index} {...event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
