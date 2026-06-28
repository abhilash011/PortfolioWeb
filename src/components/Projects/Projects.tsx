'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import styles from './Projects.module.css';

interface Project {
  id: number;
  title: string;
  type: string;
  category: string;
  image: string;
  url: string;
  description: string;
  tech: string[];
  featured: boolean;
}

interface ProjectsProps {
  projects: Project[];
}

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Enterprise', value: 'enterprise' },
];

export default function Projects({ projects }: ProjectsProps) {
  const [filter, setFilter] = useState('all');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = filter === 'all'
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section className={`${styles.projects} section`} id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section__badge">🚀 Portfolio</span>
          <h2 className="section__title">
            My <span>Projects</span>
          </h2>
          <div className="divider" />
          <p className="section__description">
            A selection of enterprise applications, web apps, and mobile solutions I&apos;ve built.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className={styles.filters}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`${styles.filterBtn} ${filter === f.value ? styles.filterActive : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                className={styles.card}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                {/* Image */}
                <div className={styles.cardImage}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={styles.img}
                    loading="lazy"
                  />
                  <div className={styles.cardOverlay}>
                    {project.url !== '#' && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.viewBtn}
                      >
                        View Project ↗
                      </a>
                    )}
                  </div>
                  {project.featured && (
                    <span className={styles.featuredBadge}>Featured</span>
                  )}
                </div>

                {/* Content */}
                <div className={styles.cardContent}>
                  <span className={styles.cardType}>{project.type}</span>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.description}</p>
                  <div className={styles.techList}>
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="tech-badge">+{project.tech.length - 4}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
