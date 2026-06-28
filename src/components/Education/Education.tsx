'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Education.module.css';

interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  year: string;
  grade: string;
  icon: string;
}

interface EducationProps {
  education: EducationItem[];
}

export default function Education({ education }: EducationProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={`${styles.education} section`} id="education" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section__badge">🎓 Academic Background</span>
          <h2 className="section__title">
            My <span>Education</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div className={styles.grid}>
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon}>{edu.icon}</span>
                <span className={styles.year}>{edu.year}</span>
              </div>
              <h3 className={styles.degree}>{edu.degree}</h3>
              <p className={styles.institution}>{edu.institution}</p>
              <p className={styles.university}>{edu.university}</p>
              <div className={styles.grade}>
                <span className={styles.gradeLabel}>Grade:</span>
                <span className={styles.gradeValue}>{edu.grade}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
