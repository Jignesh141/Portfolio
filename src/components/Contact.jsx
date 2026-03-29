import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../constants';

const SERVICE_ID = 'service_v67ld9q';
const TEMPLATE_ID = 'template_mnvwpqy';
const PUBLIC_KEY = '0aluy_zl4CzNPFNyA';

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' });
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        setFormData({ from_name: '', from_email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus('error');
        setTimeout(() => setStatus(''), 5000);
      });
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="section-subtitle">Let's connect</p>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-line"></div>
      </motion.div>

      <div className="contact-container">
        {/* LEFT — contact info */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Let's build something amazing together.</h3>
          <p>
            I'm currently looking for full-time Software Engineering roles.
            Whether you have a question, a project idea, or just want to say hi,
            my inbox is always open. I'll get back to you as soon as possible!
          </p>

          <div className="contact-links">
            <a href={`mailto:${personalInfo.email}`} className="contact-link">
              <div className="contact-link-icon"><FiMail /></div>
              <span>{personalInfo.email}</span>
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="contact-link">
              <div className="contact-link-icon"><FiGithub /></div>
              <span>GitHub</span>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="contact-link">
              <div className="contact-link-icon"><FiLinkedin /></div>
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT — form */}
        <motion.form
          ref={formRef}
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="form-group">
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              value={formData.from_name}
              onChange={handleChange}
              required
              disabled={status === 'sending'}
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              value={formData.from_email}
              onChange={handleChange}
              required
              disabled={status === 'sending'}
            />
          </div>

          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={status === 'sending'}
            />
          </div>

          <div className="form-submit">
            <button
              type="submit"
              className="btn-primary"
              disabled={status === 'sending'}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                opacity: status === 'sending' ? 0.7 : 1,
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
              }}
            >
              <FiSend />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </div>

          {/* Status messages */}
          {status === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                color: '#00f0ff',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem',
                padding: '0.8rem 1rem',
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.2)',
                borderRadius: '8px',
              }}
            >
              ✅ Message sent! I'll get back to you soon.
            </motion.p>
          )}

          {status === 'error' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                color: '#ff4444',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem',
                padding: '0.8rem 1rem',
                background: 'rgba(255, 68, 68, 0.08)',
                border: '1px solid rgba(255, 68, 68, 0.2)',
                borderRadius: '8px',
              }}
            >
              ❌ Something went wrong. Please try emailing me directly.
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}