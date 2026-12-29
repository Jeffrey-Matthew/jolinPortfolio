import { Link } from 'react-router-dom';
import { ResumeLink } from './Contact';
import './Hero.css';

export const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="hero-content">
                <h1 className="hero-title">
                    <span className="title-line highlight">Jolin Kennedy Nadar</span>
                    <span className="title-line highlight job-line">Senior Application Analyst</span>
                </h1>

                <p className="hero-subtitle">
                    Optimizing queries. Automating workflows. Resolving incidents. Elevating teams.
                </p>

                <div className="hero-cta">
                    <Link to="/#projects" className="btn btn-primary btn-lg">
                        View My Work
                        <span className="btn-arrow">→</span>
                    </Link>
                    <ResumeLink />
                    <Link to="/#contact" className="btn btn-secondary btn-lg">
                        Contact Me
                    </Link>
                </div>

                <div className="hero-stats">
                    <div className="stat">
                        <span className="stat-value">5+</span>
                        <span className="stat-label">Years Experience</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-value">99.9%</span>
                        <span className="stat-label">Uptime Record</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-value">10+</span>
                        <span className="stat-label">Engineers Onboarded</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
