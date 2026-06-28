'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Experience.module.css';

interface Role {
  role: string;
  period: string;
  project: string;
  tech: string[];
  description: string;
  responsibilities: string[];
}

interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  roles: Role[];
}

interface ExperienceProps {
  experience: ExperienceItem[];
}

export default function Experience({ experience }: ExperienceProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={`${styles.experience} section`} id="experience" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section__badge">💼 Work History</span>
          <h2 className="section__title">
            Professional <span>Experience</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div className={styles.timeline}>
          {experience.map((exp, ei) => (
            <motion.div
              key={exp.company}
              className={styles.timelineCompany}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: ei * 0.2, duration: 0.6 }}
            >
              {/* Company Header */}
              <div className={styles.companyHeader}>
                <div className={styles.companyDot} />
                <div className={styles.companyInfo}>
                  <h3 className={styles.companyName}>{exp.company}</h3>
                  <span className={styles.companyMeta}>
                    📍 {exp.location} &nbsp;|&nbsp; 📅 {exp.period}
                  </span>
                </div>
              </div>

              {/* Roles */}
              <div className={styles.roles}>
                {exp.roles.map((role, ri) => (
                  <motion.div
                    key={`${role.role}-${ri}`}
                    className={styles.roleCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: ei * 0.2 + ri * 0.1 + 0.3, duration: 0.5 }}
                  >
                    <div className={styles.roleHeader}>
                      <div>
                        <h4 className={styles.roleName}>{role.role}</h4>
                        <span className={styles.roleProject}>📁 {role.project}</span>
                      </div>
                      <span className={styles.rolePeriod}>{role.period}</span>
                    </div>

                    <p className={styles.roleDesc}>{role.description}</p>

                    {/* Tech Stack */}
                    <div className={styles.techStack}>
                      {role.tech.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>

                    {/* Responsibilities */}
                    <details className={styles.details}>
                      <summary className={styles.summary}>View Responsibilities</summary>
                      <ul className={styles.respList}>
                        {role.responsibilities.map((r, i) => (
                          <li key={i} className={styles.respItem}>
                            <span className={styles.respBullet}>▶</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
