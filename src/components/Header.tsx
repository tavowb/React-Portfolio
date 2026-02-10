import { profile } from '../data/profile';
import '../styles/utils.css';

export const Header = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: 'var(--header-height)',
      background: 'rgba(10, 10, 10, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 1)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
    }}>
      <div className="container flex justify-between items-center">
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ cursor: 'pointer', fontSize: '1.25rem', fontWeight: 700 }}
        >
          {profile.name}.
        </div>

        <nav>
          <ul className="flex gap-md" style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
            <li><button className="nav-link" onClick={() => scrollToSection('about')}>About</button></li>
            <li><button className="nav-link" onClick={() => scrollToSection('skills')}>Skills</button></li>
            <li><button className="nav-link" onClick={() => scrollToSection('projects')}>Projects</button></li>
            <li><button className="nav-link" onClick={() => scrollToSection('experience')}>Experience</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
