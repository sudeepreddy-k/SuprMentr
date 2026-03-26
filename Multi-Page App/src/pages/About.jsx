const About = () => {
  return (
    <div className="container fade-in">
      <div className="card glass">
        <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>About NexusHub</h2>
        <div style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          <p style={{ marginBottom: '1rem' }}>
            NexusHub is a demonstration project showcasing the power of React Router in creating a Single Page Application (SPA) that behaves like a multi-page site.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            By utilizing client-side routing, we eliminate the need for full page refreshes, providing a smoother and more responsive user experience. This architecture is essential for modern web development, allowing for efficient state management and dynamic content loading.
          </p>
          <p>
            This project features a custom glassmorphic design system, built from scratch using vanilla CSS to ensure maximum performance and visual excellence.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
