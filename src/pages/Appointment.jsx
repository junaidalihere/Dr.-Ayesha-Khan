import React, { useState } from 'react';
import styles from './Appointment.module.css';

const initialForm = {
  name: '',
  phone: '',
  date: '',
  service: 'General checkup',
  message: '',
};

function Appointment() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section className={styles.section} id="appointment">
      <div className={styles.inner}>
        <div className={styles.info}>
          <p className={styles.eyebrow}>Book a visit</p>
          <h2 className={styles.title}>Request an appointment</h2>
          <p className={styles.text}>
            Share a few details and the front desk will confirm your slot
            by phone, usually within a few hours during clinic days.
          </p>

          <div className={styles.contactList}>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Phone</span>
              <span className={styles.contactValue}>+92 21 1234 5678</span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Address</span>
              <span className={styles.contactValue}>
                12 Clifton Road, Karachi
              </span>
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>Email</span>
              <span className={styles.contactValue}>
                hello@drayeshakhan.com
              </span>
            </div>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">
              Full name
            </label>
            <input
              className={styles.input}
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="phone">
                Phone number
              </label>
              <input
                className={styles.input}
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="03xx xxxxxxx"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="date">
                Preferred date
              </label>
              <input
                className={styles.input}
                id="date"
                name="date"
                type="date"
                required
                value={form.date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="service">
              Reason for visit
            </label>
            <select
              className={styles.input}
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
            >
              <option>General checkup</option>
              <option>Family medicine</option>
              <option>Chronic care follow-up</option>
              <option>Vaccination</option>
              <option>Lab tests</option>
              <option>Other</option>
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="message">
              Notes (optional)
            </label>
            <textarea
              className={styles.textarea}
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Anything the doctor should know before your visit"
            />
          </div>

          <button type="submit" className={styles.submit}>
            Request appointment
          </button>

          {submitted && (
            <p className={styles.success} role="status">
              Thanks — your request has been noted. The clinic will call
              you shortly to confirm.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Appointment;
