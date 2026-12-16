import { useState } from 'react';
import ProjectsPanel from '../ProjectsPanel/ProjectsPanel.jsx';
import DemoModal from '../DemoModal/DemoModal.jsx';
import './Hero.css';

function Hero() {
  const [selectedDemo, setSelectedDemo] = useState(null);

  return (
    <>
      <section className="hero">
        <div className="hero-intro">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-index">01 /</span>
              <span>PORTFOLIO &amp; SVILUPPO WEB</span>
            </div>

            <h1 className="hero-title">
              Sviluppo siti web su misura e applicazioni gestionali con codice
              pulito e interfacce intuitive.
            </h1>

            <p className="hero-description">
              Ciao, sono <strong>Alexia — Web Developer</strong>. Realizzo siti
              vetrina, interfacce frontend in React e gestionali su misura in
              Python ed Express. Lavoro con piccole attività che vogliono
              rinnovare la propria presenza online e con studi creativi che
              cercano precisione nel trasformare un design Figma in codice.
            </p>

            <div className="hero-actions">
              <a href="#servizi" className="btn btn-primary">
                Scopri i miei servizi ↓
              </a>
              <a href="#contatti" className="btn btn-secondary">
                Richiedi un preventivo →
              </a>
            </div>
          </div>

          <div className="hero-meta">
            <span>FRONTEND · FULL STACK · UI CODE</span>
            <span>ITALIA — REMOTO</span>
          </div>
        </div>

        <ProjectsPanel onOpenDemo={setSelectedDemo} />
      </section>

      <DemoModal
        project={selectedDemo}
        onClose={() => setSelectedDemo(null)}
      />
    </>
  );
}

export default Hero;
