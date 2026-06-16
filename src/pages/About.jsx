import React from 'react';
import styles from './About.module.css';

const credentials = [
  'MBBS — Dow Medical College',
  'FCPS, Family Medicine',
  'Member, Pakistan Medical Association',
  'Certified in Basic Life Support (BLS)',
];

const hours = [
  { day: 'Monday – Thursday', time: '9:00 AM – 5:00 PM' },
  { day: 'Friday', time: '9:00 AM – 12:30 PM' },
  { day: 'Saturday', time: '10:00 AM – 2:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={styles.profile}>
          <p className={styles.eyebrow}>About the clinic</p>
          <h2 className={styles.title}>Meet Dr. Ayesha Khan</h2>
          <p className={styles.text}>
            Dr. Khan has spent over a decade in family medicine, with a
            simple approach: take the time to understand what's actually
            going on, explain it clearly, and agree on a plan together.
            The clinic keeps appointment slots longer than average so
            nothing feels rushed.
          </p>
          <p className={styles.text}>
            Outside consultations, she works closely with a small team
            of nurses and a lab technician, so most results and
            follow-ups can be handled without sending patients elsewhere.
          </p>

          <ul className={styles.credentials}>
            {credentials.map((item) => (
              <li key={item} className={styles.credentialItem}>
                <span className={styles.credentialMark} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.hoursCard} id="hours">
          <h3 className={styles.hoursTitle}>Clinic hours</h3>
          <ul className={styles.hoursList}>
            {hours.map((row) => (
              <li key={row.day} className={styles.hoursRow}>
                <span className={styles.hoursDay}>{row.day}</span>
                <span className={styles.hoursTime}>{row.time}</span>
              </li>
            ))}
          </ul>
          <p className={styles.hoursNote}>
            Walk-ins are welcome, but booking ahead means a shorter wait.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default About;
