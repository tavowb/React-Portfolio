import { experience, education } from '../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h2 className="text-center mb-md">Experience</h2>
        
        <div className="mt-lg">
          {experience.map(job => (
            <div key={job.id} style={{ marginBottom: '2rem', paddingLeft: '1rem', borderLeft: '2px solid var(--border)' }}>
              <div className="flex justify-between items-baseline flex-wrap mb-sm">
                <h3 style={{ margin: 0 }}>{job.role}</h3>
                <span className="text-sm text-secondary font-mono">{job.period}</span>
              </div>
              <p className="text-accent mb-sm" style={{ color: 'var(--accent)' }}>{job.company}</p>
              <p className="text-secondary mb-sm">{job.description}</p>
              {job.achievements && (
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.2rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {job.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              )}
              {job.technologies && (
                <div className="flex flex-wrap gap-sm mt-md">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: 'var(--text-secondary)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <h3 className="text-center mt-xl mb-md">Education</h3>
        <div>
          {education.map(edu => (
            <div key={edu.id} className="flex justify-between items-center py-4 border-b border-gray-800">
              <div>
                <h4 style={{ margin: 0 }}>{edu.degree}</h4>
                <p className="text-secondary">{edu.institution}</p>
              </div>
              <span className="text-sm text-secondary font-mono">{edu.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
