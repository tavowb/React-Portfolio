import { projects } from '../data/projects';

export const Projects = () => {
  return (
    <section id="projects" className="py-xl">
      <div className="container">
        <h2 className="text-center mb-md">Selected Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md mt-lg">
          {projects.map(project => (
            <article 
              key={project.id} 
              style={{ 
                border: '1px solid var(--border)', 
                borderRadius: '8px', 
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
              }}
              className="project-card"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(37, 99, 235, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <div className="p-4" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className="mb-sm">
                  <span className="text-xs font-mono" style={{ color: 'var(--accent)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    {project.type}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                <p className="text-secondary text-sm mb-md">
                  {project.description}
                </p>

                {project.features && (
                  <ul className="mb-md" style={{ listStyle: 'disc', paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                )}
                
                <div className="flex flex-wrap gap-sm mb-md mt-auto">
                  {project.technologies.map(tech => (
                    <span 
                      key={tech} 
                      style={{ 
                        fontSize: '0.75rem', 
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-md pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-sm border-b border-transparent hover:border-white">
                      View Project &rarr;
                    </a>
                  )}
                  {project.repoLink && (
                    <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="text-sm text-secondary hover:text-white">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
