import { profile } from '../data/profile';

export const Footer = () => {
  return (
    <footer className="py-xl" style={{ borderTop: '1px solid var(--border)', marginTop: 'var(--spacing-xl)' }}>
      <div className="container text-center">
        <div className="flex justify-center gap-md mb-md">
          {Object.entries(profile.social).map(([platform, url]) => (
            <a 
              key={platform} 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-secondary"
              style={{ textTransform: 'capitalize' }}
            >
              {platform}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="text-secondary">Email</a>
        </div>
        <p className="text-secondary text-sm">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
