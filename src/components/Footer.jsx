import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoMark} aria-hidden="true" />
          <div>
            <p className={styles.brandName}>Dr. Ayesha Khan</p>
            <p className={styles.brandSub}>Family Health Clinic</p>
          </div>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <a href="#about" className={styles.link}>About</a>
          <a href="#services" className={styles.link}>Services</a>
          <a href="#hours" className={styles.link}>Hours</a>
          <a href="#appointment" className={styles.link}>Contact</a>
        </nav>

        <p className={styles.copy}>
          © {year} Dr. Ayesha Khan Clinic. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
