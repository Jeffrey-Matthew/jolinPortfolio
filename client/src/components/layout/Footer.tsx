import './Footer.css';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { name: 'GitHub', url: 'https://github.com', icon: <FaGithub /> },
        { name: 'LinkedIn', url: 'https://www.linkedin.com', icon: <FaLinkedin /> },
        { name: 'Email', url: 'mailto:jolinkennedy@gmail.com', icon: <FaEnvelope /> },
    ];

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span>Jolin Kennedy</span>
                    </div>

                    <div className="footer-links">
                        <a href="/projects" className="footer-link">Projects</a>
                        <div className="footer-socials">
                            {socialLinks.map(({ name, url, icon }) => (
                                <a
                                    key={name}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    aria-label={name}
                                >
                                    <span className="social-icon">{icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright">
                        © {currentYear} Jolin Kennedy. Built with React & TypeScript.
                    </p>
                </div>
            </div>
        </footer>
    );
};
