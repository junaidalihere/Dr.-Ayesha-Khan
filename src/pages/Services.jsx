import React from 'react';
import styles from './Services.module.css';

const services = [
  {
    title: 'General checkups',
    description:
      'Routine physicals, screenings and health reviews to catch issues early and keep track of changes over time.',
  },
  {
    title: 'Family medicine',
    description:
      'Ongoing care for every member of the household, from young children to grandparents, under one roof.',
  },
  {
    title: 'Chronic care',
    description:
      'Regular monitoring and management plans for diabetes, hypertension, asthma and other long-term conditions.',
  },
  {
    title: 'Vaccinations',
    description:
      'Childhood and adult immunisation schedules, travel vaccines, and seasonal flu shots.',
  },
  {
    title: 'Lab & diagnostics',
    description:
      'On-site sample collection with results explained in plain language during your visit or follow-up call.',
  },
  {
    title: 'Telehealth follow-ups',
    description:
      'Short virtual check-ins for prescription renewals, test results and minor concerns — no clinic visit needed.',
  },
];

function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Services</p>
          <h2 className={styles.title}>How the clinic can help</h2>
          <p className={styles.subtitle}>
            A small set of services, done thoroughly — every visit ends
            with a clear plan you understand.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.title} className={styles.card}>
              <span className={styles.cardMark} aria-hidden="true" />
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
