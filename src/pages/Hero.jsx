import React from 'react';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>General Physician · Karachi</p>
          <h1 className={styles.heading}>
            Care that listens,
            <br />
            close to home.
          </h1>
          <p className={styles.lead}>
            Dr. Ayesha Khan runs a small family practice focused on
            unhurried appointments, clear advice and follow-through —
            for everyday checkups and ongoing conditions alike.
          </p>

          <div className={styles.actions}>
            <a href="#appointment" className={styles.primaryButton}>
              Book an appointment
            </a>
            <a href="#about" className={styles.secondaryButton}>
              Meet Dr. Khan
            </a>
          </div>

          <dl className={styles.stats}>
            <div className={styles.stat}>
              <dt className={styles.statValue}>12+</dt>
              <dd className={styles.statLabel}>Years in practice</dd>
            </div>
            <div className={styles.stat}>
              <dt className={styles.statValue}>4,000+</dt>
              <dd className={styles.statLabel}>Patients seen</dd>
            </div>
            <div className={styles.stat}>
              <dt className={styles.statValue}>15 min</dt>
              <dd className={styles.statLabel}>Average wait time</dd>
            </div>
          </dl>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualCard}>
            <div className={styles.visualPlus} />
            <div className={styles.visualRing} />
            <div className={styles.visualNote}>
              <span className={styles.visualNoteLabel}>Next available</span>
              <span className={styles.visualNoteValue}>Today, 4:30 PM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
