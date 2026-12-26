// import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './About.css';

// const quotes = [
//     { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
//     { text: "Java is to JavaScript what car is to Carpet.", author: "Chris Heilmann" },
//     { text: "It’s not a bug; it’s an undocumented feature.", author: "Anonymous" },
//     { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
//     { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
//     { text: "Fix the cause, not the symptom.", author: "Steve Maguire" },
//     { text: "Optimism is an occupational hazard of programming: feedback is the treatment.", author: "Kent Beck" },
//     { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
//     { text: "Software is a great combination between artistry and engineering.", author: "Bill Gates" },
//     { text: "The best way to predict the future is to invent it.", author: "Alan Kay" }
// ];

export const About = () => {
    // const [isFlipped, setIsFlipped] = useState(false);
    // const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
    const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal();

    // const handleProfileClick = () => {
    //     if (!isFlipped) {
    //         // Pick a new random quote when flipping to the back
    //         const randomIndex = Math.floor(Math.random() * quotes.length);
    //         setCurrentQuoteIndex(randomIndex);
    //     }
    //     setIsFlipped(!isFlipped);
    // };
    return (
        <section id="about" className={`about scroll-reveal ${aboutVisible ? 'revealed' : ''}`} ref={aboutRef as React.RefObject<HTMLElement>}>
            <div className="section-container">
                <div className="about-grid" style={{ gridTemplateColumns: '1fr', maxWidth: '800px', margin: '0 auto' }}>
                    <div className="about-content">
                        <span className="section-tag">About Me</span>

                        <div className="about-text">
                            <p>
                                With <strong>over 5 years</strong> of experience as a <strong>Senior Application Analyst</strong> at <strong>Accenture</strong>, I thrive on turning complex problems into elegant solutions — whether that's writing a multi-table SQL query to uncover the root cause of a data discrepancy or building a Bash script that saves the team hours of manual work every week.
                            </p>
                            <p>
                                What sets me apart is the ability to see both the technical details and the bigger picture. I've maintained a <strong>99.9% application uptime</strong> record by proactively monitoring systems, executing deep-dive Root Cause Analyses (RCAs), and building automated alerting that catches anomalies before they reach end-users. In my later years, I grew into mentoring <strong>10+ engineers</strong>, establishing SOPs, and driving team performance under high-pressure SLAs.
                            </p>
                            <p>
                                I hold an <strong>Executive MBA</strong> from NMIMS, Mumbai (India), and a <strong>B.Tech</strong> from Karunya Institute (Coimbatore, India). This dual background enables me to balance high-pressure SLA compliance with structured technical troubleshooting and team leadership.
                            </p>
                        </div>

                        <div className="about-highlights">
                            <div className="highlight-card">
                                <span className="highlight-icon">📊</span>
                                <div>
                                    <h4>Root Cause Analysis</h4>
                                    <p>Investigating P1/P2 failures, writing deep-dive RCAs</p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <span className="highlight-icon">💻</span>
                                <div>
                                    <h4>Database & Automation</h4>
                                    <p>SQL performance tuning, custom shell script automation</p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <span className="highlight-icon">🤝</span>
                                <div>
                                    <h4>SLA & Team Leadership</h4>
                                    <p>Managing incident queues, mentoring junior engineers</p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <span className="highlight-icon">📈</span>
                                <div>
                                    <h4>Observability & Alerting</h4>
                                    <p>Alert configuration in AppDynamics, Splunk, New Relic</p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <span className="highlight-icon">⚡</span>
                                <div>
                                    <h4>Incident Mitigation</h4>
                                    <p>API debugging via Postman, resolving bottlenecks</p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <span className="highlight-icon">☁️</span>
                                <div>
                                    <h4>Cloud & Infrastructure</h4>
                                    <p>Remote Linux administration, AWS, Jenkins jobs</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/*
                    <div className="about-visual">
                        <div className="visual-card">
                            <div className="visual-header">
                                <div className="window-dots">
                                    <span></span><span></span><span></span>
                                </div>
                                <span className="visual-title">profile.json</span>
                            </div>
                            <div
                                className={`profile-flip-container ${isFlipped ? 'flipped' : ''}`}
                                onClick={handleProfileClick}
                            >
                                <div className="profile-flip-inner">
                                    <div className="profile-flip-front">
                                        <img
                                            src="/profile.png"
                                            alt="Jolin Kennedy Portrait"
                                            className="profile-image"
                                        />
                                        <div className="flip-hint">Click for inspiration ✨</div>
                                    </div>
                                    <div className="profile-flip-back">
                                        <div className="quote-content">
                                            <p className="quote-text">"{quotes[currentQuoteIndex].text}"</p>
                                            <span className="quote-author">— {quotes[currentQuoteIndex].author}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    */}
                </div>
            </div>
        </section>
    );
};
