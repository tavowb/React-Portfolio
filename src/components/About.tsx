import { profile } from '../data/profile';

export const About = () => {
  return (
    <section id="about" className="py-xl">
      <div className="container">
        <h2 className="text-center mb-md animate-fade-in-up">About Me</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p className="text-lg text-secondary" style={{ marginBottom: '1.5rem' }}>
            {profile.bio}
          </p>
          <p className="text-lg text-secondary">
             I am a dedicated professional based in {profile.location}, focused on delivering high-quality software solutions. With a strong foundation in modern web technologies, I strive to build applications that are not only functional but also performant and accessible.
          </p>
        </div>
      </div>
    </section>
  );
};
