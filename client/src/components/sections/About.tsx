import profile from '../../data/profile.json';
import './About.css';

export const About = () => (
    <section id="about" className="about">
        <div className="section-container">
        <div className="about-content">
            <h2 className="section-title">About</h2>
            {profile.headshot && <img className="about-headshot" src={profile.headshot} alt="Jolin Kennedy Nadar" loading="lazy" />}

            <div className="about-text">
                <p>I supported enterprise applications at Accenture. I used SQL to investigate data discrepancies and Bash scripts to automate recurring checks on Linux servers.</p>
                <p>During production incidents, I coordinated with application, infrastructure, and development teams. I documented root causes and turned recurring fixes into runbooks for the support team.</p>
                <p>I hold an Executive MBA from NMIMS in Mumbai and a B.Tech from Karunya Institute in Coimbatore.</p>
            </div>

            <div className="about-highlights">
                <div className="highlight-card">
                    <span className="highlight-icon" aria-hidden="true">📊</span>
                    <div>
                        <h3>Root Cause Analysis</h3>
                        <p>Investigating P1/P2 failures, writing deep-dive RCAs</p>
                    </div>
                </div>
                <div className="highlight-card">
                    <span className="highlight-icon" aria-hidden="true">💻</span>
                    <div>
                        <h3>Database & Automation</h3>
                        <p>SQL performance tuning, custom shell script automation</p>
                    </div>
                </div>
                <div className="highlight-card">
                    <span className="highlight-icon" aria-hidden="true">🤝</span>
                    <div>
                        <h3>SLA & Team Leadership</h3>
                        <p>Managing incident queues, mentoring junior engineers</p>
                    </div>
                </div>
                <div className="highlight-card">
                    <span className="highlight-icon" aria-hidden="true">📈</span>
                    <div>
                        <h3>Observability & Alerting</h3>
                        <p>Alert configuration in AppDynamics, Splunk, New Relic</p>
                    </div>
                </div>
                <div className="highlight-card">
                    <span className="highlight-icon" aria-hidden="true">⚡</span>
                    <div>
                        <h3>Incident Mitigation</h3>
                        <p>API debugging via Postman, resolving bottlenecks</p>
                    </div>
                </div>
                <div className="highlight-card">
                    <span className="highlight-icon" aria-hidden="true">☁️</span>
                    <div>
                        <h3>Deployment Operations</h3>
                        <p>Remote Linux administration, AWS, Jenkins jobs</p>
                    </div>
                </div>
            </div>
        </div>

        </div>
    </section>
);
