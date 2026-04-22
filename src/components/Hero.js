"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      {/* Corner Florals */}
      <div className={`${styles.floral} ${styles.topLeft}`}>
        <Image src="/blue_floral_corner.png" alt="Floral" fill style={{ objectFit: 'contain' }} priority />
      </div>
      <div className={`${styles.floral} ${styles.topRight}`}>
        <Image src="/blue_floral_corner.png" alt="Floral" fill style={{ objectFit: 'contain' }} priority />
      </div>
      <div className={`${styles.floral} ${styles.bottomLeft}`}>
        <Image src="/blue_floral_corner.png" alt="Floral" fill style={{ objectFit: 'contain' }} priority />
      </div>
      <div className={`${styles.floral} ${styles.bottomRight}`}>
        <Image src="/blue_floral_corner.png" alt="Floral" fill style={{ objectFit: 'contain' }} priority />
      </div>

      <motion.div 
        className={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Gold Corner Ornaments */}
        <div className={`${styles.cornerOrnament} ${styles.cornerTopLeft}`}>
          <Image src="/gold_corner.png" alt="" fill style={{ objectFit: 'contain' }} />
        </div>
        <div className={`${styles.cornerOrnament} ${styles.cornerTopRight}`}>
          <Image src="/gold_corner.png" alt="" fill style={{ objectFit: 'contain' }} />
        </div>
        <div className={`${styles.cornerOrnament} ${styles.cornerBottomLeft}`}>
          <Image src="/gold_corner.png" alt="" fill style={{ objectFit: 'contain' }} />
        </div>
        <div className={`${styles.cornerOrnament} ${styles.cornerBottomRight}`}>
          <Image src="/gold_corner.png" alt="" fill style={{ objectFit: 'contain' }} />
        </div>

        <h2 className={styles.hostText}>MR. & MRS. Rahul's Parents</h2>
        
        <p className={styles.inviteText}>
          CORDIALLY INVITE YOU<br/>
          AT THE Wedding CEREMONY OF<br/>
          THEIR BELOVED SON
        </p>
        
        <div className={styles.namesContainer}>
          <h1 className={styles.name}>Rahul</h1>
          <span className={styles.with}>WITH</span>
          <h1 className={styles.name}>Neha</h1>
        </div>

        <p className={styles.programmeTitle}>PROGRAMME IN-Wedding</p>
        
        <div className={styles.dateBlock}>
          <p className={styles.month}>APRIL</p>
          <div className={styles.dateMiddle}>
            <span className={styles.dayName}>SATURDAY</span>
            <span className={styles.dateNumber}>25</span>
            <span className={styles.time}>AT 7:00 PM</span>
          </div>
          <p className={styles.year}>2026</p>
        </div>

        <div className={styles.venueBlock}>
          <p><strong>VENUE:</strong> GRACE MARQUEE, GUJRAT ROAD PHALIA</p>
          <p><strong>CONTACT:</strong> 0344-842892 | 0344-6233182</p>
        </div>
      </motion.div>
    </section>
  );
}
