export default function About() {
  return (
    <section id="about">
      <h2 className="section-title">About</h2>
      <div className="about-text">
        <div className="about-header">
          <h3 className="about-name">Andrew Villacorte</h3>
          <p className="about-meta">
            Information Technology Student ·{' '}
            <a href="mailto:andrewvillacorte016@gmail.com">andrewvillacorte016@gmail.com</a>
          </p>
        </div>
        <div className="about-copy">
          <p>
            I'm an adaptable Information Technology student with strong analytical, problem-solving, and communication skills. I focus on building practical, user-centered tech solutions across programming languages, frameworks, and databases.
          </p>
          <p>
            Alongside my studies, I bring hands-on experience in event logistics and customer service, with a proven ability to collaborate, adapt in Agile workflows, and stay organized in fast-paced environments.
          </p>
          <p>
            Through personal projects like EaseArm, PhotobothUs, and Rushume, as well as interface, motion, and brand work in Figma, I turn ideas into working products. I'm eager to apply these skills and grow while gaining industry experience within a dynamic team.
          </p>
        </div>
        <div className="social-links">
          <a className="social-link" href="https://www.linkedin.com/in/andrew-villacorte-319279343/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1c.53-1 1.84-2.1 3.79-2.1 4.05 0 4.8 2.67 4.8 6.14V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z" />
            </svg>
          </a>
          <a className="social-link" href="https://github.com/Finxz24" target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.8 4.7 18.8 5 18.8 5c.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
            </svg>
          </a>
          <a className="social-link" href="https://www.facebook.com/andrew.villacorte.2024" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12.1C22 6.5 17.5 2 12 2S2 6.5 2 12.1C2 17.1 5.7 21.2 10.4 22v-7H7.6v-2.9h2.8V9.8c0-2.8 1.6-4.3 4.2-4.3 1.2 0 2.5.2 2.5.2v2.8h-1.4c-1.4 0-1.8.9-1.8 1.8v2.1h3.1l-.5 2.9h-2.6V22C18.3 21.2 22 17.1 22 12.1z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
