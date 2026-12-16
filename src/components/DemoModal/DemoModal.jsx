import { useEffect } from 'react';
import './DemoModal.css';

function DemoModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <span className="modal-subtitle">{project.demoSubtitle}</span>
          <button type="button" className="modal-close" onClick={onClose}>
            CHIUDI ✕
          </button>
        </div>

        <h3 id="modal-title" className="modal-title">
          {project.title}
        </h3>

        <p className="modal-desc">{project.demoDescription}</p>

        <div className="modal-note">
          Nota: qui potrai collegare direttamente l&apos;URL della tua demo su
          Vercel/Render oppure incorporare il video walkthrough del gestionale.
        </div>

        <div className="modal-actions">
          <button type="button" className="modal-confirm" onClick={onClose}>
            Torna al portfolio
          </button>
        </div>
      </div>
    </div>
  );
}

export default DemoModal;
