"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./CurtainLoader.module.css";

export default function CurtainLoader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Open curtains after 1.5 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    // Hide component completely after animation
    const hideTimer = setTimeout(() => {
      setIsHidden(true);
    }, 3500);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (isHidden) return null;

  return (
    <div className={styles.curtainContainer}>
      <motion.div 
        className={`${styles.curtainPanel} ${styles.leftPanel}`}
        animate={{ x: isOpen ? "-100%" : "0%" }}
        transition={{ duration: 1.5, ease: [0.645, 0.045, 0.355, 1.000] }}
      >
        <div className={styles.curtainDetailLeft}></div>
      </motion.div>
      <motion.div 
        className={`${styles.curtainPanel} ${styles.rightPanel}`}
        animate={{ x: isOpen ? "100%" : "0%" }}
        transition={{ duration: 1.5, ease: [0.645, 0.045, 0.355, 1.000] }}
      >
        <div className={styles.curtainDetailRight}></div>
      </motion.div>
      
      {!isOpen && (
        <motion.div 
          className={styles.centerSeal}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className={styles.sealRing}>
            <span className={styles.sealInitials}>A&B</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
