import { profile } from '../data/profile';

export const Hero = () => {
  return (
    <section 
      style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        alignItems: 'center',
        paddingTop: 'var(--spacing-xl)'
      }}
    >
      <div className="container text-center">
        <h1 className="animate-fade-in-up" style={{ marginBottom: '1rem' }}>
          {profile.name}
        </h1>
        <p className="animate-fade-in-up delay-100" style={{ fontSize: '1.5rem', color: 'var(--accent)', marginBottom: '1.5rem' }}>
          {profile.role}
        </p>
        <p className="animate-fade-in-up delay-200" style={{ fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto', color: 'var(--text-secondary)' }}>
          {profile.bio}
        </p>
        
        <div className="animate-fade-in-up delay-300" style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent" style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--border)', borderRadius: '6px', transition: 'all 0.2s' }}>
            GitHub
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-accent" style={{ padding: '0.75rem 1.5rem', border: '1px solid var(--border)', borderRadius: '6px', transition: 'all 0.2s' }}>
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="text-sm" style={{ padding: '0.75rem 1.5rem', background: 'var(--accent)', borderRadius: '6px', transition: 'all 0.2s' }}>
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};
