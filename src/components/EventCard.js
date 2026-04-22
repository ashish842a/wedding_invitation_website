"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Clock, MapPin, Calendar } from "lucide-react";
import Image from "next/image";
import styles from "./EventCard.module.css";

export default function EventCard({ title, date, time, venue, address, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      className={styles.premiumCardContainer}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
    >
      <motion.div 
        className={styles.premiumCard}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className={styles.cardPattern}></div>
        
        {/* Corner Ornaments */}
        <div className={`${styles.cardCorner} ${styles.topL}`}>
          <Image src="/gold_corner.png" alt="" fill style={{ objectFit: 'contain' }} />
        </div>
        <div className={`${styles.cardCorner} ${styles.topR}`}>
          <Image src="/gold_corner.png" alt="" fill style={{ objectFit: 'contain' }} />
        </div>

        <div className={styles.cardHeader}>
          <div className={styles.sealWrapper}>
            <Image src="/gold_seal.png" alt="Seal" width={80} height={80} className={styles.seal} />
          </div>
          <h3 className={styles.title}>{title}</h3>
          <div className={styles.ornament}></div>
        </div>
        
        <div className={styles.cardBody} style={{ transform: "translateZ(50px)" }}>
          <div className={styles.infoRow}>
            <Calendar size={20} className={styles.icon} />
            <span>{date}</span>
          </div>
          <div className={styles.infoRow}>
            <Clock size={20} className={styles.icon} />
            <span>{time}</span>
          </div>
          <div className={styles.infoRow}>
            <MapPin size={20} className={styles.icon} />
            <div className={styles.location}>
              <p className={styles.venue}>{venue}</p>
              <p className={styles.address}>{address}</p>
            </div>
          </div>
        </div>
        
        <div className={styles.cardFooter}>
          <motion.button 
            className={styles.rsvpButton}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Map
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
