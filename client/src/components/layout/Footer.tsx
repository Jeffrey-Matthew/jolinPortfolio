import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import profile, { contactEmail } from '../../data/profile';
import './Footer.css';

export const Footer = () => (
    <footer className="footer">
        <div className="footer-container">
            <div className="footer-content">
                <div className="footer-brand"><span>Jolin Kennedy</span></div>
                <nav aria-label="Footer" className="footer-links">
                    <Link className="footer-link" to="/#home">Home</Link>
                    <Link className="footer-link" to="/#experience">Experience</Link>
                    <Link className="footer-link" to="/#projects">Projects</Link>
                    <Link className="footer-link" to="/#contact">Contact</Link>
                </nav>
                <div className="footer-socials">
                    {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>}
                    {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>}
                    <a href={contactEmail} className="social-link" aria-label="Email"><FaEnvelope aria-hidden="true" /></a>
                </div>
            </div>
            <div className="footer-bottom"><p className="copyright">© {new Date().getFullYear()} Jolin Kennedy</p></div>
        </div>
    </footer>
);
