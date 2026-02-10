import { skills } from '../data/skills';

export const Skills = () => {
  // Group skills by category
  const categories = Array.from(new Set(skills.map(s => s.category)));

  return (
    <section id="skills" className=" py-xl" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="text-center mb-md">Technical Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg mt-lg">
          {categories.map(category => (
            <div 
              key={category} 
              className="p-" 
              style={{ 
                border: '1px solid var(--border)', 
                borderRadius: '10px', 
                padding: '20px',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(37, 99, 235, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
            >
              <h3 style={{ marginBottom: '1rem', color: 'var(--accent)', fontSize: '1.25rem' }}>{category}</h3>
              <div className="flex flex-wrap gap-sm">
                {skills.filter(s => s.category === category).map(skill => (
                  <span 
                    key={skill.name}
                    style={{ 
                      padding: '0.25rem 0.75rem', 
                      backgroundColor: 'rgba(255,255,255,0.05)', 
                      borderRadius: '4px',
                      fontSize: '0.9rem'
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
