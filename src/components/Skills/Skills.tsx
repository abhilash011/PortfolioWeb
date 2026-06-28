'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Skills.module.css';

interface Skill {
  name: string;
  level: string;
  percent: number;
}

interface SkillCategory {
  category: string;
  icon: string;
  items: Skill[];
}

interface SkillsProps {
  skills: SkillCategory[];
}

const levelColor: Record<string, string> = {
  Advanced: '#10b981',
  Intermediate: '#f59e0b',
  Beginner: '#94a3b8',
};

export default function Skills({ skills }: SkillsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={`${styles.skills} section`} id="skills" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section__badge">⚡ My Abilities</span>
          <h2 className="section__title">
            Technical <span>Skills</span>
          </h2>
          <div className="divider" />
          <p className="section__description">
            A comprehensive toolkit spanning frontend, backend, databases, cloud, and security domains.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className={styles.tabs}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {skills.map((cat, i) => (
            <button
              key={cat.category}
              className={`${styles.tab} ${activeTab === i ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(i)}
            >
              <span>{cat.icon}</span>
              {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeTab}
          className={styles.grid}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {skills[activeTab].items.map((skill, i) => (
            <motion.div
              key={skill.name}
              className={styles.skillCard}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
            >
              <div className={styles.skillHeader}>
                <span className={styles.skillName}>{skill.name}</span>
                <span
                  className={styles.skillLevel}
                  style={{ color: levelColor[skill.level] || '#94a3b8' }}
                >
                  {skill.level}
                </span>
              </div>
              <div className={styles.progressBar}>
                <motion.div
                  className={styles.progressFill}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${skill.percent}%` } : { width: 0 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.8, ease: 'easeOut' }}
                  style={{ '--percent': `${skill.percent}%` } as React.CSSProperties}
                />
              </div>
              <span className={styles.percent}>{skill.percent}%</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
