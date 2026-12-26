import profile, { contactEmail } from '../../data/profile';

export const ResumeLink = () => __HAS_RESUME__ ? (
    <a href="/resume.pdf" download className="btn btn-secondary">Download Resume (PDF)</a>
) : null;

export const Contact = () => (
    <section id="contact" className="contact-section">
        <div className="section-container">
            <h2 className="section-title">Contact</h2>
            {(profile.location || profile.roleTypes.length > 0) && (
                <p>{[
                    profile.location && `Based in ${profile.location}`,
                    profile.roleTypes.length > 0 && `open to ${profile.roleTypes.join(', ')}`,
                ].filter(Boolean).join(' · ')}</p>
            )}
            <div className="contact-actions">
                <a href={contactEmail} className="btn btn-primary">Email Jolin</a>
                {profile.linkedin && <a href={profile.linkedin} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                {profile.github && <a href={profile.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">GitHub</a>}
                <ResumeLink />
            </div>
        </div>
    </section>
);
