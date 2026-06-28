'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './About.module.css';

interface AboutProps {
  about: {
    description: string;
    longDescription: string;
    stats: { label: string; value: string }[];
  };
  personal: {
    name: string;
    cvUrl: string;
  };
}

export default function About({ about, personal }: AboutProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className={`${styles.about} section`} id="about" ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {/* Image Side */}
          <motion.div
            className={styles.imageCol}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className={styles.imageWrapper}>
              <div className={styles.imageBg} />
              <img
                src="/assets/img/about.png"
                alt="Abhilash Mahamuni"
                className={styles.image}
              />
              {/* Experience badge */}
              <div className={styles.expBadge}>
                <span className={styles.expNum}>4+</span>
                <span className={styles.expText}>Years of Experience</span>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            className={styles.content}
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <span className="section__badge">🙋 My Intro</span>
            <h2 className="section__title">
              About <span>Me</span>
            </h2>
            <div className="divider" />

            {/* Stats */}
            <div className={styles.stats}>
              {about.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className={styles.statCard}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                >
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <p className={styles.description}>{about.description}</p>
            <p className={styles.description} style={{ marginTop: '12px', opacity: 0.8, fontSize: '0.95rem' }}>
              {about.longDescription}
            </p>

            <div className={styles.actions}>
              <a
                href="#contact"
                className="btn btn-primary"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                Contact Me
              </a>
              <a href={personal.cvUrl} download className="btn btn-outline">
                Download CV ↓
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
