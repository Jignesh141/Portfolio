import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi';
import { personalInfo } from '../constants';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-social">
        <a href={personalInfo.github} target="_blank" rel="noreferrer"><FiGithub /></a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /></a>
        <a href={`mailto:${personalInfo.email}`}><FiMail /></a>
      </div>
      <p className="footer-text">
        Designed & Built by <span>{personalInfo.name}</span> &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
