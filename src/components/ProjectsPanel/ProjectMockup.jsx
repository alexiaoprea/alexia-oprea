function ProjectMockup({ type }) {
  if (type === 'dashboard') {
    return (
      <div className="project-mockup">
        <div className="mockup-header">
          <span className="mockup-label">DASHBOARD.APP</span>
          <span className="mockup-dot" />
        </div>
        <div className="mockup-kpis">
          <div className="mockup-kpi">142</div>
          <div className="mockup-kpi mockup-kpi-accent">98%</div>
          <div className="mockup-kpi">14</div>
        </div>
        <div className="mockup-status-row">
          <span className="mockup-bar-dark" />
          <span className="mockup-badge">ATTIVO</span>
        </div>
      </div>
    );
  }

  if (type === 'architecture') {
    return (
      <div className="project-mockup">
        <div className="mockup-header">
          <span className="mockup-label">ARCH-STUDIO.IT</span>
          <span className="mockup-menu">MENU</span>
        </div>
        <div className="mockup-arch-grid">
          <div className="mockup-arch-copy">
            <div className="mockup-arch-title">Spazi &amp; Luce</div>
            <div className="mockup-line" />
          </div>
          <div className="mockup-arch-img">
            <span>IMG 01</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'catalog') {
    return (
      <div className="project-mockup">
        <div className="mockup-header">
          <span className="mockup-label">CATALOGO.API</span>
          <span className="mockup-endpoint">GET /ITEMS</span>
        </div>
        <div className="mockup-catalog-grid">
          <div className="mockup-catalog-card">
            <div className="mockup-catalog-thumb" />
            <div className="mockup-catalog-line" />
          </div>
          <div className="mockup-catalog-card">
            <div className="mockup-catalog-thumb" />
            <div className="mockup-catalog-line" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-mockup project-mockup-center">
      <div className="mockup-phone">
        <div className="mockup-phone-notch" />
        <div className="mockup-phone-card">
          <div className="mockup-phone-bar-accent" />
        </div>
        <div className="mockup-phone-card">
          <div className="mockup-phone-bar-muted" />
        </div>
      </div>
    </div>
  );
}

export default ProjectMockup;
